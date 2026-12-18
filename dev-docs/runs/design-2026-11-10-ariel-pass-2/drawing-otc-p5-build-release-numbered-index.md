# otc-p5-build-release, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G7** · SESSION: the lead designer’s

## Nodes

- **N1** · 👤 the human
- **N22** · 📁 .obsidian/plugins/track-changes/ (main.js, manifest.json, styles.css) @person:project
- **N28** · 💲🤖 💤🗂️ the lead designer (trackchg-architect-ho2) · opus · high 
- **N29** · 💲🤖 🪆 a builder · opus 
- **N31** · 📄 CLAUDE.md [claude]@project 
- **N35** · 📁 dev-docs/design-board/ (cards) [git]
- **N36** · 📁 src/, test/, styles.css (a worktree) [git]
- **N42** · GIT HISTORY · obsidian-track-changes
- **N43** · 🌐 umbridge (Forgejo, on-prem)
- **N44** · 🌐 GitHub: johntrandall/obsidian-track-changes (the fork)
- **N45** · 🌐 the fork’s GitHub releases (2.3.0-jtr.N)
- **N46** · 🏠⚙️ scripts/update-open-vaults.sh
- **N51** · ⊞ 🛡️ git and its hooks [git]@local  · opens otc-p5-build-release
- **N52** · ⊞ launchd and its jobs 🕹️@per-user

## Lines

- **E53** · N1 → N28 · [herdr]💬 in its tab
- **E57** · N28 → N35 · ✎ WRITES text · a reply on a card ⟳ on a card or an intake note · daemon ⊞ · opens otc-p5-build-release
- **E58** · N1 → N35 · [obsidian]✋ WRITES · drags a card (his verdict)
- **E59** · N31 → N28 · 📖 READS CLAUDE.md
- **E60** · N28 → N1 · 📣 NOTIFIES · in its tab: a card is ready
- **E61** · N28 → N29 · [claude]🚀 STARTS · a builder with its brief, in a worktree [waits]
- **E62** · N29 → N28 · [claude]↩️ hand-back: built, tested, screenshot looked at
- **E63** · N29 → N36 · ✎ WRITES text · src/ and test/
- **E79** · N42 → N43 · ⬆️ PUSHES · main and the deployed branch, by the lead designer
- **E80** · N42 → N44 · ⬆️ PUSHES · the tag 2.3.0-jtr.N, by the lead designer (make release)
- **E81** · N28 → N45 · ✎ WRITES text · gh release create: main.js, manifest.json, styles.css [the human’s yes, a screenshot pass]
- **E82** · N28 → N46 · ▶️ RUNS · update-open-vaults.sh <vault>…
- **E83** · N46 → N22 · ✎ WRITES text · the release’s three files [no window raised, BRAT left as found]
- **E88** · N42 → N43 · ⬆️ PUSHES · every local branch to refs/mirror/susanbones/, by git-branch-mirror
- **E107** · N28 → N51 · COMMITS · the change, with its trailers [explicit paths]; continued N51 → N42 · [let through]
- **E108** · N51 → N28 · 📨 denied · the commit [commit-msg: no trailer] ⟳ next try
- **E109** · N52 → N51 · ▶️ RUNS · git push umbridge (every local branch)
