# Field trial round 3: obsidian-track-changes drawn in Ariel

## Start here

This is the round-three field-trial report from the watchbill system **obsidian-track-changes** to **Ariel**, the visual notation for agentic workflows (`/Users/johnrandall/dev/ariel-notation/README.md`, read from its main checkout at 64ac227). The brief, written by Ariel's lead designer ariel-lead-designer-ho3, asked one helper designer per system to read Ariel cold, draw its own system as one whole drawing and three to six part drawings with Ariel's reference implementation (`notation/notation.py` and `render.sh`), keep a hesitation log, and report what Ariel lacked, confused, or clarified. I am trial3-helper-bsdiantrackchanges (helper designer, Opus, session 2ec8a699-76cb-4a8b-af65-2bec8fa929a7), working 2026-11-08 from 23:23 to 23:40 EST. I did not open any earlier trial's report or folder.

Terms used below: a **line** is one act between two boxes, numbered E; a **node** is a box or a cylinder, numbered N; a **frame** is a large rectangle saying where nodes live (SESSION, EXTERNAL, INSTANCE), numbered G. **The check** is `Edges` in `notation.py`, which refuses a line whose label does not start with its kind, and `e.agreement()`, which warns on a subject or object the agreement table (README section 2) forbids. **The registry** is `model.numbers.json`, the numbers file all seven drawings share (`--registry`). Every claim about Ariel is marked Verified (read in the README or the code), Observed (seen in a render), or Inferred. The raw material is `log.md` beside this report, one line per hesitation with its time and cost.

## 1. My system in one paragraph, and the drawings

obsidian-track-changes is John's fork of the Obsidian plugin Track Changes, which shows CriticMarkup suggestions in a side panel for him to accept, reject, comment on, resolve, and approve, with no state outside the note; beside it is its agent tool, `obsidian-track-changes-agent` (0.4.2), a command-line program the agents of other watchbill systems (an editor seat, a lead designer) use to write signed suggestions and comments into his notes, which refuses while he holds the note or is typing, and which tells any system whether an approved note has drifted. The system has one seat, its lead designer trackchg-architect-ho2 (Opus, asleep), which builds with crew in worktrees, lands through watchbill's commit tool and commit-msg hook, releases the fork on GitHub, and rolls each release into every open vault; watchbill's board daemon wakes it for the human's verdicts and for intake notes. As it runs on 2026-11-08: plugin 2.3.0-jtr.11, nine decisions open on John's board, the seat asleep.

| Drawing | Question it answers | Lines | Source | PNG | Status |
| --- | --- | --- | --- | --- | --- |
| Whole system | everything that acts, holds, wakes, and commits | 59 | `gen-obsidian-track-changes.py` | `_renders/png/obsidian-track-changes.png` (1990×1306, an index); 13 tiles in `_renders/large/obsidian-track-changes/` | spike |
| Part 1 | How does an agent's suggestion reach the human, and his answer come back? | 15 | `gen-part-1-review.py` | `_renders/png/part-1-review.png` | spike |
| Part 2 | What does one Accept in the panel read and write, and when is it dropped? | 11 | `gen-part-2-panel-accept.py` | `_renders/png/part-2-panel-accept.png` | spike |
| Part 3 | How is a whole note approved, and how does any system learn it changed since? | 12 | `gen-part-3-approval.py` | `_renders/png/part-3-approval.png` | spike |
| Part 4 | What wakes the lead designer, asleep between cycles? | 13 | `gen-part-4-wake.py` | `_renders/png/part-4-wake.png` | spike |
| Part 5 | How does a change get built, checked, and landed? | 15 | `gen-part-5-build.py` | `_renders/png/part-5-build.png` | spike |
| Part 6 | How does a fork release reach the human's vaults? | 12 | `gen-part-6-release.py` | `_renders/png/part-6-release.png` | spike |

All paths are under `/Users/johnrandall/dev/obsidian-track-changes/dev-docs/runs/design-2026-11-08-ariel-trial-3/`; the nodes are in `nodes.py`, the part drawings' shared frame in `part.py`, the registry in `model.numbers.json`, and each drawing's numbered list in `drawing-<name>-numbered-index.md`. They describe the system fairly, and parts 1, 2, 3, and 5 are the clearest pictures of it I know of. I leave them as spikes for two reasons: this system keeps no design folder and gives `README.md` and `dev-docs/**` to its lead designer alone (`dev-docs/owners.yaml`), who is asleep; and the shared registry gives two numbers to two different lines each (E1 and E11, section 6 below), so the numbers are not yet safe to talk about. Adopting them is the lead designer's call.

