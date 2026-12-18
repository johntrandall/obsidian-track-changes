#!/usr/bin/env python3
"""Part 1: an agent's suggestion reaches the note, and the human decides it. Every construction at its glyph level: the lock on the claim and
the release, the agent tool's checks and the editor's watch on the agent's writes, the plugin on the human's acts. Zoom in: part 2 (the agent's
side) and part 3, then part 4 (the human's side)."""
from common import draw
import lines as L
draw('otc-p1-agent-suggests', 'PART 1 · AN AGENT SUGGESTS, THE HUMAN DECIDES · every construction at its glyph level<br/>Zoom in on any ⊞: part 2 (the agent tool, the lock, the watch), parts 3 and 4 (the plugin)',
     ['HU', ('external', 'a watchbill system (its editor seat)', [('session', 'the editor seat’s', ['ED'], 'sessed')], 'exted'), 'NOTE', 'HOLD'],
     [L.LIST, L.CLAIM_G, L.SUGGEST, L.REPLYA, L.RELEASE_G, L.HOLDS, L.TYPES, L.ACCEPT, L.REJECT, L.REPLY],
     glyph=('toolguard', 'edwatch', 'plugin'), direction='LR')
