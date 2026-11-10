#!/usr/bin/env python3
"""Part 5: the lead designer builds and releases the plugin. The board watch at its glyph level (on the lead designer's reply on a card), git
and its hooks collapsed on the commit, launchd and the branch mirror collapsed."""
from common import draw
import lines as L
draw('otc-p5-build-release', 'PART 5 · BUILD AND RELEASE · the board watch at its glyph level, git and its hooks and launchd collapsed<br/>The release reaches every open vault’s plugin folder',
     ['HU', ('session', 'the lead designer’s', ['LD', 'BLD'], 'sessld'), 'BOARD', 'CLMD', 'REPO', 'GITBOX', 'GH', 'UMB', 'FORK', 'REL', 'UOV', 'PLUGDIR', 'MIRBOX'],
     [L.CHAT, L.DRAG, L.CARDW, L.TELL, L.READMD, L.BUILD, L.SRCW, L.BACK, L.COMMIT, L.CMDENY, L.PUSHUMB, L.PUSHFORK, L.RELW, L.ROLL, L.ROLLW,
      L.MIRRUN, L.MIRPUSH],
     collapsed=('githooks', 'mirror'), glyph=('board',))