## 2. Did drawing it flush out latent ambiguities in my own system?

Yes, five, all found because a line had to start somewhere or a box had to sit in one frame. None is fixed here (the brief: draw it as it runs); each is one line for this system's lead designer, recorded in this report in its run folder, which it reads on waking. None is a decision for John, so no card.

- **Auto release is on in the decisions and off in watchbill** (Verified). `dev-docs/decisions.md` line 25: "2026-11-02 · DECIDED · Auto release mode", John's words "You can ship freely now in uh auto release mode."; `watchbill status .` says "AUTO-RELEASE off". Drawing part 6, I had to decide what starts a release: nothing does but the seat when something else wakes it, so the "daily 07:00" in status never fires. Whole drawing E52 to E57; part 6.
- **Nothing runs the probes while the seat sleeps** (Verified). `dev-docs/watch.md` keeps its probes as a Markdown table ("run on waking, and by a bounded watch when one is armed"), not as the `yaml probes` blocks the daemon runs, and no watch is armed. So "How John is told: a failed probe … one PushNotification" can never fire while the seat is asleep; I drew E58 (📣 NOTIFIES [a probe failed]) from a 💤 seat and saw it hang from nothing.
- **Is the agent tool in this system?** (Verified) The README calls it a "Sibling system", the agent tool's own README (line 4) calls itself a "watchbill system (architect seat only…)", but `watchbill systems list` has no row for it, and the lead designer's handoff brief (`dev-docs/runs/2026-11-05-handoff/briefs/architect.md`) says this seat is "the architect … of the Track Changes fork and its sibling agent tool". I drew the tool and its GIT HISTORY (N25, N15) inside this system.
- **owners.yaml has no row for a helper's run folder** (Verified). Every write I made in the run folder the brief named drew the ownership hook's warning ("owned by architect, not by helper-designer …"). Part 5, E72 to E74, draws that hook from the inside.
- **Who writes `review: whole`?** (Inferred) The contract (`dev-docs/contracts/watchbill.md`) says "watchbill writes and clears them", naming no seat or verb. I drew "a seat of another system, through watchbill" (E18). Close to it: after watchbill commits an approved note, `approve --fill-sha` writes `approved_sha` into the note's frontmatter (part 3, E69), which leaves the file changed after the commit; which commit carries that, the contract does not say.

## 3. Where was I confused about Ariel, as opposed to about my system?

- **The line template's actor slot.** Section 2, "The line label and its slots": "`[✗][actor][carrier][kind glyph] VERB · what [guard] ⟳ when · owner`; the `[actor]` slot is filled only on a Track Changes act …". I re-read it to learn whether a failed Track Changes act puts ✗ before the actor glyph. The template's order answered it (✗ first), and `Edges` accepted `✗ 👤…✅` (part 3, E11).
- **A tool that is itself the gate.** Section 2, "Whose line a tool's act is": "The two are never both drawn for one act, but for the one case section 4 draws, a commit or a write through a drawn hook". My agent tool refuses a write (a hold file, the note open, the human typing); it is not a hook on the call but the call. No sentence resolved it; I drew both the ▶️ RUNS and the agent's own 🤖✎💡 WRITES (whole E2, E5, E6; part 1).
- **Whose project's 🏠?** Section 6, Watcher: "🏠<claude>👁️ a project's own watcher script, run by `Monitor` … the project's". My agent tool's `watch` runs under the Monitor of another system's editor; the script is my project's, the session is theirs. I drew 🏠 (N20) meaning "this drawing's project", which the README never says.
- **A seat of another system with a watcher of its own.** Section 3, Actors: "an agent of another system is 🤖, drawn outside the frame with its system named". But its self-armed watcher must sit "in its agent's SESSION frame" (section 6, Wake). I gave the other system's editor a SESSION frame (G1).
- **A 💤 seat with acts.** The lead designer is asleep today (tab mark 💤, PLATFORMS.md, watchbill), and every build and release line starts from it. I read the tab mark as today's state and the lines as what it does when live; the README does not say which a reader should take.

## 4. Was the lexicon sufficient?

