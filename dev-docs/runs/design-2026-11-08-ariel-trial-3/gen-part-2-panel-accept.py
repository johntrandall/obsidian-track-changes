#!/usr/bin/env python3
"""Part 2: what one Accept in the review panel reads and writes, and when it is dropped (the stale-panel fix of 2026-11-04, jtr.11)."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nodes import *
from notation import G, hybrid, tc_act, frame, Edges
from part import write
e = Edges()
body = [HU, NOTE, ED] + frame('external', None, OBS, frame('instance', 'one per open vault', PL, EDBUF, IDX, id='inst', spacer=30), id='ext', spacer=20)
e('w', 'ED', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [while the human reviews: the note drifts]')
e('u', 'OBS', 'PL', '▶️ RUNS · the plugin’s handler, on vault modify or editor-change (debounced)')
e('u', 'HU', 'PL', '▶️ RUNS · Accept on a card (the click; no confirmation)')
e('r', 'EDBUF', 'PL', '📖 READS the editor’s text [editing mode]')
e('r', 'NOTE', 'PL', '📖 READS the note [reading mode, or no editor open]')
e('w', 'PL', 'EDBUF', f'{G["write"]} WRITES text · the rebased edit, by EditorView.dispatch [editing mode: on the human’s undo stack]')
e('w', 'PL', 'NOTE', f'{G["write"]} WRITES text · the rebased edit, by Vault.process [reading mode, or no editor open]')
e('w', 'PL', 'NOTE', f'✗ {G["write"]} WRITES [the mark’s anchor moved and is not unique within 200 characters] · dropped, the note as it was', fail=True)
e('w', 'OBS', 'NOTE', f'{G["write"]} WRITES text · saves the editor’s text to the file')
e('w', 'PL', 'IDX', f'{G["write"]} WRITES text · the note’s counts')
e('n', 'PL', 'HU', f'{hybrid("obsidian", G["notify"])} NOTIFIES · the card is gone; the header counts')
write(__file__, 'PART 2 · What does one Accept in the panel read and write, and when is it dropped?', body, e)
