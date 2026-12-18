# otc-p2-agent-write-expanded, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · HOST: SusanBones, until a reboot
- **G4** · EXTERNAL: a watchbill system (its editor seat)
- **G5** · SESSION: the editor seat’s
- **G6** · EXTERNAL: obsidian-track-changes-agent

## Nodes

- **N1** · 👤 the human
- **N12** · 📄 criticmarkup-<hash>.lock (in $TMPDIR)
- **N17** · 📄 a note in a vault [track-changes] 🔒 
- **N18** · 📄 the hold switch (.track-changes-hold)
- **N19** · 📄 a Sync conflict copy of the note
- **N21** · 📄 community-plugins.json (which plugins are on) @person:project
- **N24** · 💲🤖 🗂️ an editor seat · opus 
- **N25** · [claude]👁️ obsidian-track-changes-agent watch (under Monitor) 
- **N26** · ⚙️ 🛡️ obsidian-track-changes-agent (suggest, comment, revise) [claude]@user 

## Lines

- **E7** · N1 → N17 · [obsidian]✎ WRITES text · types in the note [without criticmarkup-<hash>.lock]
- **E8** · N1 → N18 · [obsidian]✎ WRITES text · creates, later deletes, the hold switch
- **E36** · N17 → N24 · 📖 READS the marks (list)
- **E37** · N24 → N26 · ▶️ RUNS · suggest, comment, or revise
- **E38** · N18 → N26 · 📖 READS whether a hold switch exists (up to the vault root)
- **E39** · N19 → N26 · 📖 READS whether a conflict copy exists
- **E40** · N21 → N26 · 📖 READS whether Inkling is on
- **E41** · N17 → N26 · 📖 READS the note’s mtime [until quiet] ⟳ every second
- **E42** · N24 → N12 · ✋ WRITES · claims criticmarkup-<hash>.lock [if free, else wait]
- **E43** · N24 → N17 · 🤖✎[track-changes]💡 WRITES suggestion [signed, with a rationale comment]
- **E44** · N17 → N26 · 📖 READS the note again [after the verify delay, or exit 3]
- **E45** · N24 → N12 · ✋ WRITES · releases criticmarkup-<hash>.lock [on exit]
- **E46** · N26 → N24 · 📨 denied · the write [hold switch on, a conflict copy, or Inkling on]
- **E47** · N24 → N25 · [claude]🚀 STARTS · watch the note [until a summary, or its timeout]
- **E48** · N17 → N25 · 📖 READS the note’s mtime [every 10 s, then settled]
- **E49** · N25 → N24 · 👁️ the human’s new marks · self-armed
- **E50** · N24 → N17 · 🤖✎[track-changes]📌 WRITES comment [a reply to the human’s comment]
