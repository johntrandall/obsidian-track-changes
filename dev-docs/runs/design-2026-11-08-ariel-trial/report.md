# Field trial: obsidian-track-changes

## Start here

This is one helper designer's report on drawing a real watchbill system in Ariel, the notation for agentic workflows at `~/dev/ariel-notation/README.md` (Draft 0.1). The system drawn is **obsidian-track-changes**: John's fork of the Obsidian plugin Track Changes, which renders CriticMarkup suggestions (an agent's `{++…++}`, `{--…--}`, `{~~old~>new~~}`, comments, and highlights) in a review panel where the human accepts, rejects, replies, and approves; plus its sibling CLI, `obsidian-track-changes-agent` (the agent tool), which other systems' agents run to write those marks safely; plus the one seat that builds both, the lead designer `trackchg-architect-ho2` (asleep since 2026-11-07). Written by `trial-helper-obsidiantrackchangs` (session 70dd9dcd-c4bb-400e-b2ae-e72a83351405), from the brief `~/dev/ariel-notation/dev-docs/runs/design-2026-11-08-ariel-field-trials/helper-brief.md`. Every claim about Ariel is marked **Verified** (read in the README or tested in `notation.py`), **Observed** (seen in a render), or **Inferred** (concluded). The raw material is the log beside this file, `log.md`.

Terms: a **seat** is a long-lived agent in its own terminal tab; **crew** a subagent a seat starts for one step; **intake** a folder an outsider drops a note into, with a **doorbell** (one line typed into the receiving seat's pane); **BRAT** a third-party Obsidian plugin that installs plugin builds from GitHub releases; the **hold file** a file the human creates to make the agent tool refuse every write; **TC** Track Changes.

## 1. The system in one paragraph, and the drawings

The plugin runs in every open Obsidian vault of the human's (11 on 2026-11-04): it reads each note's marks on every vault change, keeps a vault-wide index of pending items, and writes the human's accepts, rejects, replies, resolution flags, and the frontmatter of an Approve back into the markdown. Other systems' agents (an editor, a checker) run the agent tool, which signs each mark with the agent's role, waits until the human has stopped typing, refuses under the human's hold file, and can watch a note under Claude Code's `Monitor` to wake its agent when the human answers. watchbill (the framework) flags notes `review: whole`, reads their state through the tool's `drift`, commits the human's board moves, and owns every commit (the plugin and the tool make none, by John's "border" of 2026-11-03). The lead designer, woken by a doorbell, the human, or (not today) a board watcher, starts builder and verifier crew, checks by eye in a throwaway test vault, lands through watchbill's commit hook, publishes a fork release on GitHub, and pushes it into every open vault through BRAT.

| Drawing | Path (in `dev-docs/runs/design-2026-11-08-ariel-trial/`) | Kept or spike |
| --- | --- | --- |
| The whole system, 26 nodes and 43 lines | `obsidian-track-changes.mermaid`, `tiles/obsidian-track-changes-00.png`, `-01.png`; generator `gen-obsidian-track-changes.py` | spike, left in the run folder |
| 1. The human's review and approval | `otc-1-review.mermaid`, `.png` | spike |
| 2. An agent writes through the agent tool | `otc-2-agent-write.mermaid`, `.png` | spike |
| 3. Work arrives at the lead designer | `otc-3-work-arrives.mermaid`, `.png` | spike |
| 4. Build and land | `otc-4-build-and-land.mermaid`, `.png` | spike |
| 5. Release and rollout | `otc-5-release.mermaid`, `tiles/otc-5-release-00.png`, `-01.png` | spike |

The five parts come from one generator, `gen-otc-parts.py`. All are spikes: they describe the system faithfully, but every place they bend an Ariel rule (section 4 below) would mislead a builder who takes the drawing as the specification, which is what Ariel's "Why this exists" says a drawing is. This system keeps no design folder (`dev-docs/design/` does not exist) and its README and `dev-docs/**` are the lead designer's in `owners.yaml`, so adopting them is that seat's call; they are committed in the run folder for it. No element is numbered: `render.sh` and `number-drawing.py` work only inside Ariel's repository (section 6).

## 2. Did drawing it flush out latent ambiguities in this system?

Yes, four, and drawing was what found them: each appeared when a line needed a subject, a trigger, or a frame I could not name.

1. **Nothing watches this system while its seat sleeps.** `dev-docs/watch.md` is titled "what the obsidian-track-changes architect watches while dormant", and its probes are a Markdown table, "run on waking, and by a bounded watch when one is armed". The board daemon runs only `yaml probes` blocks (`watchbill status`: "probes: 14 in 4 system(s)", not this one), no watch is armed, and one probe's script, `scripts/vault-versions.sh`, is marked "(to write …)" and does not exist. Found when I looked for the watcher node behind the lead designer's wake (Ariel, Wake: "For each agent, draw what wakes it … the watcher that fires it as a node of its own") and there was none. In the drawing the absence is visible: drawing 3 has no daemon line into the lead designer's SESSION at all.
2. **A doorbell to an asleep seat rings nobody.** The README names the system's doorbell "architect"; `watchbill intake --help` says send "never fails for the bell: 'note filed, nobody to ring' when no seat can be rung". With the seat asleep and its board watcher off since 2026-10-28 (NOT INSTALLED in the drawings), an intake note and the human's answer on a card both wait until the human runs `watchbill resume`. The README's System line does not say so. Found drawing the guard on the doorbell line, `[a live doorbell seat; else nobody is rung]`.
3. **The roster's seat names are a release behind.** `owners.yaml` keys `architect` and `rules-lead` (the names before watchbill 0.10.83 and 0.10.89, now lead designer and build lead), and names no helper designer, so every write of this trial drew the ownership hook's warning. Found drawing the hook in drawing 4.
4. **The commit hook is older than the framework's** (`watchbill status`: "commit-msg 0.18 installed, OLDER than … 0.20"). Found labelling the hook node; Ariel has no mark for "installed, but stale" (section 4).

What I did: nothing in the system's records (the brief keeps its cards and records its seats'); the four are here, and in my closing words to the human, for the lead designer to take up when it is resumed. Items 1 and 2 together mean the system's only signal path is the human; that is probably a card for him (whether to arm a watch, or to say in the README that the seat wakes only by hand).

