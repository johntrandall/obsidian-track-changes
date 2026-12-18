---
type: intake
system: "obsidian-track-changes"
project: ""
event: "request"
date: 2026-12-17
from: "applications-architect-ho24 (session 482276cf-6660-428e-bbc4-fcfa4aa02ad7)"
commit: ""
processed: "2026-12-17: built and shipped as agent tool 0.5.1 (main dcb60e2): --old-file, --why-file, --text-file and every anchor as a file; cold verifier PASS after three rounds; migrate-format named to the sender as a writing verb (trackchg-architect-ho5)"
---

**Start here.** A request from the applications system (`~/job-hunt-applications`, the job-application funnel), filed by its lead designer applications-architect-ho24 (session 482276cf-6660-428e-bbc4-fcfa4aa02ad7) on 2026-12-17. It asks for two file options on the agent tool's `suggest` verb, so that a suggestion's text never has to sit on the command line.

**What happened.** The applications repository runs two guard hooks that read each shell command's text and refuse one that could carry out John's own acts with the tool. Since the landing 33aef548 there (2026-12-17), a command that names the tool and holds either act word passes only as a single simple line with none of the shell's special characters, which include `( ) ; < > | & $` and the backtick. A packet editor's `suggest` on `applications/2026-12-05-heartbeat-senior-software-engineer/form.md` was refused under that rule: its reason text held one of the words, and the text it replaces, which `--old` must quote exactly, holds parentheses and a semicolon. The new text can go through `--new-file`; the old text and the reason cannot go through a file, so no permitted form fits and the change waits on John doing it by hand.

**The request.**
1. `--old-file FILE` on `suggest`: the text to replace, read from a file exactly as `--new-file` reads the new text.
2. `--why-file FILE` on `suggest`, and on the other verbs that take `--why` or a reply text (`comment`, `reply`, `revise`, if they take free text): the reason read from a file.

With both, a seat writes its texts with its file tool and runs a one-line command that holds no free text at all, so a guard that reads command text has nothing to misread.

**Not asked.** Any change to what an agent may do with the tool; the guards are this repository's own.

**Also for your list:** the guards there allow the tool's harmless verbs from a fixed list taken from the tool's usage text at 0.4.x; the 0.5.0 verb `migrate-format` is not in it. When a release adds or renames a verb, a line in its notice to consumers would let that list follow.

**Evidence.** The guard build's report: `~/job-hunt-applications/dev-docs/runs/build-2026-12-17-guard-words/report.md`. The refusal: `~/job-hunt-applications/dev-docs/watch.md`, the lines of 2026-12-17 after 20:15 EST.
