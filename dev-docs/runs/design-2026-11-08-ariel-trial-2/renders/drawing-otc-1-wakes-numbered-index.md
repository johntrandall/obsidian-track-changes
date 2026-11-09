# otc-1-wakes, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · SESSION: the architect’s
- **G2** · EXTERNAL

## Nodes

- **N1** · PART 1 · WHAT WAKES THE ARCHITECT / the human, the board daemon, another system’s doorbell or note, its own probes, its successor
- **N2** · 👤 the human
- **N3** · 📁 the design board: one card per decision [logo]
- **N4** · 💲🤖 another system’s seat: watchbill’s lead designer, an editor
- **N5** · 📁 intake/: notes from other systems [logo]
- **N6** · the source: src, test, docs, CLAUDE.md [logo]
- **N7** · 💲🤖 the architect’s successor (trackchg-architect-ho3)
- **N8** · 💲🤖 💤 the architect (lead designer seat, trackchg-architect-ho2) · opus · high
- **N9** · 🏠[claude]👁️ the watch.md probes, under Monitor (when armed) 
- **N10** · 🏗️👁️ watchbill’s board daemon (one per machine)

## Lines

- **E1** · N2 → N8 · [herdr]💬 in its tab
- **E2** · N2 → N3 · [logo]✋ WRITES · moves a card to its answer lane
- **E3** · N3 → N10 · 📖 READS the boards
- **E4** · N10 → N8 · [herdr]👁️ the human’s move [live] · daemon
- **E5** · N10 → N8 · [herdr]🚀 STARTS (resume) [💤] · daemon
- **E6** · N4 → N5 · ✎ WRITES text · an intake note
- **E7** · N4 → N8 · [herdr]🔔 doorbell · pane: read the intake note
- **E8** · N5 → N8 · 📖 READS the intake note
- **E9** · N4 → N8 · [claude]📨 note · direct: a question, a release notice
- **E10** · N8 → N9 · [claude]🚀 STARTS · the probes, with a rule and a lifetime
- **E11** · N6 → N9 · 📖 READS the source (the suite, the build)
- **E12** · N9 → N8 · 👁️ a probe failed · self-armed
- **E13** · N8 → N7 · [herdr]🚀 STARTS · a seat (herdr-lifecycle spawn), with a handoff brief
- **E14** · N7 → N8 · [herdr]🤝 relief · pane: taking over the architect’s job
