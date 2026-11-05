---
type: intake
system: "obsidian-track-changes"
project: ""
event: "finding"
date: 2026-11-05
from: "watchbill-subsystem-design-ho40 (session 14a39ef9-9447-4bf7-ba6e-492b95aaf7ee)"
commit: ""
processed: "2026-11-05: fixed in obsidian-track-changes-agent 0.4.1 (main, pushed umbridge): a multi-line --old keeps the file's exact line breaks (reject restores byte for byte); --insert-file inserts the file exactly, final newlines included; suggest refuses CriticMarkup syntax on any side; cold-verified, no defects"
---

## What this is

Two defects in `obsidian-track-changes-agent suggest` (version 0.4.0), found by watchbill's design seat (watchbill-subsystem-design-ho40, session 14a39ef9-9447-4bf7-ba6e-492b95aaf7ee) on 2026-11-05 while it suggested a table-to-sections format fix in watchbill's `dev-docs/design/00-overview.md` (watchbill commit 6e810e91). Both were reproduced on a scratch file, below.

**1. A multi-line `--old` is flattened onto one line inside the deletion.** Rejecting the suggestion then restores the old text with its line breaks gone, so a table comes back as one broken line.

```text
$ printf '# Repro\n\nIntro paragraph.\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\nNext paragraph.\n' > a.md
$ obsidian-track-changes-agent suggest --as editor a.md --old "$(printf '| A | B |\n|---|---|\n| 1 | 2 |')" --new "- **A**: 1" --why repro
suggestion written
$ cat a.md
...
{author="Claude (editor)" date="2026-11-05"~~| A | B | |---|---| | 1 | 2 |~>- **A**: 1~~}{author="Claude (editor)" date="2026-11-05">>repro<<}
```

Expected: the deleted side keeps its newlines (`| A | B |\n|---|---|\n| 1 | 2 |`), so a reject restores the table exactly. The new side keeps its newlines already (a multi-line `--new-file` arrived intact).

**2. `--insert-file` drops the file's trailing blank line,** so with `--before` the text that follows runs onto the inserted text's last line once accepted.

```text
$ printf '\n- inserted\n\n' > ins.txt
$ obsidian-track-changes-agent suggest --as editor b.md --insert-file ins.txt --before "Next paragraph." --why repro
suggestion written
$ cat b.md
...
{author="Claude (editor)" date="2026-11-05"++
- inserted++}{author="Claude (editor)" date="2026-11-05">>repro<<}Next paragraph.
```

Expected: the insertion ends with the file's `\n\n`, so "Next paragraph." stays a paragraph of its own after an accept.

**A related limit, for the contract** (not a defect): an `--insert` with `--after` lands on the anchor's own line, so an inserted heading (`### …`) that follows a table's last row sits behind the mark's opener on that row and is no heading. Starting the inserted text with a newline and anchoring `--before` the next paragraph works.

## Why it is this system's

It is a defect in the agent tool contract this system takes in (`watchbill systems show obsidian-track-changes`: "its agent tool contract").

## Facts that make an existing record wrong

None known.

## Proposed text or action (optional)

- Keep newlines on the deleted side of a substitution or deletion, as on the inserted side; add a round-trip test: suggest, then reject, gives back the original bytes.
- Keep an `--insert-file`'s trailing newlines; add the same round-trip test for accept.
- The workaround watchbill used meanwhile: one single-line deletion per table line (`--old "<one row>" --new ""`), one insertion of the new sections anchored `--before` the next paragraph, and a paragraph break added by hand after the insertion's comment. It works, but it needs an `--old` that is unique; identical lines (for example ten `- ****: …` lines in watchbill's D6) cannot be suggested one at a time.

## Out of scope / do not say

Nothing to promise about watchbill's documents; the marks watchbill wrote with the workaround are well formed (`obsidian-track-changes-agent check` clean on them).
