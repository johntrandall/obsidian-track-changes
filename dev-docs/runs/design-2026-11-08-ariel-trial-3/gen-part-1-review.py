#!/usr/bin/env python3
"""Part 1: how an agent's suggestion reaches the human, and how his decision and his comment come back to the agent."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nodes import *
from notation import G, hybrid, tc_act, frame, Edges
from part import write
e = Edges()
body = [HU, NOTE, HOLD, WS] + frame('session', 'an editor’s, in another system', ED, EDW, id='sessED', spacer=40) \
     + frame('external', None, TOOL, frame('instance', 'one per open vault', PL, id='inst', spacer=30), id='ext', spacer=20)
e('u', 'ED', 'TOOL', '▶️ RUNS · suggest (signed: author=, date=), and waits for its exit')
e('r', 'HOLD', 'TOOL', '📖 READS the hold file, if there is one')
e('r', 'WS', 'TOOL', '📖 READS the open tabs (and Obsidian’s CLI)')
e('u', 'TOOL', 'ED', '✗ ▶️ RUNS [a hold file, the note open, or the human typing] ⟳ later', fail=True)
e('w', 'ED', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [with its rationale comment]')
e('r', 'NOTE', 'PL', '📖 READS the note: parses the six marks')
e('n', 'PL', 'HU', f'{hybrid("obsidian", G["notify"])} NOTIFIES · the review panel’s cards, the overview, the status-bar count')
e('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES accepts [a suggestion; Reject is the same with ❌]')
e('w', 'HU', 'NOTE', f'{tc_act("human", "comment", carrier="obsidian")} WRITES comment [a reply; Mark resolved writes resolved=]')
e('w', 'HU', 'HOLD', f'{hybrid("obsidian", G["write"])} WRITES text · creates or deletes the hold file')
e('s', 'ED', 'EDW', f'{hybrid("claude", "🚀")} STARTS · watch on the note, until its timeout')
e('r', 'NOTE', 'EDW', '📖 READS the note’s mtime, then its marks')
e('x', 'EDW', 'ED', f'{G["watch"]} the human’s new marks [settled] · self-armed')
e('w', 'ED', 'NOTE', f'{tc_act("agent", "comment")} WRITES comment [its answer; then acknowledged=]')
e('w', 'ED', 'NOTE', f'{tc_act("agent", "accept")} WRITES accepts [its own suggestion, licensed by a card]')
write(__file__, 'PART 1 · How does an agent’s suggestion reach the human, and his answer come back?', body, e)
