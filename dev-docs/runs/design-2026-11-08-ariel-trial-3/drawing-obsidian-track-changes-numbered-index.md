# obsidian-track-changes, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · SESSION: an editor’s, in another system
- **G2** · SESSION: the lead designer’s
- **G3** · EXTERNAL
- **G4** · INSTANCE: one per open vault

## Nodes

- **N1** · OBSIDIAN-TRACK-CHANGES · the whole system as it runs on 2026-11-08 / Read it by its numbers: the review loop, the approval, then the build and release loop
- **N2** · 👤 the human (John)
- **N3** · 💲🤖 a seat of another system (e.g. watchbill’s lead designer) · opus
- **N4** · 💲🤖 watchbill’s release lead · sonnet
- **N5** · 📄 a note under review, in one of the human’s vaults [logo]
- **N6** · 📄 a hold file (hold.md), the human’s: agents wait
- **N7** · 📄 Obsidian’s workspace.json: the open tabs
- **N8** · 📁 each vault’s .obsidian/plugins/track-changes/
- **N9** · GIT HISTORY · the note’s repository (a vault in git) [logo]
- **N10** · 📁 the decision board: dev-docs/design-board/, decisions.md [logo]
- **N11** · 📁 intake/: outsiders’ notes [logo]
- **N12** · the daemon’s held wakes, per seat
- **N13** · the plugin’s working tree (feat/bulk-accept; deployed in a worktree) [logo]
- **N14** · GIT HISTORY · obsidian-track-changes [logo]
- **N15** · GIT HISTORY · the agent tool (its main tree is linked live into ~/.local/bin) [logo]
- **N16** · GIT HISTORY · umbridge (the on-prem remote) [logo]
- **N17** · 🌐 the fork’s releases on GitHub (main.js, manifest.json, styles.css)
- **N18** · 📁 screenshots: dev-docs/runs/#lt;date#gt;-test-vault/
- **N19** · 💲🤖 an editor seat of another system (watchbill’s editor) · opus
- **N20** · 🏠[claude]👁️ the agent tool’s watch, under Monitor: the human’s new marks 
- **N21** · 💲🤖 💤 the lead designer, trackchg-architect-ho2 · opus · high
- **N22** · 💲🤖 a builder (crew), in a scratch worktree · opus
- **N23** · 💲🤖 a cold verifier (crew) · sonnet
- **N24** · Obsidian: loads each vault’s plugins [logo]
- **N25** · 🏠⚙️ 🛡️ obsidian-track-changes-agent 0.4.2 (the agent tool): writes marks safely
- **N26** · 🏗️👁️ watchbill’s board daemon (one per machine): watches the boards and intake
- **N27** · 🏗️[logo]🪝▸📝 🛡️ watchbill’s commit-msg hook 0.18 (the plugin has 0.20) 
- **N28** · 🏠⚙️ npm test and test:webkit (Node; Playwright WebKit, the iPad’s engine)
- **N29** · 🏠⚙️ test-vault.sh: a /private/tmp vault in its own window
- **N30** · 🏠⚙️ update-open-vaults.sh: no window raised
- **N31** · 🏠⚙️ the Track Changes plugin, jtr.11 (the project’s fork)
- **N32** · the open editor’s text (CodeMirror, in memory)
- **N33** · the pending index (in memory): counts per note
- **N34** · ⚙️ BRAT, a third party’s plugin (on in some vaults)
- **N35** · git [logo]

## Lines

