---
_human_verdict: agent working
title: "Where to test panel v2 on a tablet: Mel or the VM"
type: decision
kind: decision
attention_weight: quick
asks:
system: obsidian-track-changes
question: "Before the Track Changes panel v2 release, test it on your iPad Mel by hand, or only in the VM's iPad-size emulation?"
options: ["VM emulation only (smoke-mobile)", "Mel by hand (ipad-checklist)", "Both"]
recommendation: VM emulation only (smoke-mobile)
unblocks: "the panel v2 fork release's last test gate"
asked_by: trackchg-architect-ho5
asked_at: "2026-12-17T17:41:03-0500"
asked_via: board
status: answered
applied_at:
applied_how:
undo:
source: relay
recorded_where: relayed by trackchg-architect-ho4, heard by session 64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c
relayed_by: trackchg-architect-ho4
spawned:
subject:
subject_fingerprint:
presented_hash:
human_note: "said in trackchg-architect-ho4's tab, 2026-12-17; read as: test on Mel"
human_words: mel is online
snooze_until:
previous_verdict: Mel by hand (ipad-checklist)
moved_at: "2026-12-17T17:43:10-0500"
moved_by: trackchg-architect-ho5
working_by: trackchg-architect-ho5
waiting_on:
revisit_when:
revisit_of:
revisits:
review_marks:
---
# Where to test panel v2 on a tablet: Mel or the VM

> [!todo] Your move · obsidian-track-changes · trackchg-architect-ho5
> Nothing for you: trackchg-architect-ho5 is working on it now.
> Talk to [the agent that wrote this](http://kamaji:5465/herdr-jump#64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c) · [the seat that holds it now](http://kamaji:5465/herdr-owner#64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c)

## The question

Before the Track Changes panel v2 release, test it on your iPad Mel by hand, or only in the VM's iPad-size emulation?

- **Problem:** panel v2 (the new review panel) ships to the iPad too, and touch, the iOS selection menu and the sidebar drawers can only be judged on a real tablet or an emulation of one.
- **Proposal:** the last test gate before the fork release runs on the smallest surface that covers it.
- **From:** trackchg-architect-ho4's question to John on 2026-12-11 (his reply that day: "ipad is 2TB"), carried in [[dev-docs/runs/2026-12-17-handoff-ho5/briefs/architect|ho5's brief]], item 3.

## Why this is being asked

**Start here.** Review panel v2 and otc format 2 are built and verified on the desktop (branch `build/panel-v2`). Before the fork release, one check on a tablet-sized screen remains. Mel was offline when ho4 last looked, so the choice was between Mel and the VM.

**Terms.**
- **Mel**: John's 2 TB iPad, reachable from Kamaji through the ios-device-kamaji MCP.
- **VM emulation**: `scripts/vm-test.sh smoke-mobile`, desktop Obsidian with `app.emulateMobile(true)` at iPad sizes, plan in `test/fixtures/vm-mobile-smoke.json`.
- **iPad checklist**: `dev-docs/testing/ipad-checklist.md`, the by-hand checks on the real iPad.

## Design impact

No design change: this picks a test surface, not a behaviour.

**Binds:** trackchg-architect-ho5 · **Your part:** none beyond the answer · **Does not change:** the release order (watchbill 0.10.104 first).

## Unknowns

- (none)

## Options and consequences

- **VM emulation only (smoke-mobile)** (fallback): automated, no use of John's device; misses real touch and the iOS selection menu.
- **Mel by hand (ipad-checklist)** (recommended once Mel is online): the real engine and touch, driven through the MCP; agent taps on John's iPad, so Obsidian only, never another app.
- **Both** (viable): most coverage, most time.

## Recommendation

**Mel, now that it is online.** It is the real surface, and the MCP drives it without John's hands.

## History

- 2026-12-11 (ho4 asked Mel or the VM); John, chat in trackchg-architect-ho4's tab (time in ho4's transcript): "ipad is 2TB". Mel was offline then.
- 2026-12-17, chat in trackchg-architect-ho4's tab, relayed verbatim by ho4: "mel is online".

## Links

- [[dev-docs/design/review-panel-v2|Review panel v2, decisions of record]]
- [[dev-docs/testing/ipad-checklist|iPad checklist]]

## The human's words

> mel is online

(relayed by trackchg-architect-ho4, ~2026-12-17T17:42:33-0500, recorded by 64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c)

## Talk to the agent

- [Focus the agent that asked](http://kamaji:5465/herdr-jump#64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c)
- [Focus its workspace](http://kamaji:5465/herdr-workspace#label=obsidian%20track%20changes)

## Card log

One line per edit: when, who (name, role, session), what. Written by the `watchbill decide` verbs and `watchbill decisions` sweeps; an agent that edits the card by hand adds its own line the same way.

- 2026-12-17T17:41:10-0500 · trackchg-architect-ho5 (lead-designer, session 64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c) · created the card [lane: agents drafting]
- 2026-12-17T17:42:33-0500 · trackchg-architect-ho5 (lead-designer, session 64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c) · recorded the human's relayed answer: Mel by hand (ipad-checklist) [lane: Mel by hand (ipad-checklist)]
- 2026-12-17T17:43:10-0500 · trackchg-architect-ho5 (lead-designer, session 64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c) · moved Mel by hand (ipad-checklist) → agent working (by trackchg-architect-ho5) (held in agent editing from Mel by hand (ipad-checklist), then agent working) [lane: agent working]

## John's comments

Type under the last *John* heading, or answer in chat; drag the card to **revise** when you want the agent to act on what you wrote.

### John
