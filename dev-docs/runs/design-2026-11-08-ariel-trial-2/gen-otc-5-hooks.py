#!/usr/bin/env python3
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from otc_common import *
C = G["write"]
"""Part 5: the hooks around the architect's writes and commits: one that warns, four that run in git, three that can refuse."""
E = [
    ('u', 'ARCH', 'CC', '▶️ RUNS · Write, Edit, Bash (a tool call)'),
    ('u', 'CC', 'OWN', '▶️ RUNS · ▸🔨 on PreToolUse'),
    ('w', 'OWN', 'CTX', f'{C} WRITES text · WARN: this path is the architect’s'),
    ('r', 'CTX', 'ARCH', '📖 READS the warning, in its next step'),
    ('w', 'ARCH', 'RECS', f'{C} WRITES text · the file, warned or not'),
    ('u', 'ARCH', 'WBT', '▶️ RUNS · watchbill commit -m … -- its paths'),
    ('u', 'WBT', 'GT', '▶️ RUNS · git commit'),
    ('u', 'GT', 'HKP', '▶️ RUNS · ▸◉ on pre-commit'),
    ('c', 'HKP', 'BOARD', f'✗ COMMITS {GIT} [pre-commit: the Base gate, the vault window does not answer] ⟳ next release', 'fail'),
    ('u', 'GT', 'HKS', '▶️ RUNS · ▸📝 on prepare-commit-msg'),
    ('w', 'HKS', 'MSG', f'{C} WRITES text · Claude-Session-Id and Resume trailers'),
    ('u', 'GT', 'HKM', '▶️ RUNS · ▸📝 on commit-msg'),
    ('r', 'MSG', 'HKM', '📖 READS the message'),
    ('c', 'HKM', 'RECS', f'✗ COMMITS {GIT} [commit-msg: a malformed Watchbill trailer] ⟳ next try', 'fail'),
    ('c', 'ARCH', 'HIST', f'COMMITS {GIT} · the records, with their trailers'),
    ('p', 'HIST', 'REM', f'⬆️ PUSHES {GIT} · main, by the architect'),
    ('u', 'GT', 'HKU', '▶️ RUNS · ▸⬆️ on pre-push [not to a backup remote]'),
]
build(name_of(__file__), 'PART 5 · THE HOOKS AROUND A WRITE AND A COMMIT<br/>a Claude Code hook that only warns; git’s hooks, three of which can refuse', E)
