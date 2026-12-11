#!/usr/bin/env python3
"""Regenerate the otc format 2 shared cases: every <case>.after.md (by running the agent tool on <case>.before.md)
and expected.json. Run it only when the format changes on purpose, then read the whole diff: these files are the
contract the Obsidian plugin's tests read too. python3 tests/fixtures/format/otc-format-2/regenerate.py"""
import glob, json, os, re, shutil, subprocess, sys, tempfile, importlib.machinery, importlib.util
sys.dont_write_bytecode = True
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.abspath("../../../..")
TOOL = os.path.join(ROOT, "plugin/bin/obsidian-track-changes-agent")
HOOK = os.path.join(ROOT, "plugin/hooks/tracked-guard.py")
l = importlib.machinery.SourceFileLoader("t", TOOL); m = importlib.util.module_from_spec(importlib.util.spec_from_loader("t", l)); l.exec_module(m)
raw = lambda p: open(p, encoding="utf-8", newline="").read()
WATCH = set(m.V1_TO_V2) | set(m.V1_TO_V2.values()) | {"status", "review"}
def fm(t):
    return m.parse_frontmatter(m.split_frontmatter(t)[0])
def keys(t):
    return {k: v for k, v in fm(t).items() if k in WATCH}
def fp(t):
    s, th = m.open_count(t)
    return {"base_hash": m.text_hash(m.base_text(t)), "proposed_hash": m.text_hash(m.base_text(t, True)),
            "open_suggestions": s, "open_threads": th, "open": s + th}
PLACEHOLDER = "2026-12-11T14:25:00-05:00"
with tempfile.TemporaryDirectory() as d:
    vault = os.path.join(d, "vault"); os.makedirs(os.path.join(vault, ".obsidian"))
    env = {**{k: v for k, v in os.environ.items() if not k.startswith("TRACK_CHANGES_")}, "TRACK_CHANGES_QUIET": "0",
           "TRACK_CHANGES_VERIFY_DELAY": "0", "TRACK_CHANGES_OBSIDIAN": "", "TRACK_CHANGES_STATE": os.path.join(d, "s", "b.json")}
    for b in sorted(glob.glob("approve/*.before.md")) + sorted(glob.glob("migrate/*.before.md")):
        note = os.path.join(vault, os.path.basename(b)); shutil.copyfile(b, note)
        args = (["approve", note, "--by", "Pat Example", "--via", "track-changes panel"] if b.startswith("approve/")
                else ["migrate-format", note])
        subprocess.run([sys.executable, TOOL, *args], env=env, capture_output=True)
        t = raw(note)
        if b.startswith("approve/"):     # the approval time is now; the fixture holds the placeholder
            t = re.sub(r'otc_approved_at: "[^"]*"', f'otc_approved_at: "{PLACEHOLDER}"', t)
        open(b.replace(".before.md", ".after.md"), "w", encoding="utf-8", newline="").write(t)
for b in sorted(glob.glob("withdraw/*.before.md")):
    open(b.replace(".before.md", ".after.md"), "w", encoding="utf-8", newline="").write(m.withdraw_text(raw(b)))
out = {"about": (
  "otc format 2 shared cases (agent tool 0.5.0; spec: the Obsidian plugin's dev-docs/design/otc-format-2.md). Both "
  "plugins' test suites read this file. Each <case>.before.md is the note before the operation and <case>.after.md "
  "the agent tool's exact output (byte for byte, for the tool). The plugin, which writes frontmatter through "
  "Obsidian's YAML serializer, need not match bytes: it must match keys_after (the otc_*, version 1, status and "
  "review keys present after, with their values; values as strings, lists as lists), keys_absent, an unchanged "
  "body, and the fingerprints. approve: written with by=Pat Example, via='track-changes panel', outside git (so no "
  "otc_approved_sha); otc_approved_at is the placeholder below, substituted with the real time. open: suggestions "
  "plus unresolved comment threads not anchored on a suggestion (a suggestion with an attached comment is 1); "
  "it equals the plugin's openMarkCount. tracked: hook is the PreToolUse guard's decision for Edit, Write and "
  "MultiEdit on that note; tidy is the one verb tracked mode refuses. Frontmatter (D1-D3): a leading --- is a block "
  "only when every line up to the next --- is blank, a comment, key:, - item or an indented continuation (---/--- is "
  "an empty block); otherwise the note has none and a new block goes above the leading rule; a byte order mark "
  "stays first and is not part of the base text; a CRLF note keeps CRLF in the block written; body_unchanged "
  "compares bodies without a byte order mark."),
  "otc_format": 2, "approved_at_placeholder": PLACEHOLDER,
  "approve": {}, "withdraw": {}, "migrate": {}, "tracked": {}, "open_count": {}}
for op in ("approve", "withdraw", "migrate"):
    for b in sorted(glob.glob(f"{op}/*.before.md")):
        name = os.path.basename(b)[:-len(".before.md")]
        a = b.replace(".before.md", ".after.md")
        tb, ta = raw(b), raw(a)
        e = {"before": b, "after": a, "keys_before": keys(tb), "keys_after": keys(ta),
             "keys_absent": sorted(k for k in keys(tb) if k not in keys(ta)),
             "body_unchanged": m.split_frontmatter(tb)[2].lstrip("\ufeff") == m.split_frontmatter(ta)[2].lstrip("\ufeff"), **fp(ta)}
        if op == "approve":
            e["refused"] = tb == ta
            if not e["refused"]:
                e["otc_approved_hash"] = m.text_hash(m.base_text(tb))
        if op == "migrate":
            e["changes"] = m.migrate_text(tb)[1]
        out[op][name] = e
for f in sorted(glob.glob("tracked/*.md")):
    t = raw(f)
    hook = {}
    for tool in ("Edit", "Write", "MultiEdit"):
        p = subprocess.run([sys.executable, HOOK], input=json.dumps({"hook_event_name": "PreToolUse", "tool_name": tool,
                           "tool_input": {"file_path": os.path.abspath(f)}, "cwd": os.getcwd()}), capture_output=True, text=True)
        hook[tool] = json.loads(p.stdout)["hookSpecificOutput"]["permissionDecision"] if p.stdout.strip() else "allow"
    assert len(set(hook.values())) == 1, (f, hook)
    out["tracked"][os.path.basename(f)] = {"path": f, "mode": m.note_mode(t)[0], "mode_key": m.note_mode(t)[1],
        "hook": hook["Edit"], "tidy": "refused" if m.is_tracked(t) else "allowed", "suggest": "allowed", **fp(t)}
for f in sorted(glob.glob("open-count/*.md")):
    out["open_count"][os.path.basename(f)] = {"path": f, **fp(raw(f))}
json.dump(out, open("expected.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
open("expected.json", "a").write("\n")
