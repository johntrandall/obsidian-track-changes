# obsidian-track-changes, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · SESSION: the architect’s
- **G2** · EXTERNAL

## Nodes

- **N1** · OBSIDIAN-TRACK-CHANGES, THE WHOLE SYSTEM · the Track Changes plugin, its agent tool, and the architect that keeps them / Read it line by line, in E order
- **N2** · 👤 the human
- **N3** · 📁 the design board: one card per decision [logo]
- **N4** · 💲🤖 another system’s seat: watchbill’s lead designer, an editor
- **N5** · 📁 intake/: notes from other systems [logo]
- **N6** · the source: src, test, docs, CLAUDE.md [logo]
- **N7** · the records: watch.md, decisions.md, build-queue.md, runs [logo]
- **N8** · GIT HISTORY · obsidian-track-changes [logo]
- **N9** · GIT HISTORY · the remotes: the GitHub fork, umbridge [logo]
- **N10** · 🌐 GitHub releases of the fork (2.3.0-jtr.N)
- **N11** · 📁 each vault’s installed plugin (.obsidian/plugins/track-changes)
- **N12** · 📄 a note in the human’s vault [logo]
- **N13** · the plugin’s vault index (in memory, per Obsidian window)
- **N14** · 💲🤖 💤 the architect (lead designer seat, trackchg-architect-ho2) · opus · high
- **N15** · 🏠[claude]👁️ the watch.md probes, under Monitor (when armed) 
- **N16** · 💲🤖 a builder (crew), in a worktree · opus
- **N17** · 💲🤖 a cold verifier (crew) · sonnet
- **N18** · 🏗️👁️ watchbill’s board daemon (one per machine)
- **N19** · 🏗️⚙️ watchbill’s tools: commit, land, decide
- **N20** · git [logo]
- **N21** · 👤[logo]🪝▸◉ 🛡️ pre-commit (three chained: markdown-unwrap, frontmatter-schema-check, watchbill’s) 
- **N22** · 🏗️[logo]🪝▸📝 🛡️ commit-msg (watchbill’s): checks the Watchbill trailers 
- **N23** · 🏗️[logo]🪝▸⬆️ 🛡️ pre-push (watchbill’s): a secret scan 
- **N24** · 🏠⚙️ update-open-vaults.sh
- **N25** · [logo]⚙️ BRAT (a community plugin, on in some vaults) 
- **N26** · Obsidian, in the human’s vaults [logo]
- **N27** · 🏠[logo]⚙️ 🛡️ the Track Changes plugin: panel, overview, status bar 
- **N28** · 🏠⚙️ 🛡️ obsidian-track-changes-agent (the agent tool, a CLI)

## Lines

