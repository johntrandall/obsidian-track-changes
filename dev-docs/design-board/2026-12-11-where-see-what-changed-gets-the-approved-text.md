---
_human_verdict: new decisions
title: Where See what changed gets the approved text
type: decision
kind: decision
attention_weight: quick
asks:
system: obsidian-track-changes
question: "Keep a snapshot of the approved text in the plugin's own folder at each Approve, with git as the fallback, so See what changed works on the iPad?"
options: ["snapshot then git", "git only", "snapshot only"]
recommendation: snapshot then git
unblocks: the See what changed diff in the review panel v2 release
asked_by: trackchg-architect-ho4
asked_at: "2026-12-11T16:20:27-0500"
asked_via: chat
status: open
applied_at:
applied_how:
undo:
source:
recorded_where:
relayed_by:
spawned:
subject: dev-docs/design/review-panel-v2.md
subject_fingerprint: "sha256:d74a16133d60aca0"
presented_hash:
human_note:
human_words:
snooze_until:
previous_verdict:
moved_at: "2026-12-11T16:21:13-0500"
moved_by: trackchg-architect-ho4
working_by:
waiting_on:
revisit_when:
revisit_of:
revisits:
review_marks:
---
# Where See what changed gets the approved text

> [!todo] Your move · obsidian-track-changes · trackchg-architect-ho4
> You are looking at a decision from trackchg-architect-ho4. **Your move:** drag it to **yes, show me** to accept the recommendation (snapshot then git) and see the design change as Track Changes suggestions first, or to **yes, just do it** to accept it and let trackchg-architect-ho4 write it plainly and execute at once; or to **no**, **revise proposal**, **revise card**, **later**, **after POC**, **after MVP**, **talk**, or **snoozed**; or answer in chat. **Then:** trackchg-architect-ho4 acts on your answer.
> Talk to [the agent that wrote this](http://susanbones:5465/herdr-jump#d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · [the seat that holds it now](http://susanbones:5465/herdr-owner#d3976a38-af3f-4b64-a90a-f4f65bb1f3a0)

## The question

Keep a snapshot of the approved text in the plugin's own folder at each Approve, with git as the fallback, so See what changed works on the iPad?

- **Problem:** you asked for "See what changed" in this release, but a note keeps only a fingerprint of the text you approved, not the text, so there is nothing to compare against; most of your vaults are not git repositories, and the iPad cannot run git.
- **Proposal:** at each Approve, the plugin saves the approved text in its own plugin folder (a cache, newest few per note); See what changed reads it first and falls back to git on a desktop vault that is a repository.
- **From:** your "2 sure" (chat in trackchg-architect-ho3's tab, 2026-12-11, after the council) to building See what changed now; the gap is the AMBIGUITY in [[dev-docs/design/review-panel-v2|review panel v2, section 4]].

## Why this is being asked

**Start here.** Review panel v2 adds a "See what changed" button to a note whose text changed after you approved it: it shows the difference between the text now and the text you approved. To show that, the plugin needs the approved text from somewhere. This card picks where. The rest of the panel v2 build goes ahead without it; only the diff waits.

**Terms.**
- **Approval fingerprint**: the hash Approve writes into the note (`otc_approved_hash`); it proves whether the text changed, but cannot show how.
- **Snapshot**: a copy of the approved text (marks resolved as at approval) saved by the plugin at Approve time.
- **Plugin folder**: `.obsidian/plugins/track-changes/` in each vault, where the plugin keeps its settings; it syncs wherever your sync carries plugin data.
- **otc_approved_sha**: the git commit the note was at when approved, when the vault is a git repository.

## Design impact

[[dev-docs/design/review-panel-v2|Review panel v2]] section 4 holds this as an open AMBIGUITY; on a yes it reads: snapshot first, git second, and otherwise the button says "the approved text is not on this device". The project rule "no sidecar state" (CLAUDE.md) gets one exception: the snapshot is a cache, never the record; the record stays the fingerprint in the note.

**Binds:** the lead designer (the build) · **Your part:** nothing new · **Does not change:** the note's frontmatter, the fingerprint, or how approval is checked; notes approved before this release have no snapshot (git or nothing for them).

## Unknowns

- (none: a fact the decision depends on that nobody has checked is added with `watchbill decide --unknown CARD WHAT --test TEXT --cheap|--expensive --why TEXT`; a cheap test is run before the card reaches the human and filled with `decide --result CARD U1 TEXT --mark Verified|Observed|Inferred`; an expensive one is put to him first, why in the line)

## Options and consequences

- **snapshot then git** (recommended): works on the iPad and in vaults without git; on a git vault, old approvals still diff. Cost: a few kilobytes per approved note in the plugin folder, pruned to the newest few. Undo: delete the folder.
- **git only** (viable): no state outside the note, but the button works only on a desktop vault that is a git repository with the approval committed; on the iPad and most of your vaults it never works.
- **snapshot only** (fallback): simpler, but approvals made before this release, and on a device whose plugin data did not sync, can never be diffed even where git has the text.

## Recommendation

**snapshot then git.** Moderate: the facts favour it (the iPad and non-git vaults), but it bends the no-sidecar rule, which is your preference to weigh. On a yes I build it into the panel v2 release and close the AMBIGUITY.

## History

John, 2026-12-11, chat in trackchg-architect-ho3's tab, verbatim: "2 sure" (to building See what changed in this release; the council's change 6). Found while writing the decisions of record (trackchg-architect-ho4).

## Links

- [[dev-docs/design/review-panel-v2|review-panel-v2]]: the decisions of record; section 4 is this question.
- [[dev-docs/design/review-panel-v2-council|review-panel-v2-council]]: the council finding that proposed See what changed (change 6).
- [[dev-docs/design/otc-format-2|otc-format-2]]: the frontmatter keys, including otc_approved_sha.

## The human's words

## Talk to the agent

- [Focus the agent that asked](http://susanbones:5465/herdr-jump#d3976a38-af3f-4b64-a90a-f4f65bb1f3a0)
- [Focus its workspace](http://susanbones:5465/herdr-workspace#label=obsidian%20track%20changes)

## Card log

One line per edit: when, who (name, role, session), what. Written by the `watchbill decide` verbs and `watchbill decisions` sweeps; an agent that edits the card by hand adds its own line the same way.

- 2026-12-11T16:20:31-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · created the card [lane: agents drafting]
- 2026-12-11T16:21:13-0500 · trackchg-architect-ho4 (lead-designer, session d3976a38-af3f-4b64-a90a-f4f65bb1f3a0) · moved agents drafting → new decisions [lane: new decisions]

## John's comments

Type under the last *John* heading, or answer in chat; drag the card to **revise** when you want the agent to act on what you wrote.

### John
