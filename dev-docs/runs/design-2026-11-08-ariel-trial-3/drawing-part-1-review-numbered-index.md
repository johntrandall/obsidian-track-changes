# part-1-review, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · SESSION: an editor’s, in another system
- **G3** · EXTERNAL
- **G4** · INSTANCE: one per open vault

## Nodes

- **N1** · PART 1 · How does an agent’s suggestion reach the human, and his answer come back?
- **N2** · 👤 the human (John)
- **N5** · 📄 a note under review, in one of the human’s vaults [logo]
- **N6** · 📄 a hold file (hold.md), the human’s: agents wait
- **N7** · 📄 Obsidian’s workspace.json: the open tabs
- **N19** · 💲🤖 an editor seat of another system (watchbill’s editor) · opus
- **N20** · 🏠[claude]👁️ the agent tool’s watch, under Monitor: the human’s new marks 
- **N25** · 🏠⚙️ 🛡️ obsidian-track-changes-agent 0.4.2 (the agent tool): writes marks safely
- **N31** · 🏠⚙️ the Track Changes plugin, jtr.11 (the project’s fork)

## Lines

- **E2** · N19 → N25 · ▶️ RUNS · suggest (signed: author=, date=), and waits for its exit
- **E3** · N6 → N25 · 📖 READS the hold file, if there is one
- **E4** · N7 → N25 · 📖 READS the open tabs (and Obsidian’s CLI)
- **E5** · N25 → N19 · ✗ ▶️ RUNS [a hold file, the note open, or the human typing] ⟳ later
- **E6** · N19 → N5 · 🤖✎[logo]💡 WRITES suggestion [with its rationale comment]
- **E7** · N5 → N31 · 📖 READS the note: parses the six marks
- **E10** · N31 → N2 · [logo]📣 NOTIFIES · the review panel’s cards, the overview, the status-bar count
- **E11** · N2 → N5 · 👤[logo]✎[logo]✅ WRITES accepts [a suggestion; Reject is the same with ❌]
- **E12** · N2 → N5 · 👤[logo]✎[logo]📌 WRITES comment [a reply; Mark resolved writes resolved=]
- **E13** · N2 → N6 · [logo]✎ WRITES text · creates or deletes the hold file
- **E14** · N19 → N20 · [claude]🚀 STARTS · watch on the note, until its timeout
- **E15** · N5 → N20 · 📖 READS the note’s mtime, then its marks
- **E16** · N20 → N19 · 👁️ the human’s new marks [settled] · self-armed
- **E17** · N19 → N5 · 🤖✎[logo]📌 WRITES comment [its answer; then acknowledged=]
- **E60** · N19 → N5 · 🤖✎[logo]✅ WRITES accepts [its own suggestion, licensed by a card]
