#!/usr/bin/env python3
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from otc_common import *
C = G["write"]
"""Part 1: what wakes the architect, and what it can be woken by while asleep (💤)."""
E = [
    ('x', 'HU', 'ARCH', via('herdr', G['chat'], 'in its tab')),
    ('w', 'HU', 'BOARD', via('obsidian', G['hand'], 'WRITES · moves a card to its answer lane')),
    ('r', 'BOARD', 'DMN', '📖 READS the boards'),
    ('x', 'DMN', 'ARCH', via('herdr', G['watch'], 'the human’s move [live] · daemon')),
    ('s', 'DMN', 'ARCH', via('herdr', '🚀', 'STARTS (resume) [💤] · daemon')),
    ('w', 'OTH', 'INTAKE', f'{C} WRITES text · an intake note'),
    ('x', 'OTH', 'ARCH', via('herdr', G['bell'], 'doorbell · pane: read the intake note')),
    ('r', 'INTAKE', 'ARCH', '📖 READS the intake note'),
    ('x', 'OTH', 'ARCH', via('claude', G['msg'], 'note · direct: a question, a release notice')),
    ('s', 'ARCH', 'MON', via('claude', '🚀', 'STARTS · the probes, with a rule and a lifetime')),
    ('r', 'SRC', 'MON', '📖 READS the source (the suite, the build)'),
    ('x', 'MON', 'ARCH', f'{G["watch"]} a probe failed · self-armed'),
    ('s', 'ARCH', 'SUCC', via('herdr', '🚀', 'STARTS · a seat (herdr-lifecycle spawn), with a handoff brief')),
    ('x', 'SUCC', 'ARCH', via('herdr', G['relief'], 'relief · pane: taking over the architect’s job')),
]
build(name_of(__file__), 'PART 1 · WHAT WAKES THE ARCHITECT<br/>the human, the board daemon, another system’s doorbell or note, its own probes, its successor', E)
