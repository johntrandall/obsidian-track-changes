# Brief: builder, agent tool half of "history leaves the prose"

You are crew of trackchg-architect-ho2 (session 853fcbfc), model opus. John approved the design ("yes, just do it", committed on watchbill's card, verified; `dev-docs/decisions.md` 2026-11-04, which supersedes "comments are the record" for settled history). Read, in this repo (`~/dev/obsidian-track-changes`): `intake/2026-11-04-design-history-01-the-paired-strip.md` and `intake/2026-11-04-design-history-02-the-agent-tool-safe-writes-and-citations.md` (the requests, with the exact expression and the verified probes), then CLAUDE.md. Watchbill's design and audit, read-only: `~/dev/claude-plugin-watchbill/dev-docs/runs/2026-11-04-design-history-out-of-prose/` (design.md, audit.md). Questions about the design go in your report (the architect asks watchbill-architect-ho14); do not message other sessions.

Work in a scratch worktree of the agent tool: `git -C ~/dev/claude-plugin-obsidian-track-changes-agent worktree add /private/tmp/claude-502/otca-history -b build/history-out-of-prose main`. NEVER check out, merge or edit in `~/dev/claude-plugin-obsidian-track-changes-agent` itself: its tree is linked live by ~/.local/bin.

Build, as version 0.4.0 (new verbs and behaviour), in this order, committing as you go:
1. Note 01: `base_text` strips q-references and their definition lines with the note's expression, before hashing. Add shared test vectors (input, base text, hash) under `tests/fixtures/approval/` covering: a reference mid-sentence, one after inline code, one wrapped in backticks (kept), a definition line, several references, CRLF. The plugin half will copy them verbatim, so make them self-describing.
2. Note 02, items 1, 3, 4, 6, 7 as written. Item 5 (accept --licence removes an agent-only thread instead of stamping resolved=) as written, keeping every refusal of `check_licence`. Item 2 (marks in fenced code): take the "`check` warns" option only (the code-block spike is waiting on John; do not change what is live).
3. Tests for each item (plain unittest in tests/, follow the existing classes; no real names: the release scan rejects "John" or "Randall" in committed tests and code comments). CHANGELOG 0.4.0 entry (Added/Changed/Fixed lines), help text, plugin/skills SKILL.md where a verb changes.
4. `python3 -m pytest -q tests/` green, including tests/test_release.py (it scans the COMMITTED tree, so commit before the final run).

Commit trailers: `Claude-Session-Id: 853fcbfc-75c6-4d94-88e7-97c6d1d942f2`, `Resume: claude --resume 853fcbfc-75c6-4d94-88e7-97c6d1d942f2`, `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No push, merge to main or release. Stop processes by PID only.

Report: SHA, per item what you built and where (file:line), test tails, the shared vectors' path, every place you departed from the notes and why, open questions for watchbill.
