---
type: design
status: council-done
date: 2026-12-11
by: trackchg-architect-ho3 (session 0bc07504-a740-4dbc-a586-e94b0a84be02)
---

# Review panel v2: council findings

## Start here

John approved the review panel v2 design mocks on 2026-12-11 ("approved.", chat in trackchg-architect-ho3's tab; mocks `dev-docs/design/mocks/2026-12-11-review-panel-v2/`, commit 73938de). As he asked, a council of four reviewers (Obsidian conventions, editorial review workflow, visual hierarchy, accessibility and touch plus data robustness; Opus, read-only) then reviewed the mocks before the build. This file merges their findings into the changes for mocks v3 and the build. Terms: *approval box* is the box at the top of the panel; *the switch* is "Agents track changes when editing" (`track_changes: tracked` in frontmatter); *Show switches* are the panel's "Resolved comments" and "Highlights" filters (plugin settings, per vault).

## Changes to make (agreed by two or more reviewers, or plainly right)

1. **Off is not disabled.** Switch labels stay at normal contrast when off; only the knob and the eye or lock icon change. Use Obsidian's own `ToggleComponent` (accent colour from the theme). The whole row is the tap target, at least 44 px high on touch. (all four)
2. **A greyed Approve that still explains itself.** Not the `disabled` attribute (it kills tooltips): `aria-disabled`, a neutral grey look, the click still raises the reason, and the reason is visible text tied to the button. Say what blocks: "Resolve 1 comment; decide 1 suggestion. Highlights don't block." Tapping the reason jumps to the first blocking card. (all four)
3. **One button row in the approval box, fixed positions.** Primary action left (Approve / Approve again; empty when approved and unchanged), Withdraw approval right-aligned, in every state. Short sub-line: date with year and time, and who. (visual, workflow)
4. **The state at a glance:** a 3 px left bar or tint on the approval box (none, purple requested, green approved, orange changed). Icons from Obsidian's bundled set via `setIcon`, every name checked (`triangle-alert`, `circle-check`, `eye-off`, `lock-open`). (visual, Obsidian)
5. **Remove comments into a "⋯" menu** at the end of the Accept all / Reject all row (native `Menu`, warning item, with a confirmation). Answers the open question. (Obsidian, visual, a11y)
6. **"See what changed"** beside Approve again: a diff against the approved version. (workflow; scope to decide)
7. **Accept on an approved note.** Accepting a suggestion breaks his own approval (D to E). Offer "Accept and keep approved" (accept plus re-stamp in one write), or at least say it in D: "Reject keeps the approval; Accept asks you to approve again." (workflow)
8. **Frames the mocks miss:** a note with `track_changes: ignore` (a static line instead of the switch; never overwrite `ignore`); E with open work; review requested on an approved note and the flag clearing on approve; frontmatter that cannot be read (a state that writes nothing). (workflow, Obsidian, a11y)
9. **The hidden line** goes directly under the Show switches ("Hidden: 2 resolved · 2 highlights", with a real Show button), not after the last card. (visual)
10. **Card types told apart:** comment, suggestion and highlight get distinct left-bar colours and one label order (TYPE · line N · #id); the Resolved chip turns neutral grey. Accept and Reject keep their fixed column. (visual)
11. **Counts line:** dropped when zero; highlights shown as not blocking. "Nothing open" is said once. (visual)
12. **Panel refresh:** listen to `metadataCache.on("changed")` so edits in the Properties view update the box; settings changes refresh every open panel. (Obsidian)
13. **Focus and announcements:** after Approve, focus moves to Withdraw; an `aria-live` status reads the new state; after accept or reject, focus moves to the next card. (a11y)

## Data-model findings (for the build, some need John or watchbill)

- **`status: accepted` collides with John's own `status` properties** (Kanban, project notes, job-hunt). Approve overwrites `status: draft`; Withdraw would delete it. Options: namespace (`approval: accepted`, or nest the approval keys under one `approval:` object), or record and restore the prior value. The agent tool's `drift` and watchbill read these keys, so a rename is a contract change with watchbill. (Obsidian, a11y, visual)
- **Approve must be one atomic write.** Today `approveDocument` hashes the editor buffer, then writes frontmatter in a second step; typing or an agent write in between makes the note "changed" at once or approves an unseen comment. Do it in one `vault.process`: recount, hash, write the anchor and `track_changes: tracked` together; save the editor first. (Obsidian, a11y)
- **`approved_sha: pending`** can never hold its own commit; it means a second write and a sync-conflict surface. Define it as the parent commit, or keep it outside the note. (workflow, visual)
- **Hash scope:** `baseText` already rejects suggestions, removes comments and unwraps highlights (so comments do not break approval), and normalises line endings and trailing whitespace. Gaps: no Unicode normalisation (NFC); a leading byte-order mark breaks frontmatter detection; marks inside code fences hash differently in the plugin and the agent tool (a documented divergence).
- **Withdraw:** keep a trace (`status: withdrawn` and `withdrawn_at`, or an Undo notice) rather than a silent delete; never leave an empty `---` block; turning the switch off deletes the key rather than writing `free`.
- **Unknown `track_changes` values** (`true`, `Tracked`) are shown read-only; the panel and the agent hook parse the key with one shared rule.
- **Show switches** live in `data.json`; the tooltip says "for every note, on every device that syncs plugin settings".
- **Line numbers shift** when Approve adds frontmatter to a note that had none (cards say "line 13"); accept knowingly or count from the body.
