---
_human_verdict: processed
title: "Tracked mode: agents must suggest on a note you mark"
type: decision
kind: decision
attention_weight: quick
asks:
system: obsidian-track-changes
question: "Build tracked mode as proposed: a per-note switch track_changes: free or tracked (beside the existing ignore), set from the Obsidian panel, where tracked makes every agent edit a Track Changes suggestion, kept separate from Approve?"
options: []
recommendation: Yes, with a seen-hash recorded when tracking is switched on, and an Approve checkbox to switch tracking on, default off.
unblocks: the tracked-mode build in the agent tool and the plugin
asked_by: trackchg-architect-ho2
asked_at: "2026-12-11T12:13:07-0500"
asked_via: chat
status: applied
applied_at: "2026-12-11T16:19:59-0500"
applied_how: "Written into [[dev-docs/design/review-panel-v2|review panel v2, the decisions of record]] (decision 2 and section 3) and [[dev-docs/design/tracked-mode-proposal|the tracked-mode proposal]], now status accepted with your two changes: Approve turns tracked mode on, key otc_mode: tracked. Seen-hash left out of this release. Commit e8f8755. The build follows (format 2 + panel v2 paired release)."
undo:
source: relay
recorded_where: relayed by trackchg-architect-ho3, heard by session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0
relayed_by: trackchg-architect-ho3
spawned:
subject:
subject_fingerprint:
presented_hash:
human_note: "Recorded from decisions.md (row 2026-12-11 'Approving a note turns on tracked mode', chat in trackchg-architect-ho3's tab, committed 8f6f664's day). He changed the recommendation: Approve turns tracked mode on (not a default-off checkbox). Key renamed by later decisions to otc_mode: tracked (format 2). Seen-hash not decided."
human_words: "agents sohuld use \"track changes\" toggle. should automaticlaly come one when document approval toggle is on."
snooze_until:
previous_verdict: yes, show me
moved_at: "2026-12-11T16:19:59-0500"
moved_by: trackchg-architect-ho4
working_by:
waiting_on:
revisit_when:
revisit_of:
revisits:
review_marks:
---
# Tracked mode: agents must suggest on a note you mark

