#!/usr/bin/env python3
"""gen-obsidian-track-changes.py: the whole-system drawing of the watchbill system obsidian-track-changes, in Ariel's marks (the Ariel field
trial, 2026-11-08; brief ~/dev/ariel-notation/dev-docs/runs/design-2026-11-08-ariel-field-trials/helper-brief.md). Drawn as the system runs
today (plugin 2.3.0-jtr.11, agent tool 0.4.1, lead designer asleep). Imports Ariel's notation.py by path and never writes in Ariel's repo:
run it with PYTHONDONTWRITEBYTECODE=1 so the import leaves no __pycache__ there. Writes obsidian-track-changes.mermaid beside itself."""
import os, sys
sys.dont_write_bytecode = True
sys.path.insert(0, '/Users/johnrandall/dev/ariel-notation/notation')
from notation import G, GIT, TRACK_CHANGES, hybrid, tc_act, logos_last, init, FRAME, Edges
HERE = os.path.dirname(os.path.abspath(__file__))
P, WB, PJ, H, D = G['paid'], G['wb'], G['proj'], G['human'], G['det']
o = init('TB', 30, 55, wrap=240)
e = Edges()

o.append('  TITLE["OBSIDIAN-TRACK-CHANGES · the whole system as it runs, 2026-11-08<br/>the Track Changes plugin in the human’s vaults, the agent tool other systems’ agents run, and the lead designer who builds both"]:::note')
o += [f'  HU["{H} the human"]:::human',
      f'  BOARD[("{GIT} the decision board: dev-docs/design-board/ and decisions.md")]:::store',
      f'  INTAKE[("📁 intake/ {GIT}")]:::store',
      f'  REPO[("📁 this repository: src, test, dev-docs {GIT}")]:::store',
      f'  HIST[("{GIT} GIT HISTORY")]:::store',
      '  GHR[("🌐 GitHub: the fork’s releases")]:::store',
      # another system's seat, the agent tool's user
      '  subgraph osess["SESSION: a seat of another system (an editor, a checker)"]', '    direction TB',
      f'    OA["{P} the editor (another system’s seat)"]:::seat',
      f'    MW["{G["project"]}{hybrid("claude", G["watch"])} obsidian-track-changes-agent watch (under Monitor)"]:::engine', '  end',
      # this system's one seat and its crew
      '  subgraph lsess["SESSION: the lead designer’s"]', '    direction TB',
      f'    LD["{P} 💤 trackchg-architect-ho2 (the lead designer, a seat) · opus"]:::seat',
      f'    BLD["{P} a builder (crew), in a scratch worktree · opus"]:::crew',
      f'    VER["{P} a cold verifier (crew) · sonnet"]:::crew',
      f'    BW["{hybrid("claude", G["watch"])} watchbill decisions watch NOT INSTALLED (off since 2026-10-28)"]:::absent', '  end',
      '  subgraph ext["EXTERNAL"]', '    direction TB',
      f'    TOOL["{PJ} {G["guard"]} obsidian-track-changes-agent (the sibling system’s CLI): guards the note"]:::engine',
      f'    WCT["{WB} watchbill’s tools: intake send, resume, land, drift caller"]:::engine',
      f'    WD["{WB} watchbill’s board daemon (one per machine)"]:::engine',
      f'    GT["{GIT} git"]:::engine',
      f'    HK["{G["framework"]}{hybrid("git", G["hook"])}▸📝 {G["guard"]} watchbill commit-msg hook 0.18: guards the trailers"]:::engine',
      f'    UOV["{PJ} scripts/update-open-vaults.sh"]:::engine',
      '    subgraph inst["INSTANCE: once per open vault with the plugin (11 on 2026-11-04)"]', '      direction TB',
      f'      OBS["{hybrid("obsidian", "")} Obsidian (a vault window)"]:::engine',
      f'      PLUG["{PJ} the Track Changes plugin (this project’s), in the vault window"]:::engine',
      f'      BRAT["{D} BRAT (a third party’s Obsidian plugin)"]:::engine',
      f'      NOTE[("📄 a note under review {TRACK_CHANGES}")]:::store',
      f'      HOLD[("📄 a hold file: track-changes-hold.md")]:::store',
      '      IDX[("the vault index (in the plugin’s memory)")]:::store',
      '      PF[("📁 .obsidian/plugins/track-changes/")]:::store', '    end',
      '    INST2["another open vault"]:::ghost', '  end', '']
for k, f in (('osess', 'sess'), ('lsess', 'sess'), ('ext', 'ext'), ('inst', 'inst')): o.append(f'  style {k} {FRAME[f]}')
o.append('')

