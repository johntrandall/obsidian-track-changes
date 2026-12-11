// "See what changed" (review panel v2, section 4): a read-only view of the
// note's base text now against its base text at approval, line by line and
// word by word inside a changed line. It changes nothing.
//
// Where the approved text comes from is not decided (the panel v2 spec's
// AMBIGUITY approved-text-source: a snapshot in the plugin folder, git, or
// both; John's card). Every caller goes through one function,
// `ApprovalDiffHost.approvedTextFor`, which today returns null, and the view
// then says the approved text is not on this device.

import { ItemView, TFile, setIcon, type WorkspaceLeaf } from "obsidian";
import { baseText, displayStamp, readApprovalFrontmatter } from "../approval";
import { diffLines, summarizeDiff, type WordRun } from "../text-diff";

export const APPROVAL_DIFF_VIEW_TYPE = "tc-approval-diff";

export interface ApprovalDiffHost {
  /**
   * The note's text as it was approved (the whole note; its base text is
   * computed here), or null when this device does not have it. The one place
   * the source of the approved text will be decided.
   */
  approvedTextFor(file: TFile): Promise<string | null>;
  /** The note's text now (the live editor when open, else the vault). */
  currentTextOf(file: TFile): Promise<string>;
}

export const APPROVED_TEXT_MISSING = "The approved text is not on this device.";

export class ApprovalDiffView extends ItemView {
  private file: TFile | null = null;

  constructor(leaf: WorkspaceLeaf, private readonly host: ApprovalDiffHost) {
    super(leaf);
  }

  getViewType(): string {
    return APPROVAL_DIFF_VIEW_TYPE;
  }
  getDisplayText(): string {
    return this.file ? `Changed since approval: ${this.file.basename}` : "Changed since approval";
  }
  getIcon(): string {
    return "git-compare";
  }

  async setState(state: unknown, result: Parameters<ItemView["setState"]>[1]): Promise<void> {
    const path = (state as { path?: string } | null)?.path;
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    this.file = f instanceof TFile ? f : null;
    await super.setState(state, result);
    await this.render();
  }

  getState(): Record<string, unknown> {
    return { path: this.file?.path };
  }

  async onOpen(): Promise<void> {
    this.contentEl.addClass("tc-approval-diff");
    await this.render();
  }

  private async render(): Promise<void> {
    const el = this.contentEl;
    el.empty();
    const file = this.file;
    if (!file) {
      el.createEl("p", { cls: "tc-empty", text: "No note chosen." });
      return;
    }
    const now = await this.host.currentTextOf(file);
    const keys = readApprovalFrontmatter(now);
    const head = el.createDiv({ cls: "tc-diff-view-head" });
    head.createDiv({ cls: "tc-diff-view-title", text: `What changed in ${file.basename} since approval` });
    head.createDiv({
      cls: "tc-diff-view-sub",
      text: keys.approvedAt
        ? `Approved ${displayStamp(keys.approvedAt)}${keys.approvedBy ? `, by ${keys.approvedBy}` : ""}. Read-only; suggestions and comments are left out on both sides.`
        : "The note carries no approval.",
    });

    const approved = await this.host.approvedTextFor(file);
    if (approved === null) {
      const missing = el.createDiv({ cls: "tc-diff-view-missing" });
      setIcon(missing.createSpan({ cls: "tc-switch-icon" }), "file-question");
      missing.createSpan({ text: APPROVED_TEXT_MISSING });
      el.createEl("p", {
        cls: "tc-diff-view-sub",
        text: "The note keeps only a fingerprint of the approved text, which says that it changed but not how. Approve again records the text as it is now.",
      });
      return;
    }

    const lines = diffLines(baseText(approved), baseText(now));
    head.createDiv({ cls: "tc-diff-view-summary", text: summarizeDiff(lines) });
    const body = el.createDiv({ cls: "tc-diff-view-body" });
    for (const l of lines) {
      if (l.kind === "changed") {
        this.runs(body.createDiv({ cls: "tc-dv-line tc-dv-removed" }), "−", l.oldRuns ?? []);
        this.runs(body.createDiv({ cls: "tc-dv-line tc-dv-added" }), "+", l.newRuns ?? []);
      } else {
        const sign = l.kind === "added" ? "+" : l.kind === "removed" ? "−" : " ";
        const row = body.createDiv({ cls: `tc-dv-line tc-dv-${l.kind}` });
        row.createSpan({ cls: "tc-dv-sign", text: sign });
        row.createSpan({ text: l.text });
      }
    }
  }

  private runs(row: HTMLElement, sign: string, runs: WordRun[]): void {
    row.createSpan({ cls: "tc-dv-sign", text: sign });
    for (const r of runs) {
      if (r.kind === "same") row.appendText(r.text);
      else row.createSpan({ cls: `tc-dv-word-${r.kind}`, text: r.text });
    }
  }
}
