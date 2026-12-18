---
type: design
status: proposed
date: 2026-12-11
by: trackchg-architect-ho4 (session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0)
---

# Review panel v2: the decisions of record

## Start here

This is the one place that says what review panel v2 is, as John decided it on 2026-12-11. The pieces were spread over the approved mocks, the council's findings and the decision log; this file gathers every decision with his words, so the build has one source and a reader a month from now has one page to read. Each decision below is his; this page gathering them waits for his read (status proposed until he approves it in the panel). It is what the build implements. Where it and the mocks disagree, this file wins (it carries the council's changes, which came after the mocks).

Terms:

- **Review panel**: the right-sidebar view in Obsidian where John reads and decides the CriticMarkup marks in one note (`src/panel/view.ts`).
- **Mark**: a CriticMarkup span in the note: a suggestion (`{++…++}`, `{--…--}`, `{~~old~>new~~}`), a comment (`{>>…<<}`), or a highlight (`{==…==}`).
- **Open work**: pending suggestions and comment threads not resolved. Highlights are never open work.
- **Approval box**: the box at the top of the panel showing whether the note is approved and holding the Approve button and the tracked-mode switch.
- **Tracked mode**: the per-note rule that agents may not edit the text directly; every agent change must arrive as a suggestion. Stored as `otc_mode: tracked`.
- **The switch**: "Agents track changes when editing", the panel's control for tracked mode.
- **Show switches**: "Resolved comments (n)" and "Highlights (n)", which choose what the panel lists. They never change the note's marks.
- **Approval fingerprint**: the hash of the note's text with every pending suggestion rejected, comments removed, highlights unwrapped, and the frontmatter left out (`baseText` and `textHash` in `src/approval.ts`).
- **otc format 2**: the frontmatter keys both plugins share, all prefixed `otc_` ([[dev-docs/design/otc-format-2|otc format 2]]).
- **Agent tool**: the Claude Code plugin `obsidian-track-changes-agent` (`~/dev/claude-plugin-obsidian-track-changes-agent`), which agents use to write marks and read approval.
- **Council**: four read-only Opus reviewers who went over the approved mocks before the build ([[dev-docs/design/review-panel-v2-council|council findings]]).

## 1. The decisions, with his words

All in chat in trackchg-architect-ho3's tab on 2026-12-11, recorded in [[dev-docs/decisions|decisions.md]] and [[dev-docs/watch|watch.md]].

