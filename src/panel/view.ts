// Per-window review panel. ItemView registered on a workspace leaf.
//
// Responsibilities:
//   - Show one card per thread and per suggestion, in document order; a
//     thread anchored on a suggestion renders inside the suggestion's card.
//   - For threads: render messages, allow reply, allow delete (per message
//     and whole thread).
//   - For suggestions: show diff + accept/reject/comment buttons.
//   - Stay in sync with the active file (debounced re-render on modify and
//     on editor-change for that file).
//   - Clicking a card scrolls the editor to the anchor and flashes a
//     highlight.

import {
  ItemView,
  Menu,
  Modal,
  Notice,
  ToggleComponent,
  WorkspaceLeaf,
  TFile,
  debounce,
  setIcon,
  type App,
} from "obsidian";

import {
  parse,
  anchorNodeIndexes,
  changeThreads,
  isChangeNode,
  type ChangeNode,
  type CommentNode,
  type HighlightNode,
  type Thread,
  type ParseResult,
} from "../parser";
import { authorHueIndex } from "../authors";
import { diffChars, type DiffRun } from "../diff";
import {
  appendComment,
  replyEdits,
  deleteCommentNode,
  deleteThread,
  formatReplyDate,
  removeAllComments,
  removeHighlight,
  resolveAllChanges,
  resolveChange,
  validateReplyText,
  type SourceEdit,
  type ReplyDateStyle,
} from "../operations";
import {
  isResolved,
  isResolvedHighlight,
  reopenHighlight,
  reopenThread,
  resolveHighlight,
  resolveThread,
  threadStatus,
} from "../resolution";
import { countReviewItems, ignoredPanelText, readReviewFrontmatter, type ReviewCounts } from "../pending";
import { approvalBox, approvalStateSync, blockReason, type ApprovalBox, type ApprovalState } from "../approval";
import { noteModeOf, readShow, splitFrontmatter, type ShowKind, type Shows } from "../otc-format";
import { FocusIntent } from "./focus-intent";

export const REVIEW_VIEW_TYPE = "tc-review-panel";

export interface PanelHost {
  app: App;
  /** Get the file the panel should display in its window, or null if none. */
  getActiveFile(): TFile | null;
  /**
   * Get the current source for a file from the live editor if one is open in
   * editing mode, else null (a note in reading mode reads from the vault: its
   * hidden editor is not kept current). The panel prefers this over
   * `vault.cachedRead` because the cache can briefly return pre-edit content
   * immediately after the host dispatches a CM transaction (Obsidian's
   * editor→vault sync is debounced).
   */
  getCurrentSource(file: TFile): string | null;
  /** Apply a list of edits to a file, preserving undo history when possible. */
  applyEdits(file: TFile, edits: SourceEdit[]): Promise<void>;
  /**
   * Scroll the editor to a source offset. If `flashChip` is true, the target
   * is treated as a comment chip: the chip blinks briefly so it's easier to
   * spot after the scroll. The `revealMarkupOnCommentJump` setting controls
   * whether the cursor also selects the markup (revealing its raw source).
   */
  revealOffset(file: TFile, offset: number, length: number, flashChip?: boolean): void;
  /** True if the file is currently open in a markdown leaf in this window. */
  isFileOpen(file: TFile): boolean;
  /**
   * Whether destructive panel actions (delete message / thread) should prompt
   * for confirmation. Reads the live setting so it reflects changes made while
   * the panel is open.
   */
  confirmBeforeDelete(): boolean;
  /**
   * Whether substitution cards highlight the changed characters. Reads the live
   * setting so the panel reflects changes made while it is open.
   */
  highlightChangedChars(): boolean;
  /**
   * The local user's display name (the `localAuthorName` setting). Empty string
   * is the sentinel for "You". Used both as the author display fallback and to
   * stamp replies the panel writes. Read live so settings changes apply at once.
   */
  localAuthorName(): string;
  /**
   * How replies the panel writes stamp the date ("date" or "datetime"). Read
   * live so settings changes apply at once.
   */
  replyDateStyle(): ReplyDateStyle;
  /**
   * Record the human's approval of the whole note (otc format 2 anchor and
   * `otc_mode: tracked`, one write); refuses while work is open. Resolves
   * true when the note was approved.
   */
  approveDocument(file: TFile): Promise<boolean>;
  /** Remove the approval keys (one write), with an Undo notice; `otc_mode` stays. */
  withdrawApproval(file: TFile): Promise<boolean>;
  /** The switch "Agents track changes when editing": write or remove `otc_mode: tracked`. */
  setTrackedMode(file: TFile, on: boolean): Promise<void>;
  /** The vault default for the Show switches (plugin settings). */
  vaultShows(): Shows;
  /**
   * Set one Show switch (or both, with `kind` "both") on the note's latest
   * choice, read inside the write, so quick toggles all stick; `otc_show` is
   * written only when the result differs from the vault default.
   */
  setShow(file: TFile, kind: ShowKind | "both", value: boolean): Promise<void>;
  /** Accept a suggestion and re-stamp the approval in one write (approved, unchanged notes only). */
  acceptKeepApproved(file: TFile, edits: SourceEdit[]): Promise<boolean>;
  /** Open the read-only diff of the base text against the approved base text. */
  seeWhatChanged(file: TFile): void;
}

export class ReviewPanelView extends ItemView {
  private host: PanelHost;
  private currentFile: TFile | null = null;
  private currentSource = "";
  private rerender = debounce(() => this.refresh(), 200, true);
  private replyDrafts = new Map<number, string>(); // thread.from -> draft text
  private commentDrafts = new Map<number, string>(); // change.from -> open comment box draft
  private collapsedCards = new Set<number>(); // card-offset values that are collapsed
  // Announces state changes (after Approve, Withdraw) to assistive tech. Lives
  // outside contentEl so re-renders do not recreate it (a fresh live region is
  // often not read).
  private liveEl: HTMLElement | null = null;
  // After a panel Accept/Reject: focus the card now at this position.
  private focusCardIndex: number | null = null;
  // After a panel Approve: focus Withdraw in the first render that shows it.
  private focusWithdraw = new FocusIntent();
  // A metadata or settings change asks for a rebuild even with the text unchanged.
  private forceNext = false;
  // Bumped on every refresh() entry. Lets an in-flight refresh detect that a
  // newer one started while it was awaiting the file read, and bail before
  // touching the DOM — otherwise overlapping refreshes append duplicate cards.
  private refreshSeq = 0;

  constructor(leaf: WorkspaceLeaf, host: PanelHost) {
    super(leaf);
    this.host = host;
  }

  getViewType(): string {
    return REVIEW_VIEW_TYPE;
  }
  getDisplayText(): string {
    return "CriticMarkup review";
  }
  getIcon(): string {
    return "message-square";
  }

