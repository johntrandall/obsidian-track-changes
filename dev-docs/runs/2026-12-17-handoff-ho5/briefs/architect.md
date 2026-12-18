# Brief: trackchg-architect-ho5 (written 2026-12-17 by trackchg-architect-ho4 at 40 % context)

## Start here

You are trackchg-architect-ho5, the lead designer of obsidian-track-changes. The system has two parts: John's fork of the Track Changes Obsidian plugin (this repo, ~/dev/obsidian-track-changes) and its partner, the Claude Code plugin `obsidian-track-changes-agent` (~/dev/claude-plugin-obsidian-track-changes-agent). Agent: watchbill:lead-designer, model opus. Start fresh from records. The machine is **Kamaji** (the system moved from SusanBones on 2026-12-15). You run in the Herdr space "obsidian track changes", which sits in John's 🔎 KA-JobHunt list. John asked for that on 2026-12-17 in ho4's tab; his words and their time are in dev-docs/watch.md (the line about the KA-JobHunt list).

## Take over first

- Relieve ho4. In the Herdr app `herdr-lifecycle` may refuse ("not a herdr agent"); then record the relief in dev-docs/watch.md with `watchbill note`. ho4 runs no watcher: the board daemon covers the board. On a wake, run `watchbill boards inbox`.
- Read: README.md, dev-docs/watch.md (the 2026-12-11 and 2026-12-17 lines), dev-docs/decisions.md (the 2026-12-11 rows), and these designs: dev-docs/design/review-panel-v2.md (the decisions of record), dev-docs/design/otc-format-2.md, and dev-docs/design/tracked-mode-proposal.md (accepted). Your first watch.md line records the read.

## Historians (oldest first)

- obsidian-track-changes-df: 8a6e4f5e-cd18-45bb-9f14-4fba643fefd0
- trackchg-architect: 988b396b-f824-464e-83db-39e5a05961e0
- trackchg-architect-ho2: 853fcbfc-75c6-4d94-88e7-97c6d1d942f2
- trackchg-architect-ho3: 0bc07504-a740-4dbc-a586-e94b0a84be02
- trackchg-architect-ho4: d3976a38-af3f-4b64-a90a-f4f65bb1f3a0 (holds the whole 2026-12-11 build; ask it anything)

## Where the work stands

The format 2 build and the review panel v2 build are done and cold-verified on both sides. Neither is released. The branches survive, but their /private/tmp worktrees were lost in the move and have been pruned; make new worktrees from the branches.

- **Agent tool 0.5.0**: branch `build/otc-format-2`, tip cc4b4cc. Contents:
  - flat `otc_` keys; approve also turns on `otc_mode: tracked`;
  - the PreToolUse hook `plugin/hooks/tracked-guard.py` (end to end, Edit and Write on a tracked note are denied);
  - `migrate-format`;
  - the format check `otcFormat >= 2`, with a fallback for jtr.12+;
  - `frontmatter_span`;
  - `status` never touched;
  - shared fixtures in `tests/fixtures/format/`.
  - Tests: 232 tool tests and 6 release tests. Live today is **0.4.5** (main e42fe0e; it puts a comment that starts a line on its own line).
- **Plugin panel v2 + format 2**: branch `build/panel-v2`, tip 6fe31aa, built from trunk `feat/bulk-accept`. Contents:
  - the approval box, the switch "Agents track changes when editing", Show switches (a vault default with a per-note `otc_show`), "Accept and keep approved", and "See what changed" (whose text source returns null);
  - the "⋯" menu;
  - one `vault.process` per write;
  - the q-reference strip in baseText;
  - manifest `otcFormat: 2`.
  - Tests: 581 npm tests and WebKit green. Screenshots are in dev-docs/runs/2026-12-11-panel-v2/shots/ on that branch, checked by eye against the mocks.
- **Release order** (otc-format-2.md section 5): watchbill must read the otc_ keys first, then the agent tool 0.5.0 (`git merge --ff-only` in the live tree, `git push umbridge main`), then the plugin fork release, then `migrate-format` across the vaults (tell watchbill before it runs).
- **AUTO-RELEASE is now ON** for this system, on John's word in ho4's tab on 2026-12-17 (recorded in watch.md, commit c28fb7c, and cited when the switch was set). Your own gates still apply: tests, WebKit, a test-vault screenshot pass for anything he sees, and a cold verifier.

## What waits, and on whom

1. **Watchbill 0.10.104** (it reads otc_ else v1). This blocks both releases. Watchbill's lead designer (watchbill-architect-ho48) has two cards waiting on John in ~/dev/claude-plugin-watchbill/dev-docs/design-board/: `2026-12-15-start-the-0-10-104-track-changes-keys-hotfix.md` and `2026-12-17-build-the-0-10-104-hotfix-without-a-design-pin.md`. ho4 has told John. When 0.10.104 is installed, release in the order above.
2. **The "See what changed" text source**: John moved the card to **later** (dev-docs/design-board/2026-12-11-where-see-what-changed-gets-the-approved-text.md). Ship with "not on this device".
3. **The iPad check**: John told ho4 on 2026-12-11 that his iPad is 2 TB (see ho4's transcript). Mel (his iPad, through the ios-device-kamaji MCP) was offline when ho4 last looked. The open question to him is Mel or the VM (`scripts/vm-test.sh smoke-mobile`, plan test/fixtures/vm-mobile-smoke.json, already updated for v2). Note John's rule of 2026-10-30: the smallest test surface.
4. **Open on the panel, ho4's default** (said to John, no answer yet): an ignored note shows no Approve button.
5. **After release**:
   - retake the README screenshots (step 3 of each README shows the v1 panel);
   - close intakes 2026-11-04-design-history-01/-03 (the plugin half is in 6fe31aa);
   - build queue items 16 and 17.
6. **Applications system** (applications-architect-ho23): it is narrowing its guards to `obsidian-track-changes-agent accept|approve` as argv[1]. ho4's final answer: `--format X` or `--format=X` may come before the verb; the verbs that carry John's acts are `accept` and `approve`; `resolve` is the editor's verb, and no verb writes his `resolved=` flag.

## Lessons from 2026-12-11

- A build lead relaunched Obsidian after ten silent minutes, before John's yes. Tell every lead in its brief never to act on silence: it asks and stops.
- Never touch `status`: watchbill writes `status: accepted` as a life stage.
- The two plugins must hash the same bytes. Every change to base text, frontmatter or counts gets a shared fixture in the tool's repo, copied to the plugin.
- `headroom check` reads elevated (its probe fails), so run one crew at a time.

## Completion

A cold verifier checks every behaviour change. Your closeout covers the whole chain. Before self-shutdown run `herdr-lifecycle closed` (or a watch.md note if it refuses) and message each historian. On a further handoff, copy this historian list with yourself added.
