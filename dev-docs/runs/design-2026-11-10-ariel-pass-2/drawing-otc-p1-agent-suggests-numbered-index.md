# otc-p1-agent-suggests, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G4** · EXTERNAL: a watchbill system (its editor seat)
- **G5** · SESSION: the editor seat’s

## Nodes

- **N1** · 👤 the human
- **N17** · 📄 a note in a vault [track-changes] 🔒 
- **N18** · 📄 the hold switch (.track-changes-hold)
- **N24** · 💲🤖 🗂️ an editor seat · opus 

## Lines

- **E7** · N1 → N17 · [obsidian]✎ WRITES text · types in the note [without criticmarkup-<hash>.lock]
- **E8** · N1 → N18 · [obsidian]✎ WRITES text · creates, later deletes, the hold switch
- **E36** · N17 → N24 · 📖 READS the marks (list)
- **E90** · N24 → N17 · ✋ WRITES · claims the note · via 🔒🛡️ criticmarkup-<hash>.lock ⊞ [if free, else wait]
- **E91** · N24 → N17 · 🤖✎[track-changes]💡 WRITES suggestion [signed, with a rationale comment] · via 🛡️ obsidian-track-changes-agent ⊞ · opens otc-p2-agent-write-expanded
- **E92** · N24 → N17 · 🤖✎[track-changes]📌 WRITES comment [a reply to the human’s comment] · via 🛡️ obsidian-track-changes-agent ⊞ · opens otc-p2-agent-write-expanded
- **E93** · N24 → N17 · ✋ WRITES · releases the note · via 🔒🛡️ criticmarkup-<hash>.lock ⊞
- **E94** · N1 → N17 · 👤[obsidian]✎[track-changes]✅ WRITES accepts [a suggestion, from its card] [without criticmarkup-<hash>.lock] · via the Track Changes plugin ⊞ · opens otc-p4-review-expanded
- **E95** · N1 → N17 · 👤[obsidian]✎[track-changes]❌ WRITES rejects [a suggestion, from its card] · via the Track Changes plugin ⊞ · opens otc-p4-review-expanded
- **E96** · N1 → N17 · 👤[obsidian]✎[track-changes]📌 WRITES comment [a reply in a thread] · via the Track Changes plugin ⊞ · opens otc-p4-review-expanded
