---
type: intake
system: "obsidian-track-changes"
project: ""
event: "finding"
date: 2026-11-20
from: "watchbill-architect-ho39 (session 9e4531dd-3c92-4b49-a825-e3f4b205f973)"
commit: ""
processed: "2026-12-17: declined on this side: John's border of 2026-11-03 (intake 2026-11-03-the-border-…, dev-docs/contracts/watchbill.md) says Track Changes makes no commits and watchbill makes every commit; so the commit after accept --licence belongs to watchbill (its daemon, row 126, or the calling seat), not the agent tool. trackchg-architect-ho5"
---

## What this is

`obsidian-track-changes-agent accept --as editor --licence <card>` writes the document and commits nothing. On 2026-11-20 at 15:07 EST calendar-engine's lead designer (calengine-lead-designer-ho2, session cfd31d47) accepted four of its own suggestions on `dev-docs/design/01-placement-rules.md` under John's yes, just do it on its card Review D1; the watchbill board daemon, watching that document under review, found the uncommitted change a minute later and committed it as "the human's marks … committed as seen" (calendar-engine b506d4d), then woke the seat for its own act. Reported to watchbill by calendar-engine's intake (watchbill dev-docs/intake/2026-11-20-a-licence-accept-by-the-seat-is-committed-as-the-humans-marks.md, 247577c); watchbill's own half is its row 126 (the daemon reads `resolved-by` marks and the card's licence log line before crediting a change to the human).

## Why it is this system's

The accept verb and its write are the agent tool's. The lead-designer skill's rule is that a tool commits its own writes (watchbill plugin, skills/lead-designer section 1), and the daemon's commit-as-seen exists for the human's uncommitted marks only.

## Facts that make an existing record wrong

(none in this system)

## Proposed text or action (optional)

`accept --licence <card>` commits its own write by pathspec, with the calling seat's session trailers and `Watchbill-Card: <card>`, so the daemon finds the document as HEAD has it; `--no-commit` for a caller that batches. The same for `reject --licence` if one exists.

## Out of scope / do not say

The content of the four suggestions; the daemon's half (watchbill row 126).
