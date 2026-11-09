#!/usr/bin/env python3
"""otc_common.py: the nodes of obsidian-track-changes in Ariel's marks, shared by every drawing of this run (the whole-system drawing and the
part drawings), so a node reads the same in each. Ariel is imported by path from its trial worktree (the field-trial brief, round 2); this file
does not change notation.py. Each drawing's generator, gen-<name>.py, picks the nodes and lines it needs and calls build().
Node ids are the numbering's keys (Ariel README section 7): keep an id when its text changes."""
import os, sys
sys.path.insert(0, '/Users/johnrandall/dev/ariel-notation-trial2/notation')
from notation import G, GIT, CLAUDE, OBSIDIAN, HERDR, TRACK_CHANGES, hybrid, tc_act, logos_last, init, FRAME, Edges  # noqa: F401

HERE = os.path.dirname(os.path.abspath(__file__))
P, WB, PJ, H, FW, PR, GD, DET = G['paid'], G['wb'], G['proj'], G['human'], G['framework'], G['project'], G['guard'], G['det']

def hk(owner, platform, event):
    """A hook's kind glyph: the owner mark, the platform's mark pressed against 🪝, then the event mark (README section 6, Hook)."""
    return f'{owner}{hybrid(platform, G["hook"])}{event}'

# id: (frame, Mermaid node line). frame: 'free' (outside every frame), 'sess' (the architect's SESSION), 'ext' (EXTERNAL).
NODES = {
    # the human, and other systems' agents, outside the frames (README section 3, outside system: "an agent of another system is 🤖, drawn outside the frame with its system named")
    'HU':     ('free', f'HU["{H} the human"]:::human'),
    'OTH':    ('free', f'OTH["{P} another system’s seat: watchbill’s lead designer, an editor"]:::seat'),
    'SUCC':   ('free', f'SUCC["{P} the architect’s successor (trackchg-architect-ho3)"]:::seat'),
    # the architect's session
    'ARCH':   ('sess', f'ARCH["{P} 💤 the architect (lead designer seat, trackchg-architect-ho2) · opus · high"]:::seat'),
    'CTX':    ('sess', 'CTX[("the architect’s context")]:::store'),
    'BLD':    ('sess', f'BLD["{P} a builder (crew), in a worktree · opus"]:::crew'),
    'VER':    ('sess', f'VER["{P} a cold verifier (crew) · sonnet"]:::crew'),
    'MON':    ('sess', f'MON["{PR}{hybrid("claude", G["watch"])} the watch.md probes, under Monitor (when armed)"]:::engine'),
    'CC':     ('sess', f'CC["{CLAUDE} Claude Code (the harness)"]:::engine'),
    'OWN':    ('sess', f'OWN["{hk(FW, "claude", "▸🔨")} the ownership hook (watchbill’s): warns, refuses nothing"]:::engine'),
    # outside every session
    'DMN':    ('ext', f'DMN["{FW}{G["watch"]} watchbill’s board daemon (one per machine)"]:::engine'),
    'WBT':    ('ext', f'WBT["{WB} watchbill’s tools: commit, land, decide"]:::engine'),
    'HR':     ('ext', f'HR["{HERDR} herdr: one tab per seat"]:::engine'),
    'GT':     ('ext', f'GT["{GIT} git"]:::engine'),
    'HKP':    ('ext', f'HKP["{hk(H, "git", "▸◉")} {GD} pre-commit (three chained: markdown-unwrap, frontmatter-schema-check, watchbill’s)"]:::engine'),
    'HKS':    ('ext', f'HKS["{hk(H, "git", "▸📝")} prepare-commit-msg (the human’s template): adds the session trailer"]:::engine'),
    'HKM':    ('ext', f'HKM["{hk(FW, "git", "▸📝")} {GD} commit-msg (watchbill’s): checks the Watchbill trailers"]:::engine'),
    'HKU':    ('ext', f'HKU["{hk(FW, "git", "▸⬆️")} {GD} pre-push (watchbill’s): a secret scan"]:::engine'),
    'OBS':    ('ext', f'OBS["{OBSIDIAN} Obsidian, in the human’s vaults"]:::engine'),
    'PLUG':   ('ext', f'PLUG["{PR}{hybrid("obsidian", DET)} {GD} the Track Changes plugin: panel, overview, status bar"]:::engine'),
    'TOOL':   ('ext', f'TOOL["{PR}{DET} {GD} obsidian-track-changes-agent (the agent tool, a CLI)"]:::engine'),
    'UPD':    ('ext', f'UPD["{PR}{DET} update-open-vaults.sh"]:::engine'),
    'BRAT':   ('ext', f'BRAT["{hybrid("obsidian", DET)} BRAT (a community plugin, on in some vaults)"]:::engine'),
    'TVS':    ('ext', f'TVS["{PR}{DET} test-vault.sh: a /private/tmp vault in its own window"]:::engine'),
    # stores, outside every frame (README section 3: "a store is drawn outside every frame")
    'NOTE':   ('free', f'NOTE[("📄 a note in the human’s vault {TRACK_CHANGES}")]:::store'),
    'INDEX':  ('free', 'INDEX[("the plugin’s vault index (in memory, per Obsidian window)")]:::store'),
    'PLUGDIR':('free', 'PLUGDIR[("📁 each vault’s installed plugin (.obsidian/plugins/track-changes)")]:::store'),
    'SRC':    ('free', f'SRC[("the source: src, test, docs, CLAUDE.md {GIT}")]:::store'),
    'RECS':   ('free', f'RECS[("the records: watch.md, decisions.md, build-queue.md, runs {GIT}")]:::store'),
    'BOARD':  ('free', f'BOARD[("📁 the design board: one card per decision {GIT}")]:::store'),
    'INTAKE': ('free', f'INTAKE[("📁 intake/: notes from other systems {GIT}")]:::store'),
    'MSG':    ('free', 'MSG[("📄 the commit message being written")]:::store'),
    'HIST':   ('free', f'HIST[("{GIT} GIT HISTORY · obsidian-track-changes")]:::store'),
    'REM':    ('free', f'REM[("{GIT} GIT HISTORY · the remotes: the GitHub fork, umbridge")]:::store'),
    'GHREL':  ('free', 'GHREL[("🌐 GitHub releases of the fork (2.3.0-jtr.N)")]:::store'),
    'SHOT':   ('free', 'SHOT[("📄 a screenshot of the test vault")]:::store'),
}

