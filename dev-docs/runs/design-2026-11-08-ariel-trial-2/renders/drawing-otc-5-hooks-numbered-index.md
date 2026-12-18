# otc-5-hooks, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · SESSION: the architect’s
- **G2** · EXTERNAL

## Nodes

- **N1** · PART 5 · THE HOOKS AROUND A WRITE AND A COMMIT / a Claude Code hook that only warns; git’s hooks, three of which can refuse
- **N2** · the records: watch.md, decisions.md, build-queue.md, runs [logo]
- **N3** · 📁 the design board: one card per decision [logo]
- **N4** · 📄 the commit message being written
- **N5** · GIT HISTORY · obsidian-track-changes [logo]
- **N6** · GIT HISTORY · the remotes: the GitHub fork, umbridge [logo]
- **N7** · 💲🤖 💤 the architect (lead designer seat, trackchg-architect-ho2) · opus · high
- **N8** · Claude Code (the harness) [claude]
- **N9** · 🏗️[claude]🪝▸🔨 the ownership hook (watchbill’s): warns, refuses nothing 
- **N10** · the architect’s context
- **N11** · 🏗️⚙️ watchbill’s tools: commit, land, decide
- **N12** · git [logo]
- **N13** · 👤[logo]🪝▸◉ 🛡️ pre-commit (three chained: markdown-unwrap, frontmatter-schema-check, watchbill’s) 
- **N14** · 👤[logo]🪝▸📝 prepare-commit-msg (the human’s template): adds the session trailer 
- **N15** · 🏗️[logo]🪝▸📝 🛡️ commit-msg (watchbill’s): checks the Watchbill trailers 
- **N16** · 🏗️[logo]🪝▸⬆️ 🛡️ pre-push (watchbill’s): a secret scan 

## Lines

- **E1** · N7 → N8 · ▶️ RUNS · Write, Edit, Bash (a tool call)
- **E2** · N8 → N9 · ▶️ RUNS · ▸🔨 on PreToolUse
- **E3** · N9 → N10 · ✎ WRITES text · WARN: this path is the architect’s
- **E4** · N10 → N7 · 📖 READS the warning, in its next step
- **E5** · N7 → N2 · ✎ WRITES text · the file, warned or not
- **E6** · N7 → N11 · ▶️ RUNS · watchbill commit -m … -- its paths
- **E7** · N11 → N12 · ▶️ RUNS · git commit
- **E8** · N12 → N13 · ▶️ RUNS · ▸◉ on pre-commit
- **E9** · N13 → N3 · ✗ COMMITS [logo] [pre-commit: the Base gate, the vault window does not answer] ⟳ next release
- **E10** · N12 → N14 · ▶️ RUNS · ▸📝 on prepare-commit-msg
- **E11** · N14 → N4 · ✎ WRITES text · Claude-Session-Id and Resume trailers
- **E12** · N12 → N15 · ▶️ RUNS · ▸📝 on commit-msg
- **E13** · N4 → N15 · 📖 READS the message
- **E14** · N15 → N2 · ✗ COMMITS [logo] [commit-msg: a malformed Watchbill trailer] ⟳ next try
- **E15** · N7 → N5 · COMMITS [logo] · the records, with their trailers
- **E16** · N5 → N6 · ⬆️ PUSHES [logo] · main, by the architect
- **E17** · N12 → N16 · ▶️ RUNS · ▸⬆️ on pre-push [not to a backup remote]
