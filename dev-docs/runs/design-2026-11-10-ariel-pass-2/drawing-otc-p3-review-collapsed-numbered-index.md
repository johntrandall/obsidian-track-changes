# otc-p3-review-collapsed, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G4** · EXTERNAL: a watchbill system (its editor seat)
- **G5** · SESSION: the editor seat’s
- **G6** · EXTERNAL: obsidian-track-changes-agent

## Nodes

- **N1** · 👤 the human
- **N2** · Obsidian (desktop, SusanBones) [obsidian]
- **N17** · 📄 a note in a vault [track-changes] 🔒 
- **N20** · 📄 data.json, the plugin settings @person:project
- **N21** · 📄 community-plugins.json (which plugins are on) @person:project
- **N24** · 💲🤖 🗂️ an editor seat · opus 
- **N49** · ⊞ the Track Changes plugin @person:project · opens otc-p4-review-expanded
- **N50** · ⊞ 🛡️ obsidian-track-changes-agent [claude]@user  · opens otc-p2-agent-write-expanded

## Lines

- **E11** · N21 → N2 · 📖 READS which plugins are on
- **E25** · N2 → N17 · ✎ WRITES text · saves the buffer [about 2 s after the last change] [without criticmarkup-<hash>.lock]
- **E36** · N17 → N24 · 📖 READS the marks (list)
- **E97** · N1 → N49 · 👤[obsidian]✎[track-changes]✅ WRITES accepts [a suggestion, from its card] [without criticmarkup-<hash>.lock]; continued N49 → N17 · [let through]
- **E98** · N1 → N49 · 👤[obsidian]✎[track-changes]❌ WRITES rejects [a suggestion, from its card]; continued N49 → N17 · [let through]
- **E99** · N1 → N49 · 👤[obsidian]✎[track-changes]📌 WRITES comment [a reply in a thread]; continued N49 → N17 · [let through]
- **E100** · N1 → N49 · 👤[obsidian]✎[track-changes]✅ WRITES approves [the whole document, no open marks]; continued N49 → N17 · [let through]
- **E101** · N1 → N49 · [obsidian]✋ WRITES · a setting (author name, colours, panel place); continued N49 → N20 · [let through]
- **E102** · N2 → N49 · 🚀 STARTS · at load [listed in community-plugins.json]
- **E103** · N17 → N49 · 📖 READS every note [batched, after onLayoutReady]
- **E104** · N49 → N1 · 📣 NOTIFIES · the pending count in the status bar and the overview
- **E105** · N24 → N50 · 🤖✎[track-changes]💡 WRITES suggestion [signed, with a rationale comment]; continued N50 → N17 · [let through]
- **E106** · N50 → N24 · 📨 denied · the write [hold switch on, a conflict copy, or Inkling on]
