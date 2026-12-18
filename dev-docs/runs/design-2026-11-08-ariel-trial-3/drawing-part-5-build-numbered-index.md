# part-5-build, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G2** · SESSION: the lead designer’s
- **G3** · EXTERNAL

## Nodes

- **N1** · PART 5 · How does a change get built, checked, and landed?
- **N13** · the plugin’s working tree (feat/bulk-accept; deployed in a worktree) [logo]
- **N14** · GIT HISTORY · obsidian-track-changes [logo]
- **N16** · GIT HISTORY · umbridge (the on-prem remote) [logo]
- **N21** · 💲🤖 💤 the lead designer, trackchg-architect-ho2 · opus · high
- **N22** · 💲🤖 a builder (crew), in a scratch worktree · opus
- **N23** · 💲🤖 a cold verifier (crew) · sonnet
- **N27** · 🏗️[logo]🪝▸📝 🛡️ watchbill’s commit-msg hook 0.18 (the plugin has 0.20) 
- **N28** · 🏠⚙️ npm test and test:webkit (Node; Playwright WebKit, the iPad’s engine)
- **N35** · git [logo]
- **N36** · Claude Code: runs the builder’s tool call [claude]
- **N37** · 🏗️[claude]🪝▸🔨 watchbill’s ownership hook: warns, refuses nothing 
- **N38** · the lead designer’s context

## Lines

- **E37** · N21 → N22 · [claude]🚀 STARTS · a builder with its brief [waits]
- **E38** · N22 → N13 · ✎ WRITES text · src/, test/, in its worktree
- **E39** · N22 → N21 · [claude]↩️ hand-back: SHA, what changed, the test tail
- **E40** · N21 → N23 · [claude]🚀 STARTS · a cold verifier [waits]
- **E41** · N23 → N28 · ▶️ RUNS · npm test, npm run test:webkit
- **E42** · N23 → N21 · [claude]↩️ hand-back: pass or fail per check
- **E46** · N21 → N35 · ▶️ RUNS · git merge, git commit (watchbill land)
- **E47** · N35 → N27 · ▶️ RUNS · ▸📝 on commit-msg
- **E48** · N27 → N13 · ✗ COMMITS [logo] [commit-msg: a trailer missing] ⟳ next try · written, uncommitted
- **E49** · N21 → N14 · COMMITS [logo] · the landing, with its Watchbill-Event trailer
- **E51** · N14 → N16 · ⬆️ PUSHES · main, deployed, the tag, by the lead designer
- **E71** · N22 → N36 · ▶️ RUNS · Write or Edit (the tool call)
- **E72** · N36 → N37 · ▶️ RUNS · ▸🔨 on PreToolUse
- **E73** · N37 → N38 · ✎ WRITES text · owned by another seat: a warning
- **E74** · N38 → N22 · 📖 READS the warning, in its next step
