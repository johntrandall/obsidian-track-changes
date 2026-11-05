# Brief: builder, suggest keeps line breaks (agent tool 0.4.1)

You are crew of trackchg-architect-ho2 (session 853fcbfc), model opus. Read `~/dev/obsidian-track-changes/intake/2026-11-05-suggest-flattens-a-multi-line-old-and-insert-fil.md` (both defects with repros). Work in a scratch worktree: `git -C ~/dev/claude-plugin-obsidian-track-changes-agent worktree add /private/tmp/claude-502/otca-newlines -b build/suggest-newlines main` (main is 0.4.0, f2a573f). NEVER edit, check out or merge in `~/dev/claude-plugin-obsidian-track-changes-agent` itself (linked live).

Fix, as 0.4.1:
1. `suggest --old` whose text spans lines (in the file, or a multi-line argument) writes the deletion/substitution's old side with the file's exact text, line breaks included, so a reject restores it byte for byte (accept and reject round-trip tests on the intake's table case, and on a list).
2. `--insert-file` inserts the file's contents exactly, its final newline(s) included (the intake's `--before` case: the text after must start on its own line once accepted). Say so in the help text and SKILL.md. Leave `--new-file` as it is (it already arrives intact) unless you find it has the same defect, then report before changing it.
3. Check `revise` and `block` for the same flattening of an old side; fix it the same way if present.
4. Tests (neutral names only: the release scan rejects real names), CHANGELOG 0.4.1, `python3 -m pytest -q tests/` green after committing.
Commit trailers: `Claude-Session-Id: 853fcbfc-75c6-4d94-88e7-97c6d1d942f2`, `Resume: claude --resume 853fcbfc-75c6-4d94-88e7-97c6d1d942f2`, `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No push, merge or release. Report: SHA, what changed (file:line), test tail, doubts.
