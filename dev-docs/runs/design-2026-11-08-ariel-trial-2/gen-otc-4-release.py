#!/usr/bin/env python3
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from otc_common import *
C = G["write"]
"""Part 4: one change from a builder to every open vault (auto release mode, 2026-11-02)."""
E = [
    ('s', 'ARCH', 'BLD', via('claude', '🚀', 'STARTS · a builder with its brief')),
    ('w', 'BLD', 'SRC', f'{C} WRITES text · code and tests, in its worktree'),
    ('x', 'BLD', 'ARCH', via('claude', G['handback'], 'hand-back: SHA, test tail, doubts')),
    ('s', 'ARCH', 'VER', via('claude', '🚀', 'STARTS · a cold verifier [waits]')),
    ('x', 'VER', 'ARCH', via('claude', G['handback'], 'hand-back: pass or fail per check')),
    ('u', 'ARCH', 'TVS', '▶️ RUNS · test-vault.sh up, open, shot'),
    ('w', 'TVS', 'SHOT', f'{C} WRITES · a screenshot per note'),
    ('r', 'SHOT', 'ARCH', '📖 READS the screenshot (looks at it)'),
    ('c', 'ARCH', 'HIST', f'COMMITS {GIT} · release: the version, on deployed'),
    ('p', 'HIST', 'REM', f'⬆️ PUSHES {GIT} · deployed and the tag, by the architect (make release)'),
    ('w', 'ARCH', 'GHREL', f'{C} WRITES · main.js, manifest.json, styles.css (gh release create)'),
    ('u', 'ARCH', 'UPD', '▶️ RUNS · update-open-vaults.sh'),
    ('w', 'UPD', 'PLUGDIR', f'{C} WRITES · the new build, in every open vault, raising no window'),
    ('r', 'GHREL', 'BRAT', '📖 READS the latest release'),
    ('w', 'BRAT', 'PLUGDIR', f'{C} WRITES · the new build [BRAT on in that vault]'),
    ('r', 'PLUGDIR', 'OBS', '📖 READS the installed build'),
    ('s', 'OBS', 'PLUG', '🚀 STARTS · the plugin, at load'),
    ('n', 'ARCH', 'HU', '📣 NOTIFIES · in its tab: what shipped'),
]
build(name_of(__file__), 'PART 4 · A CHANGE, FROM A BUILDER TO EVERY OPEN VAULT<br/>auto release mode: the architect’s own gates, then the release, then the rollout', E)
