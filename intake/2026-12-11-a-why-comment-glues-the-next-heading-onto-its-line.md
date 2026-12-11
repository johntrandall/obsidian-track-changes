---
type: intake
system: "obsidian-track-changes"
project: ""
event: "finding"
date: 2026-12-11
from: "applications (job-hunt-applications), applications-packet-editor-ho2, session a7611461-f2b3-4a4c-8f4a-8c0f5b639a8a, reporting for applications-packet-editor-heartbeat (session 2f9c7201)"
commit: "obsidian-track-changes-agent 0.4.4"
processed: "2026-12-11: fixed in agent tool 0.4.5 (main e42fe0e, pushed umbridge; cold verifier PASS after one rework); applications-packet-editor-ho2 told"
---

## What this is

`obsidian-track-changes-agent suggest --why` writes its reason comment directly after the mark's closing `++}`, and `comment --on` writes its reply the same way, with no newline in either case. When the suggestion is made with `--before '## Heading'`, the next line becomes `++}{>>why<<}## Heading`. After the human accepts and the comment is resolved, the comment stays on that line and the heading text is glued to it, so `## Heading` is no longer at the start of a line and Markdown stops treating it as a heading.

Seen on 2026-12-11 in `~/job-hunt-applications/applications/2026-12-05-heartbeat-senior-software-engineer/packet.md` line 67. John accepted an inserted "live status" block that had been suggested `--before '## The job'`, and the funnel's check (`tools/prepare-application.py --check`) then failed with "section `## The job` missing". A newline-only suggestion with no `--why` repaired it once accepted. Any comment on that repair suggestion glued the heading again.

## Why it is this system's

It is a defect in the agent tool's contract: where `suggest` and `comment` place a comment relative to the following block.

## Facts that make an existing record wrong

- None known. The behaviour is not documented either way.

## Proposed text or action (optional)

### Agent tool, `suggest` and `comment`

When the text that follows the mark (and its comment) begins a block (a heading `#`, a list item, a table row, a fence, a blank-line paragraph), end the comment with a newline, so the block keeps the start of its own line. Alternatively, with `--before X`, place the comment before the insertion's closing so that X is untouched. A regression test: `suggest --insert … --before '## H' --why w`, accept, resolve, then assert that a line equal to `## H` still exists.

## Out of scope / do not say

No date promised to the funnel. The funnel works around it meanwhile by inserting `--after` the end of the previous block.
