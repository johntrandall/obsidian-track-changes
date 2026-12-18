#!/usr/bin/env python3
"""Part 3: the review loop with the plugin and the agent tool's checks each one ⊞ box (collapsed): the human's acts go into the plugin's box
and continue to the note, one act, one number (the via rule)."""
from common import draw
import lines as L
draw('otc-p3-review-collapsed', 'PART 3 · THE REVIEW LOOP · the plugin and the agent tool collapsed, one ⊞ box each<br/>Zoom in: part 4 (the plugin), part 2 (the agent tool)',
     ['HU', 'OBS', 'PLUGBOX', 'NOTE', 'DATA', 'CPJ', ('external', 'a watchbill system (its editor seat)', [('session', 'the editor seat’s', ['ED'], 'sessed')], 'exted'), ('external', 'obsidian-track-changes-agent', ['TOOLBOX'], 'exttool')],
     [L.ACCEPT, L.REJECT, L.REPLY, L.APPROVE, L.SETTING, L.LOAD, L.READCPJ, L.SCAN, L.COUNT, L.SAVE, L.LIST, L.SUGGEST, L.T_DENY],
     collapsed=('plugin', 'toolguard'))