  async onOpen(): Promise<void> {
    this.contentEl.addClass("tc-panel");
    this.liveEl = this.containerEl.createDiv({
      cls: "tc-sr-only",
      attr: { role: "status", "aria-live": "polite" },
    });
    // Properties edits and other frontmatter writes: the approval box follows.
    this.registerEvent(
      this.app.metadataCache.on("changed", (file) => {
        if (file === this.currentFile) {
          this.forceNext = true;
          this.rerender();
        }
      }),
    );
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", (leaf) => {
        if (leaf?.view.containerEl.ownerDocument === this.containerEl.ownerDocument) {
          this.onActiveFileChanged();
        }
      }),
    );
    this.registerEvent(
      this.app.vault.on("modify", (file) => {
        if (file instanceof TFile && file === this.currentFile) {
          this.rerender();
        }
      }),
    );
    // Follow the editor buffer too: typing, and an external write that
    // Obsidian reloads into the open editor after `modify` has fired. The
    // skip-if-unchanged guard in refresh() makes the panel's own edits a no-op.
    this.registerEvent(
      this.app.workspace.on("editor-change", (_editor, info) => {
        if (info.file && info.file === this.currentFile) this.rerender();
      }),
    );
    this.onActiveFileChanged();
  }

  async onClose(): Promise<void> {
    this.contentEl.empty();
  }

  /** Called by the host when the user clicks an inline chip/mark. */
  focusOffset(file: TFile, offset: number): void {
    if (file !== this.currentFile) return;
    const card = this.contentEl.querySelector<HTMLElement>(
      `[data-tc-card-offset="${offset}"], [data-tc-card-anchor="${offset}"]`,
    );
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.addClass("tc-card-flash");
      this.registerInterval(
        window.setTimeout(() => card.removeClass("tc-card-flash"), 1200),
      );
    }
  }

  getCurrentFile(): TFile | null {
    return this.currentFile;
  }

  /** Follow this window's active file, or initialize from the originating leaf. */
  onActiveFileChanged(file = this.host.getActiveFile()): void {
    // If no markdown file is active but the last one is still open in a tab,
    // keep showing it. The Terminal plugin's xterm canvas grabs focus inside
    // its leaf without always going through Obsidian's leaf-focus path, so
    // clicking back into the markdown pane may not fire another
    // active-leaf-change — without this guard the panel would stay blank.
    if (file === null && this.currentFile && this.host.isFileOpen(this.currentFile)) {
      return;
    }
    if (file !== this.currentFile) {
      this.currentFile = file;
      this.replyDrafts.clear();
      this.commentDrafts.clear();
      this.collapsedCards.clear();
    }
    void this.refresh();
  }

  /**
   * Refresh the panel immediately using a known-current source string. Called
   * by the host right after it dispatches edits into the editor, so the panel
   * doesn't have to wait for Obsidian's editor->vault autosave (which can be
   * ~2s) to repaint the cards.
   */
  refreshFromSource(file: TFile, source: string): void {
    if (file !== this.currentFile) return;
    void this.refresh(source);
  }

  /** Rebuild the cards even if the source is unchanged — e.g. after a display
   * or author setting (highlightChangedChars / localAuthorName) toggled. */
  rebuildCards(): void {
    void this.refresh(undefined, true);
  }

  /** Say `text` through the panel's live region. */
  announce(text: string): void {
    if (!this.liveEl) return;
    this.liveEl.setText("");
    window.setTimeout(() => this.liveEl?.setText(text), 50);
  }

  private async refresh(preloadedSource?: string, force = false): Promise<void> {
    const seq = ++this.refreshSeq;
    if (this.forceNext) {
      force = true;
      this.forceNext = false;
    }
    const file = this.currentFile;

    if (!file) {
      this.contentEl.empty();
      this.contentEl.createEl("p", {
        cls: "tc-empty",
        text: "Open a markdown file to review its comments and suggestions.",
      });
      return;
    }

    let source: string;
    if (preloadedSource !== undefined) {
      source = preloadedSource;
    } else {
      // Prefer the live editor over vault.cachedRead. The cache can briefly
      // return pre-edit content right after we dispatch a CM transaction,
      // which would re-render a card we just removed (visible flicker).
      const live = this.host.getCurrentSource(file);
      if (live !== null) {
        source = live;
      } else {
        try {
          source = await this.app.vault.cachedRead(file);
        } catch {
          if (seq !== this.refreshSeq) return;
          this.contentEl.empty();
          this.contentEl.createEl("p", { cls: "tc-empty", text: "Could not read file." });
          return;
        }
        if (seq !== this.refreshSeq) return;
      }
    }

    // Skip the rebuild if nothing changed — e.g. the delayed vault `modify`
    // event after we already refreshed via refreshFromSource.
    if (!force && source === this.currentSource && this.contentEl.querySelector(".tc-card-list, .tc-empty, .tc-ignored")) {
      return;
    }

    this.currentSource = source;
    const parsed = parse(source);
    // Offsets shift as earlier marks resolve; an open draft keyed to a stale
    // offset would otherwise reopen on whichever card lands there.
    const changeFroms = new Set(parsed.nodes.filter(isChangeNode).map((n) => n.from));
    for (const k of this.commentDrafts.keys()) {
      if (!changeFroms.has(k)) this.commentDrafts.delete(k);
    }

    this.contentEl.empty();

    // A note whose frontmatter says `otc_mode: ignore` (version 1:
    // `track_changes: ignore`): its marks are data, not review items. One
    // static line, which also stands in for the tracked-mode switch: the
    // panel never overwrites `ignore`. No cards, counts or buttons.
    const fmRead = readReviewFrontmatter(source);
    if (fmRead.ignore) {
      const header = this.contentEl.createDiv({ cls: "tc-header" });
      const line = header.createDiv({ cls: "tc-ignored" });
      // Backticked spans render as code, the rest as plain text.
      ignoredPanelText(fmRead.modeKey).split("`").forEach((part, i) => {
        if (i % 2 === 1) line.createEl("code", { text: part });
        else if (part) line.appendText(part);
      });
      return;
    }

    const anchored = anchorNodeIndexes(parsed);
    const onChange = changeThreads(parsed);
    const counts = countReviewItems(parsed);
    const { fm } = splitFrontmatter(source);
    const shows = readShow(fm) ?? this.host.vaultShows();
    let st: ApprovalState | null = null;
    try {
      st = approvalStateSync(source);
    } catch {
      // Unreadable: show no approval state rather than a wrong one, and write nothing.
    }
    const box = st ? approvalBox(st) : null;

    this.renderApprovalBox(file, source, fm, st, box);
    this.renderCountsAndBulk(file, parsed, counts);
    const highlightCards = counts.highlights + counts.resolvedHighlights;
    this.renderShowSwitches(file, shows, counts.resolvedThreads, highlightCards);

    const list = this.contentEl.createDiv({ cls: "tc-card-list" });

    // Emit cards in document order. One card per thread (rooted at root
    // index); one card per non-comment node. A thread anchored on a change
    // renders inside that change's card; the numbering still counts it so it
    // matches the inline chips. Resolved threads keep their number but render
    // under their own heading after the open cards, when shown; highlights,
    // open and resolved, stay in place when shown.
    const seenThreads = new Set<number>();
    const resolvedCards: Array<(parent: HTMLElement) => void> = [];
    let threadNumber = 0;
    for (let i = 0; i < parsed.nodes.length; i++) {
      const n = parsed.nodes[i];
      if (n.kind === "comment") {
        const tIdx = parsed.nodeThread[i];
        if (seenThreads.has(tIdx)) continue;
        seenThreads.add(tIdx);
        threadNumber++;
        const thread = parsed.threads[tIdx];
        const num = threadNumber;
        if (isResolved(parsed, thread)) {
          resolvedCards.push((parent) => this.renderThreadCard(parent, file, source, parsed, thread, num));
        } else this.renderThreadCard(list, file, source, parsed, thread, threadNumber);
      } else if (isChangeNode(n)) {
        const tIdx = onChange.get(i);
        if (tIdx === undefined) {
          this.renderSuggestionCard(list, file, source, parsed, n, null, 0, box);
        } else {
          seenThreads.add(tIdx);
          threadNumber++;
          this.renderSuggestionCard(list, file, source, parsed, n, parsed.threads[tIdx], threadNumber, box);
        }
      } else if (n.kind === "highlight") {
        // An anchored highlight is rendered by its thread's card.
        if (anchored.has(i) || !shows.highlights) continue;
        this.renderHighlightCard(list, file, source, n, isResolvedHighlight(parsed, i));
      }
    }

    if (shows.resolved && resolvedCards.length > 0) {
      list.createDiv({ cls: "tc-resolved-heading", text: "Resolved comments" });
      for (const render of resolvedCards) render(list);
    }

    this.restoreFocus();
  }

  /** After a panel Accept/Reject or Approve, put focus where the user expects it. */
  private restoreFocus(): void {
    const withdraw = this.contentEl.querySelector<HTMLElement>(".tc-withdraw");
    if (this.focusWithdraw.take(withdraw !== null)) withdraw?.focus();
    if (this.focusCardIndex !== null) {
      const cards = Array.from(this.contentEl.querySelectorAll<HTMLElement>(".tc-card-list > .tc-card"));
      const idx = Math.min(this.focusCardIndex, cards.length - 1);
      this.focusCardIndex = null;
      if (idx >= 0) cards[idx].focus({ preventScroll: false });
    }
  }

  /** Focus the card after this one once the panel re-renders (Accept/Reject from the panel). */
  private focusNextCardAfter(card: HTMLElement): void {
    const cards = Array.from(this.contentEl.querySelectorAll<HTMLElement>(".tc-card-list > .tc-card"));
    const i = cards.indexOf(card);
    // The decided card leaves the list, so the next one takes its position.
    this.focusCardIndex = i >= 0 ? i : null;
  }

  /** Scroll to, flash and focus the first card that blocks Approve (an open suggestion or comment). */
  private jumpToFirstBlocker(): void {
    const card = this.contentEl.querySelector<HTMLElement>(
      ".tc-card-list > .tc-card-suggestion, .tc-card-list > .tc-card-thread:not(.tc-card-resolved)",
    );
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.addClass("tc-card-flash");
    card.focus({ preventScroll: true });
    this.registerInterval(window.setTimeout(() => card.removeClass("tc-card-flash"), 1200));
  }

  /**
   * The approval box (review panel v2, section 2.1): a 3 px bar for the state,
   * the status line, one button row with fixed positions (Approve or Approve
   * again and See what changed on the left, Withdraw approval on the right),
   * the reason Approve is greyed, and the switch "Agents track changes when
   * editing".
   */
  private renderApprovalBox(
    file: TFile,
    source: string,
    fm: ReturnType<typeof splitFrontmatter>["fm"],
    st: ApprovalState | null,
    box: ApprovalBox | null,
  ): void {
    const el = this.contentEl.createDiv({ cls: `tc-approval-box tc-tone-${box?.tone ?? "none"}` });
    const status = el.createDiv({ cls: "tc-approval-status" });
    setIcon(status.createSpan({ cls: "tc-approval-icon" }), box?.icon ?? "circle-help");
    const words = status.createDiv({ cls: "tc-approval-words" });
    words.createDiv({ cls: "tc-approval-title", text: box?.title ?? "Approval state unknown" });
    if (box?.sub) words.createDiv({ cls: "tc-approval-sub", text: box.sub });
    if (!st || !box) {
      words.createDiv({ cls: "tc-approval-sub", text: "The front matter could not be read; nothing is written until it can." });
      return;
    }

    const row = el.createDiv({ cls: "tc-approval-buttons" });
    const left = row.createDiv({ cls: "tc-approval-left" });
    const reason = blockReason(st.open);
    if (box.primary) {
      const again = box.primary === "approve-again";
      const btn = left.createEl("button", { cls: "mod-cta tc-btn-approve", text: again ? "Approve again" : "Approve" });
      const what = again
        ? "Approve the note as it is now, replacing the earlier approval: records who, when and a fingerprint of the text in the front matter."
        : "Approve the note as it is now: records who, when and a fingerprint of the text in the front matter, and turns on Agents track changes when editing.";
      if (reason) {
        btn.addClass("tc-approve-blocked");
        btn.setAttr("aria-disabled", "true");
        btn.setAttr("aria-label", `${what} Not yet: ${reason}`);
        btn.setAttr("aria-describedby", "tc-approve-reason");
      } else {
        btn.setAttr("aria-label", `${what} Changes no text in the body.`);
      }
      btn.addEventListener("click", () => {
        if (reason) {
          new Notice(`Not yet: ${reason}`);
          this.jumpToFirstBlocker();
          return;
        }
        // Armed before the write: the write's own refresh may render the
        // approved state before this promise settles.
        this.focusWithdraw.arm();
        void this.host.approveDocument(file).then((ok) => {
          if (!ok) {
            this.focusWithdraw.cancel();
            return;
          }
          this.restoreFocus();
          if (this.focusWithdraw.armed) {
            this.forceNext = true;
            this.rerender();
          }
        });
      });
      if (box.seeWhatChanged) {
        const diff = left.createEl("button", { cls: "tc-btn-see-changes", text: "See what changed" });
        diff.setAttr("aria-label", "Open a read-only view of the note's text now against the text you approved, line by line and word by word. Changes nothing.");
        diff.addEventListener("click", () => this.host.seeWhatChanged(file));
      }
    }
    if (box.withdraw) {
      const w = row.createEl("button", { cls: "tc-withdraw", text: "Withdraw approval" });
      w.setAttr("aria-label", "Remove your approval from the note's front matter (who, when, fingerprint). Agents track changes when editing stays as it is. An Undo button shows for a few seconds.");
      w.addEventListener("click", () => {
        void this.host.withdrawApproval(file).then((ok) => {
          if (ok) this.announce("Approval withdrawn. The note is not approved.");
        });
      });
    }
    if (row.querySelector("button") === null) row.remove();

    if (reason && box.primary) {
      const r = el.createDiv({ cls: "tc-approve-reason", text: reason, attr: { id: "tc-approve-reason", role: "button", tabindex: "0" } });
      r.setAttr("aria-label", `${reason} Go to the first one.`);
      r.addEventListener("click", () => this.jumpToFirstBlocker());
      r.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.jumpToFirstBlocker();
        }
      });
    }

    this.renderModeSwitch(el, file, fm);
    void source;
  }

  /** "Agents track changes when editing": a ToggleComponent, or a read-only line for a value this plugin does not know. */
  private renderModeSwitch(parent: HTMLElement, file: TFile, fm: ReturnType<typeof splitFrontmatter>["fm"]): void {
    const mode = noteModeOf(fm);
    const row = parent.createDiv({ cls: "tc-switch-row tc-mode-row" });
    const label = row.createDiv({ cls: "tc-switch-label" });
    const on = mode.known === "tracked";
    setIcon(label.createSpan({ cls: "tc-switch-icon" }), on ? "lock" : "lock-open");
    label.createSpan({ text: "Agents track changes when editing" });
    if (mode.unknown) {
      row.addClass("tc-mode-unknown");
      parent.createDiv({
        cls: "tc-mode-note",
        text: `The front matter says ${mode.key}: ${mode.raw}, a value this plugin does not know, so the switch is read-only and the value stays as it is. Set it to tracked, or remove it, in Properties.`,
      });
      return;
    }
    const tip = on
      ? "On: agents may not edit this note's text directly; every change must come to you as a suggestion. Turning it off removes otc_mode from the front matter."
      : "Off: agents may edit this note's text directly. Turning it on writes otc_mode: tracked to the front matter, so every agent change comes to you as a suggestion. Approve turns it on too.";
    row.setAttr("aria-label", tip);
    const toggle = new ToggleComponent(row);
    toggle.setValue(on);
    toggle.toggleEl.setAttr("aria-label", tip);
    toggle.onChange((value) => {
      void this.host.setTrackedMode(file, value);
    });
    // The whole row is the tap target.
    row.addEventListener("click", (e) => {
      if (toggle.toggleEl.contains(e.target as Node)) return;
      toggle.onClick(); // flips and fires onChange, as a click on the knob does
    });
  }

  /** The counts line (open work only) and the bulk row with its "⋯" menu. */
  private renderCountsAndBulk(file: TFile, parsed: ParseResult, c: ReviewCounts): void {
    const parts: string[] = [];
    if (c.comments > 0) parts.push(`${c.comments} ${c.comments === 1 ? "comment" : "comments"}`);
    if (c.suggestions > 0) parts.push(`${c.suggestions} ${c.suggestions === 1 ? "suggestion" : "suggestions"}`);
    if (c.highlights > 0) parts.push(`${c.highlights} ${c.highlights === 1 ? "highlight" : "highlights"} (not blocking)`);
    this.contentEl.createDiv({
      cls: "tc-header-counts",
      text: parts.length > 0 ? `Open: ${parts.join(" · ")}` : "Nothing open in this note.",
    });

    const hasThreads = parsed.threads.length > 0;
    if (c.suggestions === 0 && !hasThreads) return;
    const actions = this.contentEl.createDiv({ cls: "tc-header-actions" });
    if (c.suggestions > 0) {
      const noun = c.suggestions === 1 ? "suggestion" : "suggestions";
      const bulk = (action: "accept" | "reject"): void => {
        void (async () => {
          const label = action === "accept" ? "Accept" : "Reject";
          const confirmed = await this.confirmDestructiveAction(
            `${label} all ${noun}`,
            `${label} all ${c.suggestions} ${noun} in this note. Threads attached to them stay as resolved records; comments and highlights are not removed.`,
            `${label} all`,
            true,
          );
          if (!confirmed) return;
          await this.host.applyEdits(
            file,
            resolveAllChanges(this.currentSource, parsed, action, formatReplyDate(this.host.replyDateStyle())),
          );
        })();
      };
      const acceptAll = actions.createEl("button", { cls: "tc-btn-small tc-btn-accept-all", text: "Accept all" });
      acceptAll.setAttr("aria-label", "Apply every suggestion in the note at once, after confirming the count. Comments and highlights stay. This never approves the note.");
      acceptAll.addEventListener("click", () => bulk("accept"));
      const rejectAll = actions.createEl("button", { cls: "tc-btn-small tc-btn-reject-all", text: "Reject all" });
      rejectAll.setAttr("aria-label", "Keep the original text for every suggestion in the note at once, after confirming the count. Comments and highlights stay.");
      rejectAll.addEventListener("click", () => bulk("reject"));
    }
    if (hasThreads) {
      const more = actions.createEl("button", { cls: "clickable-icon tc-icon-btn tc-bulk-more" });
      setIcon(more, "more-horizontal");
      more.setAttr("aria-label", "More actions on the whole note: Remove comments.");
      more.addEventListener("click", (e) => {
        const n = parsed.threads.length;
        const noun = n === 1 ? "comment thread" : "comment threads";
        const menu = new Menu();
        menu.addItem((item) => {
          item.setTitle("Remove comments").setIcon("trash-2").setWarning(true).onClick(() => {
            void (async () => {
              const confirmed = await this.confirmDestructiveAction(
                "Remove all comments",
                `Delete all ${n} ${noun} in this note, resolved ones included, and unhighlight the text they point at. Suggestions stay. For a clean copy without touching the note, use the command "Copy clean markdown".`,
                "Remove comments",
                true,
              );
              if (!confirmed) return;
              await this.host.applyEdits(file, removeAllComments(this.currentSource, parsed));
            })();
          });
        });
        menu.showAtMouseEvent(e);
      });
    }
  }

  /** "Show in this panel": the two Show switches with eyes and counts, always shown, and the hidden line under them. */
  private renderShowSwitches(file: TFile, shows: Shows, resolvedCount: number, highlightCount: number): void {
    const box = this.contentEl.createDiv({ cls: "tc-show-box" });
    box.createDiv({ cls: "tc-show-heading", text: "Show in this panel" });
    const row = (kind: keyof Shows, label: string, tip: string): void => {
      const r = box.createDiv({ cls: "tc-switch-row tc-show-row" });
      const on = shows[kind];
      r.toggleClass("is-on", on);
      const l = r.createDiv({ cls: "tc-switch-label" });
      setIcon(l.createSpan({ cls: "tc-switch-icon" }), on ? "eye" : "eye-off");
      l.createSpan({ text: label });
      r.setAttr("aria-label", tip);
      const t = new ToggleComponent(r);
      t.setValue(on);
      t.toggleEl.setAttr("aria-label", tip);
      t.onChange((value) => void this.host.setShow(file, kind, value));
      r.addEventListener("click", (e) => {
        if (t.toggleEl.contains(e.target as Node)) return;
        t.onClick(); // flips and fires onChange, as a click on the knob does
      });
    };
    const where = "Saved in this note (otc_show) when it differs from the vault default in the plugin settings. Changes only what the panel lists, never the marks.";
    row("resolved", `Resolved comments (${resolvedCount})`, `Show or hide the resolved comment threads kept in this note, under their own heading after the open cards. ${where}`);
    row("highlights", `Highlights (${highlightCount})`, `Show or hide the highlight cards, open and resolved, in place. ${where}`);

    const hidden: string[] = [];
    if (!shows.resolved && resolvedCount > 0) hidden.push(`${resolvedCount} resolved`);
    if (!shows.highlights && highlightCount > 0) hidden.push(`${highlightCount} ${highlightCount === 1 ? "highlight" : "highlights"}`);
    if (hidden.length === 0) return;
    const line = box.createDiv({ cls: "tc-hidden-line" });
    setIcon(line.createSpan({ cls: "tc-switch-icon" }), "eye-off");
    line.createSpan({ text: `Hidden: ${hidden.join(" · ")}` });
    const show = line.createEl("button", { cls: "tc-btn-small tc-hidden-show", text: "Show" });
    show.setAttr("aria-label", "Turn both Show switches on for this note: list the resolved comments and the highlights.");
    show.addEventListener("click", () => void this.host.setShow(file, "both", true));
  }

  private renderThreadCard(
    list: HTMLElement,
    file: TFile,
    source: string,
    parsed: ParseResult,
    thread: Thread,
    threadNumber: number,
  ): void {
    const anchor =
      thread.anchorIndex !== null ? (parsed.nodes[thread.anchorIndex] as HighlightNode) : null;
    const resolved = isResolved(parsed, thread);
    const card = list.createDiv({ cls: "tc-card tc-card-thread", attr: { tabindex: "-1" } });
    if (resolved) card.addClass("tc-card-resolved");
    card.setAttr("data-tc-card-offset", String(thread.from));
    // Clicking the anchored span inline focuses this card, not a highlight card.
    if (anchor) card.setAttr("data-tc-card-anchor", String(anchor.from));
    const isCollapsed = this.collapsedCards.has(thread.from);
    if (isCollapsed) card.addClass("tc-card-collapsed");

    card.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.closest(".tc-card-toggle")) return;
      if (this.collapsedCards.has(thread.from)) {
        this.toggleCardCollapsed(thread.from);
        return;
      }
      if (target.closest(".tc-card-actions, .tc-reply, button, textarea, input"))
        return;
      if (hasSelectionIn(card)) return;
      // With an anchor, jump to the commented span rather than the chip.
      const from = anchor ? anchor.from : thread.from;
      this.host.revealOffset(file, from, thread.to - from, true);
    });

    const root = parsed.nodes[thread.rootIndex] as CommentNode;
    const onToggleResolved = (): void => {
      // Render-time source: a drifted doc makes the prefix edit fail closed.
      const edit = resolved
        ? reopenThread(source, parsed, thread)
        : resolveThread(source, parsed, thread, formatReplyDate(this.host.replyDateStyle()));
      if (edit) void this.host.applyEdits(file, [edit]);
    };
    this.renderThreadHeader(card, source, thread, threadNumber, root, resolved, onToggleResolved, () => {
      void (async () => {
        const confirmed = await this.confirmDestructiveAction(
          "Delete thread",
          anchor
            ? "Remove this entire comment thread from the note and unhighlight the text it points at."
            : "Remove this entire comment thread from the note.",
          "Delete thread",
        );
        if (!confirmed) return;
        // Render-time source, so a doc change while the dialog was open makes
        // rebaseEdits fail closed instead of matching whatever text moved here.
        const edits = [deleteThread(source, thread)];
        if (anchor) edits.unshift(removeHighlight(anchor));
        await this.host.applyEdits(file, edits);
      })();
    });

    if (anchor) {
      const quote = card.createDiv({ cls: "tc-thread-anchor" });
      this.renderTextInto(quote, anchor.text);
    }

    this.renderStatusRow(card, parsed, thread);
    this.renderMessages(card, file, parsed, thread, anchor);
    this.renderComposer(card, file, "Reply…", "Reply", this.replyDrafts, thread.from, (text) =>
      replyEdits(
        this.currentSource,
        thread,
        parsed,
        text,
        this.host.localAuthorName(),
        this.host.replyDateStyle(),
      ),
    );
  }

  /**
   * "Resolved <stamp>" and "Acknowledged by <name> <stamp>" badges. Nothing is
   * rendered for a thread carrying neither flag.
   */
  private renderStatusRow(card: HTMLElement, parsed: ParseResult, thread: Thread): void {
    const status = threadStatus(parsed, thread);
    if (status.resolved === null && status.acknowledged === null) return;
    const row = card.createDiv({ cls: "tc-thread-status" });
    if (status.resolved !== null && thread.changeIndex === null) {
      const badge = row.createSpan({ cls: "tc-status-badge tc-status-resolved" });
      setIcon(badge.createSpan({ cls: "tc-status-icon" }), "check-circle");
      badge.appendText(`Resolved ${status.resolved}`);
    }
    if (status.acknowledged !== null) {
      const badge = row.createSpan({ cls: "tc-status-badge tc-status-acknowledged" });
      setIcon(badge.createSpan({ cls: "tc-status-icon" }), "eye");
      const who = status.acknowledgedBy ? ` by ${status.acknowledgedBy}` : "";
      badge.appendText(`Acknowledged${who} ${status.acknowledged}`);
    }
  }

  /**
   * The thread's messages, each with a delete button. Deleting the last one
   * also unhighlights `highlightAnchor`; a change anchor is never touched.
   */
  private renderMessages(
    card: HTMLElement,
    file: TFile,
    parsed: ParseResult,
    thread: Thread,
    highlightAnchor: HighlightNode | null,
  ): void {
    const messages = card.createDiv({ cls: "tc-messages" });
    const ids: number[] = [thread.rootIndex, ...thread.replyIndexes];
    for (const idx of ids) {
      const c = parsed.nodes[idx] as CommentNode;
      const resolved = this.resolveAuthor(c.metaAuthor, c.authorName);
      const msg = messages.createDiv({
        cls: `tc-message tc-message-${resolved.named !== null ? "named" : "you"}`,
      });
      if (resolved.named !== null) {
        msg.setAttr("data-author-hue", String(authorHueIndex(resolved.named)));
      }
      const meta = msg.createDiv({ cls: "tc-message-meta" });
      meta.createSpan({
        cls: "tc-message-author",
        text: resolved.label,
      });
      if (c.metaDate !== null) {
        meta.createSpan({ cls: "tc-message-date", text: c.metaDate });
      }
      this.iconButton(meta, "trash-2", "Delete message", () => {
        void (async () => {
          const unhighlight = highlightAnchor !== null && thread.replyIndexes.length === 0;
          const confirmed = await this.confirmDestructiveAction(
            "Delete message",
            unhighlight
              ? "Remove this comment from the note and unhighlight the text it points at."
              : "Remove this comment message from the note.",
            "Delete",
          );
          if (!confirmed) return;
          // Dropping the last message would leave the anchor as an orphan
          // highlight card, so it goes with it.
          const edits = unhighlight
            ? [removeHighlight(highlightAnchor), deleteCommentNode(c)]
            : [deleteCommentNode(c)];
          await this.host.applyEdits(file, edits);
        })();
      }, "", "Delete this one message; the rest of the thread stays. Deleting the last message of a thread that points at highlighted text also removes the highlight marks (the text stays).");

      const body = msg.createDiv({ cls: "tc-message-body" });
      this.renderTextInto(body, c.text);
    }
  }

  private renderComposer(
    parent: HTMLElement,
    file: TFile,
    placeholder: string,
    submitText: string,
    drafts: Map<number, string>,
    key: number,
    buildEdits: (text: string) => SourceEdit[],
  ): HTMLElement {
    const box = parent.createDiv({ cls: "tc-reply" });
    const ta = box.createEl("textarea", {
      cls: "tc-reply-input",
      attr: { placeholder, rows: "2" },
    });
    ta.value = drafts.get(key) ?? "";
    ta.addEventListener("input", () => {
      drafts.set(key, ta.value);
    });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        void submit();
      }
    });
    const submit = async (): Promise<void> => {
      const text = ta.value.trim();
      if (!text) return;
      const validationError = validateReplyText(text);
      if (validationError) {
        new Notice(validationError);
        return;
      }
      drafts.delete(key);
      await this.host.applyEdits(file, buildEdits(text));
    };
    const actions = box.createDiv({ cls: "tc-reply-actions" });
    const submitBtn = actions.createEl("button", { cls: "tc-btn-primary", text: submitText });
    submitBtn.setAttr("aria-label", `${submitText}: add your text to the note as a dated comment, signed with your name when one is set in the plugin settings (Ctrl/Cmd-Enter).${submitText === "Reply" ? " A reply reopens a resolved thread." : ""}`);
    submitBtn.addEventListener("click", () => void submit());
    return box;
  }

  /**
   * A suggestion card. With `thread` (a thread anchored on the change) the
   * card also carries the thread's messages and a reply box; resolving the
   * change keeps the thread in the note, marked resolved (the record).
   */
  private renderSuggestionCard(
    list: HTMLElement,
    file: TFile,
    source: string,
    parsed: ParseResult,
    n: ChangeNode,
    thread: Thread | null,
    threadNumber: number,
    box: ApprovalBox | null,
  ): void {
    const card = list.createDiv({ cls: "tc-card tc-card-suggestion", attr: { tabindex: "-1" } });
    card.setAttr("data-tc-card-offset", String(n.from));
    // Clicking the thread's chip inline focuses this card.
    if (thread) card.setAttr("data-tc-card-anchor", String(thread.from));
    card.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.closest(".tc-reply, button, textarea, input")) return;
      if (hasSelectionIn(card)) return;
      if (thread) this.host.revealOffset(file, n.from, thread.to - n.from, true);
      else this.host.revealOffset(file, n.from, n.to - n.from);
    });

    const header = card.createDiv({ cls: "tc-card-header" });
    this.renderLineRef(header, source, n.from, "Suggestion", thread ? `#${threadNumber}` : undefined);
    const actions = header.createDiv({ cls: "tc-card-actions" });
    const resolve = async (action: "accept" | "reject"): Promise<void> => {
      // The anchored thread stays as the record, marked resolved; nothing is
      // deleted, so nothing to confirm. Focus moves to the next card.
      this.focusNextCardAfter(card);
      await this.host.applyEdits(
        file,
        resolveChange(source, parsed, n, action, formatReplyDate(this.host.replyDateStyle())),
      );
    };
    // Comment (when offered) sits LEFT of Accept/Reject: the two decision
    // buttons keep the same spot on every card, whether or not Comment shows,
    // so a reflex click never lands on the wrong one (John, 2026-10-20).
    let commentBox: HTMLElement | null = null;
    const openCommentBox = (): HTMLElement =>
      this.renderComposer(card, file, "Comment…", "Comment", this.commentDrafts, n.from, (text) => [
        appendComment(source, n, text, this.host.localAuthorName(), this.host.replyDateStyle()),
      ]);
    if (!thread) {
      this.iconButton(
        actions,
        "message-square-plus",
        "Comment",
        () => {
          if (commentBox) {
            commentBox.remove();
            commentBox = null;
            this.commentDrafts.delete(n.from);
          } else {
            this.commentDrafts.set(n.from, "");
            commentBox = openCommentBox();
            commentBox.querySelector("textarea")?.focus();
          }
        },
        "tc-icon-neutral",
        "Open a box to write a comment on this suggestion. Once added, it stays with the suggestion as the record, even after you accept or reject it.",
      );
    }
    const decide = actions.createDiv({ cls: "tc-card-decide" });
    this.iconButton(decide, "check", "Accept", () => void resolve("accept"), "tc-icon-accept",
      "Accept this suggestion: apply the change to the text. A comment attached to it stays in the note, marked resolved. This never approves the whole note.");
    this.iconButton(decide, "x", "Reject", () => void resolve("reject"), "tc-icon-reject",
      "Reject this suggestion: keep the original text. A comment attached to it stays in the note, marked resolved.");

    this.renderMetaRow(card, card, n.metaAuthor, null, n.metaDate, "tc-card-meta");
    this.renderDiff(card, n);

    // On an approved note whose text is unchanged since approval: accept and
    // re-stamp the approval in one write (review panel v2, section 3). Plain
    // Accept stays as it is and leaves the note changed since approval.
    if (box?.acceptKeep) {
      const keepRow = card.createDiv({ cls: "tc-accept-keep-row" });
      const keep = keepRow.createEl("button", { cls: "tc-btn-small tc-btn-accept-keep", text: "Accept and keep approved" });
      keep.setAttr("aria-label", "Accept this suggestion and keep the note approved: applies the change and re-stamps your approval with the new text's fingerprint (otc_approved_via: accept-keep), in one write. Plain Accept leaves the note changed since approval.");
      keep.addEventListener("click", (e) => {
        e.stopPropagation();
        this.focusNextCardAfter(card);
        const edits = resolveChange(source, parsed, n, "accept", formatReplyDate(this.host.replyDateStyle()));
        void this.host.acceptKeepApproved(file, edits);
      });
    }

    if (thread) {
      this.renderStatusRow(card, parsed, thread);
      this.renderMessages(card, file, parsed, thread, null);
      this.renderComposer(card, file, "Reply…", "Reply", this.replyDrafts, thread.from, (text) =>
        replyEdits(
          this.currentSource,
          thread,
          parsed,
          text,
          this.host.localAuthorName(),
          this.host.replyDateStyle(),
        ),
      );
    } else if (this.commentDrafts.has(n.from)) {
      commentBox = openCommentBox();
    }
  }

  private renderDiff(card: HTMLElement, n: ChangeNode): void {
    const diff = card.createDiv({ cls: "tc-diff" });
    if (n.kind === "addition") {
      diff.createSpan({ cls: "tc-diff-label", text: "Insert" });
      this.renderTextInto(diff.createDiv({ cls: "tc-diff-added" }), n.text);
      return;
    }
    if (n.kind === "deletion") {
      diff.createSpan({ cls: "tc-diff-label", text: "Delete" });
      this.renderTextInto(diff.createDiv({ cls: "tc-diff-removed" }), n.text);
      return;
    }
    diff.createSpan({ cls: "tc-diff-label", text: "Replace" });
    const removed = diff.createDiv({ cls: "tc-diff-removed" });
    const arrow = diff.createDiv({ cls: "tc-diff-arrow" });
    arrow.setText("→");
    const added = diff.createDiv({ cls: "tc-diff-added" });
    if (this.host.highlightChangedChars()) {
      const { oldRuns, newRuns } = diffChars(n.oldText, n.newText);
      this.renderDiffRuns(removed, oldRuns);
      this.renderDiffRuns(added, newRuns);
    } else {
      this.renderTextInto(removed, n.oldText);
      this.renderTextInto(added, n.newText);
    }
  }

  private renderHighlightCard(
    list: HTMLElement,
    file: TFile,
    source: string,
    n: HighlightNode,
    resolved: boolean,
  ): void {
    const card = list.createDiv({ cls: "tc-card tc-card-highlight", attr: { tabindex: "-1" } });
    if (resolved) card.addClass("tc-card-resolved");
    card.setAttr("data-tc-card-offset", String(n.from));
    const isCollapsed = this.collapsedCards.has(n.from);
    if (isCollapsed) card.addClass("tc-card-collapsed");

    card.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.closest(".tc-card-toggle")) return;
      if (this.collapsedCards.has(n.from)) {
        this.toggleCardCollapsed(n.from);
        return;
      }
      if (target.closest("button")) return;
      if (hasSelectionIn(card)) return;
      this.host.revealOffset(file, n.from, n.to - n.from);
    });

    const header = card.createDiv({ cls: "tc-card-header" });
    let line = 1;
    for (let i = 0; i < n.from && i < source.length; i++) {
      if (source.charCodeAt(i) === 10) line++;
    }
    header.createDiv({ cls: "tc-line-ref", text: `Highlight · line ${line}` });
    const actions = header.createDiv({ cls: "tc-card-actions" });
    if (resolved) {
      this.iconButton(actions, "rotate-ccw", "Reopen highlight", () => {
        const edit = reopenHighlight(source, n);
        if (edit) void this.host.applyEdits(file, [edit]);
      }, "tc-icon-neutral", "Put this highlight back in the pending list (clears your resolved flag).");
    } else {
      this.iconButton(actions, "check-circle", "Mark resolved", () => {
        const edit = resolveHighlight(source, n, formatReplyDate(this.host.replyDateStyle()));
        if (edit) void this.host.applyEdits(file, [edit]);
      }, "tc-icon-accept", "Keep the highlight in the note but drop it from the pending list (adds your resolved flag with today's date).");
    }
    this.iconButton(actions, "eraser", "Remove highlight", () => {
      void this.host.applyEdits(file, [removeHighlight(n)]);
    }, "", "Delete the highlight marks; the highlighted text stays.");
    const toggle = header.createEl("button", {
      cls: "clickable-icon tc-card-toggle tc-icon-btn",
      attr: { "aria-label": "Fold or unfold this highlight card" },
    });
    setIcon(toggle, isCollapsed ? "chevron-right" : "chevron-down");
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleCardCollapsed(n.from);
    });

    const previewText = n.text.split(/\r?\n/, 1)[0].trim();
    const preview = card.createDiv({ cls: "tc-card-preview" });
    preview.setText(previewText || "(empty)");

    const body = card.createDiv({ cls: "tc-card-body" });
    if (resolved) {
      const row = body.createDiv({ cls: "tc-thread-status" });
      const badge = row.createSpan({ cls: "tc-status-badge tc-status-resolved" });
      setIcon(badge.createSpan({ cls: "tc-status-icon" }), "check-circle");
      badge.appendText(`Resolved ${n.metaAttrs.resolved ?? ""}`.trim());
    }
    this.renderMetaRow(body, card, n.metaAuthor, null, n.metaDate, "tc-card-meta");
    const diff = body.createDiv({ cls: "tc-diff" });
    const diffBody = diff.createDiv({ cls: "tc-diff-highlight" });
    this.renderTextInto(diffBody, n.text);
  }

  /**
   * Every button carries a rollover that says what it does (John, 2026-10-25:
   * "Every button should have a rollover state that gives more info about
   * what it does"). Obsidian shows `aria-label` as the hover tooltip, so the
   * tip goes there; `label` is the short name for assistive tech when no tip.
   */
  private iconButton(
    parent: HTMLElement,
    icon: string,
    label: string,
    onClick: () => void,
    cls = "",
    tip?: string,
  ): HTMLButtonElement {
    const btn = parent.createEl("button", {
      cls: `clickable-icon tc-icon-btn ${cls}`.trim(),
      attr: { "aria-label": tip ?? label, "data-tooltip-position": "top" },
    });
    setIcon(btn, icon);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    return btn;
  }

  /** One label order on every card: TYPE · line N · #id. */
  private renderLineRef(
    parent: HTMLElement,
    source: string,
    offset: number,
    type: string,
    id?: string,
  ): void {
    let line = 1;
    for (let i = 0; i < offset && i < source.length; i++) {
      if (source.charCodeAt(i) === 10) line++;
    }
    const text = id ? `${type} · line ${line} · ${id}` : `${type} · line ${line}`;
    parent.createDiv({ cls: "tc-line-ref", text });
  }

  private renderThreadHeader(
    card: HTMLElement,
    source: string,
    thread: Thread,
    threadNumber: number,
    root: CommentNode,
    resolved: boolean,
    onToggleResolved: () => void,
    onDelete: () => void,
  ): void {
    const header = card.createDiv({ cls: "tc-thread-header" });

    let line = 1;
    for (let i = 0; i < thread.from && i < source.length; i++) {
      if (source.charCodeAt(i) === 10) line++;
    }
    header.createDiv({ cls: "tc-line-ref", text: `Comment · line ${line} · #${threadNumber}` });

    const replyCount = thread.replyIndexes.length;
    if (replyCount > 0) {
      header.createSpan({
        cls: "tc-thread-reply-count",
        text: `${replyCount} ${replyCount === 1 ? "reply" : "replies"}`,
      });
    }

    const actions = header.createDiv({ cls: "tc-card-actions" });
    if (resolved) {
      this.iconButton(actions, "rotate-ccw", "Reopen thread", onToggleResolved, "tc-icon-neutral",
        "Put this thread back in the pending list (clears your resolved flag; an agent's acknowledged flag stays).");
    } else {
      this.iconButton(actions, "check-circle", "Mark resolved", onToggleResolved, "tc-icon-accept",
        "Keep the thread in the note as the record but drop it from the pending list (adds resolved=<date> to its first comment). A reply reopens it.");
    }
    this.iconButton(actions, "trash-2", "Delete thread", onDelete, "",
      "Delete every message in this thread. If it points at highlighted text, the highlight marks go and the text stays. To keep it as a record, use Mark resolved instead.");

    const toggle = header.createEl("button", {
      cls: "clickable-icon tc-card-toggle tc-thread-toggle tc-icon-btn",
      attr: { "aria-label": "Fold or unfold this thread" },
    });
    const isCollapsed = this.collapsedCards.has(thread.from);
    setIcon(toggle, isCollapsed ? "chevron-right" : "chevron-down");
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleCardCollapsed(thread.from);
    });

    const previewText = root.text.split(/\r?\n/, 1)[0].trim();
    const preview = card.createDiv({ cls: "tc-thread-preview" });
    preview.setText(previewText || "(empty)");
  }

  private toggleCardCollapsed(offset: number): void {
    const willCollapse = !this.collapsedCards.has(offset);
    if (willCollapse) this.collapsedCards.add(offset);
    else this.collapsedCards.delete(offset);
    const card = this.contentEl.querySelector<HTMLElement>(
      `[data-tc-card-offset="${offset}"]`,
    );
    if (!card) return;
    card.toggleClass("tc-card-collapsed", willCollapse);
    const toggle = card.querySelector<HTMLElement>(".tc-card-toggle");
    if (toggle) setIcon(toggle, willCollapse ? "chevron-right" : "chevron-down");
  }

  /**
   * Resolve the display author for a node per the precedence chain
   * (§5.2): metaAuthor → legacy authorName (comments only) → localAuthorName
   * setting → "You". Returns the resolved label plus the underlying named
   * author (null when it falls through to the "You" sentinel) so callers can
   * decide whether to apply a hue.
   */
  private resolveAuthor(
    metaAuthor: string | null,
    legacyAuthorName: string | null,
  ): { label: string; named: string | null } {
    const local = this.host.localAuthorName().trim();
    const named = metaAuthor ?? legacyAuthorName ?? (local !== "" ? local : null);
    return { label: named ?? "You", named };
  }

  /**
   * Render an author/date meta row onto a card or message. `named` drives the
   * hue; when both the resolved name and date are absent the row is omitted.
   * `target` receives `data-author-hue` for the color border/tint.
   */
  private renderMetaRow(
    parent: HTMLElement,
    target: HTMLElement,
    metaAuthor: string | null,
    legacyAuthorName: string | null,
    metaDate: string | null,
    cls: string,
  ): void {
    const { label, named } = this.resolveAuthor(metaAuthor, legacyAuthorName);
    if (named !== null) target.setAttr("data-author-hue", String(authorHueIndex(named)));
    // Hide the row entirely only when there is neither a real author nor a date.
    if (named === null && metaDate === null) return;
    const row = parent.createDiv({ cls });
    row.createSpan({ cls: "tc-meta-author", text: label });
    if (metaDate !== null) row.createSpan({ cls: "tc-meta-date", text: metaDate });
  }

  private renderTextInto(el: HTMLElement, text: string): void {
    el.setText(text);
  }

  private renderDiffRuns(el: HTMLElement, runs: DiffRun[]): void {
    for (const run of runs) {
      if (run.changed) el.createSpan({ cls: "tc-diff-changed", text: run.text });
      else el.appendText(run.text);
    }
  }

  /** `always` ignores the confirmBeforeDelete setting: bulk actions always ask. */
  private confirmDestructiveAction(
    title: string,
    message: string,
    confirmText: string,
    always = false,
  ): Promise<boolean> {
    if (!always && !this.host.confirmBeforeDelete()) return Promise.resolve(true);
    return confirmAction(this.app, title, message, confirmText);
  }
}

