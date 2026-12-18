#!/usr/bin/env python3
"""gen-otc-whole.py: the whole-system drawing of obsidian-track-changes, every construction expanded, read through its numbered index
(README section 1, How to draw a system). Host and process groups are plain groups: Ariel has no frame for a machine or a process."""
from common import draw
import lines as L

PROC = (None, 'PROCESS: Obsidian on SusanBones, until it quits (the plugin and its memory)', ['OBS', 'PLUG', 'PANEL', 'HMOD', 'HEDIT', 'HPOST', 'IDX', 'BUF', 'HID', 'BRAT'], 'procobs')
TMP = (None, 'HOST: SusanBones, until a reboot ($TMPDIR, /private/tmp)', [PROC, 'LOCKF', 'TVAULT', 'TVOBS'], 'hostsb')
IPAD = (None, 'HOST: the iPad', ['OBSI', 'NOTEI'], 'hostipad')
EDSYS = ('external', 'a watchbill system (its editor seat)', [('session', 'the editor seat’s', ['ED', 'MW'], 'sessed')], 'exted')
TOOLSYS = ('external', 'obsidian-track-changes-agent', ['TOOL'], 'exttool')
LDS = ('session', 'the lead designer’s', ['LD', 'BLD', 'CTX'], 'sessld')
LAYOUT = ['HU', TMP, IPAD, 'NOTE', 'HOLD', 'CONF', 'DATA', 'CPJ', 'PLUGDIR', 'SYNC', EDSYS, TOOLSYS, 'INTAKE', LDS, 'CLMD', 'CC', 'OWNH',
          'BD', 'BOARD', 'REPO', 'TESTS', 'TVSH', 'GIT', 'PCH', 'CMH', 'GH', 'UMB', 'FORK', 'REL', 'UOV', 'LAUNCHD', 'MIRROR']
ORDER = ['ACCEPT', 'REJECT', 'REPLY', 'RESOLVE', 'APPROVE', 'SETTING', 'TYPES', 'HOLDS', 'COUNT',
         'LOAD', 'READCPJ', 'READDIR', 'READSET', 'SCAN', 'SCANW', 'RUNMOD', 'MODREAD', 'MODW', 'IDXREAD', 'RUNCLICK', 'PREAD', 'PREADV', 'PWRITE',
         'PWRITEV', 'SAVE', 'RELOAD', 'RUNEDIT', 'EDITREAD', 'RUNPOST', 'POSTREAD', 'SETW', 'UP', 'DOWN', 'DOWNW', 'CONFW',
         'LIST', 'RUNTOOL', 'T_HOLD', 'T_CONF', 'T_CPJ', 'T_QUIET', 'CLAIM_X', 'SUGGEST', 'T_VERIFY', 'RELEASE_X', 'T_DENY', 'ARM', 'MWREAD', 'MWWAKE',
         'REPLYA', 'DROP', 'BELL',
         'CHAT', 'BDREAD', 'BDREADI', 'BDWAKE', 'CARDW', 'DRAG', 'READMD', 'TELL', 'BUILD', 'BACK', 'SRCW', 'RUNTESTS', 'TREAD', 'RUNTV', 'TVW',
         'TVSTART', 'TVREAD', 'TOOLCALL', 'RUNOWN', 'OWNW', 'CTXR', 'RUNGIT', 'RUNPCH', 'RUNCMH', 'CMDENY', 'COMMIT', 'PUSHUMB', 'PUSHFORK', 'RELW',
         'ROLL', 'ROLLW', 'ROLLR', 'BRATR', 'BRATW', 'MIRSTART', 'MIRRUN', 'MIRPUSH']
draw('otc-whole', 'OBSIDIAN-TRACK-CHANGES · THE WHOLE SYSTEM, every construction expanded<br/>Read it through drawing-otc-whole-numbered-index.md',
     LAYOUT, [getattr(L, n) for n in ORDER], direction='TB', wrap=260)