def build(name, title, edges, sess_title='SESSION: the architect’s', extra_free=(), wrap=260, direction='TB', node=40, rank=60):
    """Write <name>.mermaid beside this file: a title note, the nodes the edges name (each in its frame), and the edges, through one Edges
    (so its refusals and agreement warnings apply). edges: (kind, from, to, label) or (kind, from, to, label, 'fail')."""
    used = []
    for ed in edges:
        for n in ed[1:3]:
            if n not in used: used.append(n)
    used += [n for n in extra_free if n not in used]
    o = init(direction, node, rank, wrap=wrap); e = Edges()
    o.append(f'  TITLE["{title}"]:::note')
    free = [n for n in used if NODES[n][0] == 'free']
    o += ['  ' + NODES[n][1] for n in free]
    for key, label, style in (('sess', sess_title, 'sess'), ('ext', 'EXTERNAL', 'ext')):
        ids = [n for n in used if NODES[n][0] == key]
        if not ids: continue
        o += [f'  subgraph {key}["{label}"]', '    direction TB', f'    SP{key}[______________________________]:::spacer']
        o += ['    ' + NODES[n][1] for n in ids] + ['  end', f'  style {key} {FRAME[style]}']
    o.append('')
    for ed in edges:
        e(*ed[:4], fail=len(ed) > 4 and ed[4] == 'fail')
    o.append('  classDef spacer fill:none,stroke:none,color:#ffffff00')
    warnings = e.agreement(o)
    o += e.lines()
    o.append(f'  TITLE ~~~ {free[0] if free else used[0]}')
    o.append('')
    o += e.styles()
    open(os.path.join(HERE, name + '.mermaid'), 'w').write('\n'.join(logos_last(o)) + '\n')
    print(f'{name}: {len(used)} nodes, {len(edges)} lines, {len(warnings)} agreement warning(s)')
    return warnings

def name_of(path):
    return os.path.basename(path)[len('gen-'):-len('.py')]

# label helpers
def via(platform, glyph, rest):
    """A line whose carrier mark is pressed before its kind glyph (README section 2, the order inside a hybrid glyph)."""
    return f'{hybrid(platform, glyph)} {rest}'