- **E1** · N2 → N14 · [herdr]💬 in its tab
- **E2** · N2 → N3 · [logo]✋ WRITES · moves a card to its answer lane, in the board’s Base
- **E3** · N2 → N3 · [logo]✎ WRITES · his answer, under his heading
- **E4** · N3 → N18 · 📖 READS the boards
- **E5** · N18 → N14 · [herdr]👁️ the human’s move [live] · daemon
- **E6** · N18 → N14 · [herdr]🚀 STARTS (resume) [💤] · daemon
- **E7** · N4 → N5 · ✎ WRITES text · an intake note (watchbill intake send)
- **E8** · N4 → N14 · [herdr]🔔 doorbell · pane: read the intake note
- **E9** · N5 → N14 · 📖 READS the intake note
- **E10** · N4 → N14 · [claude]📨 note · direct: a question, a release notice
- **E11** · N14 → N15 · [claude]🚀 STARTS · the probes, with a rule and a lifetime
- **E12** · N6 → N15 · 📖 READS the source (the suite, the build)
- **E13** · N15 → N14 · 👁️ a probe failed [suite, build, installed vs released] · self-armed
- **E14** · N7 → N14 · 📖 READS the records, newest last
- **E15** · N14 → N7 · ✎ WRITES text · the watch log, the build queue
- **E16** · N14 → N3 · ✎ + [logo] WRITES AND COMMITS · a decision card (watchbill decide)
- **E17** · N14 → N2 · 📣 NOTIFIES · in its tab: a card is ready, what shipped
- **E18** · N14 → N16 · [claude]🚀 STARTS · a builder with its brief
- **E19** · N16 → N6 · ✎ WRITES text · code and tests, in its worktree
- **E20** · N16 → N14 · [claude]↩️ hand-back: SHA, test tail, doubts
- **E21** · N14 → N17 · [claude]🚀 STARTS · a cold verifier [waits]
- **E22** · N6 → N17 · 📖 READS the change
- **E23** · N17 → N14 · [claude]↩️ hand-back: pass or fail per check
- **E24** · N14 → N19 · ▶️ RUNS · watchbill land, watchbill commit
- **E25** · N19 → N20 · ▶️ RUNS · git merge, git commit
- **E26** · N20 → N21 · ▶️ RUNS · ▸◉ on pre-commit
- **E27** · N21 → N3 · ✗ COMMITS [logo] [pre-commit: the Base gate, the vault window does not answer] ⟳ next release
- **E28** · N20 → N22 · ▶️ RUNS · ▸📝 on commit-msg
- **E29** · N22 → N6 · ✗ COMMITS [logo] [commit-msg: a malformed Watchbill trailer] ⟳ next try
- **E30** · N14 → N8 · COMMITS [logo] · with its Watchbill trailers
- **E31** · N8 → N9 · ⬆️ PUSHES [logo] · deployed and the tag, by the architect (make release)
- **E32** · N20 → N23 · ▶️ RUNS · ▸⬆️ on pre-push
- **E33** · N14 → N10 · ✎ WRITES · the release: main.js, manifest.json, styles.css (gh release create)
- **E34** · N14 → N24 · ▶️ RUNS · update-open-vaults.sh
- **E35** · N24 → N11 · ✎ WRITES · the new build, in every open vault
- **E36** · N10 → N25 · 📖 READS the latest release
- **E37** · N25 → N11 · ✎ WRITES · the new build [BRAT on in that vault]
- **E38** · N11 → N26 · 📖 READS the installed build
- **E39** · N26 → N27 · 🚀 STARTS · the plugin, at load
- **E40** · N4 → N28 · ▶️ RUNS · obsidian-track-changes-agent suggest
- **E41** · N28 → N4 · ✗ ✎ WRITES [CriticMarkup in the text; track_changes: ignore]
- **E42** · N4 → N12 · 🤖✎[logo]💡 WRITES suggestion [signed author=, date=]
- **E43** · N4 → N12 · ✋ WRITES metadata · review: whole
- **E44** · N12 → N27 · 📖 READS the marks and the frontmatter
- **E45** · N26 → N27 · ▶️ RUNS · on vault modify, create, delete, rename
- **E46** · N27 → N13 · ✎ WRITES text · one summary per file, the counts
- **E47** · N13 → N2 · 📖 READS the overview and the status-bar count
- **E48** · N2 → N12 · 👤[logo]✎[logo]✅ WRITES accepts [a suggestion, in the panel]
- **E49** · N2 → N12 · 👤[logo]✎[logo]❌ WRITES rejects [a suggestion]
- **E50** · N2 → N12 · 👤[logo]✎[logo]📌 WRITES comment [a reply; clears resolved and acknowledged]
- **E51** · N2 → N12 · [logo]✎ WRITES text · marks a thread resolved (resolved= on its root)
- **E52** · N27 → N12 · ✗ ✎ WRITES [the note drifted; the anchor is not unique] · the edit is dropped
- **E53** · N2 → N12 · 👤[logo]✎[logo]✅ WRITES approves [the whole note, into its frontmatter]
- **E54** · N27 → N2 · ✗ ✎ WRITES [Approve: suggestions or unresolved comments open]
- **E55** · N12 → N4 · 📖 READS · drift: clean, delta-open, dirty, needs-review
- **E56** · N8 → N4 · 📖 READS · which commit holds the approved text (approve --fill-sha)
- **E57** · N4 → N12 · ✋ WRITES metadata · approved_sha, filled