1. **Approve is on every note.** "I should be able to hit 'approve' even if agents don't request approval" (14:19). Approve appears whether or not `review: whole` is set.
2. **Approving turns tracked mode on.** "agents sohuld use \"track changes\" toggle. should automaticlaly come one when document approval toggle is on." (about 14:12). The tracked-mode card's default-off checkbox is replaced by this: Approve writes `otc_mode: tracked` in the same write as the approval.
3. **The switch's label** is "Agents track changes when editing" (his "agents track-changes when editing", 14:21, mocks commit 73938de).
4. **The Show switches are always shown, even at (0).** "the show/hide highlights should always be shown, even when there are no highlights." (14:21). Each has an eye icon ("there should be a show/hide indicator (eye maybe)?", about 14:05).
5. **The mocks are approved.** "approved." (14:25), on [the v2 mocks](https://susanbones.flicker-duckbill.ts.net:8849/obsidian-track-changes/2026-12-11-review-panel-v2/index.html) (`dev-docs/design/mocks/2026-12-11-review-panel-v2/`, 73938de). The mock page's open questions take its proposals: Approve stays greyed while work is open; Withdraw leaves the switch as it is; the note-name pill is dropped; Remove comments moves into a "⋯" menu (the council's answer).
6. **"Accept and keep approved"** is offered on an approved note: "1 yes" (after the council).
7. **"See what changed"**, a diff against the approved version, is built in this release: "2 sure".
8. **Show switches: a vault default, overridden per note.** "4.ok. per vault for now", then "actually - 4 should be per document.", then "default are per-vault." The vault default is a plugin setting; a note's own choice is `otc_show`, written only when it differs from the default.
9. **Every key is namespaced `otc_`, flat.** "Everything for this plugin should be namespaced." and "is there nesting in frontmatter? Is there an official spec? If not, then flat. otc_ is better (shorter)". Key map: [[dev-docs/design/otc-format-2|otc format 2]], section 2.
10. **The two plugins pair.** "yes. do that. and crosslink the readmes. and add screen-captures to the readmes that show what it does and how to use it." Separate packages, one format version, shared fixtures, paired releases (otc format 2, sections 3 to 6).

## 2. The panel, top to bottom

1. **Approval box** (always first; no file-name pill). A 3 px left bar shows the state: none (not approved), purple (review requested), green (approved, unchanged), orange (changed since approval). Icons from Obsidian's bundled set through `setIcon`.
   - **Status line**: "Not approved", "Review requested · Read the whole note, then approve", "Approved <date with year, time>, by <who> · unchanged", "Approved … · N suggestions waiting; the approval holds until you accept one", or "Changed since approval · approved <date> by <who>; the text differs now".
   - **One button row, fixed positions.** Left: Approve, or "Approve again" when the text changed since approval, and empty when approved and unchanged. Right: "Withdraw approval", a quiet link, only when approved. "See what changed" sits beside Approve again.
   - **Approve greyed with its reason** while work is open: `aria-disabled`, not the `disabled` attribute, so the tooltip stays; a click still shows the reason; the reason is visible text under the button, naming what blocks ("Resolve 1 comment; decide 1 suggestion. Highlights don't block."), and tapping it jumps to the first blocking card.
   - **The switch** "Agents track changes when editing": Obsidian's `ToggleComponent`, label at normal contrast when off, the whole row the tap target (at least 44 px on touch), lock or lock-open icon. On a note with `otc_mode: ignore` a static line replaces it, and the panel never overwrites `ignore`. An unknown value is shown read-only.
2. **Counts line**: "Open: 1 comment · 1 suggestion · 1 highlight", highlights marked as not blocking; dropped when nothing is open, where "Nothing open in this note." is said once.
3. **Bulk row**: Accept all, Reject all, and a "⋯" `Menu` holding "Remove comments" (warning item, confirmed).
4. **Show in this panel**: the two Show switches with eyes and counts, always shown. Hiding resolved comments never hides highlights. Directly under them, when anything is hidden, one dashed line: "Hidden: 2 resolved · 2 highlights" with a Show button that turns both on.
5. **Cards**: comment, suggestion and highlight told apart by left-bar colour and one label order (TYPE · line N · #id); the Resolved chip neutral grey; Accept and Reject keep their fixed column at the right edge. Resolved comments, when shown, come after the open cards under their own heading.

## 3. What each action writes

| Action | Writes (one `vault.process` each, editor saved first) |
|---|---|
| Approve | Recounts open work and refuses if any; hashes; writes `otc_approved_by`, `otc_approved_at`, `otc_approved_via`, `otc_approved_hash`, `otc_approved_sha` (the parent commit when known, else omitted), and `otc_mode: tracked`; removes `review` (any value, as the agent tool and the earlier plugin do; watchbill sets only `whole`). All in the same write, so nothing typed between the count and the write is approved unseen. |
| Approve again | As Approve. |
| Withdraw approval | Removes the `otc_approved_*` keys (and version 1's `approved_*`; `status` is never touched: it is its owner's, see otc format 2 section 4); leaves `otc_mode` as it is; never leaves an empty `---` block; an Undo notice for a few seconds. |
| The switch on / off | Writes `otc_mode: tracked` / removes `otc_mode`. Never touches `ignore`. |
| Accept and keep approved | Offered on a suggestion card of an approved note whose text is unchanged since approval (states C and D). In one write: accepts the suggestion and re-stamps the approval with the new fingerprint, `otc_approved_at` now and `otc_approved_via: accept-keep`. Plain Accept on such a note is unchanged and leaves the note "changed since approval". Reject keeps the approval as it is. |
| A Show switch | Writes `otc_show` on the note only when the note's choice differs from the vault default; removes it when it matches again. |

After Approve, focus moves to Withdraw and an `aria-live` region reads the new state; after Accept or Reject, focus moves to the next card. The panel refreshes on `metadataCache.on("changed")` (Properties edits) and when settings change.

## 4. See what changed

The diff shows the note's current base text against the base text at approval, as a read-only view beside the panel (added and removed lines, word-level inside a changed line).

> [!question] AMBIGUITY · approved-text-source
> The diff needs the approved text, and the note keeps only its fingerprint. Readings: (a) `git show <otc_approved_sha>:<path>` where the vault is a git repository, desktop only; (b) the plugin keeps a snapshot of the base text at each Approve in its own folder (`.obsidian/plugins/track-changes/approved/`, newest few per note), which works on the iPad and wherever plugin data syncs, at the cost of state outside the note, which this plugin has avoided; (c) both, snapshot first, git as the fallback. Recommended: (c), snapshot first, since most of John's vaults are not git repositories and "See what changed" must work on the iPad; the snapshot is a cache, never the record (the record stays the fingerprint in the note), so losing it only makes the button say "the approved text is not on this device". To be settled on a card before the diff is built.

## 5. Out of this release

- **A seen-hash when tracking is switched on** (tracked-mode proposal 7(a)): not decided. Approving now turns tracking on, so the approval fingerprint already covers the common case; a seen-hash for "tracked, not approved" waits for a card of its own.
- **The history strip** (jtr.12's plugin half): queued after this release.
