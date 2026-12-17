---
_human_verdict: yes, just do it
title: No Approve button on an ignored note
type: decision
kind: decision
attention_weight: quick
asks:
system: obsidian-track-changes
question: "On a note marked track_changes: ignore, should the review panel show no Approve button (ho4's default, as built)?"
options:
  - yes
  - no Approve on ignored notes
  - no
  - show Approve there too
recommendation: yes, no Approve on ignored notes
unblocks: nothing blocks; confirms what panel v2 ships
asked_by: trackchg-architect-ho5
asked_at: 2026-12-17T17:41:37-0500
asked_via: board
status: open
applied_at:
applied_how:
undo:
source:
recorded_where:
relayed_by:
spawned:
subject:
subject_fingerprint:
presented_hash:
human_note:
human_words:
snooze_until:
previous_verdict:
moved_at: 2026-12-17T17:44:30-0500
moved_by: trackchg-architect-ho5
working_by:
waiting_on:
revisit_when:
revisit_of:
revisits:
review_marks:
---
# No Approve button on an ignored note

> [!todo] Your move · obsidian-track-changes · trackchg-architect-ho5
> You are looking at a decision from trackchg-architect-ho5. **Your move:** drag it to **yes, show me** to accept the recommendation (yes, no Approve on ignored notes) and see the design change as Track Changes suggestions first, or to **yes, just do it** to accept it and let trackchg-architect-ho5 write it plainly and execute at once; or to **no**, **revise proposal**, **revise card**, **later**, **after POC**, **after MVP**, **talk**, or **snoozed**; or answer in chat. **Then:** trackchg-architect-ho5 acts on your answer.
> Talk to [the agent that wrote this](http://kamaji:5465/herdr-jump#64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c) · [the seat that holds it now](http://kamaji:5465/herdr-owner#64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c)

## The question

On a note marked track_changes: ignore, should the review panel show no Approve button (ho4's default, as built)?

- **Problem:** a note can opt out of Track Changes entirely; panel v2 has to decide whether Approve still appears there.
- **Proposal:** keep what is built: an ignored note's panel shows only its "ignored" line, with no Approve button and no tracked-mode switch.
- **From:** trackchg-architect-ho4's default, said to John in chat on 2026-12-11 with no answer yet; [[dev-docs/runs/2026-12-17-handoff-ho5/briefs/architect|ho5's brief]], item 4.

## Why this is being asked

**Start here.** You decided Approve is on every note, requested or not ([[dev-docs/design/review-panel-v2|review panel v2]], decision 1). One kind of note is the exception in the build: a note whose frontmatter says `track_changes: ignore` (or `otc_mode: ignore` in format 2). The plugin treats such a note as outside its reach: no counts, no cards, and every write that changes marks is refused. Approving would write the approval keys and turn tracked mode on, which contradicts "ignore". Nothing is blocked; this confirms the behaviour before release.

**Terms.**
- **Ignored note**: a note with `track_changes: ignore` or `otc_mode: ignore` in its frontmatter (watchbill's request, 2026-10-30).
- **Approve**: the panel button that records your approval of the whole note (`otc_approved_*` keys) and turns on `otc_mode: tracked`.
- **Tracked mode**: agents may change the note only by suggestions.

## Design impact

[[dev-docs/design/review-panel-v2|Review panel v2]] section 2 gains one sentence on a yes: "On an ignored note the approval box shows only the ignored line; Approve is not offered." On a no, the panel offers Approve there, and Approve must first remove `ignore` (so the note leaves the opt-out), a change to the build.

**Binds:** the plugin's review panel · **Your part:** nothing after a yes · **Does not change:** inline rendering, the authoring commands, or how a note becomes ignored or stops being ignored (edit its frontmatter).

## Unknowns

- (none)

## Options and consequences

- **yes, no Approve on ignored notes** (recommended): as built; one sentence in the design; undo is a small build change later.
- **no, show Approve there too** (viable): Approve on an ignored note removes `ignore` and approves in one write; a build change and a new test-vault screenshot before release.

## Recommendation

**yes, no Approve on ignored notes.** "Ignore" means the plugin keeps its hands off; to approve such a note you first remove the marker, which is one visible, deliberate edit.

## History

- 2026-12-11: ho4 built the ignored panel without Approve and told John in chat that this was its default; no answer.

## Links

- [[dev-docs/design/review-panel-v2|Review panel v2, decisions of record]]
- [[dev-docs/design/otc-format-2|otc format 2]] (the `otc_mode` key)

## The human's words

## Talk to the agent

- [Focus the agent that asked](http://kamaji:5465/herdr-jump#64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c)
- [Focus its workspace](http://kamaji:5465/herdr-workspace#label=obsidian%20track%20changes)

## Card log

One line per edit: when, who (name, role, session), what. Written by the `watchbill decide` verbs and `watchbill decisions` sweeps; an agent that edits the card by hand adds its own line the same way.

- 2026-12-17T17:41:44-0500 · trackchg-architect-ho5 (lead-designer, session 64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c) · created the card [lane: agents drafting]
- 2026-12-17T17:44:30-0500 · trackchg-architect-ho5 (lead-designer, session 64bfe01a-40cd-4a50-9a71-f7d2a5d3cc3c) · moved agents drafting → new decisions [lane: new decisions]

## John's comments

Type under the last *John* heading, or answer in chat; drag the card to **revise** when you want the agent to act on what you wrote.

### John
