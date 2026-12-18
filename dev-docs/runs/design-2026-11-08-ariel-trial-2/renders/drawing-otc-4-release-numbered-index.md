# otc-4-release, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · SESSION: the architect’s
- **G2** · EXTERNAL

## Nodes

- **N1** · PART 4 · A CHANGE, FROM A BUILDER TO EVERY OPEN VAULT / auto release mode: the architect’s own gates, then the release, then the rollout
- **N2** · the source: src, test, docs, CLAUDE.md [logo]
- **N3** · 📄 a screenshot of the test vault
- **N4** · GIT HISTORY · obsidian-track-changes [logo]
- **N5** · GIT HISTORY · the remotes: the GitHub fork, umbridge [logo]
- **N6** · 🌐 GitHub releases of the fork (2.3.0-jtr.N)
- **N7** · 📁 each vault’s installed plugin (.obsidian/plugins/track-changes)
- **N8** · 👤 the human
- **N9** · 💲🤖 💤 the architect (lead designer seat, trackchg-architect-ho2) · opus · high
- **N10** · 💲🤖 a builder (crew), in a worktree · opus
- **N11** · 💲🤖 a cold verifier (crew) · sonnet
- **N12** · 🏠⚙️ test-vault.sh: a /private/tmp vault in its own window
- **N13** · 🏠⚙️ update-open-vaults.sh
- **N14** · [logo]⚙️ BRAT (a community plugin, on in some vaults) 
- **N15** · Obsidian, in the human’s vaults [logo]
- **N16** · 🏠[logo]⚙️ 🛡️ the Track Changes plugin: panel, overview, status bar 

## Lines

- **E1** · N9 → N10 · [claude]🚀 STARTS · a builder with its brief
- **E2** · N10 → N2 · ✎ WRITES text · code and tests, in its worktree
- **E3** · N10 → N9 · [claude]↩️ hand-back: SHA, test tail, doubts
- **E4** · N9 → N11 · [claude]🚀 STARTS · a cold verifier [waits]
- **E5** · N11 → N9 · [claude]↩️ hand-back: pass or fail per check
- **E6** · N9 → N12 · ▶️ RUNS · test-vault.sh up, open, shot
- **E7** · N12 → N3 · ✎ WRITES · a screenshot per note
- **E8** · N3 → N9 · 📖 READS the screenshot (looks at it)
- **E9** · N9 → N4 · COMMITS [logo] · release: the version, on deployed
- **E10** · N4 → N5 · ⬆️ PUSHES [logo] · deployed and the tag, by the architect (make release)
- **E11** · N9 → N6 · ✎ WRITES · main.js, manifest.json, styles.css (gh release create)
- **E12** · N9 → N13 · ▶️ RUNS · update-open-vaults.sh
- **E13** · N13 → N7 · ✎ WRITES · the new build, in every open vault, raising no window
- **E14** · N6 → N14 · 📖 READS the latest release
- **E15** · N14 → N7 · ✎ WRITES · the new build [BRAT on in that vault]
- **E16** · N7 → N15 · 📖 READS the installed build
- **E17** · N15 → N16 · 🚀 STARTS · the plugin, at load
- **E18** · N9 → N8 · 📣 NOTIFIES · in its tab: what shipped
