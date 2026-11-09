#!/usr/bin/env python3
"""gen-obsidian-track-changes.py: the whole-system drawing of obsidian-track-changes in Ariel (field trial, round 2): everything that acts,
holds, wakes, and commits, as the system runs on 2026-11-08. Read it line by line by its E numbers (README section 1: "A whole drawing of a
system is a numbered index, read line by line by its numbers, never taken in as one picture"). Lines are in story order: the wakes, the
architect's work and its crew, the landing through git's hooks, the release, then a review in a note."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from otc_common import *

C = G['write']
E = [
    # how the architect is woken
    ('x', 'HU', 'ARCH', via('herdr', G['chat'], 'in its tab')),
    ('w', 'HU', 'BOARD', via('obsidian', G['hand'], 'WRITES · moves a card to its answer lane, in the board’s Base')),
    ('w', 'HU', 'BOARD', via('obsidian', C, 'WRITES · his answer, under his heading')),
    ('r', 'BOARD', 'DMN', '📖 READS the boards'),
    ('x', 'DMN', 'ARCH', via('herdr', G['watch'], 'the human’s move [live] · daemon')),
    ('s', 'DMN', 'ARCH', via('herdr', '🚀', 'STARTS (resume) [💤] · daemon')),
    ('w', 'OTH', 'INTAKE', f'{C} WRITES text · an intake note (watchbill intake send)'),
    ('x', 'OTH', 'ARCH', via('herdr', G['bell'], 'doorbell · pane: read the intake note')),
    ('r', 'INTAKE', 'ARCH', '📖 READS the intake note'),
    ('x', 'OTH', 'ARCH', via('claude', G['msg'], 'note · direct: a question, a release notice')),
    ('s', 'ARCH', 'MON', via('claude', '🚀', 'STARTS · the probes, with a rule and a lifetime')),
    ('r', 'SRC', 'MON', '📖 READS the source (the suite, the build)'),
    ('x', 'MON', 'ARCH', f'{G["watch"]} a probe failed [suite, build, installed vs released] · self-armed'),
    # the architect's work
    ('r', 'RECS', 'ARCH', '📖 READS the records, newest last'),
    ('w', 'ARCH', 'RECS', f'{C} WRITES text · the watch log, the build queue'),
    ('wc', 'ARCH', 'BOARD', f'{C} + {GIT} WRITES AND COMMITS · a decision card (watchbill decide)'),
    ('n', 'ARCH', 'HU', '📣 NOTIFIES · in its tab: a card is ready, what shipped'),
    ('s', 'ARCH', 'BLD', via('claude', '🚀', 'STARTS · a builder with its brief')),
    ('w', 'BLD', 'SRC', f'{C} WRITES text · code and tests, in its worktree'),
    ('x', 'BLD', 'ARCH', via('claude', G['handback'], 'hand-back: SHA, test tail, doubts')),
    ('s', 'ARCH', 'VER', via('claude', '🚀', 'STARTS · a cold verifier [waits]')),
    ('r', 'SRC', 'VER', '📖 READS the change'),
    ('x', 'VER', 'ARCH', via('claude', G['handback'], 'hand-back: pass or fail per check')),
    # the landing, through git's hooks
    ('u', 'ARCH', 'WBT', '▶️ RUNS · watchbill land, watchbill commit'),
    ('u', 'WBT', 'GT', '▶️ RUNS · git merge, git commit'),
    ('u', 'GT', 'HKP', '▶️ RUNS · ▸◉ on pre-commit'),
    ('c', 'HKP', 'BOARD', f'✗ COMMITS {GIT} [pre-commit: the Base gate, the vault window does not answer] ⟳ next release', 'fail'),
    ('u', 'GT', 'HKM', '▶️ RUNS · ▸📝 on commit-msg'),
    ('c', 'HKM', 'SRC', f'✗ COMMITS {GIT} [commit-msg: a malformed Watchbill trailer] ⟳ next try', 'fail'),
    ('c', 'ARCH', 'HIST', f'COMMITS {GIT} · with its Watchbill trailers'),
    # the release
    ('p', 'HIST', 'REM', f'⬆️ PUSHES {GIT} · deployed and the tag, by the architect (make release)'),
    ('u', 'GT', 'HKU', '▶️ RUNS · ▸⬆️ on pre-push'),
    ('w', 'ARCH', 'GHREL', f'{C} WRITES · the release: main.js, manifest.json, styles.css (gh release create)'),
    ('u', 'ARCH', 'UPD', '▶️ RUNS · update-open-vaults.sh'),
    ('w', 'UPD', 'PLUGDIR', f'{C} WRITES · the new build, in every open vault'),
    ('r', 'GHREL', 'BRAT', '📖 READS the latest release'),
    ('w', 'BRAT', 'PLUGDIR', f'{C} WRITES · the new build [BRAT on in that vault]'),
    ('r', 'PLUGDIR', 'OBS', '📖 READS the installed build'),
    ('s', 'OBS', 'PLUG', '🚀 STARTS · the plugin, at load'),
    # a review in a note
    ('u', 'OTH', 'TOOL', '▶️ RUNS · obsidian-track-changes-agent suggest'),
    ('w', 'TOOL', 'OTH', f'✗ {C} WRITES [CriticMarkup in the text; track_changes: ignore]', 'fail'),
    ('w', 'OTH', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [signed author=, date=]'),
    ('w', 'OTH', 'NOTE', f'{G["hand"]} WRITES metadata · review: whole'),
    ('r', 'NOTE', 'PLUG', '📖 READS the marks and the frontmatter'),
    ('u', 'OBS', 'PLUG', '▶️ RUNS · on vault modify, create, delete, rename'),
    ('w', 'PLUG', 'INDEX', f'{C} WRITES text · one summary per file, the counts'),
    ('r', 'INDEX', 'HU', '📖 READS the overview and the status-bar count'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES accepts [a suggestion, in the panel]'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "reject", carrier="obsidian")} WRITES rejects [a suggestion]'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "comment", carrier="obsidian")} WRITES comment [a reply; clears resolved and acknowledged]'),
    ('w', 'HU', 'NOTE', via('obsidian', C, 'WRITES text · marks a thread resolved (resolved= on its root)')),
    ('w', 'PLUG', 'NOTE', f'✗ {C} WRITES [the note drifted; the anchor is not unique] · the edit is dropped', 'fail'),
    ('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES approves [the whole note, into its frontmatter]'),
    ('w', 'PLUG', 'HU', f'✗ {C} WRITES [Approve: suggestions or unresolved comments open]', 'fail'),
    ('r', 'NOTE', 'OTH', '📖 READS · drift: clean, delta-open, dirty, needs-review'),
    ('r', 'HIST', 'OTH', '📖 READS · which commit holds the approved text (approve --fill-sha)'),
    ('w', 'OTH', 'NOTE', f'{G["hand"]} WRITES metadata · approved_sha, filled'),
]
build(name_of(__file__), 'OBSIDIAN-TRACK-CHANGES, THE WHOLE SYSTEM · the Track Changes plugin, its agent tool, and the architect that keeps them<br/>Read it line by line, in E order', E)
