# part-3-approval, numbered: every element with its number

One line per element, in number order. Numbers are stable: an element keeps its number when its text changes, a new element takes the next unused number, and a removed element's number is retired and never reused.

## Groups

- **G3** · EXTERNAL
- **G4** · INSTANCE: one per open vault

## Nodes

- **N1** · PART 3 · How is a whole note approved, and how does any system learn it changed since?
- **N2** · 👤 the human (John)
- **N3** · 💲🤖 a seat of another system (e.g. watchbill’s lead designer) · opus
- **N5** · 📄 a note under review, in one of the human’s vaults [logo]
- **N9** · GIT HISTORY · the note’s repository (a vault in git) [logo]
- **N25** · 🏠⚙️ 🛡️ obsidian-track-changes-agent 0.4.2 (the agent tool): writes marks safely
- **N31** · 🏠⚙️ the Track Changes plugin, jtr.11 (the project’s fork)
- **N33** · the pending index (in memory): counts per note

## Lines

- **E10** · N31 → N2 · [logo]📣 NOTIFIES · the overview’s row and the panel header, with Approve
- **E11** · N2 → N5 · ✗ 👤[logo]✎[logo]✅ WRITES approves [suggestions or unresolved comments open] · refused, a notice
- **E18** · N3 → N5 · ✋ WRITES metadata · review: whole (through watchbill)
- **E19** · N2 → N5 · 👤[logo]✎[logo]✅ WRITES approves [the whole document; frontmatter: status, approved_hash, approved_sha: pending; review removed]
- **E20** · N3 → N25 · ▶️ RUNS · drift --json: exit 0 clean, 10 delta-open, 11 dirty, 12 needs-review
- **E21** · N9 → N25 · 📖 READS the history: the commit that holds the approved text
- **E22** · N3 → N9 · COMMITS [logo] · the approved note (watchbill’s commit, never the tools’)
- **E66** · N5 → N31 · 📖 READS the frontmatter: review, approved_at, approved_hash, track_changes
- **E67** · N31 → N33 · ✎ WRITES text · a row: Needs review, or Dirty: approved, changed since
- **E68** · N3 → N25 · ▶️ RUNS · approve --fill-sha, and waits
- **E69** · N25 → N5 · ✋ WRITES metadata · approved_sha: #lt;the commit#gt;
- **E70** · N31 → N2 · [logo]📣 NOTIFIES · the header: approved, unchanged since; N open since; changed since approval
