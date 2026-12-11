---
type: design
status: proposed
date: 2026-12-11
by: trackchg-architect-ho3 (session 0bc07504-a740-4dbc-a586-e94b0a84be02)
---

# The otc format, version 2: namespaced keys, one format for both plugins

## Start here

Two pieces of software work on the same notes. The **Obsidian plugin** (John's fork of Track Changes, this repository) shows CriticMarkup marks and records John's approval. The **Claude Code plugin** (`obsidian-track-changes-agent`, `~/dev/claude-plugin-obsidian-track-changes-agent`) is the command agents use to write marks and to read approval state. They agree on a **format**: which frontmatter keys exist, what values they take, and how the approval fingerprint (hash) is computed. This document defines version 2 of that format, which John decided on 2026-12-11 (`dev-docs/decisions.md`, the rows from "Every frontmatter key this plugin writes is namespaced" to "The two plugins: separate packages"), and how the two plugins release together.

Terms: *frontmatter* is the YAML block at the top of a note; *approval fingerprint* is the hash of the note's text with pending suggestions rejected, comments removed, highlights unwrapped, and the frontmatter left out (`baseText` in `src/approval.ts`); *drift* is the agent tool's command that compares a note with its approval.

## 1. Why a version 2

Version 1 (unnamed until now) wrote generic keys: `status`, `approved_*`, `amended`, `track_changes`. `status` collides with John's own notes (a job application's `status: applied`, a Kanban card's `status: doing`), and John ruled that the plugin must not take over generic names (2026-12-11): "Everything for this plugin should be namespaced." Obsidian does not support nested properties (its Properties help page, "Not supported"), so the namespace is a flat prefix, `otc_`.

## 2. The keys

| Version 1 | Version 2 | Written by | Meaning |
|---|---|---|---|
| `status: accepted` | (none) | | Dropped. Approval state is computed from the keys below; `status` is left to its owner (watchbill uses it as a document's life stage). |
| `approved_by` | `otc_approved_by` | Obsidian plugin (Approve) | Who approved. |
| `approved_at` | `otc_approved_at` | Obsidian plugin | When, ISO 8601 with offset. |
| `approved_via` | `otc_approved_via` | Obsidian plugin | Which surface (panel, overview). |
| `approved_hash` | `otc_approved_hash` | Obsidian plugin | The approval fingerprint. |
| `approved_sha` | `otc_approved_sha` | Obsidian plugin, then a committer | The parent commit at approval (version 1's "pending until committed" is dropped: a commit cannot hold its own id). |
| `approved_whole_sha` | `otc_approved_whole_sha` | as above | As in version 1. |
| `amended` | `otc_amended` | the agent tool | As in version 1. |
| `track_changes: ignore` | `otc_mode: ignore` | John | The plugin treats the note's marks as data. |
| (proposed) `track_changes: tracked` | `otc_mode: tracked` | Obsidian plugin (Approve turns it on; John's switch) | Agents may not edit the text directly; their changes must be suggestions. Absent means agents may edit. |
| (new) | `otc_show: [resolved, highlights]` | Obsidian plugin (the panel's Show switches) | This note's own show/hide choice; written only when it differs from the vault default in the plugin settings. |
| `review: whole` | unchanged | watchbill | Watchbill's key; both plugins only read it. |

Withdraw approval removes the `otc_approved_*` keys and leaves `otc_mode` as it is. Turning the switch off removes `otc_mode` rather than writing a value. No key is written to a note that did not need it.

## 3. One format version, declared by both

- Both plugins declare `otc format 2`: the Obsidian plugin in its manifest (`otcFormat: 2`) and its settings tab; the agent tool in `--version` output and a constant.
- The agent tool checks the format of the vault's installed Obsidian plugin, not a release name. The hard-coded `STRIP_PLUGIN = "2.3.0-jtr.12"` becomes "format 2 or later", which ends the jtr.12 numbering clash.
- **Shared test cases:** one folder of format fixtures (notes before and after each operation, and their fingerprints) lives in the agent tool's repository (`tests/fixtures/format/`), and the Obsidian plugin's test suite reads a copy pinned by commit. Both suites must pass the same cases, including marks inside code blocks, where the two disagree today.

## 4. Reading both versions, writing only version 2

For one transition period both plugins **read** version 1 and version 2 keys (version 2 wins when both are present) and **write** only version 2. A migration command in the agent tool (`obsidian-track-changes-agent migrate-format <vault-or-path> [--dry-run]`) renames version 1 keys in place, one commit per vault, and never touches `status` (revised 2026-12-11 by trackchg-architect-ho4 after the 0.5.0 cold verifier: watchbill writes `status: accepted` as a document's life stage beside Approve's keys, so an `approved_at` beside it does not show who wrote it; 23 of watchbill's 37 design documents would have lost it). Approve and Withdraw leave `status` alone too. Watchbill is asked, by an intake note, to read `otc_approved_*` (its `watchbill_design.py`, `watchbill_decisions.py`, the commit-msg hook, and its design-document templates read `approved_*` today); until it switches, the agent tool's `drift` answers for both.

## 5. Paired releases

When the format changes, the release goes in this order: first watchbill reads the new keys (an intake note asks it, and the releases wait for its answer), then the agent tool (it reads both versions), then the Obsidian plugin (fork release, installed in the open vaults), then the migration, with watchbill told before it runs. (Revised 2026-12-11 by trackchg-architect-ho4: the earlier order, intake last, would have left watchbill reading a newly approved note as unapproved, because approve writes only `otc_` keys; watchbill intake `dev-docs/intake/2026-12-11-otc-format-2-read-otc-approved-keys-before-th.md`, claude-plugin-watchbill 2509fc147.) Each release's notes name the other. Releases that do not change the format ship alone, as now.

## 6. Cross-links

- Each README links the other as its partner, with a screenshot showing the pair at work.
- The Obsidian plugin's settings tab shows "otc format 2" and links to the agent tool.
- The agent tool warns, once per session, when a vault's Obsidian plugin speaks an older format.

## Open

- **Plugin CRLF quirk (found by the 0.4.4 verifier, 2026-12-11):** `findIndentedCodeRegions` tests blank lines with `/^[ \t]*$/`, which fails on `\r`, so on a CRLF note read raw (`vault.cachedRead`, unopened notes) the plugin misses an indented code block and counts a mark inside it, while the tool (which reads with newline translation) does not. Open notes are LF in CodeMirror, so they agree. Fix in the plugin with format 2: normalise line endings before finding code regions; add a CRLF indented-block case to the shared fixtures. Also: open counts differ for a suggestion with an attached comment (plugin 1, tool 2); both agree on zero, which is what approval needs, but format 2 should define the count.

- The review panel v2 design (`dev-docs/design/mocks/2026-12-11-review-panel-v2/`, approved; council findings in `review-panel-v2-council.md`) is built on this format.
