# otc-p4-review-expanded, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · HOST: SusanBones, until a reboot
- **G2** · PROCESS: Obsidian on SusanBones, until it quits
- **G3** · HOST: the iPad

## Nodes

- **N1** · 👤 the human
- **N2** · Obsidian (desktop, SusanBones) [obsidian]
- **N3** · 🏠⚙️ the Track Changes plugin (main.js, onload) @person:project
- **N4** · 🏠⚙️ the review panel (its buttons, rebaseEdits, applyEditsToFile)
- **N5** · 🏠[obsidian]🪝 on vault modify, create, delete, rename (VaultIndex) 
- **N6** · 🏠[obsidian]🪝 on editor-change, active-leaf-change (the panel re-renders) 
- **N8** · the vault index: one FileSummary per note (in memory)
- **N9** · the editor buffer of the open note, with its undo stack (in memory)
- **N10** · the hidden editor of a note in reading mode (loaded, not reloaded)
- **N15** · Obsidian for iOS (the iPad) [obsidian]
- **N16** · 📄 the same note, the iPad copy [track-changes]
- **N17** · 📄 a note in a vault [track-changes] 🔒 
- **N20** · 📄 data.json, the plugin settings @person:project
- **N21** · 📄 community-plugins.json (which plugins are on) @person:project
- **N23** · 🌐 Obsidian Sync: the vault on its servers

## Lines

- **E1** · N1 → N17 · 👤[obsidian]✎[track-changes]✅ WRITES accepts [a suggestion, from its card] [without criticmarkup-<hash>.lock]
- **E9** · N3 → N1 · 📣 NOTIFIES · the pending count in the status bar and the overview
- **E10** · N2 → N3 · 🚀 STARTS · at load [listed in community-plugins.json]
- **E11** · N21 → N2 · 📖 READS which plugins are on
- **E13** · N20 → N3 · 📖 READS the settings (loadSettings)
- **E16** · N2 → N5 · ▶️ RUNS · on modify, create, delete, rename
- **E17** · N17 → N5 · 📖 READS the changed note
- **E18** · N5 → N8 · ✎ WRITES text · its counts (summarizeSource)
- **E19** · N8 → N3 · 📖 READS the index (status bar, overview)
- **E20** · N2 → N4 · ▶️ RUNS · on a button click
- **E21** · N9 → N4 · 📖 READS the note’s text [editing mode]
- **E22** · N17 → N4 · 📖 READS the note through the vault [reading mode]
- **E23** · N4 → N9 · ✎ WRITES text · the rebased edits (EditorView.dispatch) [editing mode]
- **E24** · N4 → N17 · ✎ WRITES text · the rebased edits (Vault.process) [reading mode, or not open]
- **E25** · N2 → N17 · ✎ WRITES text · saves the buffer [about 2 s after the last change] [without criticmarkup-<hash>.lock]
- **E26** · N2 → N9 · ✎ WRITES text · reloads an external write [editing mode]
- **E27** · N2 → N6 · ▶️ RUNS · on editor-change, active-leaf-change
- **E28** · N9 → N6 · 📖 READS the buffer (the panel re-renders, debounced)
- **E32** · N2 → N23 · ✎ WRITES text · uploads the changed note
- **E33** · N23 → N15 · 📖 READS the changed note
- **E34** · N15 → N16 · ✎ WRITES text · the iPad copy