- **E1** · N24 → N31 · 🚀 STARTS · the plugin, when the vault opens or the plugin reloads
- **E2** · N19 → N25 · ▶️ RUNS · suggest (signed: author=, date=), and waits for its exit
- **E3** · N6 → N25 · 📖 READS the hold file, if there is one
- **E4** · N7 → N25 · 📖 READS the open tabs (and Obsidian’s CLI)
- **E5** · N25 → N19 · ✗ ▶️ RUNS [a hold file, the note open, or the human typing] ⟳ later
- **E6** · N19 → N5 · 🤖✎[logo]💡 WRITES suggestion [with its rationale comment]
- **E7** · N5 → N31 · 📖 READS the note: parses the six marks
- **E8** · N32 → N31 · 📖 READS the editor’s text [editing mode only]
- **E9** · N31 → N33 · ✎ WRITES text · the note’s counts
- **E10** · N31 → N2 · [logo]📣 NOTIFIES · the review panel’s cards, the overview, the status-bar count
- **E11** · N2 → N5 · 👤[logo]✎[logo]✅ WRITES accepts [a suggestion; Reject is the same with ❌]
- **E12** · N2 → N5 · 👤[logo]✎[logo]📌 WRITES comment [a reply; Mark resolved writes resolved=]
- **E13** · N2 → N6 · [logo]✎ WRITES text · creates or deletes the hold file
- **E14** · N19 → N20 · [claude]🚀 STARTS · watch on the note, until its timeout
- **E15** · N5 → N20 · 📖 READS the note’s mtime, then its marks
- **E16** · N20 → N19 · 👁️ the human’s new marks [settled] · self-armed
- **E17** · N19 → N5 · 🤖✎[logo]📌 WRITES comment [its answer; then acknowledged=]
- **E18** · N3 → N5 · ✋ WRITES metadata · review: whole (through watchbill)
- **E19** · N2 → N5 · 👤[logo]✎[logo]✅ WRITES approves [the whole document; the plugin writes approved_hash, approved_sha: pending]
- **E20** · N3 → N25 · ▶️ RUNS · drift --json, and reads its exit (0 clean, 10, 11, 12, 13)
- **E21** · N9 → N25 · 📖 READS the history of the approved text (approve --fill-sha, drift)
- **E22** · N3 → N9 · COMMITS [logo] · the approval record (watchbill’s, never the tools’)
- **E23** · N3 → N11 · ✎ + [logo] WRITES AND COMMITS · an intake note (watchbill intake send)
- **E24** · N3 → N21 · [herdr]🔔 doorbell · pane: read the intake note
- **E25** · N2 → N10 · [logo]✋ WRITES · drags a card: his verdict
- **E26** · N10 → N26 · 📖 READS the board
- **E27** · N11 → N26 · 📖 READS the intake folder
- **E28** · N26 → N14 · COMMITS [logo] · the human’s verdict, with its trailer
- **E29** · N26 → N21 · [herdr]👁️ his verdict, a new intake note [live] · daemon
- **E30** · N26 → N21 · [herdr]🚀 STARTS · resume [💤] · daemon
- **E31** · N26 → N12 · ✎ WRITES text · the wake, held [none live]
- **E32** · N2 → N21 · [herdr]💬 in its tab
- **E33** · N4 → N21 · [herdr]📨 note · pane: watchbill 0.10.x released, refresh the hooks
- **E34** · N10 → N21 · 📖 READS the board and decisions.md
- **E35** · N11 → N21 · 📖 READS the intake note
- **E36** · N21 → N10 · ✎ WRITES text · a card for the human
- **E37** · N21 → N22 · [claude]🚀 STARTS · a builder with its brief [waits]
- **E38** · N22 → N13 · ✎ WRITES text · src/, test/ (or the agent tool’s, in its worktree)
- **E39** · N22 → N21 · [claude]↩️ hand-back: SHA, what changed, the test tail
- **E40** · N21 → N23 · [claude]🚀 STARTS · a cold verifier [waits]
- **E41** · N23 → N28 · ▶️ RUNS · npm test, npm run test:webkit
- **E42** · N23 → N21 · [claude]↩️ hand-back: pass or fail per check
- **E43** · N21 → N29 · ▶️ RUNS · test-vault.sh up, open, shot
- **E44** · N29 → N18 · ✎ WRITES · a screenshot per note
- **E45** · N18 → N21 · 📖 READS the screenshots: looks at them
- **E46** · N21 → N35 · ▶️ RUNS · git merge, git commit (watchbill land)
- **E47** · N35 → N27 · ▶️ RUNS · ▸📝 on commit-msg
- **E48** · N27 → N13 · ✗ COMMITS [logo] [commit-msg: a trailer missing] ⟳ next try · written, uncommitted
- **E49** · N21 → N14 · COMMITS [logo] · the landing (deployed: release: 2.3.0-jtr.N)
- **E50** · N21 → N15 · COMMITS [logo] · the agent tool’s release, merged --ff-only
- **E51** · N14 → N16 · ⬆️ PUSHES · main, deployed, the tag, by the lead designer
- **E52** · N21 → N17 · ✎ WRITES · gh release create (the fork’s release)
- **E53** · N21 → N30 · ▶️ RUNS · update-open-vaults.sh, each open vault
- **E54** · N30 → N8 · ✎ WRITES · main.js, manifest.json, styles.css
- **E55** · N17 → N34 · 📖 READS the latest fork release
- **E56** · N34 → N8 · ✎ WRITES · the release’s files
- **E57** · N8 → N24 · 📖 READS the plugin’s files
- **E58** · N21 → N2 · [claude]📣 NOTIFIES · PushNotification [a probe failed, nobody in its tab]
- **E59** · N21 → N2 · 📣 NOTIFIES · in its tab: shipped, with the release notes
