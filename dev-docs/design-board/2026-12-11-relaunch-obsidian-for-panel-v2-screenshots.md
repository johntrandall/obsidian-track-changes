---
_human_verdict: processed
title: Relaunch Obsidian for panel v2 screenshots
type: decision
kind: decision
attention_weight: quick
asks:
system: obsidian-track-changes
question: May the build relaunch Obsidian now to take the panel v2 test-vault screenshots, which also reopens your own vault windows (nothing written to them)?
options: []
recommendation: yes, relaunch it now
unblocks: the panel v2 screenshot pass, the last gate before the release
asked_by: trackchg-architect-ho4
asked_at: "2026-12-11T17:45:20-0500"
asked_via: chat
status: applied
applied_at: "2026-12-17T17:36:30-0500"
applied_how: "The panel v2 build lead took the screenshots in the throwaway test vault; they are committed on branch build/panel-v2 (6fe31aa). Its launch came before your yes, as I told you in chat on 2026-12-11. Design: [[dev-docs/design/review-panel-v2|review panel v2]]."
undo:
source: chat
recorded_where: chat, heard by session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0
relayed_by:
spawned:
subject:
subject_fingerprint:
presented_hash:
human_note: "His pick in the AskUserQuestion dialog in trackchg-architect-ho4's tab"
human_words: Yes, relaunch now (Recommended)
snooze_until:
previous_verdict: yes, just do it
moved_at: "2026-12-17T17:36:30-0500"
moved_by: trackchg-architect-ho4
working_by:
waiting_on:
revisit_when:
revisit_of:
revisits:
review_marks:
---
# Relaunch Obsidian for panel v2 screenshots

> [!todo] Your move · obsidian-track-changes · trackchg-architect-ho4
> Done: applied (The panel v2 build lead took the screenshots in the throwaway test vault; they are committed on branch build/panel-v2 (…).
> Talk to [the agent that wrote this](http://susanbones:5465/herdr-jump#d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · [the seat that holds it now](http://susanbones:5465/herdr-owner#d3976a38-af3f-4b64-a90a-f4f65bb1f3a0)

## The question

May the build relaunch Obsidian now to take the panel v2 test-vault screenshots, which also reopens your own vault windows (nothing written to them)?

- **Problem:** Obsidian is not running on this Mac, and the panel v2 build cannot take its screenshots without it; opening Obsidian reopens your own vault windows too.
- **Proposal:** the build opens Obsidian with the project's test-vault script, takes one panel screenshot per mock frame in the throwaway test vault, and closes only that test vault's window.

## Why this is being asked

**Start here.** The panel v2 build (the redesigned review panel you approved) is done in code and its tests pass. The last gate before release is a screenshot of each panel state in a throwaway test vault, compared by eye against the approved mocks. Obsidian is closed, perhaps on purpose, so the build stopped to ask.

**Terms.**
- **Test vault**: a scratch vault in /private/tmp, rebuilt from the repo's fixtures by `scripts/test-vault.sh`; never one of your vaults.
- **Your vault windows**: Obsidian reopens the windows it had open when it last quit; they are only opened, nothing is written.

## Design impact

No design change: an operational step of the build.

**Binds:** the panel v2 build lead · **Your part:** nothing beyond the answer; quit Obsidian again afterwards if you want it closed · **Does not change:** any of your notes.

## Unknowns

- (none: a fact the decision depends on that nobody has checked is added with `watchbill decide --unknown CARD WHAT --test TEXT --cheap|--expensive --why TEXT`; a cheap test is run before the card reaches the human and filled with `decide --result CARD U1 TEXT --mark Verified|Observed|Inferred`; an expensive one is put to him first, why in the line)

## Options and consequences

- **yes** (recommended): Obsidian opens with your vault windows and the test vault's; the screenshots are taken and the test vault's window closed. Undo: quit Obsidian.
- **no** (viable): the build waits until you next open Obsidian yourself; the release waits with it.

## Recommendation

**yes, relaunch it now.** Strong: nothing is written to your vaults and it unblocks the release; the only cost is windows appearing on your screen. On a yes the build relaunches it at once.

## History

2026-12-11, the panel v2 build lead's report: Obsidian not running; it proposed relaunching if no answer came, and the lead designer held it (silence is not a yes).

## Links

- [[dev-docs/design/review-panel-v2|review-panel-v2]]: the design whose screenshots these are.

## The human's words

> Yes, relaunch now (Recommended)

(in chat, ~2026-12-11T18:12:51-0500, recorded by d3976a38-af3f-4b64-a90a-f4f65bb1f3a0)

## Talk to the agent

- [Focus the agent that asked](http://susanbones:5465/herdr-jump#d3976a38-af3f-4b64-a90a-f4f65bb1f3a0)
- [Focus its workspace](http://susanbones:5465/herdr-workspace#label=obsidian%20track%20changes)

## Card log

One line per edit: when, who (name, role, session), what. Written by the `watchbill decide` verbs and `watchbill decisions` sweeps; an agent that edits the card by hand adds its own line the same way.

- 2026-12-11T17:45:26-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · created the card [lane: agents drafting]
- 2026-12-11T17:46:19-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · moved agents drafting → new decisions [lane: new decisions]
- 2026-12-11T18:12:51-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · recorded the human's chat answer: yes, just do it (held in agent editing from new decisions, then yes, just do it) [lane: yes, just do it]
- 2026-12-17T17:33:47-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · moved yes, just do it → agent working (by trackchg-architect-ho4) (held in agent editing from yes, just do it, then agent working) [lane: agent working]
- 2026-12-17T17:36:30-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · applied: The panel v2 build lead took the screenshots in the throwaway test vault; they are committed on branch build/panel-v2 (6fe31aa). Its launch came before your yes, as I told you in chat on 2026-12-11. Design: [[dev-docs/design/review-panel-v2|review panel v2]].; moved to processed [lane: processed]

## John's comments

Type under the last *John* heading, or answer in chat; drag the card to **revise** when you want the agent to act on what you wrote.

### trackchg-architect-ho4 · 2026-12-17 17:36

Applied: The panel v2 build lead took the screenshots in the throwaway test vault; they are committed on branch build/panel-v2 (6fe31aa). Its launch came before your yes, as I told you in chat on 2026-12-11. Design: [[dev-docs/design/review-panel-v2|review panel v2]].

### John