# 1. The human reviews in the plugin, and the plugin keeps the counts.
e('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES accepts [or rejects, a suggestion, in the review panel]')
e('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES approves [the whole note: frontmatter only, approved_sha: pending]')
e('r', 'NOTE', 'PLUG', '📖 READS the marks [on vault modify or editor change]')
e('w', 'PLUG', 'IDX', f'{G["write"]} WRITES text · one summary per note with marks')
e('r', 'IDX', 'HU', '📖 READS the pending overview and the status-bar count')
# 2. Another system's agent writes through the agent tool, which can refuse.
e('u', 'OA', 'TOOL', '▶️ RUNS · suggest, comment, revise, accept --licence')
e('r', 'HOLD', 'TOOL', '📖 READS the hold switch')
e('w', 'HU', 'HOLD', f'{hybrid("obsidian", G["write"])} WRITES · creates or deletes the hold file')
e('w', 'TOOL', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [signed with its role; no hold; quiet 20 s]')
e('w', 'TOOL', 'OA', f'✗ {G["write"]} WRITES [a hold is set, or the human keeps typing]', fail=True)
e('s', 'OA', 'MW', f'{hybrid("claude", "🚀")} STARTS · watch the note, with a settle time')
e('r', 'NOTE', 'MW', '📖 READS the note’s mtime and marks')
e('x', 'MW', 'OA', f'{G["watch"]} the human’s new marks [settled] · self-armed')
# 3. watchbill, the consumer: flags notes and asks for their state.
e('w', 'WCT', 'NOTE', f'{G["hand"]} WRITES metadata · review: whole, and clears it')
e('u', 'WCT', 'TOOL', '▶️ RUNS · drift <note> --json')
# 4. Work reaches the lead designer: an intake note and its doorbell, or the human's card.
e('u', 'OA', 'WCT', '▶️ RUNS · watchbill intake send')
e('w', 'WCT', 'INTAKE', f'{G["write"]} WRITES text · an intake note')
e('x', 'WCT', 'LD', f'{hybrid("herdr", G["bell"])} doorbell · pane [a live doorbell seat; else nobody is rung]')
e('w', 'HU', 'BOARD', f'{hybrid("obsidian", G["hand"])} WRITES · moves a card to his answer, writes under his heading')
e('r', 'BOARD', 'WD', '📖 READS the board')
e('c', 'WD', 'HIST', f'COMMITS {GIT} · the human’s move, the verdict commit')
e('u', 'HU', 'WCT', '▶️ RUNS · watchbill resume --seat lead-designer')
e('s', 'WCT', 'LD', f'{hybrid("herdr", "🚀")} STARTS (resume) · the asleep seat, with its whole conversation')
e('s', 'LD', 'BW', f'{hybrid("claude", "🚀")} STARTS · the board watcher (NOT INSTALLED)')
e('x', 'BW', 'LD', f'{G["watch"]} a card moved to agent working · self-armed (NOT INSTALLED)')
e('r', 'INTAKE', 'LD', '📖 READS the intake note')
e('r', 'BOARD', 'LD', '📖 READS the human’s answer')
# 5. The lead designer builds with crew and lands through the commit hook.
e('s', 'LD', 'BLD', f'{hybrid("claude", "🚀")} STARTS · a builder with its brief')
e('w', 'BLD', 'REPO', f'{G["write"]} WRITES text · code and tests, on a build branch')
e('x', 'BLD', 'LD', f'{hybrid("claude", G["handback"])} hand-back: the SHA, the test tail, doubts')
e('s', 'LD', 'VER', f'{hybrid("claude", "🚀")} STARTS · a cold verifier, the change and no conclusion')
e('x', 'VER', 'LD', f'{hybrid("claude", G["handback"])} hand-back: pass or fail per check')
e('u', 'LD', 'GT', '▶️ RUNS · watchbill land (git merge, commit)')
e('u', 'GT', 'HK', '▶️ RUNS · ▸📝 on commit-msg')
e('c', 'HK', 'REPO', f'✗ COMMITS {GIT} [no Watchbill-Event trailer] ⟳ next try', fail=True)
e('c', 'LD', 'HIST', f'COMMITS {GIT} · the landing, Watchbill-Event and Watchbill-Approved trailers')
# 6. Release and rollout into every open vault.
e('w', 'LD', 'GHR', f'{G["write"]} WRITES text · make release, gh release create (main.js, manifest.json, styles.css)')
e('u', 'LD', 'UOV', '▶️ RUNS · WANT=<version> update-open-vaults.sh <vaults>')
e('u', 'UOV', 'BRAT', '▶️ RUNS · obsidian eval: BRAT addPlugin, in each vault window')
e('r', 'GHR', 'BRAT', '📖 READS the latest release')
e('w', 'BRAT', 'PF', f'{G["write"]} WRITES text · main.js, manifest.json, styles.css')
e('r', 'PF', 'OBS', '📖 READS the plugin files')
e('s', 'OBS', 'PLUG', '🚀 STARTS · the plugin (load, or reload after an update)')

o.append('  TITLE ~~~ HU')
o.append('  inst ~~~ INST2')
o += e.lines(); o.append('')
o += e.styles(2)
NAME = os.path.basename(__file__)[len('gen-'):-len('.py')]
open(os.path.join(HERE, NAME + '.mermaid'), 'w').write('\n'.join(logos_last(o)) + '\n')
print('wrote', NAME + '.mermaid', len(e.items), 'lines')