Mostly; the orchestration half of my system (wakes, crew, landing, release) drew with nothing invented. The product half (a plugin inside an app) and the review acts did not. Every workaround, with the rule I would add:

| What it is | What I did | The mark or rule I would add |
| --- | --- | --- |
| The plugin: the project's program run inside a platform (Obsidian) | 🏠⚙️ plus "(the project's fork)" in the name, and Obsidian 🚀 STARTS it (E1) | Section 3: `[owner][platform]⚙️` keeps its gear when an owner mark is present (🏠<obsidian>⚙️), as 🏠<git>🪝 keeps its hook; `node()` then must not replace the gear. Today `node('program', platform='obsidian')` makes Obsidian itself (Verified, `notation.py` line 257) |
| The editor's text and the pending index, stores that die with Obsidian's process | inside the INSTANCE frame with the plugin (N32, N33), knowingly against section 3: "A store is drawn outside every frame … The one exception is an agent's context" | Widen the exception: a store held in a process's memory sits in the frame of the process that holds it. The stale-panel bug of 2026-11-04 was the gap between N32 and the file N5; leaving N32 out hides it |
| Obsidian calling the plugin's handler on `modify` or `editor-change` | ▶️ RUNS · the plugin's handler, on vault modify (part 2, E1, sharing its number by the registry bug) | A sentence in section 4: a platform calling a program's handler at an event is ▶️ RUNS `· on <event>`, the hook's form without the 🪝 node; a trigger only ever wakes an agent |
| Resolve, reopen, acknowledge, withdraw, a reply that clears both flags | folded into the guards of comment lines (E12 "[Mark resolved writes resolved=]", E17 "[then acknowledged=]") | Track Changes acts for resolve (👤, the human's flag) and acknowledge (🤖, an agent's flag), with action glyphs; they are this system's main acts after accept |
| The whole-document Approve, which writes frontmatter (`status`, `approved_hash`, `approved_sha: pending`) | ✎ + ✅ approves, as section 6 says ("never ✋ metadata, whoever makes it"), with the frontmatter in the guard (E19) | Say in section 6 that an approve is ✎✅ even where it lands in frontmatter, or allow ✋✅ |
| The agent tool, a gate inside the call | both the ▶️ RUNS and the act (E2, E5, E6) | Extend the exception in "Whose line a tool's act is" to a tool whose box carries 🛡️ |
| The human clicking Accept in the panel (a program's UI) | 👤 ▶️ RUNS · Accept on a card (part 2, E61), the table's "an actor ▶️ RUNS a script or a command" | A sentence: the human operating a program's command is ▶️ RUNS, and the program is then the actor of the write it makes on its own logic (rebase, drop) |
| The panel, overview, and status bar showing what is pending | <obsidian>📣 NOTIFIES (E10, E70) | Nothing to add; section 4's "reads it when looking" fits a panel. One example "in its panel" would help |
| The hold file, a human's lock agents respect | a store the tool 📖 READS, and ✗ ▶️ RUNS [a hold file …] (E3, E5) | Nothing; it drew cleanly |

Used: from section 4, 📖 READS, ✎ WRITES text, ✋ WRITES metadata, 🚀 STARTS, ▶️ RUNS, COMMITS, ✎ + WRITES AND COMMITS, ⬆️ PUSHES, 📣 NOTIFIES, and ✗; never ⏹️ STOPS. Of the five triggers, 💬 Chat, 👁️ Watch (daemon and self-armed), and the Message (📨 note, 🔔 doorbell, ↩️ hand-back); never ⏰ Clock (the system has no clock), ⏭️ Next, or 🤝 relief (its reliefs are history, not running). Marks: the Claude, herdr, and Obsidian carriers, guards, owner words `· daemon` and `· self-armed` (never `· launchd`), ⟳, the model and effort words, the 💤 tab mark, 🛡️, the event marks ▸📝 and ▸🔨, the store marks (Track Changes, Git), 🌐 in a store's kind slot, and the INSTANCE frame. Constructions: wake, watcher, mini-watcher, subagent and hand-back with `[waits]`, hook (a refusing commit-msg hook and a warn-only PreToolUse hook writing the agent's context), a write through a hook, Track Changes, and a drop (as WRITES AND COMMITS plus a doorbell); never the launchd job, automation, lane, key, ASPIRATIONAL, or NOT INSTALLED.

## 5. What was difficult to understand?

