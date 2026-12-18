# part-2-panel-accept, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G3** · EXTERNAL
- **G4** · INSTANCE: one per open vault

## Nodes

- **N1** · PART 2 · What does one Accept in the panel read and write, and when is it dropped?
- **N2** · 👤 the human (John)
- **N5** · 📄 a note under review, in one of the human’s vaults [logo]
- **N19** · 💲🤖 an editor seat of another system (watchbill’s editor) · opus
- **N24** · Obsidian: loads each vault’s plugins [logo]
- **N31** · 🏠⚙️ the Track Changes plugin, jtr.11 (the project’s fork)
- **N32** · the open editor’s text (CodeMirror, in memory)
- **N33** · the pending index (in memory): counts per note

## Lines

- **E1** · N24 → N31 · ▶️ RUNS · the plugin’s handler, on vault modify or editor-change (debounced)
- **E6** · N19 → N5 · 🤖✎[logo]💡 WRITES suggestion [while the human reviews: the note drifts]
- **E7** · N5 → N31 · 📖 READS the note [reading mode, or no editor open]
- **E8** · N32 → N31 · 📖 READS the editor’s text [editing mode]
- **E9** · N31 → N33 · ✎ WRITES text · the note’s counts
- **E10** · N31 → N2 · [logo]📣 NOTIFIES · the card is gone; the header counts
- **E61** · N2 → N31 · ▶️ RUNS · Accept on a card (the click; no confirmation)
- **E62** · N31 → N32 · ✎ WRITES text · the rebased edit, by EditorView.dispatch [editing mode: on the human’s undo stack]
- **E63** · N31 → N5 · ✎ WRITES text · the rebased edit, by Vault.process [reading mode, or no editor open]
- **E64** · N31 → N5 · ✗ ✎ WRITES [the mark’s anchor moved and is not unique within 200 characters] · dropped, the note as it was
- **E65** · N24 → N5 · ✎ WRITES text · saves the editor’s text to the file
