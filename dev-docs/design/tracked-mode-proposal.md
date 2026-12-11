---
type: design
status: accepted
proposed_by: obsidian-track-changes historian (session 8a6e4f5e-cd18-45bb-9f14-4fba643fefd0) via helper
proposed_at: 2026-12-11
---

# Tracked mode: agents must suggest, beside approval

**Decided 2026-12-11, with two changes to what follows** (John, chat in trackchg-architect-ho3's tab; [[dev-docs/design/review-panel-v2|review panel v2, the decisions of record]]): (1) approving a note turns tracked mode on in the same write ("should automaticlaly come one when document approval toggle is on"), replacing the default-off checkbox of 7(b), and Withdraw approval leaves it on; (2) the key is `otc_mode: tracked` in otc format 2 ([[dev-docs/design/otc-format-2|otc format 2]]), not `track_changes:`, and a missing key means free (no `free` value is written). The switch is labelled "Agents track changes when editing". The seen-hash of 7(a) is not decided and is out of this release. The rest (enforcement in the agent tool, the PreToolUse hook, drift as the backstop) stands.

## Start here

This is a design proposal, not a decision. It answers John's question of 2026-12-11: can he mark a note as "I've seen this, and every future agent edit must come to me as a tracked change", switch that off again, and keep it separate from approving the note? It also answers where that belongs: the Obsidian plugin, the agent tool, or a third system. Nothing here is built yet. Section 7 lists the choices John still has to make.

Terms used below:

- **Track Changes plugin** (or **Obsidian plugin**): John's fork of the Obsidian plugin in this repository. It shows CriticMarkup marks in a review panel and lets him accept or reject them.
- **Agent tool** (or **agent Claude Code plugin**): the Claude Code plugin in `~/dev/claude-plugin-obsidian-track-changes-agent`. It ships the `obsidian-track-changes-agent` command, which agents use to write marks (`suggest`, `comment`, `revise`) and to read approval state (`drift`).
- **Mark** or **suggestion**: a CriticMarkup span in the note, such as `{~~old~>new~~}`. A suggestion changes nothing until John accepts it.
- **Direct edit**: an agent changing the note's text itself, with Claude Code's Edit, Write, or MultiEdit tools, so no mark is left for John.
- **Frontmatter**: the YAML block between `---` lines at the top of a note.
- **Mode**: the proposed per-note setting that says whether agents may edit directly. It is stored in the existing `track_changes:` key.
- **PreToolUse hook**: a script Claude Code runs before a tool call. It can allow the call or refuse it with a reason the agent reads.
- **Approval record**: the existing frontmatter keys John's Approve click writes (`status: accepted`, `approved_by`, `approved_at`, `approved_via`, `approved_hash`, `approved_sha`, `approved_whole_sha`, `amended`). Design: the agent tool's `dev-docs/design/approval-anchor-and-drift.md`.
- **Approval state**: computed from the record and the text, never stored. `unapproved` (no record), `needs-review` (`review: whole` set), `dirty` (the text changed since approval), `delta-open` (text unchanged, suggestions open), `clean`. `approvalState` in `src/approval.ts` and the agent tool's `drift` compute the same states.
- **drift**: the agent tool's subcommand that compares a note with its approval record.

## 1. The need, in one paragraph

John wants two separate switches on a note. The first is about agents: "agents can edit freely" versus "agents must go through track changes". The second is about him: "I approve this text" versus not. He wants to flip the first without touching the second. Today only the second exists.

## 2. The proposition

1. **One new mode, in the key that already exists.** `track_changes:` takes three values: `free` (the default, and what a missing key means: agents edit directly), `tracked` (agents must propose suggestions), and `ignore` (unchanged: the plugin ignores the note).
2. **The Obsidian plugin's share is thin.** The review panel header gets one toggle, "Agents must use track changes". John's click writes `track_changes: tracked` or `free` through Obsidian's frontmatter API, and the header shows the current mode. The Obsidian plugin enforces nothing. It cannot stop another program writing the file, so it does not pretend to.
3. **Enforcement lives in the agent tool**, in two places:
   - **The command.** Subcommands that change the note's text outside a mark refuse on a `tracked` note, the same way they already refuse on an `ignore` note unless given `--despite-ignore`. `suggest`, `comment`, and `revise` (which only rewrites marks) stay allowed. Which subcommands count as direct writes is settled in the build.
   - **A PreToolUse hook**, shipped in `plugin/hooks/hooks.json` beside today's SessionStart check, with matcher `Edit|Write|MultiEdit`. Its script reads the target path. Not `.md`: allow at once. A `.md` file whose leading `---` block lacks `track_changes: tracked`: allow (it reads only that block, never the whole note). Tracked: refuse (exit 2, or a `deny` decision) with the reason and the `suggest` command to use instead.
4. **Detection is the backstop.** A hook on Edit and Write does not see a Bash `sed` or a Python script that rewrites the file. `drift` still catches the result: if the note was approved, the text no longer matches `approved_hash`, and the panel shows it as dirty.
5. **Approval stays what it is.** The approval record is not changed by this proposal. "Not approved" and "dirty" stay computed, never stored. The mode and approval are two independent axes (section 5).

## 3. Who owns what

![Who owns what: the Obsidian plugin writes and shows the mode, the agent tool enforces it, drift detects what slips past](diagrams/tracked-mode-owners.svg)

The note's frontmatter is the only shared state. The Obsidian plugin writes the mode only on John's click and reads both the mode and the approval record for display. The agent tool reads the mode and refuses. `drift` reads the approval record and reports what changed. No component calls another; each reads the note.

Why not put enforcement in the Obsidian plugin: it runs inside Obsidian, and agents write the file from Claude Code. By the time Obsidian sees the change, it has happened. The plugin could only revert it, which fights the agent and can lose John's own typing.

Why not a separate system: the rule needs a per-note flag (the plugin already reads frontmatter), a place to refuse (the agent tool already wraps every agent write to notes), and a way to detect misses (`drift` already exists). A third system would duplicate all three.

## 4. The guard, for one Edit or Write

![The guard's decision flow: path check, then frontmatter check, then allow or refuse](diagrams/tracked-mode-guard-flow.svg)

The guard is cheap by design. Most edits are to code and other non-Markdown files, and the path check lets them through without opening the file. For a `.md` file it reads only the leading frontmatter block. A refusal tells the agent what to do next, so a refused agent changes course rather than stalls.

Claude Code may also accept a path condition on a hook entry, so the hook would not even start for non-Markdown files. That is unverified here. The script's own path check works without it.

## 5. Two independent axes

![The two axes as a grid: free or tracked, not approved or approved](diagrams/tracked-mode-two-axes.svg)

- **Free, not approved.** An ordinary draft. Agents edit directly. This is every note today.
- **Free, approved.** John approved the text, but agents may still edit it. Any agent edit makes the state dirty, and the panel says so. This is today's approved note.
- **Tracked, not approved.** John has read the note and wants every further change proposed, but has not approved it. Agents can only suggest. This is the "I've seen it" state John asked for.
- **Tracked, approved.** The strongest state. Agents can only suggest, so the state stays clean or delta-open. It turns dirty only when John accepts a suggestion (his own act, which he then re-approves) or when a write slips past the guard (section 6).

Approving does not switch tracking on, and switching tracking off does not withdraw approval. Section 7(b) asks whether Approve should offer to do both at once.

## 6. One change, end to end

![Sequence: John marks the note tracked, an agent's Edit is refused, the agent suggests, John accepts and re-approves](diagrams/tracked-mode-sequence.svg)

1. John clicks the toggle. The panel writes `track_changes: tracked`.
2. An agent tries Edit on the note. The guard reads the frontmatter and refuses, naming the `suggest` command.
3. The agent runs `suggest`. A suggestion card appears in John's panel.
4. John accepts. The text changes and the mark goes. If the note was approved, its state is now dirty, which is correct: the approved text changed.
5. John approves again. The record takes the new hash.

What the guard does not see: Bash and scripts that write the file, other programs, and sessions where the agent tool is not enabled. On an approved note `drift` shows all of them as dirty. On an unapproved note nothing records them yet; section 7(a) proposes a fix.

## 7. Open choices for John

**(a) Should "I've seen it" record a reading point?** Turning on `tracked` could also store a hash of the text as John saw it (for example `seen_hash`, computed the same way as `approved_hash`). Then "changed since I looked" is measurable before he approves anything, and a write that slipped past the guard shows up on an unapproved note too. It reuses the approval machinery; it adds one key. Recommendation: yes, because without it the tracked-but-not-approved cell has no detection at all.

**(b) Should Approve offer to switch tracking on at the same time?** A checkbox on the Approve action, "and require track changes from now on". It saves a click in the common case and keeps the two records separate. Recommendation: offer it, default off, so approval never changes agent permissions silently.

**(c) Where the hook does not reach.** The hook binds only Claude Code sessions with the agent plugin enabled. If a settings file restricts hooks to managed ones, plugin hooks stop running. Other agents, and John's own editors, are not covered. The mode is a firm rule for agents using the tool and a recorded wish for everything else; detection (section 4 and choice a) is what covers the rest. John should decide whether that is enough, or whether the guard should also be installed as a user-level hook.

## 8. Scope check

What changes in the Obsidian plugin: one toggle, one header line, and reading a third value of `track_changes:`. The ignore marker, approval, the overview, and the counts are untouched. Everything that enforces or detects lives in the agent tool, which already owns agent writes. That keeps the Obsidian plugin a review surface, which was John's concern about scope creep.
