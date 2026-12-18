"""nodes.py: the nodes of one Ariel model of the obsidian-track-changes system (the Track Changes plugin fork, its lead designer, and the
neighbours it works with), imported by every generator in this folder (README section 8, Draw your own, the lines module). Each node is
written once: NODES[id] = (label, class, shape). decl(id) writes its Mermaid line; a part drawing declares only the nodes it shows.
Ariel is imported by path from its main checkout, as the brief says."""
import os, sys
sys.path.insert(0, os.environ.get('ARIEL_NOTATION', '/Users/johnrandall/dev/ariel-notation/notation'))
from notation import node, G

LOCKNAME = 'criticmarkup-&lt;hash&gt;.lock'   # the agent tool's per-note lock file in $TMPDIR (fcntl.flock); named after the tool it replaced
VAULT = 'person:project'  # Inferred: a vault's .obsidian, synced by Obsidian Sync to the human's every device (no Obsidian scope words; PLATFORMS.md)

S, A = 'store', 'actor'
NODES = {
    # the human and the editor
    'HU':     (node('human', 'the human'), 'human', A),
    'OBS':    (node('program', 'Obsidian (desktop, SusanBones)', platform='obsidian'), 'engine', A),
    'OBSI':   (node('program', 'Obsidian for iOS (the iPad)', platform='obsidian'), 'engine', A),
    # the plugin: this system's product, running inside Obsidian; its parts are Obsidian's handlers (hooks) and its views
    'PLUG':   (node('program', 'the Track Changes plugin (main.js, onload)', owner='project', scope=VAULT), 'engine', A),
    'PANEL':  (node('program', 'the review panel (its buttons, rebaseEdits, applyEditsToFile)', owner='project'), 'engine', A),
    'HMOD':   (node('hook', 'on vault modify, create, delete, rename (VaultIndex)', owner='project', platform='obsidian'), 'engine', A),
    'HEDIT':  (node('hook', 'on editor-change, active-leaf-change (the panel re-renders)', owner='project', platform='obsidian'), 'engine', A),
    'HPOST':  (node('hook', 'Markdown post-processor and CodeMirror decorations (inline marks)', owner='project', platform='obsidian'), 'engine', A),
    'IDX':    (node('store', 'the vault index: one FileSummary per note (in memory)'), 'store', S),
    'BUF':    (node('store', 'the editor buffer of the open note, with its undo stack (in memory)'), 'store', S),
    'HID':    (node('store', 'the hidden editor of a note in reading mode (loaded, not reloaded)'), 'store', S),
    'DATA':   (node('file', 'data.json, the plugin settings', scope=VAULT), 'store', S),
    'CPJ':    (node('file', 'community-plugins.json (which plugins are on)', scope=VAULT), 'store', S),
    'PLUGDIR':(node('folder', '.obsidian/plugins/track-changes/ (main.js, manifest.json, styles.css)', scope=VAULT), 'store', S),
    'NOTE':   (node('file', 'a note in a vault', tc=True, lock=True), 'store', S),
    'NOTEI':  (node('file', 'the same note, the iPad copy', tc=True), 'store', S),
    'HOLD':   (node('file', 'the hold switch (.track-changes-hold)'), 'store', S),
    'CONF':   (node('file', 'a Sync conflict copy of the note'), 'store', S),
    'LOCKF':  (node('file', LOCKNAME + ' (in $TMPDIR)'), 'store', S),
    'SYNC':   (node('outside store', 'Obsidian Sync: the vault on its servers'), 'outside', S),
    'BRAT':   (node('program', 'BRAT, a community plugin that installs releases'), 'engine', A),
    # an agent of another system that writes marks, and the sibling system's tool it runs
    'ED':     (node('agent', 'an editor seat', environment='paid', run='tabbed', model='opus'), 'seat', A),
    'MW':     (node('watcher', 'obsidian-track-changes-agent watch (under Monitor)', platform='claude'), 'engine', A),
    'TOOL':   (node('program', 'obsidian-track-changes-agent (suggest, comment, revise)', guard=True, scope=('claude', 'user')), 'engine', A),
    'TOOLBOX':(node('collapsed', 'obsidian-track-changes-agent', guard=True, scope=('claude', 'user')), 'collapsed', A),
    # this system's seats and crew
    'LD':     (node('agent', 'the lead designer (trackchg-architect-ho2)', environment='paid', tab='💤', run='tabbed', model='opus', effort='high'), 'seat', A),
    'BLD':    (node('agent', 'a builder', environment='paid', run='subagent', model='opus'), 'crew', A),
    'CTX':    (node('store', 'the lead designer’s context'), 'store', S),
    'CLMD':   (node('file', 'CLAUDE.md', scope=('claude', 'project')), 'store', S),
    'BD':     (node('watcher', 'the board daemon', owner='framework'), 'engine', A),
    'BDBOX':  (node('collapsed', 'board watch'), 'collapsed', A),
    'BOARD':  (node('folder', 'dev-docs/design-board/ (cards)', git=True), 'store', S),
    'INTAKE': (node('folder', 'intake/', git=True), 'store', S),
    'REPO':   (node('folder', 'src/, test/, styles.css (a worktree)', git=True), 'store', S),
    'CC':     (node('program', 'Claude Code', platform='claude'), 'engine', A),
    'OWNH':   (node('hook', 'watchbill ownership hook (warn only)', owner='framework', platform='claude', event='▸🔨', scope=('claude', 'user')), 'engine', A),
    'GIT':    (node('program', 'git', platform='git'), 'engine', A),
    'PCH':    (node('hook', 'watchbill-pre-commit (secret scan, lines)', owner='framework', platform='git', event='▸◉', guard=True, scope=('git', 'local')), 'engine', A),
    'CMH':    (node('hook', 'commit-msg 0.18 (the plugin ships 0.20)', owner='framework', platform='git', event='▸📝', guard=True, scope=('git', 'local')), 'engine', A),
    'GITBOX': (node('collapsed', 'git and its hooks', guard=True, scope=('git', 'local')), 'collapsed', A),
    'GH':     (node('store', 'GIT HISTORY · obsidian-track-changes'), 'store', S),
    'FORK':   (node('outside', 'GitHub: johntrandall/obsidian-track-changes (the fork)'), 'outside', A),
    'REL':    (node('outside store', 'the fork’s GitHub releases (2.3.0-jtr.N)'), 'outside', S),
    'UMB':    (node('outside', 'umbridge (Forgejo, on-prem)'), 'outside', A),
    'TESTS':  (node('program', 'the test suites (npm test, test:webkit)', owner='project'), 'engine', A),
    'TVSH':   (node('program', 'scripts/test-vault.sh up, open, shot', owner='project'), 'engine', A),
    'TVAULT': (node('folder', 'the test vault in /private/tmp (rebuilt from fixtures)'), 'store', S),
    'TVOBS':  (node('program', 'Obsidian, the test vault’s own window', platform='obsidian'), 'engine', A),
    'UOV':    (node('program', 'scripts/update-open-vaults.sh', owner='project'), 'engine', A),
    'LAUNCHD':(node('program', 'launchd', platform='launchd'), 'engine', A),
    'MIRROR': (node('clock', 'git-branch-mirror (com.johnrandall.git-branch-mirror)', owner='human', platform='launchd', scope=('launchd', 'per-user')), 'engine', A),
    'MIRBOX': (node('collapsed', 'launchd and its jobs', scope=('launchd', 'per-user')), 'collapsed', A),
    'PLUGBOX':(node('collapsed', 'the Track Changes plugin', scope=VAULT), 'collapsed', A),
    'MWBOX':  (node('collapsed', 'the editor’s watch'), 'collapsed', A),
}


def decl(i, n=''):
    """The Mermaid line for node i (with suffix n for a drawing that shows a node twice)."""
    label, cls, shape = NODES[i]
    return f'{i}{n}[("{label}")]:::{cls}' if shape == S else f'{i}{n}["{label}"]:::{cls}'
