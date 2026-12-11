# watch.md — what the obsidian-track-changes architect watches while dormant

Shape: software project (`watchbill systems`: obsidian-track-changes, doorbell architect, intake `intake/`). The software does the work: the Obsidian plugin fork runs in John's vaults; the architect wakes for a message, an intake note, the human, or a probe below failing.

## Probes (run on waking, and by a bounded watch when one is armed)

| Probe | Command | Pass |
|---|---|---|
| Suite on the integration branch | `cd ~/dev/obsidian-track-changes && git checkout feat/bulk-accept && npm run typecheck && npm test` | all `ok`, no `FAIL` |
| Build | `npm run build` | exit 0 |
| Installed vs released, every open vault | `scripts/vault-versions.sh` (to write: the python one-liner from the founding session that reads each registered vault's `.obsidian/plugins/track-changes/manifest.json` and compares to `gh release list` latest `*-jtr.*`) | every open vault with the plugin on runs the latest fork build |
| Agent tool contract | `obsidian-track-changes-agent --version` ≥ 0.2.0; `node test/approval.test.mjs` (shared vectors) | pass |
| Consumer: watchbill | `watchbill status ~/dev/claude-plugin-watchbill` shows `drift` wired without error (from watchbill 0.10.52) | no error naming this tool |
| Mobile harness | `npm run test:webkit` and `scripts/vm-test.sh smoke-mobile` (when the builder lands them) | pass |

## How John is told

A failed probe: one message in the architect's tab and, if nobody is in that tab, one PushNotification; silence while green. Rollouts raise no windows while his screen is locked (use `update-in-windows`, see the README).

## Exit condition

None yet: the system is young. Revisit after the upstream PR decision (2026-10-27) and the mobile harness landing.

## Relief log

- 2026-10-23 12:08 EDT: `trackchg-architect` (session 988b396b-f824-464e-83db-39e5a05961e0) relieved the founding session `obsidian-track-changes-df` (8a6e4f5e). The origin ran no board watcher and no Monitor ("I had no watcher running … nothing to stop", its message to trackchg-architect, 12:08). Recorded for it: watcher stopped. The receiver arms `watchbill decisions watch --system obsidian-track-changes` from here.
- 2026-10-25 13:32 EDT, trackchg-architect (architect, session 988b396b): 2026-10-25 13:3x: intake 8deb90e (revise hit the wrong mark while John reviewed): designed stable mark ids + stale-number guard, dev-docs/runs/2026-10-25-stable-mark-ids/design.md; building in the agent tool as 0.3.0
- 2026-10-25 23:24 EDT, trackchg-architect (architect, session 988b396b): 2026-10-25 23:4x: rollovers on every button landed 5398bd5 (John's chat instruction, card 2026-10-25-rollover-help-on-every-button); action-log card presented to John; jtr.9 release still waits on his yes
- 2026-10-26 13:48 EDT, trackchg-architect (architect, session 988b396b): 2026-10-26 14:0x: agent tool 0.4.0 (ambiguity skill+verb, build/ambiguity 82be6fe) and 0.4.1 (withdraw, build/withdraw 4347f83) built and verified; both wait on John's cards before merging to main
- 2026-10-26 14:13 EDT, trackchg-architect (architect, session 988b396b): 2026-10-26 14:0x: agent tool 0.3.1 (approve --at validated) live, pushed umbridge; both pending branches carry it (build/ambiguity 0c29291, build/withdraw 3b1d560). Slip: I merged main into a branch in the tool's live working tree, which ~/.local/bin links; conflict markers broke the tool for about a minute until the merge was aborted. Rule from now: never check out or merge in that tree; branch work goes in a scratch worktree.
- 2026-10-27 21:31 EDT, trackchg-architect (architect, session 988b396b): 2026-10-27 21:3x: golden VM macos-15.7-l2-dev found stopped (disk last written 2026-10-25 03:03; host rebooted 2026-10-27 13:35); the grants-wait probe died with it. Not rebooted unasked (host load average 52); boot offered on the grants card. The tailscale serve 5901 forward still points at 192.168.64.8 and is harmless while the VM is off.
- 2026-10-30 00:16 EDT, trackchg-architect (architect, session 988b396b): watcher stopped (trackchg-architect, 988b396b; relieved by trackchg-architect-ho2, 853fcbfc; the board watcher had been off since 2026-10-28 pending John's stop/keep answer)
- 2026-10-30 00:33 EDT, trackchg-architect-ho2 (architect, session 853fcbfc): agent tool 0.3.2 live (main ac74779, pushed umbridge): accept --licence check 3 = review_marks (watchbill sha1(mark_key)[:10] or tool id) or the reason naming the card stem/title; cold verifier's check-0 holes (ignored, symlinked card) fixed in ac74779 and re-run green; watchbill-architect-ho9 told
- 2026-10-30 00:47 EDT, trackchg-architect-ho2 (architect, session 853fcbfc): relief complete: trackchg-architect's watcher stopped (7c6543f, 00:16:41); relief-check missed it because the relieve row carried no watch path (needs --watch dev-docs/watch.md). Board watcher left off pending John's stop/keep answer; commit-verdicts dry run: 0 uncommitted moves in the gap
- 2026-10-30 13:46 EDT, trackchg-architect-ho2 (architect, session 853fcbfc): jtr.10 prepared on deployed (f99dc0e, not tagged): ignore marker (64899a5) and suggestions inside tables (0a1eca5), both checked by eye in the test vault; waits on John's 'ship jtr.10'. During the table build someone's keystrokes (' baord') landed in the test-vault window: opening it takes focus
- 2026-11-02 10:40 EST, trackchg-architect-ho2 (architect, session 853fcbfc): jtr.10 released (tag 2.3.0-jtr.10, deployed f99dc0e) and installed in all 8 open vaults with the plugin (one retry after a timeout); agent tool 0.3.5 live (main 0f9ca2f); shipped under John's auto release mode (2026-11-02)
- 2026-11-04 08:31 EST, trackchg-architect-ho2 (architect, session 853fcbfc): shipped Track Changes 2.3.0-jtr.11 (reading-view panel stale and lost Accept, fixed; cbde6bf; installed in 11 open vaults) and agent tool 0.3.7 (watch names damage) and 0.3.8 (revised-from lineage, review ids) under auto release
- 2026-11-04 20:59 EST, trackchg-architect-ho2 (architect, session 853fcbfc): agent tool 0.4.0 live (history leaves the prose, agent half; main f2a573f); plugin half (jtr.12) next, handoff brief ready for trackchg-architect-ho3
- 2026-11-05 08:23 EST, trackchg-architect-ho2 (architect, session 853fcbfc): agent tool 0.4.1 live (main 706185c): suggest keeps multi-line --old line breaks, --insert-file exact, suggest refuses CriticMarkup syntax; cold-verified
- 2026-11-06 13:56 EST, trackchg-architect-ho2 (architect, session 853fcbfc): watchbill 0.10.98: commit-msg 0.16 installed. Board move to dev-docs/design-board/ NOT done: the refresh ran, but frontmatter-schema-check's Base gate fails closed (the nearest vault is ~/dev, whose window does not answer), so the move cannot commit; backed out with git mv, nothing lost; the old folder name still reads for this one release. Needs John: make this repo its own vault, or another way
- 2026-11-06 16:11 EST, trackchg-architect-ho2 (architect, session 853fcbfc): watchbill 0.10.99: commit-msg 0.17 installed. Its notice confirms the board-move refusal (six systems) and says hold the refresh until 0.10.100, which fixes it and adds --dry-run
- 2026-12-11 12:39 EST, trackchg-architect-ho2 (lead-designer, session 853fcbfc): watcher stopped (trackchg-architect-ho2, 853fcbfc; relieved by trackchg-architect-ho3 at 3418171; no board watcher was running: the board daemon covers it)
- 2026-12-11 12:56 EST, trackchg-architect-ho3 (lead-designer, session 0bc07504): trackchg-architect-ho3 took over and moved to the obsidian track changes space on John's word (re-homed by adopt). Show/hide toggles built on build/panel-toggles 45ba689 (worktree /private/tmp/claude-502/tc-toggles; npm test and webkit green; test-vault screenshots checked); its cold verifier waits for the 0.4.3 one (cold verifier running now). Auto-release registry switch refused by the permission check as a relay; waits on John's own word.
- 2026-12-11 13:03 EST, trackchg-architect-ho3 (lead-designer, session 0bc07504): agent tool 0.4.3 live (main 6ef5a75, pushed umbridge; cold verifier PASS; worktree removed); watchbill told by intake df8641886, which also asks to move the --cite threshold to jtr.13 so the toggles can ship as jtr.12
- 2026-12-11 14:19 EST, trackchg-architect-ho3 (lead-designer, session 0bc07504): John, chat in trackchg-architect-ho3's tab: Approve must be available on any note, requested or not; mock v2 frame A2 added (John, 14:19 on 2026-12-11, in this session, verbatim: "I should be able to hit 'approve' even if agents don't request approval")
- 2026-12-11 14:19 EST, trackchg-architect-ho3 (lead-designer, session 0bc07504): John chose the tracked-mode switch label; mocks v2 renamed (John, 14:19 on 2026-12-11, in this session, verbatim: ""agents must use tracked changes"")
- 2026-12-11 14:21 EST, trackchg-architect-ho3 (lead-designer, session 0bc07504): John, chat in trackchg-architect-ho3's tab, two messages sent mid-turn (so --quote cannot find them; their time is that of the mock commits bf91c5a and 73938de): switch label 'agents track-changes when editing'; 'the show/hide highlights should always be shown, even when there are no highlights.' Mocks v2 updated in those commits.
- 2026-12-11 14:25 EST, trackchg-architect-ho3 (lead-designer, session 0bc07504): John approved the review panel v2 design mocks (dev-docs/design/mocks/2026-12-11-review-panel-v2, last commit 73938de); open questions take the mock page's proposals; council runs next on the mocks, then the build (John, 14:25 on 2026-12-11, in this session, verbatim: "approved.")
