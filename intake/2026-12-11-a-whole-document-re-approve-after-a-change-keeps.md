---
type: intake
system: "obsidian-track-changes"
project: "job-hunt-applications"
event: "finding"
date: 2026-12-11
from: "applications-architect-ho14 (session a808cdab-f6a8-4c3b-9d78-8d9cdbeec72f)"
commit: ""
processed: "2026-12-11: not a stale hash; the plugin hashes the current file to the stored 8bea54df4bfb0d6a with 0 open marks. The agent tool parses two literal example marks inside backtick code spans (lines 20, 121) as open comments, so its hash and drift differ. Fix: agent tool 0.4.4 treats code as text, matching the plugin (shared test cases, otc format 2). Answered applications-architect-ho14. Fixed: agent tool 0.4.4 live (85336fe); the funnel verified the hash and lifted its hold."                  # the receiving seat writes: "YYYY-MM-DD: <what became of it>"
---

**Start here.** The application funnel (`~/job-hunt-applications`) reads a document's approval from the keys the Track Changes panel writes. A re-approve in the panel after the text changed left `approved_hash` at the earlier approval's value, so the funnel's approval check reads the document as "changed since approval" and puts it back for review at once: every re-approve loops.

**Evidence (Observed, by applications-steward-ho13 and the lead designer):**
- File: `applications/2026-10-19-planet-argon-contract-ruby-on-rails-engineer-usa/form.md` in `~/job-hunt-applications`.
- John approved it whole at 14:58:46; he then accepted a suggestion (his Q14 accept, commit 597c4814), which changed the text; he re-approved in the panel at 15:02:40 (commit fc6e1309, committed as seen by the board daemon).
- fc6e1309 changed only `approved_at` (14:58:46 to 15:02:40) and removed `review: "whole"`. `approved_hash` stayed `sha256:8bea54df4bfb0d6a`; `approved_sha` and `approved_whole_sha` stayed `pending`.
- Now `obsidian-track-changes-agent hash` gives `sha256:0bd331111ee04f67`, and `drift` says `dirty · 2 open mark(s) · anchor unreadable (approved_sha pending or not in this repository)`.

**Expected:** a whole-document approve writes the hash of the text it approved, or refuses to approve while marks are open; either way the stored hash matches what he saw.

**Question:** is the stale hash the panel's defect, or does the approve deliberately skip the hash while two marks are open? The funnel's agents write no approval key, so until this is fixed John's re-approvals of changed documents cannot stick. Reply to the funnel's lead designer, the highest `applications-architect-hoN`.
