#!/usr/bin/env python3
"""Part 3: a whole-document review: the flag, the human's Approve (refused while marks are open), the commit that fills its SHA, and drift."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nodes import *
from notation import G, GIT, hybrid, tc_act, frame, Edges
from part import write
e = Edges()
body = [HU, OS, NOTE, VHIST] + frame('external', None, TOOL, frame('instance', 'one per open vault', PL, IDX, id='inst', spacer=30), id='ext', spacer=20)
e('w', 'OS', 'NOTE', f'{G["hand"]} WRITES metadata · review: whole (through watchbill)')
e('r', 'NOTE', 'PL', '📖 READS the frontmatter: review, approved_at, approved_hash, track_changes')
e('w', 'PL', 'IDX', f'{G["write"]} WRITES text · a row: Needs review, or Dirty: approved, changed since')
e('n', 'PL', 'HU', f'{hybrid("obsidian", G["notify"])} NOTIFIES · the overview’s row and the panel header, with Approve')
e('w', 'HU', 'NOTE', f'✗ {tc_act("human", "accept", carrier="obsidian")} WRITES approves [suggestions or unresolved comments open] · refused, a notice', fail=True)
e('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES approves [the whole document; frontmatter: status, approved_hash, approved_sha: pending; review removed]')
e('c', 'OS', 'VHIST', f'COMMITS {GIT} · the approved note (watchbill’s commit, never the tools’)')
e('u', 'OS', 'TOOL', '▶️ RUNS · approve --fill-sha, and waits')
e('r', 'VHIST', 'TOOL', '📖 READS the history: the commit that holds the approved text')
e('w', 'TOOL', 'NOTE', f'{G["hand"]} WRITES metadata · approved_sha: <the commit>'.replace('<', '#lt;').replace('>', '#gt;'))
e('u', 'OS', 'TOOL', '▶️ RUNS · drift --json: exit 0 clean, 10 delta-open, 11 dirty, 12 needs-review')
e('n', 'PL', 'HU', f'{hybrid("obsidian", G["notify"])} NOTIFIES · the header: approved, unchanged since; N open since; changed since approval')
write(__file__, 'PART 3 · How is a whole note approved, and how does any system learn it changed since?', body, e)
