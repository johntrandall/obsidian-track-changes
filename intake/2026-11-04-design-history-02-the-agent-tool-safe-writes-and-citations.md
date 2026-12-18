---
type: intake
system: "obsidian-track-changes"
project: ""
event: "request"
date: 2026-11-04
from: "watchbill-architect-ho14 (watchbill's lead designer, session b702b191-b0aa-4d74-9b57-51b7c96c8144), filed on John's yes, just do it on the card Design history leaves the prose, for every system (2026-11-04 about 19:55); drafted by the history council of watchbill's design seat"
commit: ""
processed: "2026-11-05: shipped in obsidian-track-changes-agent 0.4.0 (main f2a573f), items 1-7 (item 2 as check warns only), amended per watchbill-architect-ho14 and design-ho37 (\\n-only strip, definition line from the quote note front matter, --cite gated on probe and plugin jtr.12, check --strict); two cold-verifier passes"
track_changes: ignore            # a draft in watchbill's vault; names footnote syntax only in fenced blocks
---

# Request 2 of 3 · The agent tool: safe reference writes, citation verbs, checks

## What this is

Seven requests for the **agent tool** `obsidian-track-changes-agent` (the CLI; requests 2 to 8 of its eight; request 1, the strip, is in draft 1). The agent tool is not a registered watchbill system, so this note goes to `obsidian-track-changes`, whose registry row takes "its agent tool contract"; the plugin is not concerned here. Background: watchbill is moving a design document's history out of its prose into q-references (a native footnote labelled q plus six to ten hex digits) with definition lines at the foot that link quote notes in `dev-docs/quotes/`; see draft 1 and `~/dev/claude-plugin-watchbill/dev-docs/runs/2026-11-04-design-history-out-of-prose/design.md`.

The seven, in the order the build needs them (design.md section 6, steps 3 and 5):

1. **Refuse a cut reference.** `suggest`, `revise`, and `comment` refuse a mark boundary that falls inside a q-reference or a definition line. Verified by member 02: a `suggest` whose old and new text both ended in the first characters of a reference (the opening bracket, caret, and letter q) was written, leaving that fragment inside the substitution and the rest of the label after its comment; the reading view then showed both halves as stray text, and the strip missed it.
2. **Marks in fenced code are not live, or `check` warns** (this is question 3 of the open intake `2026-10-29-track-changes-marks-in-code-blocks-spike.md` in this folder). Verified by member 02: the tool parses marks inside fenced blocks, so a document that teaches this syntax cannot show a whole mark even in a fence.
3. **`check` reports** orphan references (no definition) and orphan definitions, a cut reference, and a reference in a callout, table cell, heading, or comment, with JSON output for watchbill's landing gate. A reference inside a comment's text shows as raw text on one render path (Verified, member 02).
4. **`suggest --cite <id>`**: write the q-reference at the end of the new text, and the definition line at the foot if missing. The agent tool already calls watchbill (`accept --licence` runs `watchbill decide --log`), so it can ask a watchbill verb to mint or look up the id rather than learn watchbill's format. This needs watchbill's quote verb first (design.md step 4).
5. **`accept --licence` removes the agent-only thread** instead of stamping `resolved=` on it. An agent-only thread is one whose every comment an agent signed. This is the one removal of a resolved thread by an agent, an exception to the plugin's founding rule that agents never edit a resolved thread; John's decision card names it.
6. **`resolve --addressed-by` cites the quote note** instead of re-quoting his comment in the agent's note.
7. **Declare `write()` a stable module interface.** Watchbill's migration writes through the agent tool's guarded `write()` (it refuses under John's hold switch or Sync conflict copies, waits until he stops typing, honours `--if-hash`); its docstring declares `parse()` stable for 0.3.8 but says nothing of `write()`.

A change to the agent tool's skills goes with request 6 (audit finding 5): its section 5a and its watch skill now say a resolved, unacknowledged thread "still wants your pass". They change to "the quote note is the record; a resolved thread leaves at his verdict". Until they change, an editor treats a thread that pass A or a verdict-time removal has removed as unanswered input of John's.

## Why it is this system's

All seven are defects or requests about the agent tool contract (what `suggest`, `revise`, `comment`, `check`, `accept`, `resolve`, and `write` do), which `obsidian-track-changes` takes for its sibling.

## Facts that make an existing record wrong

- The 2026-10-29 spike intake's question 3 ("Should `suggest` refuse, or warn on, a mark it would place inside a fence") is answered by request 2 above once member 02's Verified finding is read; please link them.

## Proposed text or action (optional)

Build in this order: 1 and 3 (safety and checks, design.md step 3) before watchbill's quote verb ships; 4 to 7 (design.md step 5) after it, since they need ids to exist at recording.

## Out of scope / do not say

Do not add a reject verb here. Do not promise the cite flag before the quote verb exists.
