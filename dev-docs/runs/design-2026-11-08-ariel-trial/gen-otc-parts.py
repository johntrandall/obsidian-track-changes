#!/usr/bin/env python3
"""gen-otc-parts.py: five part drawings of obsidian-track-changes in Ariel's marks (the Ariel field trial, 2026-11-08), each one part of the
system at a size read at a glance: otc-1-review, otc-2-agent-write, otc-3-work-arrives, otc-4-build-and-land, otc-5-release. The nodes are
defined once below and each drawing takes only the nodes its lines use, inside the frames that hold them. Imports Ariel's notation.py by
path without writing bytecode into Ariel's repo."""
import os, sys
sys.dont_write_bytecode = True
sys.path.insert(0, '/Users/johnrandall/dev/ariel-notation/notation')
from notation import G, GIT, TRACK_CHANGES, hybrid, tc_act, logos_last, init, FRAME, Edges
HERE = os.path.dirname(os.path.abspath(__file__))
P, WB, PJ, H, D = G['paid'], G['wb'], G['proj'], G['human'], G['det']

# id: (frame or None, mermaid node text)
N = {
 'HU': (None, f'["{H} the human"]:::human'),
 'BOARD': (None, f'[("{GIT} the decision board: design-board cards, decisions.md")]:::store'),
 'INTAKE': (None, f'[("📁 intake/ {GIT}")]:::store'),
 'REPO': (None, f'[("📁 a scratch worktree, a build branch {GIT}")]:::store'),
 'HIST': (None, f'[("{GIT} GIT HISTORY")]:::store'),
 'GHR': (None, '[("🌐 GitHub: the fork’s releases")]:::store'),
 'TVS': (None, '[("📁 the test vault, /private/tmp (from test/vault/*.md.fixture)")]:::store'),
 'SHOT': (None, '[("📄 screenshots, dev-docs/runs/&lt;date&gt;-test-vault/")]:::store'),
 'IPAD': (None, '["📱 Obsidian on the iPad: checked by hand, dev-docs/testing/ipad-checklist.md"]:::ghost'),
 'OA': ('osess', f'["{P} the editor (another system’s seat)"]:::seat'),
 'MW': ('osess', f'["{G["project"]}{hybrid("claude", G["watch"])} obsidian-track-changes-agent watch (under Monitor)"]:::engine'),
 'LD': ('lsess', f'["{P} 💤 trackchg-architect-ho2 (the lead designer, a seat) · opus"]:::seat'),
 'BLD': ('lsess', f'["{P} a builder (crew) · opus"]:::crew'),
 'VER': ('lsess', f'["{P} a cold verifier (crew) · sonnet"]:::crew'),
 'BW': ('lsess', f'["{hybrid("claude", G["watch"])} watchbill decisions watch NOT INSTALLED (off since 2026-10-28)"]:::absent'),
 'TOOL': ('ext', f'["{PJ} {G["guard"]} obsidian-track-changes-agent (the sibling system’s CLI): guards the note"]:::engine'),
 'WCT': ('ext', f'["{WB} watchbill’s tools: intake send, resume, land, approve --fill-sha, drift"]:::engine'),
 'WD': ('ext', f'["{WB} watchbill’s board daemon (one per machine)"]:::engine'),
 'GT': ('ext', f'["{GIT} git"]:::engine'),
 'HK': ('ext', f'["{G["framework"]}{hybrid("git", G["hook"])}▸📝 {G["guard"]} watchbill commit-msg hook 0.18: guards the trailers"]:::engine'),
 'CC': ('lsess', f'["{hybrid("claude", "")} Claude Code (the lead designer’s harness)"]:::engine'),
 'OWN': ('lsess', f'["{G["framework"]}{hybrid("claude", G["hook"])}▸🔨 watchbill ownership hook: warns, never denies"]:::engine'),
 'UOV': ('ext', f'["{PJ} scripts/update-open-vaults.sh"]:::engine'),
 'TV': ('ext', f'["{PJ} scripts/test-vault.sh"]:::engine'),
 'TOBS': ('ext', f'["{hybrid("obsidian", "")} Obsidian, the test vault’s own window"]:::engine'),
 'OBS': ('inst', f'["{hybrid("obsidian", "")} Obsidian (a vault window)"]:::engine'),
 'PLUG': ('inst', f'["{PJ} the Track Changes plugin (this project’s)"]:::engine'),
 'BRAT': ('inst', f'["{D} BRAT (a third party’s Obsidian plugin)"]:::engine'),
 'NOTE': ('inst', f'[("📄 a note under review {TRACK_CHANGES}")]:::store'),
 'HOLD': ('inst', '[("📄 a hold file: track-changes-hold.md")]:::store'),
 'WSJ': ('inst', '[("📄 .obsidian/workspace.json (the open tabs)")]:::store'),
 'IDX': ('inst', '[("the vault index (in the plugin’s memory)")]:::store'),
 'PF': ('inst', '[("📁 .obsidian/plugins/track-changes/")]:::store'),
}
FR = {'osess': ('SESSION: a seat of another system', 'sess', None), 'lsess': ('SESSION: the lead designer’s', 'sess', None),
      'ext': ('EXTERNAL', 'ext', None), 'inst': ('INSTANCE: once per open vault with the plugin', 'inst', 'ext')}

