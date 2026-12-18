#!/usr/bin/env python3
"""gen-obsidian-track-changes.py: the whole-system drawing of obsidian-track-changes in Ariel (field trial round 3). Everything that acts,
holds, wakes, and commits: the human and Obsidian; the plugin, once per open vault, with what it holds in memory; the agent tool and the
agents of other systems that write marks through it; the lead designer (asleep), its crew, and what wakes it; the framework's daemon and
commit hook; the repositories, the remote, the fork's releases, and the scripts that roll a release into the vaults. Read it line by line in
E order: the review loop (an agent's suggestion, the plugin, the human's acts), the approval, then the build and release loop.
Node lines are in nodes.py, shared with the part drawings; every render names model.numbers.json, so a node has one number everywhere."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from nodes import *
from notation import G, GIT, hybrid, tc_act, logos_last, init, frame, SPACER_CLASS, Edges
o = init('TB', 30, 55, wrap=230)
e = Edges()

o.append('  TITLE["OBSIDIAN-TRACK-CHANGES · the whole system as it runs on 2026-11-08<br/>Read it by its numbers: the review loop, the approval, then the build and release loop"]:::note')
o += ['  ' + x for x in (HU, OS, RL, NOTE, HOLD, WS, PLUGDIR, VHIST, BOARD, INTAKE, HELD, REPO, HIST, THIST, UMB, GH, SHOTS)]
o += ['  ' + l for l in frame('session', 'an editor’s, in another system', ED, EDW, id='sessED', spacer=40)]
o += ['  ' + l for l in frame('session', 'the lead designer’s', LD, BLD, VER, id='sessLD', spacer=40)]
o += ['  ' + l for l in frame('external', None, OBS, TOOL, DM, GITP, CMH, TESTS, TV, UPD,
                              frame('instance', 'one per open vault', PL, EDBUF, IDX, BRAT, id='inst', spacer=30), id='ext', spacer=20)]
o.append('')

# A. The review loop: an agent of another system suggests through the agent tool; the plugin shows it; the human decides.
e('s', 'OBS', 'PL', '🚀 STARTS · the plugin, when the vault opens or the plugin reloads')
e('u', 'ED', 'TOOL', '▶️ RUNS · suggest (signed: author=, date=), and waits for its exit')
e('r', 'HOLD', 'TOOL', '📖 READS the hold file, if there is one')
e('r', 'WS', 'TOOL', '📖 READS the open tabs (and Obsidian’s CLI)')
e('u', 'TOOL', 'ED', '✗ ▶️ RUNS [a hold file, the note open, or the human typing] ⟳ later', fail=True)
e('w', 'ED', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [with its rationale comment]')
e('r', 'NOTE', 'PL', '📖 READS the note: parses the six marks')
e('r', 'EDBUF', 'PL', '📖 READS the editor’s text [editing mode only]')
e('w', 'PL', 'IDX', f'{G["write"]} WRITES text · the note’s counts')
e('n', 'PL', 'HU', f'{hybrid("obsidian", G["notify"])} NOTIFIES · the review panel’s cards, the overview, the status-bar count')
e('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES accepts [a suggestion; Reject is the same with ❌]')
e('w', 'HU', 'NOTE', f'{tc_act("human", "comment", carrier="obsidian")} WRITES comment [a reply; Mark resolved writes resolved=]')
e('w', 'HU', 'HOLD', f'{hybrid("obsidian", G["write"])} WRITES text · creates or deletes the hold file')
e('s', 'ED', 'EDW', f'{hybrid("claude", "🚀")} STARTS · watch on the note, until its timeout')
e('r', 'NOTE', 'EDW', '📖 READS the note’s mtime, then its marks')
e('x', 'EDW', 'ED', f'{G["watch"]} the human’s new marks [settled] · self-armed')
e('w', 'ED', 'NOTE', f'{tc_act("agent", "comment")} WRITES comment [its answer; then acknowledged=]')

# B. The approval: a seat of another system flags the note; the human approves the whole; drift tells any system where it stands.
e('w', 'OS', 'NOTE', f'{G["hand"]} WRITES metadata · review: whole (through watchbill)')
e('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES approves [the whole document; the plugin writes approved_hash, approved_sha: pending]')
e('u', 'OS', 'TOOL', '▶️ RUNS · drift --json, and reads its exit (0 clean, 10, 11, 12, 13)')
e('r', 'VHIST', 'TOOL', '📖 READS the history of the approved text (approve --fill-sha, drift)')
e('c', 'OS', 'VHIST', f'COMMITS {GIT} · the approval record (watchbill’s, never the tools’)')

# C. The build and release loop: what wakes the lead designer, its crew, its landing, and the release into the vaults.
e('wc', 'OS', 'INTAKE', f'{G["write"]} + {GIT} WRITES AND COMMITS · an intake note (watchbill intake send)')
e('x', 'OS', 'LD', f'{hybrid("herdr", G["bell"])} doorbell · pane: read the intake note')
e('w', 'HU', 'BOARD', f'{hybrid("obsidian", G["hand"])} WRITES · drags a card: his verdict')
e('r', 'BOARD', 'DM', '📖 READS the board')
e('r', 'INTAKE', 'DM', '📖 READS the intake folder')
e('c', 'DM', 'HIST', f'COMMITS {GIT} · the human’s verdict, with its trailer')
e('x', 'DM', 'LD', f'{hybrid("herdr", G["watch"])} his verdict, a new intake note [live] · daemon')
e('s', 'DM', 'LD', f'{hybrid("herdr", "🚀")} STARTS · resume [💤] · daemon')
e('w', 'DM', 'HELD', f'{G["write"]} WRITES text · the wake, held [none live]')
e('x', 'HU', 'LD', f'{hybrid("herdr", G["chat"])} in its tab')
e('x', 'RL', 'LD', f'{hybrid("herdr", G["msg"])} note · pane: watchbill 0.10.x released, refresh the hooks')
e('r', 'BOARD', 'LD', '📖 READS the board and decisions.md')
e('r', 'INTAKE', 'LD', '📖 READS the intake note')
e('w', 'LD', 'BOARD', f'{G["write"]} WRITES text · a card for the human')
e('s', 'LD', 'BLD', f'{hybrid("claude", "🚀")} STARTS · a builder with its brief [waits]')
e('w', 'BLD', 'REPO', f'{G["write"]} WRITES text · src/, test/ (or the agent tool’s, in its worktree)')
e('x', 'BLD', 'LD', f'{hybrid("claude", G["handback"])} hand-back: SHA, what changed, the test tail')
e('s', 'LD', 'VER', f'{hybrid("claude", "🚀")} STARTS · a cold verifier [waits]')
e('u', 'VER', 'TESTS', '▶️ RUNS · npm test, npm run test:webkit')
e('x', 'VER', 'LD', f'{hybrid("claude", G["handback"])} hand-back: pass or fail per check')
e('u', 'LD', 'TV', '▶️ RUNS · test-vault.sh up, open, shot')
e('w', 'TV', 'SHOTS', f'{G["write"]} WRITES · a screenshot per note')
e('r', 'SHOTS', 'LD', '📖 READS the screenshots: looks at them')
e('u', 'LD', 'GIT', '▶️ RUNS · git merge, git commit (watchbill land)')
e('u', 'GIT', 'CMH', '▶️ RUNS · ▸📝 on commit-msg')
e('c', 'CMH', 'REPO', f'✗ COMMITS {GIT} [commit-msg: a trailer missing] ⟳ next try · written, uncommitted', fail=True)
e('c', 'LD', 'HIST', f'COMMITS {GIT} · the landing (deployed: release: 2.3.0-jtr.N)')
e('c', 'LD', 'THIST', f'COMMITS {GIT} · the agent tool’s release, merged --ff-only')
e('p', 'HIST', 'UMB', f'{G["push"]} PUSHES · main, deployed, the tag, by the lead designer')
e('w', 'LD', 'GH', f'{G["write"]} WRITES · gh release create (the fork’s release)')
e('u', 'LD', 'UPD', '▶️ RUNS · update-open-vaults.sh, each open vault')
e('w', 'UPD', 'PLUGDIR', f'{G["write"]} WRITES · main.js, manifest.json, styles.css')
e('r', 'GH', 'BRAT', '📖 READS the latest fork release')
e('w', 'BRAT', 'PLUGDIR', f'{G["write"]} WRITES · the release’s files')
e('r', 'PLUGDIR', 'OBS', '📖 READS the plugin’s files')
e('n', 'LD', 'HU', f'{hybrid("claude", G["notify"])} NOTIFIES · PushNotification [a probe failed, nobody in its tab]')
e('n', 'LD', 'HU', f'{G["notify"]} NOTIFIES · in its tab: shipped, with the release notes')

o.append('  ' + SPACER_CLASS)
o.append('  TITLE ~~~ HU')
e.agreement(o)
o += e.lines(); o.append('')
o += e.styles(1)
NAME = os.path.basename(__file__)[len('gen-'):-len('.py')]
open(os.path.join(HERE, NAME + '.mermaid'), 'w').write('\n'.join(logos_last(o)) + '\n')
print(f'wrote {NAME}.mermaid: {len(e.items)} lines')