/** A yes/no modal; resolves false when dismissed. */
export function confirmAction(
  app: App,
  title: string,
  message: string,
  confirmText: string,
): Promise<boolean> {
  return new Promise((resolve) => {
    new ConfirmActionModal(app, title, message, confirmText, resolve).open();
  });
}

class ConfirmActionModal extends Modal {
  private didResolve = false;

  constructor(
    app: App,
    private readonly title: string,
    private readonly message: string,
    private readonly confirmText: string,
    private readonly resolve: (confirmed: boolean) => void,
  ) {
    super(app);
  }

  onOpen(): void {
    const { contentEl } = this;
    contentEl.empty();
    this.titleEl.setText(this.title);
    contentEl.createEl("p", { text: this.message });

    const buttons = contentEl.createDiv({ cls: "tc-confirm-buttons" });
    const cancel = buttons.createEl("button", { text: "Cancel", attr: { "aria-label": "Close without changing anything" } });
    cancel.addEventListener("click", () => {
      this.finish(false);
    });

    const confirm = buttons.createEl("button", {
      cls: "mod-warning",
      text: this.confirmText,
      attr: { "aria-label": `${this.confirmText}: go ahead and change the note. Ctrl/Cmd-Z undoes it while the note is open in an editor.` },
    });
    confirm.addEventListener("click", () => {
      this.finish(true);
    });
  }

  onClose(): void {
    this.contentEl.empty();
    if (!this.didResolve) this.resolve(false);
  }

  private finish(confirmed: boolean): void {
    this.didResolve = true;
    this.resolve(confirmed);
    this.close();
  }
}

/** True when the user just selected text inside `card` (so a click shouldn't jump away). */
function hasSelectionIn(card: HTMLElement): boolean {
  const sel = card.win.getSelection();
  return !!sel && !sel.isCollapsed && card.contains(sel.anchorNode);
}