PARTS = {
 'otc-1-review': ('THE HUMAN’S REVIEW · he decides each mark in the plugin’s panel, then approves the note; watchbill flags and anchors it', [
   ('w', 'WCT', 'NOTE', f'{G["hand"]} WRITES metadata · review: whole'),
   ('r', 'NOTE', 'PLUG', '📖 READS the marks and the frontmatter [on vault modify or editor change]'),
   ('w', 'PLUG', 'IDX', f'{G["write"]} WRITES text · the note’s counts (one function, the panel’s and the overview’s)'),
   ('r', 'IDX', 'HU', '📖 READS the overview: Needs review first, then Dirty, then open marks'),
   ('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES accepts [a suggestion; its thread stays, resolved]'),
   ('w', 'HU', 'NOTE', f'{tc_act("human", "reject", carrier="obsidian")} WRITES rejects [a suggestion]'),
   ('w', 'HU', 'NOTE', f'{tc_act("human", "comment", carrier="obsidian")} WRITES comment [a reply, or resolved= on a thread]'),
   ('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES approves [no open marks: frontmatter, approved_sha: pending]'),
   ('w', 'HU', 'NOTE', f'✗ {tc_act("human", "accept", carrier="obsidian")} WRITES approves [suggestions or unresolved comments open]', 'fail'),
   ('u', 'WCT', 'TOOL', '▶️ RUNS · approve --fill-sha, once a commit holds the text'),
   ('w', 'TOOL', 'NOTE', f'{G["hand"]} WRITES metadata · approved_sha: the commit'),
 ]),
 'otc-2-agent-write': ('AN AGENT WRITES · another system’s agent suggests through the agent tool, which waits for the human and can refuse; its watch wakes it on his reply', [
   ('w', 'HU', 'NOTE', f'{hybrid("obsidian", G["write"])} WRITES text · types in the note'),
   ('w', 'HU', 'HOLD', f'{hybrid("obsidian", G["write"])} WRITES · creates the hold file (agents never do)'),
   ('u', 'OA', 'TOOL', '▶️ RUNS · suggest --as editor --why … --if-hash'),
   ('r', 'HOLD', 'TOOL', '📖 READS the hold switch, walking up to the vault root'),
   ('r', 'WSJ', 'TOOL', '📖 READS whether the note is open'),
   ('r', 'NOTE', 'TOOL', '📖 READS the note: its mtime, its hash'),
   ('w', 'TOOL', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [no hold; quiet 20 s; the hash still matches]'),
   ('w', 'TOOL', 'NOTE', f'{tc_act("agent", "comment")} WRITES comment [the why, anchored to the suggestion]'),
   ('w', 'TOOL', 'OA', f'✗ {G["write"]} WRITES [a hold is set, the human keeps typing, or the hash moved]', 'fail'),
   ('s', 'OA', 'MW', f'{hybrid("claude", "🚀")} STARTS · watch the note, --settle'),
   ('r', 'NOTE', 'MW', '📖 READS the mtime and the human’s new marks'),
   ('x', 'MW', 'OA', f'{G["watch"]} the human’s new marks [settled] · self-armed'),
 ]),
 'otc-3-work-arrives': ('WORK ARRIVES · an intake note and its doorbell, or the human’s answer on the board; the lead designer sleeps until someone resumes it', [
   ('u', 'OA', 'WCT', '▶️ RUNS · watchbill intake send obsidian-track-changes'),
   ('w', 'WCT', 'INTAKE', f'{G["write"]} WRITES text · the intake note'),
   ('x', 'WCT', 'LD', f'{hybrid("herdr", G["bell"])} doorbell · pane [a live doorbell seat; else nobody is rung]'),
   ('w', 'HU', 'BOARD', f'{hybrid("obsidian", G["hand"])} WRITES · moves a card to his answer'),
   ('w', 'HU', 'BOARD', f'{hybrid("obsidian", G["write"])} WRITES text · under his own heading'),
   ('r', 'BOARD', 'WD', '📖 READS the board'),
   ('c', 'WD', 'HIST', f'COMMITS {GIT} · the human’s move, the verdict commit'),
   ('u', 'HU', 'WCT', '▶️ RUNS · watchbill resume --seat lead-designer'),
   ('s', 'WCT', 'LD', f'{hybrid("herdr", "🚀")} STARTS (resume) · with its whole conversation'),
   ('x', 'HU', 'LD', f'{hybrid("herdr", G["chat"])} in its tab'),
   ('s', 'LD', 'BW', f'{hybrid("claude", "🚀")} STARTS · the board watcher (NOT INSTALLED)'),
   ('r', 'BOARD', 'BW', '📖 READS the board (NOT INSTALLED)'),
   ('x', 'BW', 'LD', f'{G["watch"]} a card moved [agent working] · self-armed (NOT INSTALLED)'),
   ('r', 'INTAKE', 'LD', '📖 READS the intake note'),
   ('r', 'BOARD', 'LD', '📖 READS the human’s answer'),
 ]),
 'otc-4-build-and-land': ('BUILD AND LAND · crew build in a scratch worktree, a cold verifier checks, the lead designer looks in the test vault and lands through the commit hook', [
   ('s', 'LD', 'BLD', f'{hybrid("claude", "🚀")} STARTS · a builder with its brief'),
   ('w', 'BLD', 'REPO', f'{G["write"]} WRITES text · code and tests'),
   ('c', 'BLD', 'HIST', f'COMMITS {GIT} · on the build branch, session trailers'),
   ('x', 'BLD', 'LD', f'{hybrid("claude", G["handback"])} hand-back: the SHA, the test tail, doubts'),
   ('s', 'LD', 'VER', f'{hybrid("claude", "🚀")} STARTS · a cold verifier: the change, not the conclusion'),
   ('x', 'VER', 'LD', f'{hybrid("claude", G["handback"])} hand-back: pass or fail per check'),
   ('u', 'LD', 'TV', '▶️ RUNS · test-vault.sh up, open, shot'),
   ('w', 'TV', 'TVS', f'{G["write"]} WRITES text · the notes, fresh'),
   ('s', 'TV', 'TOBS', '🚀 STARTS · the test vault’s window'),
   ('w', 'TV', 'SHOT', f'{G["write"]} WRITES · a screenshot'),
   ('r', 'SHOT', 'LD', '📖 READS the screenshot (looks at it)'),
   ('u', 'LD', 'CC', '▶️ RUNS · Write or Edit, a tool call'),
   ('u', 'CC', 'OWN', '▶️ RUNS · ▸🔨 on PreToolUse (adds a warning)'),
   ('u', 'LD', 'GT', '▶️ RUNS · watchbill land (git merge, commit)'),
   ('u', 'GT', 'HK', '▶️ RUNS · ▸📝 on commit-msg'),
   ('c', 'HK', 'REPO', f'✗ COMMITS {GIT} [no Watchbill-Event trailer] ⟳ next try', 'fail'),
   ('c', 'LD', 'HIST', f'COMMITS {GIT} · the landing, Watchbill-Event and Watchbill-Approved'),
 ]),
 'otc-5-release': ('RELEASE AND ROLLOUT · the lead designer publishes a fork build and pushes it into every open vault through BRAT; the iPad by hand', [
   ('w', 'LD', 'GHR', f'{G["write"]} WRITES text · gh release create (main.js, manifest.json, styles.css)'),
   ('u', 'LD', 'UOV', '▶️ RUNS · WANT=&lt;version&gt; update-open-vaults.sh &lt;vaults&gt;'),
   ('u', 'UOV', 'BRAT', '▶️ RUNS · obsidian eval: BRAT addPlugin, in each vault window [raises no window]'),
   ('r', 'GHR', 'BRAT', '📖 READS the latest release'),
   ('w', 'BRAT', 'PF', f'{G["write"]} WRITES text · the three files'),
   ('r', 'PF', 'OBS', '📖 READS the plugin files'),
   ('s', 'OBS', 'PLUG', '🚀 STARTS · the plugin (disable, enable)'),
   ('s', 'OBS', 'BRAT', '🚀 STARTS · BRAT at Obsidian’s start [if the human left it on]'),
   ('r', 'PF', 'LD', '📖 READS each vault’s version back'),
   ('w', 'HU', 'IPAD', f'{G["write"]} WRITES · runs the ten-minute checklist'),
 ]),
}

for name, (title, lines) in PARTS.items():
    o = init('TB', 30, 50, wrap=230); e = Edges()
    used = []
    for l in lines:
        for n in (l[1], l[2]):
            if n not in used: used.append(n)
    o.append(f'  TITLE["{title}"]:::note')
    for n in [u for u in used if N[u][0] is None]: o.append(f'  {n}{N[n][1]}')
    def frame(f, ind):
        out = []
        kids = [u for u in used if N[u][0] == f]
        sub = [g for g, v in FR.items() if v[2] == f and any(N[u][0] == g for u in used)]
        if not kids and not sub: return out
        out += [f'{ind}subgraph {f}["{FR[f][0]}"]', f'{ind}  direction TB'] + [f'{ind}  {n}{N[n][1]}' for n in kids]
        for g in sub: out += frame(g, ind + '  ')
        return out + [f'{ind}end']
    for f in [g for g, v in FR.items() if v[2] is None]: o += frame(f, '  ')
    for f in FR:
        if any(N[u][0] == f for u in used): o.append(f'  style {f} {FRAME[FR[f][1]]}')
    for l in lines: e(l[0], l[1], l[2], l[3], fail=len(l) > 4)
    o.append(f'  TITLE ~~~ {used[0]}')
    o += e.lines() + e.styles(1)
    open(os.path.join(HERE, name + '.mermaid'), 'w').write('\n'.join(logos_last(o)) + '\n')
    print('wrote', name, len(lines), 'lines,', len(used), 'nodes')
