"""nodes.py: the obsidian-track-changes model's nodes, one line each, imported by every drawing of the model (Ariel README section 8,
Draw your own). Drawn as the system runs on 2026-11-08: plugin 2.3.0-jtr.11 in the human's vaults, agent tool 0.4.2, the lead designer
trackchg-architect-ho2 asleep, watchbill's board daemon 0.10.102 running. Node ids are the numbering's keys: keep an id when its text changes."""
import os, sys
sys.path.insert(0, os.environ.get('ARIEL_NOTATION', '/Users/johnrandall/dev/ariel-notation/notation'))
from notation import node

def n(i, label, cls):
    return f'{i}["{label}"]:::{cls}'
def s(i, label, cls='store'):
    return f'{i}[("{label}")]:::{cls}'

# the human and the editor he works in
HU = n('HU', node('human', 'the human (John)'), 'human')
OBS = n('OBS', node('program', 'Obsidian: loads each vault’s plugins', platform='obsidian'), 'engine')
# the plugin: the project's program, run by Obsidian once per open vault (a platform's program would be Obsidian itself, so ⚙️ stays)
PL = n('PL', node('program', 'the Track Changes plugin, jtr.11 (the project’s fork)', owner='project'), 'engine')
EDBUF = s('EDBUF', node('store', 'the open editor’s text (CodeMirror, in memory)'))
IDX = s('IDX', node('store', 'the pending index (in memory): counts per note'))
# the stores in the human's vaults
NOTE = s('NOTE', node('file', 'a note under review, in one of the human’s vaults', tc=True))
HOLD = s('HOLD', node('file', 'a hold file (hold.md), the human’s: agents wait'))
WS = s('WS', node('file', 'Obsidian’s workspace.json: the open tabs'))
PLUGDIR = s('PLUGDIR', node('folder', 'each vault’s .obsidian/plugins/track-changes/'))
VHIST = s('VHIST', node('store', 'GIT HISTORY · the note’s repository (a vault in git)', git=True))
# the agent tool and the agents of other systems that use it
TOOL = n('TOOL', node('program', 'obsidian-track-changes-agent 0.4.2 (the agent tool): writes marks safely', owner='project', guard=True), 'engine')
ED = n('ED', node('agent', 'an editor seat of another system (watchbill’s editor)', owner='paid', model='opus'), 'seat')
EDW = n('EDW', node('watcher', 'the agent tool’s watch, under Monitor: the human’s new marks', owner='project', platform='claude'), 'engine')
OS = n('OS', node('agent', 'a seat of another system (e.g. watchbill’s lead designer)', owner='paid', model='opus'), 'seat')
RL = n('RL', node('agent', 'watchbill’s release lead', owner='paid', model='sonnet'), 'seat')
# this system's own seat, its crew, and its context
LD = n('LD', node('agent', 'the lead designer, trackchg-architect-ho2', owner='paid', model='opus', effort='high', tab='💤'), 'seat')
BLD = n('BLD', node('agent', 'a builder (crew), in a scratch worktree', owner='paid', model='opus'), 'crew')
VER = n('VER', node('agent', 'a cold verifier (crew)', owner='paid', model='sonnet'), 'crew')
CTX = s('CTX', node('store', 'the lead designer’s context'))
OWN = n('OWN', node('hook', 'watchbill’s ownership hook: warns, refuses nothing', owner='framework', platform='claude', event='▸🔨'), 'engine')
# the framework's engine and hooks
DM = n('DM', node('watcher', 'watchbill’s board daemon (one per machine): watches the boards and intake', owner='framework'), 'engine')
HELD = s('HELD', node('store', 'the daemon’s held wakes, per seat'))
GITP = n('GIT', node('program', 'git', platform='git'), 'engine')
CMH = n('CMH', node('hook', 'watchbill’s commit-msg hook 0.18 (the plugin has 0.20)', owner='framework', platform='git', event='▸📝', guard=True), 'engine')
# the system's records and repositories
BOARD = s('BOARD', node('folder', 'the decision board: dev-docs/design-board/, decisions.md', git=True))
INTAKE = s('INTAKE', node('folder', 'intake/: outsiders’ notes', git=True))
REPO = s('REPO', node('store', 'the plugin’s working tree (feat/bulk-accept; deployed in a worktree)', git=True))
HIST = s('HIST', node('store', 'GIT HISTORY · obsidian-track-changes', git=True))
UMB = s('UMB', node('store', 'GIT HISTORY · umbridge (the on-prem remote)', git=True))
THIST = s('THIST', node('store', 'GIT HISTORY · the agent tool (its main tree is linked live into ~/.local/bin)', git=True))
GH = s('GH', node('outside store', 'the fork’s releases on GitHub (main.js, manifest.json, styles.css)'), 'outside')
# the project's scripts the lead designer runs
TESTS = n('TESTS', node('program', 'npm test and test:webkit (Node; Playwright WebKit, the iPad’s engine)', owner='project'), 'engine')
TV = n('TV', node('program', 'test-vault.sh: a /private/tmp vault in its own window', owner='project'), 'engine')
SHOTS = s('SHOTS', node('folder', 'screenshots: dev-docs/runs/#lt;date#gt;-test-vault/'))
UPD = n('UPD', node('program', 'update-open-vaults.sh: no window raised', owner='project'), 'engine')
BRAT = n('BRAT', node('program', 'BRAT, a third party’s plugin (on in some vaults)'), 'engine')
CC = n('CC', node('program', 'Claude Code: runs the builder’s tool call', platform='claude'), 'engine')