- Section 2, "The line label and its slots": one paragraph of about 230 words carries the template, the actor slot, the order of ✗, the hybrid glyph, when *what* is left out ("which is left out where the words read on from the verb as a sentence"), the guard, ⟳, and the owner word. I re-read it once. A table with one row per slot, as the node label has, would read faster.
- Section 2, the "Whose line a tool's act is" bullet: about 170 words with an exception inside an exception ("The two are never both drawn for one act, but for the one case section 4 draws …"). I re-read it twice while drawing.
- The watcher's two owners: split between section 5, Owner words ("The owner word names who keeps the timer; whose rule the watcher checks is the owner mark on its box") and section 6, Watcher ("Every watch has two owners"). Read together they are clear; apart, I went back once.
- Nothing in the pictures confused me; the shape table in section 3 and the tiles 07 and 09 settled the watcher and hook forms at a glance.

## 6. What was difficult to use?

- **The shared registry gives one number to two lines** (Verified in the registry, Observed in the indexes). README section 8: "a line between the same two nodes keeps its number across them"; `number-drawing.py`'s docstring: "a line takes the key whose recorded words match its own, exactly first and then the closest". With the whole drawing rendered first, part 2's new line Obsidian ▶️ RUNS the plugin's handler took **E1**, the whole drawing's Obsidian 🚀 STARTS the plugin, and part 3's refused Approve (✗ … approves) took **E11**, the whole drawing's Accept; the registry's recorded words for `HU>NOTE#1` were overwritten with the refused Approve's. (E10 likewise names three plugin-to-human NOTIFIES lines with different words in the whole drawing, part 2, and part 3; those are close enough to be one act, so "closest" did right there, and the threshold is the whole question.) Each drawing re-renders stably, but one number names two lines in one model, against section 7: "an element has one number in every drawing that shows it". A threshold on "closest", and never rewriting a key's words from a drawing that did not seed it, would fix it.
- **A Python name collision the README's pattern invites** (Verified: one rename fixed it). The README's `nodes.py` example names nodes in upper case (`STEWARD`, `BOARD`); I named the git box `GIT`, and `from notation import GIT` in the generator (the Git logo, which `gen-worked-example.py` imports the same way) overwrote it, so the frame got a bare logo and Mermaid failed with "Parse error … got 'TAGSTART'". A prefix in the example (`N_GIT`) or `import notation as A` would avoid it.
- **An edge to an undeclared id draws a new empty box silently** (Observed). In part 5 I wrote the variable name `GITP` instead of the id `GIT` as a line's end; Mermaid made a yellow box "GITP", `Edges` accepted it, and `agreement()` skips a node it cannot find. A check that both ends of every line are declared nodes would have caught it. Its two lines (E75, E76) stay spent in the shared registry.
- **`<` and `>` in a label vanish** (Observed). `dev-docs/runs/<date>-test-vault/` rendered as `dev-docs/runs/-test-vault/`; section 8 names only `#quot;`. `#lt;` and `#gt;` work; the check could refuse a bare `<word>`.
- **An undocumented output**: `number-drawing.py` writes `drawing-<name>-numbered-index.md` beside the source (Verified in its docstring); README section 8 lists the registry, the SVG, and the PNG but not this file, which turned out to be the most useful thing to read.
- **Line labels over frame titles** (Observed): in part 2 two lines cross G4's title "INSTANCE: one per open vault" despite `spacer=30`.
- The whole drawing at the 1990-pixel cap is an index, not a picture (59 lines; Observed); its 13 `large` tiles are readable. That is what section 1 promises ("never taken in as one picture"), so it is not a complaint.
- `node()` made the node label's slots effortless: I never re-read the slot table while drawing, and it refused nothing because it ordered everything for me.

## 7. Other insights

- Ariel is shaped by watchbill's orchestration, and that half of my system drew itself: parts 4 and 5 took about a minute each to write and needed no workaround. The half that is a product, a plugin inside an editor with its event handlers, its in-memory state, and its UI, needed four of the eight workarounds above. A system whose product is a program, not a workflow, will meet the same gap: components, events, process lifetimes, and a UI.
- Track Changes is both a store mark in Ariel and this system's whole product, so the five Track Changes acts were the place I most wanted more vocabulary. The resolution flags (`resolved=` is the human's, `acknowledged=` an agent's) are exactly the "who acted is in the glyph" idea section 6 already has for accept.
- The check refused nothing of mine and warned on nothing; my three real errors (the name collision, the undeclared id, the swallowed `<date>`) were all in the layer between Python and Mermaid, which the check does not look at. A cheap check there (both ends declared, no bare `<…>`) would have saved about eight of my minutes.
- Drawing as-is made the system's own gaps visible faster than reading its records did: three of the five in section 2 came from a line that had no plausible subject or a box with no frame.

