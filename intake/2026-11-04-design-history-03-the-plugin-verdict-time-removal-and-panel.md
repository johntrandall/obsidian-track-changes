---
type: intake
system: "obsidian-track-changes"
project: ""
event: "request"
date: 2026-11-04
from: "watchbill-architect-ho14 (watchbill's lead designer, session b702b191-b0aa-4d74-9b57-51b7c96c8144), filed on John's yes, just do it on the card Design history leaves the prose, for every system (2026-11-04 about 19:55); drafted by the history council of watchbill's design seat"
commit: ""
processed: null                  # the receiving seat writes: "YYYY-MM-DD: <what became of it>"
track_changes: ignore            # a draft in watchbill's vault; names footnote syntax only in fenced blocks
---

# Request 3 of 3 · The plugin: history leaves at John's verdict, and a panel section

## What this is

Four requests for the **plugin** (requests 2 to 5 of its five; request 1, the strip, is in draft 1). None concerns the agent tool, except where noted. Background: watchbill is moving a design document's history out of its prose so that settled reasons are not left inline after John approves; see draft 1 and `~/dev/claude-plugin-watchbill/dev-docs/runs/2026-11-04-design-history-out-of-prose/design.md`. This changes a decision recorded in this system's own log, `dev-docs/decisions.md`: "2026-10-20 · DECIDED · Comments are the record. Accepting a suggestion keeps its thread, marked resolved; nothing is deleted and nothing asks". John's decision card replaces it; this note is filed only on his yes.

The four, in build order (design.md section 6, steps 8 and 11):

1. **`resolveChange` removes an agent-only thread at the verdict** (an accept or a reject), instead of stamping `resolved="<date>"` on its root, behind a setting or a frontmatter key that watchbill documents set. An agent-only thread is one whose every comment an agent signed. The board daemon reads the removal as John's change for a single abutting comment only (it accepts "removes agent suggestions (with the comment attached to each)", Verified by member 03); watchbill's daemon minting is changed to credit a thread of any number of comments removed with its suggestion (design.md step 4; audit finding 3). The daemon logs one line per settled mark in its commit body. The reason that left lands on watchbill's card and in the commit, so nothing is lost.
2. **A thread holding John's own comments leaves at his resolve only when each is minted**, that is, has a quote note: the plugin recomputes the content id of the comment and finds its quote note at HEAD. No tool writes a `quote=` attribute on his comment, so nothing edits his mark (audit finding 3; this takes the audit's way of recomputing the id, and the attribute is dropped). Otherwise today's `resolved=` stamp stays. Nothing of his leaves unminted.
3. **Approve warns, never blocks,** on resolved threads left inline in a document that opted in.
4. **A panel section, "reasons for this paragraph"**, plus a chip for a footnote inside mark text (weak; build last). For the paragraph under the cursor (in reading view, a click on a footnote number stands in for the cursor), list each footnote in it, its number, its definition, and the body of the note its definition links, read with `metadataCache.getFirstLinkpathDest` and `vault.cachedRead`. Keep it format-agnostic: the plugin learns nothing of q-ids or `dev-docs/quotes/`, as it reads `review: whole` without knowing watchbill. It must work on the iPad, which has no hover and, in Live Preview, no tap target on a footnote reference (Verified in the Obsidian bundle code by member 04). The panel prints mark text raw today (`renderTextInto` calls `el.setText`, line 1018 at f4103ba), so a footnote in mark text shows as raw footnote source text; a chip would quiet it.

## Why it is this system's

All four are requests about the review panel, the resolved/acknowledged flags, and the approval anchor, which this system takes.

## Facts that make an existing record wrong

- `dev-docs/decisions.md` line 6 and the code comment on `resolveChange` in `src/operations.ts` ("comments stay; nothing to confirm") describe the rule that John's card replaces. Do not edit them until he answers; this note reports it.
- Every claim about the plugin above comes from its source at f4103ba, not the installed build (members 03 and 04 did not open it in Obsidian).

## Proposed text or action (optional)

Build 1, 2, and 3 after watchbill's daemon minting ships (design.md step 4), because request 2 depends on notes existing; build 4 last, once John has read migrated documents.

## Out of scope / do not say

Do not make the panel learn q-ids. Do not tidy or renumber footnotes. Do not remove a thread of John's that has no quote note.
