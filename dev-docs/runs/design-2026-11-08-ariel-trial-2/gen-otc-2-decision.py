#!/usr/bin/env python3
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from otc_common import *
C = G["write"]
"""Part 2: one decision of the human's, through the design board."""
E = [
    ('r', 'RECS', 'ARCH', '📖 READS the build queue and the decisions'),
    ('wc', 'ARCH', 'BOARD', f'{C} + {GIT} WRITES AND COMMITS · a card: Start here, options, one recommendation (watchbill decide)'),
    ('n', 'ARCH', 'HU', '📣 NOTIFIES · in its tab: the card is ready'),
    ('r', 'BOARD', 'HU', '📖 READS the card, in the board’s Base'),
    ('w', 'HU', 'BOARD', via('obsidian', C, 'WRITES · his answer, under his heading')),
    ('w', 'HU', 'BOARD', via('obsidian', G['hand'], 'WRITES · moves the card to his answer lane')),
    ('r', 'BOARD', 'DMN', '📖 READS the boards'),
    ('x', 'DMN', 'ARCH', via('herdr', G['watch'], 'the human’s move [live] · daemon')),
    ('s', 'DMN', 'ARCH', via('herdr', '🚀', 'STARTS (resume) [💤] · daemon')),
    ('wc', 'ARCH', 'BOARD', f'{C} + {GIT} WRITES AND COMMITS · moves it to agent working (watchbill decide --move)'),
    ('w', 'ARCH', 'RECS', f'{C} WRITES text · a line in decisions.md, quoting his words'),
    ('wc', 'ARCH', 'BOARD', f'{C} + {GIT} WRITES AND COMMITS · applied, with how (watchbill decide --applied)'),
]
build(name_of(__file__), 'PART 2 · A DECISION OF THE HUMAN’S, THROUGH THE DESIGN BOARD<br/>the architect asks on a card; the human answers in Obsidian; the daemon wakes the architect', E)
