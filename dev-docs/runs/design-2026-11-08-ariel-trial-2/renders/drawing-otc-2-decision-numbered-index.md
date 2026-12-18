# otc-2-decision, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · SESSION: the architect’s
- **G2** · EXTERNAL

## Nodes

- **N1** · PART 2 · A DECISION OF THE HUMAN’S, THROUGH THE DESIGN BOARD / the architect asks on a card; the human answers in Obsidian; the daemon wakes the architect
- **N2** · the records: watch.md, decisions.md, build-queue.md, runs [logo]
- **N3** · 📁 the design board: one card per decision [logo]
- **N4** · 👤 the human
- **N5** · 💲🤖 💤 the architect (lead designer seat, trackchg-architect-ho2) · opus · high
- **N6** · 🏗️👁️ watchbill’s board daemon (one per machine)

## Lines

- **E1** · N2 → N5 · 📖 READS the build queue and the decisions
- **E2** · N5 → N3 · ✎ + [logo] WRITES AND COMMITS · a card: Start here, options, one recommendation (watchbill decide)
- **E3** · N5 → N4 · 📣 NOTIFIES · in its tab: the card is ready
- **E4** · N3 → N4 · 📖 READS the card, in the board’s Base
- **E5** · N4 → N3 · [logo]✎ WRITES · his answer, under his heading
- **E6** · N4 → N3 · [logo]✋ WRITES · moves the card to his answer lane
- **E7** · N3 → N6 · 📖 READS the boards
- **E8** · N6 → N5 · [herdr]👁️ the human’s move [live] · daemon
- **E9** · N6 → N5 · [herdr]🚀 STARTS (resume) [💤] · daemon
- **E10** · N5 → N3 · ✎ + [logo] WRITES AND COMMITS · moves it to agent working (watchbill decide --move)
- **E11** · N5 → N2 · ✎ WRITES text · a line in decisions.md, quoting his words
- **E12** · N5 → N3 · ✎ + [logo] WRITES AND COMMITS · applied, with how (watchbill decide --applied)
