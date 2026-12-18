#!/usr/bin/env python3
"""Part 4: the zoomed-in view of part 3's plugin box: the plugin's parts inside Obsidian's process, the in-memory stores that die with it, the
hidden editor that reading mode loads and never reloads (jtr.11's stale panel), and the iPad's copy through Obsidian Sync. Host and process
are plain groups (Ariel has no frame for them)."""
from common import draw
import lines as L
PROC = (None, 'PROCESS: Obsidian on SusanBones, until it quits', ['OBS', 'PLUG', 'PANEL', 'HMOD', 'HEDIT', 'IDX', 'BUF', 'HID'], 'procobs')
draw('otc-p4-review-expanded', 'PART 4 · THE PLUGIN EXPANDED · its parts, inside Obsidian’s process<br/>Zoomed in from part 3; the human’s accept keeps its number',
     ['HU', (None, 'HOST: SusanBones, until a reboot', [PROC], 'hostsb'), 'NOTE', 'CPJ', 'DATA', 'SYNC', (None, 'HOST: the iPad', ['OBSI', 'NOTEI'], 'hostipad')],
     [L.ACCEPT, L.RUNCLICK, L.PREAD, L.PREADV, L.PWRITE, L.PWRITEV, L.SAVE, L.RELOAD, L.LOAD, L.READCPJ, L.READSET, L.RUNMOD, L.MODREAD, L.MODW,
      L.IDXREAD, L.COUNT, L.RUNEDIT, L.EDITREAD, L.UP, L.DOWN, L.DOWNW])
