#!/usr/bin/env python3
"""Part 2: the zoomed-in view of part 1's agent side: the agent tool's checks expanded (its reads and its denial), the lock expanded (the lock
file as its own store), and the editor's watch expanded (its mini-watcher in the editor seat's SESSION frame)."""
from common import draw
import lines as L
draw('otc-p2-agent-write-expanded', 'PART 2 · AN AGENT WRITES A MARK · the agent tool, the lock, and the watch expanded<br/>Zoomed in from part 1',
     ['HU', ('external', 'a watchbill system (its editor seat)', [('session', 'the editor seat’s', ['ED', 'MW'], 'sessed')], 'exted'),
      ('external', 'obsidian-track-changes-agent', ['TOOL'], 'exttool'), 'NOTE', 'HOLD', 'CONF', 'CPJ',
      (None, 'HOST: SusanBones, until a reboot', ['LOCKF'], 'hostsb')],
     [L.LIST, L.ARM, L.MWREAD, L.MWWAKE, L.RUNTOOL, L.T_HOLD, L.T_CONF, L.T_CPJ, L.T_QUIET, L.CLAIM_X, L.SUGGEST, L.REPLYA, L.T_VERIFY,
      L.RELEASE_X, L.T_DENY, L.HOLDS, L.TYPES])
