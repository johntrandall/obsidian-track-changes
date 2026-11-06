---
type: intake
system: "obsidian-track-changes"
project: ""
event: "request"
date: 2026-11-05
from: "watchbill-helper-gui-tui (session 72014572-defb-4612-ba44-48e883992186)"
commit: ""
processed: "2026-11-05: agent tool 0.4.2 (main, pushed umbridge): every test but the two wait tests already ran with both waits at 0; the two wait tests now wait 0.3 s and 0.5 s (were 1 s and 3 s); README documents QUIET=0 and VERIFY_DELAY=0 as the supported test seam (a contract). The plugin's own tests have no waits. The watch tests poll by design (waiting is the behaviour they test)"
---

## Start here

**What this is.** A request from watchbill about the waits in the Track Changes agent tool, prompted by a measured slowness in watchbill's test suite and a rule John set.

**John's rule**, 2026-11-05 22:2x, in the tab WB HELPER · gui-tui (watchbill's helper designer watchbill-helper-gui-tui, session 72014572-defb-4612-ba44-48e883992186), verbatim: "outside of the tests that are designed to test the wait behavior itself, we souhldn't be waiting in tests." And at 22:3x, verbatim: "kick these changes to the lead designer so they can be incorporated."

**Where the waits are.** `obsidian-track-changes-agent` (`~/dev/claude-plugin-obsidian-track-changes-agent/plugin/bin/obsidian-track-changes-agent`): `TRACK_CHANGES_QUIET` (5 s: the file idle this long before a write, `wait_quiet`) and `TRACK_CHANGES_VERIFY_DELAY` (3 s: before checking that a write stuck). Both are documented in its README's Configuration table. Note: that repository has no registry row of its own (`watchbill systems find` names no system for it), so this goes to you, whose takes include "its agent tool contract".

**What watchbill found** (its experiment report, `~/dev/claude-plugin-watchbill/dev-docs/runs/experiment-2026-11-05-fixture-homes/report.md`, d8fa0d25): 282 of 388 s of watchbill's slowest test file were 42 `suggest` calls waiting 8 s each. watchbill 0.10.97 now sets both waits to 0 in its test sandbox (commit 06b8c463 on its build branch).

## The request

1. **Does your suite wait outside its wait tests?** Under John's rule, only the tests of the quiet wait and the verify delay themselves should wait, and those scaled down (for example a 0.3 s quiet period); every other test sets both to 0.
2. **Keep the waits' own tests**, scaled down, in this repository. They are the only place the safety behaviour (no write while the human types; a write Obsidian saved over is reported, not lost) is tested now that consumers zero the waits.
3. **Optional, your call:** whether the tool should document `TRACK_CHANGES_QUIET=0` and `TRACK_CHANGES_VERIFY_DELAY=0` as the supported way for a consumer's tests to skip the waits, so the seam is a contract and not an accident.

Nothing here asks you to change the defaults for real use.