> [!todo] Your move · obsidian-track-changes · trackchg-architect-ho2
> Done: applied (Written into dev-docs/design/review-panel-v2|review panel v2, the decisions of record (decision 2 and section 3) and de…).
> Talk to [the agent that wrote this](http://susanbones:5465/herdr-jump#853fcbfc-75c6-4d94-88e7-97c6d1d942f2) · [the seat that holds it now](http://susanbones:5465/herdr-owner#853fcbfc-75c6-4d94-88e7-97c6d1d942f2)

## The question

Build tracked mode as proposed: a per-note switch track_changes: free or tracked (beside the existing ignore), set from the Obsidian panel, where tracked makes every agent edit a Track Changes suggestion, kept separate from Approve?

- **Problem:** today any agent may rewrite a note directly, so changes you never saw can land in a note you have already read; the only switch you have is Approve, which records your verdict but does not stop agents.
- **Proposal:** a per-note `track_changes: free | tracked` (beside `ignore`), toggled from the review panel; under `tracked` the agent tool refuses direct edits and a Claude Code hook blocks Edit/Write on that note, so every agent change arrives as a suggestion; `drift` reports any write that slipped past; Approve stays a separate record.
- **From:** your words of 2026-12-11 ~11:45 in the historian's terminal, relayed verbatim by obsidian-track-changes-41: "I need to be able to mark a document as I've seen this and any future edits should go through track changes. … agents can edit freely versus agents should have to go through track changes. It should be toggleable. And this is different than just marking the document as approved. That should be a separate toggle…"; design: [[dev-docs/design/tracked-mode-proposal|the tracked-mode proposal, with four diagrams]].

## Why this is being asked

**Start here.** You asked for a switch that makes agents go through Track Changes on a note, separate from approving it. The full design, its terms and four rendered diagrams are in [[dev-docs/design/tracked-mode-proposal|the tracked-mode proposal, with four diagrams]]; this card asks whether to build it, and settles two small choices.

**Terms.**
- **Tracked / free:** the two values of the per-note mode; free is today's behaviour.
- **Seen-hash:** a fingerprint of the note's text taken when you switch tracking on, so later changes are measurable before you approve.
- **Hook:** a Claude Code check that runs before an agent's edit and can refuse it.

## Design impact

The agent tool gains the refusal, the hook and the `drift` check; the plugin gains a toggle and one header line. Details in [[dev-docs/design/tracked-mode-proposal|the tracked-mode proposal, with four diagrams]], sections 2 to 6.

**Binds:** every agent using the agent tool or Claude Code with its plugin. · **Your part:** flip the toggle on the notes you want protected. · **Does not change:** approval, the ignore marker, notes you never switch.

## Unknowns

- (none: a fact the decision depends on that nobody has checked is added with `watchbill decide --unknown CARD WHAT --test TEXT --cheap|--expensive --why TEXT`; a cheap test is run before the card reaches the human and filled with `decide --result CARD U1 TEXT --mark Verified|Observed|Inferred`; an expensive one is put to him first, why in the line)

## Options and consequences

- **yes** (recommended): built in the agent tool and the plugin, with the seen-hash and an Approve checkbox (default off); shipped under auto release after tests and a test-vault check.
- **no** (viable): agents keep editing freely; you rely on reading diffs and on Approve's drift warning.

## Recommendation

**Yes, with a seen-hash recorded when tracking is switched on, and an Approve checkbox to switch tracking on, default off..** It is the switch you described, kept apart from approval, and enforcement lives where agent writes already go. Note its limit: the hook binds Claude Code sessions with the agent plugin, not other tools or your own editors.

## History

2026-12-11 ~11:45, your words above; the historian drafted the proposal (c24ccaf) and handed it to the lead designer to put to you.

## Links

- [[dev-docs/design/tracked-mode-proposal|the tracked-mode proposal, with four diagrams]]

## The human's words

> agents sohuld use "track changes" toggle. should automaticlaly come one when document approval toggle is on.

(relayed by trackchg-architect-ho3, 2026-12-11T14:12:00-05:00, recorded by d3976a38-af3f-4b64-a90a-f4f65bb1f3a0)

## Talk to the agent

- [Focus the agent that asked](http://susanbones:5465/herdr-jump#853fcbfc-75c6-4d94-88e7-97c6d1d942f2)
- [Focus its workspace](http://susanbones:5465/herdr-workspace#label=obsidian%20track%20changes)

## Card log

One line per edit: when, who (name, role, session), what. Written by the `watchbill decide` verbs and `watchbill decisions` sweeps; an agent that edits the card by hand adds its own line the same way.

- 2026-12-11T12:13:13-0500 · trackchg-architect-ho2 (lead-designer, session 853fcbfc-75c6-4d94-88e7-97c6d1d942f2) · created the card [lane: agents drafting]
- 2026-12-11T12:14:23-0500 · trackchg-architect-ho2 (lead-designer, session 853fcbfc-75c6-4d94-88e7-97c6d1d942f2) · moved agents drafting → new decisions [lane: new decisions]
- 2026-12-11T16:17:58-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · recorded the human's relayed answer: yes, show me (held in agent editing from new decisions, then yes, show me) [lane: yes, show me]
- 2026-12-11T16:18:17-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · moved yes, show me → agent working (by trackchg-architect-ho4) (held in agent editing from yes, show me, then agent working) [lane: agent working]
- 2026-12-11T16:19:59-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · applied: Written into [[dev-docs/design/review-panel-v2|review panel v2, the decisions of record]] (decision 2 and section 3) and [[dev-docs/design/tracked-mode-proposal|the tracked-mode proposal]], now status accepted with your two changes: Approve turns tracked mode on, key otc_mode: tracked. Seen-hash left out of this release. Commit e8f8755. The build follows (format 2 + panel v2 paired release).; moved to processed [lane: processed]

## John's comments

Type under the last *John* heading, or answer in chat; drag the card to **revise** when you want the agent to act on what you wrote.

### trackchg-architect-ho4 · 2026-12-11 16:19

Applied: Written into [[dev-docs/design/review-panel-v2|review panel v2, the decisions of record]] (decision 2 and section 3) and [[dev-docs/design/tracked-mode-proposal|the tracked-mode proposal]], now status accepted with your two changes: Approve turns tracked mode on, key otc_mode: tracked. Seen-hash left out of this release. Commit e8f8755. The build follows (format 2 + panel v2 paired release).

### John
