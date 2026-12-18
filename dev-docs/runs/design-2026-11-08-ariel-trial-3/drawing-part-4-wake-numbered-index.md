# part-4-wake, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G2** · SESSION: the lead designer’s
- **G3** · EXTERNAL

## Nodes

- **N1** · PART 4 · What wakes the lead designer, asleep between cycles?
- **N2** · 👤 the human (John)
- **N3** · 💲🤖 a seat of another system (e.g. watchbill’s lead designer) · opus
- **N4** · 💲🤖 watchbill’s release lead · sonnet
- **N10** · 📁 the decision board: dev-docs/design-board/, decisions.md [logo]
- **N11** · 📁 intake/: outsiders’ notes [logo]
- **N12** · the daemon’s held wakes, per seat
- **N14** · GIT HISTORY · obsidian-track-changes [logo]
- **N21** · 💲🤖 💤 the lead designer, trackchg-architect-ho2 · opus · high
- **N26** · 🏗️👁️ watchbill’s board daemon (one per machine): watches the boards and intake

## Lines

- **E23** · N3 → N11 · ✎ + [logo] WRITES AND COMMITS · an intake note (watchbill intake send)
- **E24** · N3 → N21 · [herdr]🔔 doorbell · pane: read the intake note
- **E25** · N2 → N10 · [logo]✋ WRITES · drags a card: his verdict
- **E26** · N10 → N26 · 📖 READS the board
- **E27** · N11 → N26 · 📖 READS the intake folder
- **E28** · N26 → N14 · COMMITS [logo] · the human’s verdict, with its trailer
- **E29** · N26 → N21 · [herdr]👁️ his verdict, a new intake note [live] · daemon
- **E30** · N26 → N21 · [herdr]🚀 STARTS · resume [💤] · daemon
- **E31** · N26 → N12 · ✎ WRITES text · the wake, held [none live, or the human’s focus on its pane]
- **E32** · N2 → N21 · [herdr]💬 in its tab
- **E33** · N4 → N21 · [herdr]📨 note · pane: watchbill 0.10.x released, refresh the hooks
- **E34** · N10 → N21 · 📖 READS the board and decisions.md
- **E35** · N11 → N21 · 📖 READS the intake note
