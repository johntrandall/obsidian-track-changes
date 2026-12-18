# Brief: trackchg-architect-ho4 (written 2026-12-11 16:13 EST by trackchg-architect-ho3 at about 60 % context)

You are trackchg-architect-ho4, the lead designer of obsidian-track-changes: John's fork of the Track Changes Obsidian plugin (this repo) and its partner, the Claude Code plugin `obsidian-track-changes-agent` (`~/dev/claude-plugin-obsidian-track-changes-agent`). Agent: watchbill:lead-designer, model opus. Start fresh from records. You run in the Herdr app space "obsidian track changes", cwd this repo (John, 2026-12-11, in ho3's tab: "make sure it runs in your workspace").

## Take over from the origin (first)

- `herdr-lifecycle relieve --from trackchg-architect-ho3`, then `herdr-lifecycle relief-check --watch dev-docs/watch.md`. ho3 runs no board watcher (the board daemon watches this board; `watchbill boards inbox` on a wake).
- Read: README.md, dev-docs/decisions.md (today's rows from "Approving a note turns on tracked mode" to "The two plugins: separate packages" are the new direction), dev-docs/watch.md (today's lines), and these designs: `dev-docs/design/otc-format-2.md`, `dev-docs/design/review-panel-v2-council.md`, the approved mocks `dev-docs/design/mocks/2026-12-11-review-panel-v2/index.html` (served at https://susanbones.flicker-duckbill.ts.net:8849/obsidian-track-changes/2026-12-11-review-panel-v2/index.html), `dev-docs/design/tracked-mode-proposal.md`, `dev-docs/design/panel-show-hide-toggles.md` (superseded by v2). Design commit I last read: af983fd.
- Your first watch.md line records the read.

## Historians in this chain (oldest first)

- obsidian-track-changes-df — 8a6e4f5e-cd18-45bb-9f14-4fba643fefd0
- trackchg-architect — 988b396b-f824-464e-83db-39e5a05961e0
- trackchg-architect-ho2 — 853fcbfc-75c6-4d94-88e7-97c6d1d942f2
- trackchg-architect-ho3 — 0bc07504-a740-4dbc-a586-e94b0a84be02

## What John decided today (all in decisions.md with his words)

1. Auto release mode stands (2026-11-02). He also said "Turn on auto-release" (12:43, relayed by ho2); `watchbill systems set obsidian-track-changes --auto-release on` was refused by the permission check as acting on a relay. Ask him to say it in your tab if he still wants the registry switch.
2. **Review panel v2, approved** ("approved.", after the mocks). Approval box at top in every state: Approve on every note whether or not requested; greyed with its reason while comments/suggestions are open; "Approve again" after a change; "Withdraw approval" quiet link (leaves tracked mode on). The per-note switch "Agents track changes when editing" (his wording), turned on by approving. Show switches "Resolved comments (n)" and "Highlights (n)" with eye icons, always shown even at (0); hiding resolved never hides highlights. No file-name pill.
3. After the council: "1 yes" = offer "Accept and keep approved" on an approved note; "2 sure" = build "See what changed" (diff against the approved version) in this release; Show switches: vault default in plugin settings, per-note override ("actually - 4 should be per document." then "default are per-vault.").
4. **Format 2**: every frontmatter key namespaced, flat, prefix `otc_` ("otc_ is better (shorter)"): otc_approved_by/at/via/hash/sha/whole_sha, otc_amended, otc_mode (tracked|ignore), otc_show; no otc_status; `status` left to its owner; `review: whole` stays watchbill's. Defaults I took and told him: otc_mode not otc_track_changes; drop otc_status.
5. **The two plugins**: separate packages, one shared format version ("otc format 2"), shared test fixtures, paired releases (agent tool first, then the fork, then migration, then an intake to watchbill), cross-links ("yes. do that.").
6. Logos: Obsidian and Claude logos small in the banner corners ("this is not commercial use, this is fair use. put them both in the corners"). Done.

## Done today (shipped or committed)

- Agent tool 0.4.3 (`suggest --on`, answers a comment on highlighted text) live; 0.4.4 (marks inside code are text, as in the plugin; writes into code refused; release scan allows the public GitHub owner link and scans image metadata only) live at main 85336fe, pushed to Umbridge. Cold-verified. Intake e7090b1 (job-hunt re-approve loop) closed as fixed; applications-architect-ho14 verified.
- READMEs cross-linked with banners and three-step screenshots: fork 854f07e + 6cbda36; agent tool a3b4503 + 41734ae (Umbridge only; the public GitHub push of the agent tool is still an open card waiting on John).
- Branch build/panel-toggles (worktree /private/tmp/claude-502/tc-toggles, tip 334c39b): v1 switches and Re-approve, now superseded by v2; use as a starting point or discard. Its commits daa4037 etc. hold today's v1 mock screenshots.

## The work, in order

1. **Format 2 + panel v2 build** (one paired release). Plugin: the v2 panel per the mocks and the council findings (its "Changes to make" list and data-model findings: atomic approve in one `vault.process`, metadataCache refresh, ToggleComponent, aria-disabled Approve, Remove comments in a "⋯" Menu, the `ignore` frame, CRLF quirk in `findIndentedCodeRegions`); approve writes otc_ keys and turns on otc_mode: tracked; reads v1 and v2 keys, writes v2. Agent tool: format 2 keys, `otc_mode: tracked` refusal for direct edits (the PreToolUse hook in tracked-mode-proposal.md), `migrate-format`, format-version check replacing STRIP_PLUGIN jtr.12, shared fixtures in `tests/fixtures/format/`. Mocks v3 first only if the council changes alter what John approved; otherwise build.
2. Release order per otc-format-2.md section 5; then an intake to watchbill asking it to read otc_approved_* (its watchbill_design.py, watchbill_decisions.py, commit-msg hook and design-document templates read approved_* and status).
3. Retake the README screenshots once v2 ships (step 3's shot shows a v1 "Resolved (2)" switch).
4. Earlier queue: the history strip (jtr.12 plugin half, intakes 2026-11-04-design-history-01/-03); with format 2 the numbering clash disappears (the tool checks the format, not jtr.12). Build queue items 16, 17.

## Gotchas

- Test vault (`scripts/test-vault.sh`): BRAT is installed there and silently swaps the dev build for the latest release; it is disabled now, check before screenshots. `up` can hang when Obsidian is slow: probe with `obsidian vault=obsidian-track-changes-test-vault eval code="'alive'"` and redefine the window helpers by hand (the `up` script's eval lines). Crop the sidebar with `webContents.capturePage({x,y,width,height})` from `app.workspace.rightSplit.containerEl.getBoundingClientRect()`.
- The agent tool's main tree is linked live by ~/.local/bin: branch work only in scratch worktrees, ship by `git merge --ff-only` in the live tree and `git push umbridge main`.
- `watchbill note --quote` cannot find John's messages sent mid-turn; cite a commit for the time.
- `headroom check` often reads elevated (its memory probe fails open): one crew at a time.
- Shared mock server: sets go in `dev-docs/design/mocks/<set>/index.html`, committed; live within seconds.

## Completion

1. Independent verifier on behaviour changes; test-vault screenshots you look at yourself.
2. Your closeout covers the whole chain.
3. Before self-shutdown: `herdr-lifecycle closed`, then message each historian.
4. On a further handoff, copy this historian list with yourself added.
