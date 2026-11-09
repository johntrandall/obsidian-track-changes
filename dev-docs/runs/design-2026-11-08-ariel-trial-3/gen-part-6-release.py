#!/usr/bin/env python3
"""Part 6: a fork release under the human's auto release mode: the test-vault screenshot pass, the GitHub release, and the two ways a
release reaches a vault (the lead designer's script, or BRAT where it is on)."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from nodes import *
from notation import G, hybrid, frame, Edges
from part import write
e = Edges()
body = [HU, SHOTS, GH, PLUGDIR] + frame('session', 'the lead designer’s', LD, id='sessLD', spacer=40) \
     + frame('external', None, TV, UPD, OBS, frame('instance', 'one per open vault', PL, BRAT, id='inst', spacer=30), id='ext', spacer=20)
e('u', 'LD', 'TV', '▶️ RUNS · test-vault.sh up, open, shot')
e('w', 'TV', 'SHOTS', f'{G["write"]} WRITES · a screenshot per note')
e('r', 'SHOTS', 'LD', '📖 READS the screenshots: looks at them')
e('w', 'LD', 'GH', f'{G["write"]} WRITES · gh release create (the fork’s release, 2.3.0-jtr.N)')
e('u', 'LD', 'UPD', '▶️ RUNS · update-open-vaults.sh, each open vault')
e('w', 'UPD', 'PLUGDIR', f'{G["write"]} WRITES · main.js, manifest.json, styles.css')
e('r', 'GH', 'BRAT', '📖 READS the latest fork release [BRAT on in this vault]')
e('w', 'BRAT', 'PLUGDIR', f'{G["write"]} WRITES · the release’s files')
e('r', 'PLUGDIR', 'OBS', '📖 READS the plugin’s files')
e('s', 'OBS', 'PL', '🚀 STARTS · the plugin, when the vault opens or the plugin reloads')
e('n', 'LD', 'HU', f'{G["notify"]} NOTIFIES · in its tab: shipped, with the release notes')
e('n', 'LD', 'HU', f'{hybrid("claude", G["notify"])} NOTIFIES · PushNotification [a probe failed, nobody in its tab]')
write(__file__, 'PART 6 · How does a fork release reach the human’s vaults?', body, e)
