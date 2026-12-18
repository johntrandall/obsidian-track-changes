#!/usr/bin/env python3
"""Part 5: a build and its landing: the builder crew in a worktree, the ownership hook that warns, the cold verifier, the commit through the
framework's commit-msg hook that can refuse, and the push."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nodes import *
from notation import G, GIT, hybrid, frame, Edges
from part import write
e = Edges()
body = [REPO, HIST, UMB] + frame('session', 'the lead designer’s', LD, BLD, VER, CC, OWN, CTX, id='sessLD', spacer=40) \
     + frame('external', None, TESTS, GITP, CMH, id='ext', spacer=20)
e('s', 'LD', 'BLD', f'{hybrid("claude", "🚀")} STARTS · a builder with its brief [waits]')
e('u', 'BLD', 'CC', '▶️ RUNS · Write or Edit (the tool call)')
e('u', 'CC', 'OWN', '▶️ RUNS · ▸🔨 on PreToolUse')
e('w', 'BLD', 'REPO', f'{G["write"]} WRITES text · src/, test/, in its worktree')
e('w', 'OWN', 'CTX', f'{G["write"]} WRITES text · owned by another seat: a warning')
e('r', 'CTX', 'BLD', '📖 READS the warning, in its next step')
e('x', 'BLD', 'LD', f'{hybrid("claude", G["handback"])} hand-back: SHA, what changed, the test tail')
e('s', 'LD', 'VER', f'{hybrid("claude", "🚀")} STARTS · a cold verifier [waits]')
e('u', 'VER', 'TESTS', '▶️ RUNS · npm test, npm run test:webkit')
e('x', 'VER', 'LD', f'{hybrid("claude", G["handback"])} hand-back: pass or fail per check')
e('u', 'LD', 'GIT', '▶️ RUNS · git merge, git commit (watchbill land)')
e('u', 'GIT', 'CMH', '▶️ RUNS · ▸📝 on commit-msg')
e('c', 'CMH', 'REPO', f'✗ COMMITS {GIT} [commit-msg: a trailer missing] ⟳ next try · written, uncommitted', fail=True)
e('c', 'LD', 'HIST', f'COMMITS {GIT} · the landing, with its Watchbill-Event trailer')
e('p', 'HIST', 'UMB', f'{G["push"]} PUSHES · main, deployed, the tag, by the lead designer')
write(__file__, 'PART 5 · How does a change get built, checked, and landed?', body, e)
