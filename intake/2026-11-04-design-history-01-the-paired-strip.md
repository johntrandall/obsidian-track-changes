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

# Request 1 of 3 · The paired strip: both base texts ignore the history trail

## What this is

A request that two halves ship together: the **plugin** (request 1 of its five) and the **agent tool** `obsidian-track-changes-agent` (request 1 of its eight; the CLI, not a registered system, so this note goes to `obsidian-track-changes`, whose row takes "its agent tool contract") must compute `approved_hash` over a base text that first removes every history q-reference and its definition line. Watchbill is moving the history of a design document (John's words, reasons, verdicts) out of its prose into small linked notes. A **q-reference** is a native Markdown footnote labelled q plus six to ten hex digits, placed after a sentence; a **definition line** at the document's foot, one per label, links to a **quote note** in `dev-docs/quotes/`. The full design, with the council that produced it, is at `~/dev/claude-plugin-watchbill/dev-docs/runs/2026-11-04-design-history-out-of-prose/design.md` and its `council/` folder; John's decision card is in `dev-docs/substantive/` of that repository.

Why both at once: a q-reference added to an approved document drifts its `approved_hash` (Verified on a probe by council member 03). With the strip in one half only, John's panel and the agent tool would disagree on drift (Verified by member 06: without a strip, the 16 files that gain references all drift). The two base-text functions must agree byte for byte, as `src/approval.ts` already says of the agent tool's `resolve_mark`.

## Why it is this system's

It changes the approval anchor (`approved_hash`, drift) that this system's row takes, in both the plugin and its agent tool contract.

## Facts that make an existing record wrong

- `src/approval.ts` (`baseText`) and the agent tool's `base_text` strip comments but not references; after this change a document with a q-reference reads as drifted.
- No design document in watchbill holds a q-reference today, so no stored hash changes when the strip ships first (Verified by grep, member 03).

## Proposed text or action (optional)

The expression (member 06's corrected form, Verified at 0 failures over all 30 watchbill design files; member 02's first form failed 5 of 30 because it spared a reference placed after inline code). It spares only a reference with a backtick on both sides:

```
(?m)^\[\^q[0-9a-f]{6,10}\]:.*\n?|(?<!`)\[\^q[0-9a-f]{6,10}\]|\[\^q[0-9a-f]{6,10}\](?!`)
```

1. **Agent tool request 1:** `base_text` applies the expression before hashing.
2. **Plugin request 1:** `baseText` in `src/approval.ts` applies the same expression, byte for byte. Member 06 read only the agent tool, and the expression's lookbehind is new to the plugin, so a JavaScript engine without lookbehind (possibly the iPad's) would reject the whole module (Inferred; audit finding 6). Write the plugin's strip without lookbehind: a replacer function that keeps a match as it is only when it is a lone reference with a backtick on both sides, and removes every other match (a definition line, or a reference not wrapped in backticks). Test it on the shared vectors in item 3; the agent tool may keep the lookbehind form if it produces the same bytes on them.
3. Share one set of test vectors between the two systems (a document with a reference, one with an inline-code reference, a definition line, an ordinary footnote such as a bare number or a name that must stay, a mark adjacent to a reference), so a change in one fails a test in the other.
4. Ship before anything else in the history change: watchbill's pass A (removing 1,253 resolved comments) and every new reference depend on it.

## Out of scope / do not say

Do not strip ordinary footnotes (a bare number or a name other than q plus hex). Do not promise a date; the history card is waiting on John.
