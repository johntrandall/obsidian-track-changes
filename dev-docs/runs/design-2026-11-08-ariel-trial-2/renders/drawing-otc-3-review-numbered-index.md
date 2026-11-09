# otc-3-review, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G1** · EXTERNAL

## Nodes

- **N1** · PART 3 · A REVIEW UNDER TRACK CHANGES, IN ONE NOTE / an agent suggests through the agent tool; the human decides in the plugin’s panel and approves
- **N2** · 💲🤖 another system’s seat: watchbill’s lead designer, an editor
- **N3** · 📄 a note in the human’s vault [logo]
- **N4** · 📄 the licensing card, on the other system’s board [logo]
- **N5** · 👤 the human
- **N6** · 🏠⚙️ 🛡️ obsidian-track-changes-agent (the agent tool, a CLI)
- **N7** · 🏠[logo]⚙️ 🛡️ the Track Changes plugin: panel, overview, status bar 

## Lines

- **E1** · N2 → N6 · ▶️ RUNS · obsidian-track-changes-agent suggest, accept --licence
- **E2** · N6 → N2 · ✗ ✎ WRITES [CriticMarkup in the text; track_changes: ignore]
- **E3** · N2 → N3 · 🤖✎[logo]💡 WRITES suggestion [signed author=, date=]
- **E4** · N2 → N3 · 🤖✎[logo]📌 WRITES comment [the reason for the change]
- **E5** · N4 → N6 · 📖 READS · is the card committed, does it name this note
- **E6** · N2 → N3 · 🤖✎[logo]✅ WRITES accepts [its own suggestion, licensed by a card]
- **E7** · N2 → N4 · ✎ + [logo] WRITES AND COMMITS · the accept, on the card’s log (watchbill decide --log)
- **E8** · N2 → N3 · ✋ WRITES metadata · review: whole
- **E9** · N3 → N7 · 📖 READS the marks and the frontmatter
- **E10** · N5 → N3 · 👤[logo]✎[logo]✅ WRITES accepts [a suggestion, in the panel]
- **E11** · N5 → N3 · 👤[logo]✎[logo]❌ WRITES rejects [a suggestion]
- **E12** · N5 → N3 · 👤[logo]✎[logo]📌 WRITES comment [a reply]
- **E13** · N5 → N3 · [logo]✎ WRITES text · marks a thread resolved (resolved= on its root)
- **E14** · N7 → N3 · ✗ ✎ WRITES [the note drifted; the anchor is not unique] · the edit is dropped
- **E15** · N5 → N3 · 👤[logo]✎[logo]✅ WRITES approves [the whole note, into its frontmatter]
- **E16** · N7 → N5 · ✗ ✎ WRITES [Approve: suggestions or unresolved comments open]
- **E17** · N3 → N2 · 📖 READS · drift: clean, delta-open, dirty, needs-review
- **E18** · N2 → N3 · ✋ WRITES metadata · approved_sha, filled (approve --fill-sha)
