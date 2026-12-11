# Shared format fixtures (copy)

A verbatim copy of the agent tool's `tests/fixtures/format/` (`obsidian-track-changes-agent`, `~/dev/claude-plugin-obsidian-track-changes-agent`), pinned at **5af1131** (branch `build/otc-format-2`, tool 0.5.0: "frontmatter only where it is one; keep a BOM and CRLF"). Both plugins' suites read the same cases; `test/format.test.mjs` checks every case the Obsidian plugin computes: open counts, fingerprints, marks inside code (including CRLF), Approve, Withdraw and the mode reader. Do not edit these files here: change them in the tool, then copy them again and update the SHA above.

- `otc-format-2/`: the otc format 2 cases (`expected.json` holds the expectations; `regenerate.py` is the tool's generator, kept for reference, not run here).
- `code-is-text/`: marks inside code are text, the CRLF indented block included (rule `crlf-blank-line`).
