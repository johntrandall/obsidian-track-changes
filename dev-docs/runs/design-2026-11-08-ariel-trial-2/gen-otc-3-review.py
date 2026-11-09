#!/usr/bin/env python3
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from otc_common import *
C = G["write"]
"""Part 3: a review under Track Changes in one of the human's notes: an agent suggests through the agent tool, the human decides in the
plugin's panel, approves the whole note, and the other system reads the approval back."""
NODES['WBCARD'] = ('free', f'WBCARD[("📄 the licensing card, on the other system’s board {GIT}")]:::store')
E = [
    ('u', 'OTH', 'TOOL', '▶️ RUNS · obsidian-track-changes-agent suggest, accept --licence'),
    ('w', 'TOOL', 'OTH', f'✗ {C} WRITES [CriticMarkup in the text; track_changes: ignore]', 'fail'),
    ('w', 'OTH', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [signed author=, date=]'),
    ('w', 'OTH', 'NOTE', f'{tc_act("agent", "comment")} WRITES comment [the reason for the change]'),
    ('r', 'WBCARD', 'TOOL', '📖 READS · is the card committed, does it name this note'),
    ('w', 'OTH', 'NOTE', f'{tc_act("agent", "accept")} WRITES accepts [its own suggestion, licensed by a card]'),
    ('wc', 'OTH', 'WBCARD', f'{C} + {GIT} WRITES AND COMMITS · the accept, on the card’s log (watchbill decide --log)'),
    ('w', 'OTH', 'NOTE', f'{G["hand"]} WRITES metadata · review: whole'),
    ('r', 'NOTE', 'PLUG', '📖 READS the marks and the frontmatter'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES accepts [a suggestion, in the panel]'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "reject", carrier="obsidian")} WRITES rejects [a suggestion]'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "comment", carrier="obsidian")} WRITES comment [a reply]'),
    ('w', 'HU', 'NOTE', via('obsidian', C, 'WRITES text · marks a thread resolved (resolved= on its root)')),
    ('w', 'PLUG', 'NOTE', f'✗ {C} WRITES [the note drifted; the anchor is not unique] · the edit is dropped', 'fail'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES approves [the whole note, into its frontmatter]'),
    ('w', 'PLUG', 'HU', f'✗ {C} WRITES [Approve: suggestions or unresolved comments open]', 'fail'),
    ('r', 'NOTE', 'OTH', '📖 READS · drift: clean, delta-open, dirty, needs-review'),
    ('w', 'OTH', 'NOTE', f'{G["hand"]} WRITES metadata · approved_sha, filled (approve --fill-sha)'),
]
build(name_of(__file__), 'PART 3 · A REVIEW UNDER TRACK CHANGES, IN ONE NOTE<br/>an agent suggests through the agent tool; the human decides in the plugin’s panel and approves', E)