## 8. The lead designer's questions

(a) The read took 11 seconds of wall clock (23:23:21 to 23:23:32, one pass of the 772-line README; a model's read is not a person's). I re-read the line template's actor slot (section 2), the "Whose line a tool's act is" rule (section 2), and the watcher's two owners (sections 5 and 6), in that order.

(b) Section 2, "Whose line a tool's act is", three times while drawing; after it, `notation.py` itself (the `node()` signature and `G`) more than any README section.

(c) The agreement table settled two doubts: watchbill's release notice is typed into a pane by `watchbill release notify`, a program, and the table's "a Message … comes only from an agent" made me draw it from watchbill's release lead (E33), with the tool as carrier; and "an agent or a program 📣 NOTIFIES the human" made the plugin's panel a NOTIFIES (E10). I decided against nothing in the table itself; my deviations are against other rules of sections 2 and 3 (question 10b).

(d) No. SESSION and EXTERNAL were obvious for every agent, hook, and script, but not for Obsidian, the plugin, and their in-memory stores, which live as long as an app, not an agent: EXTERNAL fits by its words ("exists whether or not an agent is alive") but hides that the index and the editor's text die when Obsidian quits. And another system's editor needed a SESSION frame of its own for its self-armed watcher.

(e) Yes: the lead designer `· opus · high`, the builder `· opus`, the verifier and watchbill's release lead `· sonnet`; the model and effort words served without a hitch. The other system's editor is `· opus` by inference only.

(f) A subagent the starter waits for: yes, twice, drawn 🚀 STARTS `[waits]` with its ↩️ hand-back (E37 to E42). A lock on a shared record: the human's hold file, drawn as a store the tool reads and a ✗ ▶️ RUNS back to the agent (E3, E5). An outside system as a data source: the fork's GitHub releases, drawn as a 🌐 outside store that BRAT reads (N17, E55); Obsidian's live CLI, which the tool asks for the open tabs, I folded into E4's words, since a running app answering over IPC is neither a store nor an actor I wanted on the drawing. A permission wait: none today (auto release replaced it); the human's verdict through the board stands where it was (E25 to E30). An agent's context as a store: yes, the ownership hook's warning (part 5, N38, E73, E74).

(g) No; it refused nothing and warned on nothing, which was right by the three rules it checks. It missed my three real errors (section 6).

(h) Make a shared registry give a new line between two already-joined nodes a new number unless its words truly match an existing line's, and never rewrite a key's recorded words from another drawing.

## 9. Time spent

From `date`: reading Ariel's README 0.2 minutes (23:23:21 to 23:23:32), PLATFORMS.md, the example generators, and `notation.py` 1.5 minutes (to 23:24:02); reading my own system 2 minutes (to 23:26); the whole drawing 4 minutes (23:26 to 23:30, one render failure, one large-tile pass); the six part drawings 4 minutes (23:30 to 23:34, including the registry and GITP investigations); this report 6 minutes (23:34 to about 23:40). About 18 minutes in all. My tools show no token count.

## 10. Five measures for the comparison

(a) I re-read at the line template's actor slot (yes) and the watcher's two owners (yes); not at the node label's slots (`node()` filled them) or the agreement table's ⚡ row.

(b) Against the agreement table: none (the check warned on none, and I found none by hand). Knowingly against other rules: three groups, the tool's RUNS drawn beside the agent's act (E2, E5, E6, against "Whose line a tool's act is"), the plugin's two in-memory stores inside a frame (N32, N33, against section 3, Frames), and the plugin as the actor of the human's Accept (part 2, E62, E63, the same rule).

(c) Yes: `render.sh png`, `render.sh large`, `--src . --out . --registry model.numbers.json`, run from my own run folder, Ariel's tools unchanged.

(d) The check gave no refusal and no warning, so nothing of it was wrong by the README, and it caught no real error of mine.

(e) Yes: every part drawing (11 to 15 lines) fit in one PNG at first render, each with its longer side at or under 1990 pixels and readable. Part 5's first render had a phantom box from my undeclared id, not from size.
