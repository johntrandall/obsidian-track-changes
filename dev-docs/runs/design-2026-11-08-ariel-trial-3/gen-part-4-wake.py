#!/usr/bin/env python3
"""Part 4: what wakes the lead designer, asleep between cycles: an intake note and its doorbell, the human's verdict on the board through
the daemon (live, asleep, or none live), his chat, and a release notice."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nodes import *
from notation import G, GIT, hybrid, frame, Edges
from part import write
e = Edges()
body = [HU, OS, RL, BOARD, INTAKE, HIST, HELD] + frame('session', 'the lead designer’s', LD, id='sessLD', spacer=40) \
     + frame('external', None, DM, id='ext', spacer=20)
e('wc', 'OS', 'INTAKE', f'{G["write"]} + {GIT} WRITES AND COMMITS · an intake note (watchbill intake send)')
e('x', 'OS', 'LD', f'{hybrid("herdr", G["bell"])} doorbell · pane: read the intake note')
e('w', 'HU', 'BOARD', f'{hybrid("obsidian", G["hand"])} WRITES · drags a card: his verdict')
e('r', 'BOARD', 'DM', '📖 READS the board')
e('r', 'INTAKE', 'DM', '📖 READS the intake folder')
e('c', 'DM', 'HIST', f'COMMITS {GIT} · the human’s verdict, with its trailer')
e('x', 'DM', 'LD', f'{hybrid("herdr", G["watch"])} his verdict, a new intake note [live] · daemon')
e('s', 'DM', 'LD', f'{hybrid("herdr", "🚀")} STARTS · resume [💤] · daemon')
e('w', 'DM', 'HELD', f'{G["write"]} WRITES text · the wake, held [none live, or the human’s focus on its pane]')
e('x', 'HU', 'LD', f'{hybrid("herdr", G["chat"])} in its tab')
e('x', 'RL', 'LD', f'{hybrid("herdr", G["msg"])} note · pane: watchbill 0.10.x released, refresh the hooks')
e('r', 'BOARD', 'LD', '📖 READS the board and decisions.md')
e('r', 'INTAKE', 'LD', '📖 READS the intake note')
write(__file__, 'PART 4 · What wakes the lead designer, asleep between cycles?', body, e)