## 3. Where was I confused about Ariel, as opposed to this system?

- **What "the actor" of a Track Changes act is when a program writes it.** Section 4, RUNS: "the script is the actor of what it writes"; section 6, Track Changes: "who acted is in the glyph, so a licensed agent's accept is told from the human's at sight". When an agent runs the agent tool and the tool writes the suggestion, the line's subject is the tool (⚙️) and its glyph says 🤖. I kept both (drawing 2, the tool's `🤖✎TC💡 WRITES suggestion`). Not resolved by the README (Inferred: the actor glyph means "on whose behalf", the subject "which process wrote").
- **Who runs a harness hook.** I first drew the lead designer ▶️ RUNS the ownership hook; section 4, "A write through a hook", says plainly "the harness ▶️ RUNS the `PreToolUse` hook". Resolved by the README; my error, made because the hook construction in section 6 says "the platform ▶️ RUNS the hook" and I did not connect "the platform" to a Claude Code node I had not drawn. A worked hook in section 6 with the harness as a visible box would prevent it.
- **Which frame a hook script sits in.** Wake says a self-armed watcher, including "a hook the harness runs when a file changes", sits in the SESSION frame; nothing says where a `PreToolUse` hook sits. I put it in the SESSION (Inferred). Not resolved.
- **The ⚡ row of the agreement table.** "in a key, the union of the five rows below …": I read it as a real line before reaching "(key only)". Resolved by that phrase, on the second reading.
- **Where a refusal to the human ends.** Failure as a result: "it ends at what the failure leaves"; Hook: a denied write ends "back at the agent, whose turn gets the reason". The plugin refusing the human's Approve is neither a hook nor an agent's refusal. I ended it at the unchanged note (drawing 1). Not resolved.

## 4. Was the lexicon sufficient?

Mostly: everything that acts, holds, and commits was drawable, and two marks fitted exactly (NOT INSTALLED for the board watcher that is built and off; 🛡️ plus ✗ WRITES for the hold file, a human-set lock on a shared record). What I could not draw, or drew with a workaround:

| Thing in this system | What I did | What I would add |
| --- | --- | --- |
| **An editor plugin as the carrier of the human's acts.** Every accept, reject, reply, and Approve goes through the Track Changes plugin's panel, a program of this project's inside Obsidian | Ariel's combo `👤 Obsidian ✎ TC ✅`, so the plugin is only implied by the TC icon; the plugin node appears only as a reader of the note. A text tag `[track-changes]` was refused by `notation.py` (Verified: `_kind_text` accepts a fixed list of tags) although section 5 says a system "adds that platform's mark as an extension" | Either say that the TC icon on a line *is* the plugin's carrier mark, or let the check accept any `[word]` tag a drawing declares |
| **A program's own wake.** The plugin re-reads a note on Obsidian's `modify` and `editor-change` events; BRAT runs at Obsidian's start | A guard on the READS line, `[on vault modify or editor change]`; a 🚀 STARTS from Obsidian to BRAT `[if the human left it on]` | Ariel's triggers all target an agent ("makes an agent take a turn"). A deterministic program woken by an event is common in an editor-hosted system; a line kind, or a sanctioned guard form, for "runs on event X" |
| **A whole-document approve that writes only frontmatter.** Approve writes `status`, `approved_*`, removes `review` | Ariel's `✎ … ✅ WRITES approves`, with "frontmatter only" in the guard | Ariel's rule ("a ✎ text write … never ✋ metadata", from "tc ia not really used with meta data. only text") contradicts this system; either allow ✋ for an approve or say why an approve is text even when it changes only frontmatter |
| **A program sends the doorbell.** `watchbill intake send` types the line into the receiver's pane | Drawn from the program (the check does not test agreement, so it renders) | Agreement says "a Message … comes only from an agent"; the framework's own tool breaks it. Allow a framework program as a Message's subject, or name this "an engine's typed line" as section 2 already does for ⏰ and 👁️ |
| **A store that lives as long as a program's process.** The vault index in the plugin's memory | Put in the INSTANCE frame (once per open vault) | SESSION is defined only for an agent; a PROCESS frame, or "SESSION of a program" |
| **An outside system that holds data.** GitHub's releases, written by the lead designer and read by BRAT | A store labelled `🌐 GitHub: the fork's releases` | 🌐 is an actor glyph; a store mark for "held by an outside system" |
| **Which system owns a node.** The editor seat is another watchbill system's, the agent tool the sibling system's, BRAT a third party's | Words in the labels | Owner marks are 🏗️ framework, 🏠 project, 👤 the human; a system-boundary frame, or a fourth owner mark for "another system's" |
| **Installed but stale.** commit-msg hook 0.18 where the framework ships 0.20 | Words in the label | A state beside running / NOT INSTALLED / ASPIRATIONAL, or say it is out of scope |
| **The iPad, checked by hand.** | A faded box (another instance) the human writes a checklist against | Fine; noted only because "another instance" was the nearest mark |
| **Two writers of one note at once** (the human typing, the agent tool, the plugin's rebase; a 2026-11-03 truncation came from such a race) | Two WRITES lines into the note and the tool's guard `[quiet 20 s; the hash still matches]` | Ariel claims "not the order of events", so a race is out of scope by design; worth one sentence saying where concurrency goes |

Used: all seven lines (READS, WRITES text and metadata, the triggers, STARTS, RUNS, COMMITS; never WRITES AND COMMITS, since this system's tools never commit by rule); triggers 💬, 👁️, 🔔, ↩️ (never ⏰, 📨, 🤝, ⏭️); marks ✗, ⟳, guards, owner words `· self-armed` only (never `· launchd` or `· daemon`: the daemon here commits and wakes nobody), carrier marks Claude, herdr, Obsidian, the model word, the 💤 tab mark, 🛡️, NOT INSTALLED, the faded instance; frames SESSION (two), EXTERNAL, INSTANCE (never a lane); constructions watcher, mini-watcher, subagent and hand-back, hook (Claude's and git's), Track Changes (five of six acts), drop (the intake note plus doorbell). Never: launchd job, ASPIRATIONAL, the key.

## 5. What was difficult to understand?

- The node label template (section 2): "Node: `[owner][platform][kind][event mark] [🛡️] [tab mark] name [Track Changes mark][Git logo] [· model]`" followed by a 170-word sentence enumerating "the three prefix slots" and "the five suffix slots". I counted the suffixes twice. A five-row table would read faster.
- The watcher box's "two owners" (Watcher: "Every watch has two owners, who keeps the timer and whose rule it checks"): clear once read twice, but the same idea is split over Owner words and Watcher.
- The hook node `🏗️ git 🪝 ▸📝 🛡️ commit-msg hook` (Observed in drawings 4 and the whole): six glyphs before the name; at tile size the reader sees noise and reads the words.

## 6. What was difficult to use?

- **The tooling assumes you draw inside Ariel's repository.** "Draw your own" says `cp notation/gen-minimal-example.py notation/gen-my-system.py` and `sh notation/render.sh png`; `render.sh` renders `$HERE/*.mermaid` (the notation folder) and writes `_numbered/`, `_revisions/`, `_renders/` at Ariel's root, and its header comment still says it renders "every drawing in _model/" (Verified). A system drawing itself in its own repository can neither render nor number with it; I used `mmdc` directly and did not number. A `render.sh <file.mermaid> <outdir>` form would fix both.
- **Importing `notation.py` by path writes `notation/__pycache__/` into Ariel's repository**, untracked and not ignored (Verified with `git status` there). I avoided it with `PYTHONDONTWRITEBYTECODE=1`; a `.gitignore` line in Ariel, or the brief's import recipe with `sys.dont_write_bytecode = True`, would fix it.
- **The check is narrower than the text.** It refused `[track-changes]✋ WRITES` (an extension tag the README invites) and let through a doorbell from a program and the lead designer RUNS-ing a harness hook (agreement errors), as section 8 says it would.
- **Size.** Mermaid at `-s 2` fixes the width at 1568 px, so a big drawing grows tall: the whole drawing came out 1568 × 2342 and a ten-line part (otc-5) 1568 × 3290, because the SESSION, EXTERNAL, and nested INSTANCE frames stack vertically. Tiling with `-crop` cuts through lines; Ariel's `tile-sections.py` would cut per section but sits on Ariel's own paths too.
- **A styles offset to count by hand.** `e.styles(offset)` must equal the number of `~~~` links written before the lines (the worked example passes 1); I had two in the whole drawing and passed 2. Nothing warns if it is wrong; the styles land on the wrong lines.
- **No class for an outside system.** `G` has no 🌐 and `CLASSDEFS` no white "outside" box, though section 3 defines one (Verified).

## 7. Other insights

- **A shared node table makes part drawings cheap and consistent.** `gen-otc-parts.py` defines each node once with its frame and emits five drawings, each taking only the nodes its lines use. Ariel's examples write one generator per drawing; a `parts()` helper in `notation.py` would let every system do the same.
- **The SESSION frame is about cost as much as lifetime** ("its lines cost that agent's tokens"). In this system the expensive question is the reverse: what wakes an asleep seat at all. A drawing convention for "no wake path" (an empty SESSION boundary on the wake side) would have made finding 2.1 visible at a glance rather than by absence.
- **Ariel drew the human's lock well.** The hold file is the kind of thing that usually goes unrecorded; four ordinary lines and a 🛡️ said all of it.
- **Agent wall-clock time is not a reading cost.** The README read took under a minute by the clock and about 52,500 tokens; for an agent reader the size that matters is tokens (about a fifth of a 256K window).

## 8. The lead designer's questions

- (a) Under a minute by the clock (18:48:38 to 18:48:52, three Read calls), about 52,500 tokens. Re-read: the agreement table's ⚡ row; the node label's suffix slots; the watcher box's two owners.
- (b) Section 4 (the agreement table and "A write through a hook"), then Watcher.
- (c) The node-or-line test settled the vault index (a store: it is there while nothing happens) and the hold file (a store, not a guard). The agreement table I decided against once, knowingly: the doorbell from `watchbill intake send`, because that is what the system does.
- (d) No. Obsidian, the plugin, and its index live as long as a vault window, which is neither an agent's session nor "whether or not an agent is alive" in the daemon sense; I used INSTANCE inside EXTERNAL. The hook script's frame was a guess (SESSION).
- (e) Yes, and `· opus` / `· sonnet` served: the builder runs opus by its brief and the verifier sonnet, and the difference matters to this system's rules.
- (f) A subagent the starter waits for: the builder and verifier, drawn as Claude 🚀 STARTS and ↩️ hand-back; Ariel's "it does not wait" did not match (the lead designer waits for their hand-backs), and nothing in the construction says whether the starter waits; I left it unsaid. A lock on a shared record: the human's hold file, drawn with WRITES, READS, 🛡️, and ✗ WRITES. An outside system as a data source: GitHub releases, as a store with 🌐 in its name. A permission wait: none in this system's own flow (the ownership hook warns and never waits). An agent's context as a store: the lead designer's "whole conversation" restored on resume; not drawn as a store, only as words on the STARTS (resume) line, and the nearest real case, the plugin's in-memory index, had no frame.
- (g) Yes, once: `[track-changes]✋ WRITES`, refused because the tag list is fixed. Right by the code, wrong by the README's invitation to extend. It did not refuse my two agreement errors, as section 8 says.
- (h) Give a deterministic program a way to be woken by an event (editor events, a scheduler, a tool's own wait), since today every trigger must land on an agent and a system whose product is a plugin has its main loop off the drawing.

## 9. Time spent

By the clock (EST, from `date`): reading Ariel's README 18:48:38 to 18:48:52; reading this system 18:48:52 to 18:50; the whole drawing 18:50 to 18:54; the part drawings 18:54 to 18:56:40; the report 18:56:40 to about 19:00. About twelve minutes of wall clock in all; the cost is tokens: about 52,500 for the README, about 150,000 for the session at the report (Inferred from the context in use; the tools show no exact count).
