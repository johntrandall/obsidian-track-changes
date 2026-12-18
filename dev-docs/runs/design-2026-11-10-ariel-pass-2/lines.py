"""lines.py: the lines of the obsidian-track-changes model, each written once with line() (README section 8, Draw your own), and the model's
constructions with their collapse rules (BOXES, for Edges.collapse). A part drawing draws the lines it shows; a line's words are its identity
in the one numbers registry, model.numbers.json, so every drawing writes them from here.

Constructions (README section 6, Levels of each construction):
- plugin: the Track Changes plugin, an editor plugin (the catalog: "two: a cluster"; drawn here at three levels, its glyph form tried on the
  human's acts that pass through it, which the catalog does not offer: a finding);
- toolguard: the agent tool's write checks, a guardrail on the agent's write (three levels);
- edwatch: the editor seat's mini-watcher, `obsidian-track-changes-agent watch` under Monitor (three levels, self-armed);
- board: the board daemon's watch of this system's board (three levels);
- githooks: git and its hooks on the lead designer's commit (three levels);
- mirror: launchd and its job, git-branch-mirror (two levels: a cluster).
The Lock (criticmarkup-<hash>.lock, the agent tool's flock) has no box: its glyph level and its expanded level are separate lines here
(CLAIM_G/RELEASE_G onto the 🔒 note, CLAIM_X/RELEASE_X onto the lock file), as gen-lock-levels.py draws them."""
import os, sys
sys.path.insert(0, os.environ.get('ARIEL_NOTATION', '/Users/johnrandall/dev/ariel-notation/notation'))
from notation import G, HYBRIDS, hybrid, tc_act, line
from nodes import LOCKNAME

W, H, LOCK = G['write'], G['hand'], HYBRIDS['lock-guardrail']
OB = lambda glyph: hybrid('obsidian', glyph)    # the human's act through Obsidian, its carrier
CL = lambda glyph: hybrid('claude', glyph)      # an act Claude Code carries
HE = lambda glyph: hybrid('herdr', glyph)       # an act herdr carries
NOLOCK = f'[without {LOCKNAME}]'

BOXES = {
    'plugin':   ('PLUGBOX', {'PLUG', 'PANEL', 'HMOD', 'HEDIT', 'HPOST', 'IDX'}, 'the Track Changes plugin', 'otc-p4-review-expanded'),
    'toolguard':('TOOLBOX', {'TOOL'}, f"{G['guard']} obsidian-track-changes-agent", 'otc-p2-agent-write-expanded'),
    'edwatch':  ('MWBOX', {'MW'}, f"{G['retry']} on the human’s new marks · self-armed", 'otc-p2-agent-write-expanded'),
    'board':    ('BDBOX', {'BD'}, f"{G['retry']} on a card or an intake note · daemon", 'otc-p5-build-release'),
    'githooks': ('GITBOX', {'GIT', 'PCH', 'CMH'}, 'git and its hooks', 'otc-p5-build-release'),
    'mirror':   ('MIRBOX', {'LAUNCHD', 'MIRROR'}, None, None),
}

# --- the human reviews in Obsidian, through the plugin (via plugin) ---
ACCEPT   = line('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES accepts [a suggestion, from its card] {NOLOCK}', via='plugin')
REJECT   = line('w', 'HU', 'NOTE', f'{tc_act("human", "reject", carrier="obsidian")} WRITES rejects [a suggestion, from its card]', via='plugin')
REPLY    = line('w', 'HU', 'NOTE', f'{tc_act("human", "comment", carrier="obsidian")} WRITES comment [a reply in a thread]', via='plugin')
RESOLVE  = line('w', 'HU', 'NOTE', f'{OB(H)} WRITES · resolved= on a thread’s root', via='plugin')
APPROVE  = line('w', 'HU', 'NOTE', f'{tc_act("human", "accept", carrier="obsidian")} WRITES approves [the whole document, no open marks]', via='plugin')
SETTING  = line('w', 'HU', 'DATA', f'{OB(H)} WRITES · a setting (author name, colours, panel place)', via='plugin')
TYPES    = line('w', 'HU', 'NOTE', f'{OB(W)} WRITES text · types in the note {NOLOCK}')
HOLDS    = line('w', 'HU', 'HOLD', f'{OB(W)} WRITES text · creates, later deletes, the hold switch')
COUNT    = line('n', 'PLUG', 'HU', f'{G["notify"]} NOTIFIES · the pending count in the status bar and the overview')

# --- the plugin's mechanism inside Obsidian (drawn where the plugin is expanded) ---
LOAD     = line('s', 'OBS', 'PLUG', '🚀 STARTS · at load [listed in community-plugins.json]')
READCPJ  = line('r', 'CPJ', 'OBS', '📖 READS which plugins are on')
READDIR  = line('r', 'PLUGDIR', 'OBS', '📖 READS main.js, manifest.json, styles.css')
READSET  = line('r', 'DATA', 'PLUG', '📖 READS the settings (loadSettings)')
SCAN     = line('r', 'NOTE', 'PLUG', '📖 READS every note [batched, after onLayoutReady]')
SCANW    = line('w', 'PLUG', 'IDX', f'{W} WRITES text · a FileSummary per note with marks')
RUNMOD   = line('u', 'OBS', 'HMOD', '▶️ RUNS · on modify, create, delete, rename')
MODREAD  = line('r', 'NOTE', 'HMOD', '📖 READS the changed note')
MODW     = line('w', 'HMOD', 'IDX', f'{W} WRITES text · its counts (summarizeSource)')
IDXREAD  = line('r', 'IDX', 'PLUG', '📖 READS the index (status bar, overview)')
RUNCLICK = line('u', 'OBS', 'PANEL', '▶️ RUNS · on a button click', mechanism='plugin')
PREAD    = line('r', 'BUF', 'PANEL', '📖 READS the note’s text [editing mode]', mechanism='plugin')
PREADV   = line('r', 'NOTE', 'PANEL', '📖 READS the note through the vault [reading mode]', mechanism='plugin')
PWRITE   = line('w', 'PANEL', 'BUF', f'{W} WRITES text · the rebased edits (EditorView.dispatch) [editing mode]', mechanism='plugin')
PWRITEV  = line('w', 'PANEL', 'NOTE', f'{W} WRITES text · the rebased edits (Vault.process) [reading mode, or not open]', mechanism='plugin')
SAVE     = line('w', 'OBS', 'NOTE', f'{W} WRITES text · saves the buffer [about 2 s after the last change] {NOLOCK}')
RELOAD   = line('w', 'OBS', 'BUF', f'{W} WRITES text · reloads an external write [editing mode]')
RUNEDIT  = line('u', 'OBS', 'HEDIT', '▶️ RUNS · on editor-change, active-leaf-change')
EDITREAD = line('r', 'BUF', 'HEDIT', '📖 READS the buffer (the panel re-renders, debounced)')
RUNPOST  = line('u', 'OBS', 'HPOST', '▶️ RUNS · on each render (reading view, a Live Preview table cell, an editor update)')
POSTREAD = line('r', 'BUF', 'HPOST', '📖 READS the open note (a table cell’s mark offset)')
SETW     = line('w', 'PLUG', 'DATA', f'{W} WRITES text · the settings (saveSettings)')

# --- sync to the iPad ---
UP       = line('w', 'OBS', 'SYNC', f'{W} WRITES text · uploads the changed note')
DOWN     = line('r', 'SYNC', 'OBSI', '📖 READS the changed note')
DOWNW    = line('w', 'OBSI', 'NOTEI', f'{W} WRITES text · the iPad copy')
CONFW    = line('w', 'OBS', 'CONF', f'{W} WRITES text · a conflict copy [two devices edited at once]')

# --- an editor seat of another system writes marks with the agent tool (via toolguard; the lock at its glyph level or expanded) ---
LIST     = line('r', 'NOTE', 'ED', '📖 READS the marks (list)')
CLAIM_G  = line('w', 'ED', 'NOTE', f'{H} WRITES · claims the note · via {LOCK} {LOCKNAME} ⊞ [if free, else wait]')
RELEASE_G= line('w', 'ED', 'NOTE', f'{H} WRITES · releases the note · via {LOCK} {LOCKNAME} ⊞')
CLAIM_X  = line('w', 'ED', 'LOCKF', f'{H} WRITES · claims {LOCKNAME} [if free, else wait]')
RELEASE_X= line('w', 'ED', 'LOCKF', f'{H} WRITES · releases {LOCKNAME} [on exit]')
SUGGEST  = line('w', 'ED', 'NOTE', f'{tc_act("agent", "suggest")} WRITES suggestion [signed, with a rationale comment]', via='toolguard')
REPLYA   = line('w', 'ED', 'NOTE', f'{tc_act("agent", "comment")} WRITES comment [a reply to the human’s comment]', via='toolguard', woken='edwatch')
RUNTOOL  = line('u', 'ED', 'TOOL', '▶️ RUNS · suggest, comment, or revise', mechanism='toolguard')
T_HOLD   = line('r', 'HOLD', 'TOOL', '📖 READS whether a hold switch exists (up to the vault root)')
T_CONF   = line('r', 'CONF', 'TOOL', '📖 READS whether a conflict copy exists')
T_CPJ    = line('r', 'CPJ', 'TOOL', '📖 READS whether Inkling is on')
T_QUIET  = line('r', 'NOTE', 'TOOL', '📖 READS the note’s mtime [until quiet] ⟳ every second')
T_DENY   = line('x', 'TOOL', 'ED', '📨 denied · the write [hold switch on, a conflict copy, or Inkling on]')
T_VERIFY = line('r', 'NOTE', 'TOOL', '📖 READS the note again [after the verify delay, or exit 3]')
ARM      = line('s', 'ED', 'MW', f'{CL("🚀")} STARTS · watch the note [until a summary, or its timeout]')
MWREAD   = line('r', 'NOTE', 'MW', '📖 READS the note’s mtime [every 10 s, then settled]')
MWWAKE   = line('x', 'MW', 'ED', f'{G["watch"]} the human’s new marks · self-armed')
DROP     = line('w', 'ED', 'INTAKE', f'{W} WRITES text · an intake note (a request, a finding)')
BELL     = line('x', 'ED', 'LD', f'{CL(G["bell"])} doorbell · direct: read intake/&lt;note&gt;')

# --- this system's lead designer builds and releases (board at glyph level or expanded; githooks; mirror) ---
CHAT     = line('x', 'HU', 'LD', f'{HE(G["chat"])} in its tab')
BDREAD   = line('r', 'BOARD', 'BD', '📖 READS the cards [every pass]')
BDREADI  = line('r', 'INTAKE', 'BD', '📖 READS the intake folder [every pass]')
BDWAKE   = line('s', 'BD', 'LD', f'{HE("🚀")} STARTS · {G["watch"]} a card or an intake note [💤] · daemon')
CARDW    = line('w', 'LD', 'BOARD', f'{W} WRITES text · a reply on a card', woken='board')
DRAG     = line('w', 'HU', 'BOARD', f'{OB(H)} WRITES · drags a card (his verdict)')
READMD   = line('r', 'CLMD', 'LD', '📖 READS CLAUDE.md')
TELL     = line('n', 'LD', 'HU', f'{G["notify"]} NOTIFIES · in its tab: a card is ready')
BUILD    = line('s', 'LD', 'BLD', f'{CL("🚀")} STARTS · a builder with its brief, in a worktree [waits]')
BACK     = line('x', 'BLD', 'LD', f'{CL(G["handback"])} hand-back: built, tested, screenshot looked at')
SRCW     = line('w', 'BLD', 'REPO', f'{W} WRITES text · src/ and test/')
RUNTESTS = line('u', 'BLD', 'TESTS', '▶️ RUNS · npm test, npm run test:webkit')
TREAD    = line('r', 'REPO', 'TESTS', '📖 READS the build and the tests')
RUNTV    = line('u', 'BLD', 'TVSH', '▶️ RUNS · test-vault.sh up, open, shot')
TVW      = line('w', 'TVSH', 'TVAULT', f'{W} WRITES text · the vault, from test/vault/*.md.fixture')
TVSTART  = line('s', 'TVSH', 'TVOBS', '🚀 STARTS · its own window, on the test vault')
TVREAD   = line('r', 'TVAULT', 'TVOBS', '📖 READS the fixtures (and the built plugin)')
TOOLCALL = line('u', 'LD', 'CC', '▶️ RUNS · a Write or Edit tool call')
RUNOWN   = line('u', 'CC', 'OWNH', '▶️ RUNS · ▸🔨 on PreToolUse')
OWNW     = line('w', 'OWNH', 'CTX', f'{W} WRITES text · a warning: the path is another seat’s')
CTXR     = line('r', 'CTX', 'LD', '📖 READS the warning, in its next step')
COMMIT   = line('c', 'LD', 'GH', 'COMMITS · the change, with its trailers [explicit paths]', via='githooks')
RUNGIT   = line('u', 'LD', 'GIT', '▶️ RUNS · watchbill commit (git commit)', mechanism='githooks')
RUNPCH   = line('u', 'GIT', 'PCH', '▶️ RUNS · ▸◉ on pre-commit')
RUNCMH   = line('u', 'GIT', 'CMH', '▶️ RUNS · ▸📝 on commit-msg')
CMDENY   = line('x', 'CMH', 'LD', '📨 denied · the commit [commit-msg: no trailer] ⟳ next try')
PUSHUMB  = line('p', 'GH', 'UMB', f'{G["push"]} PUSHES · main and the deployed branch, by the lead designer')
PUSHFORK = line('p', 'GH', 'FORK', f'{G["push"]} PUSHES · the tag 2.3.0-jtr.N, by the lead designer (make release)')
RELW     = line('w', 'LD', 'REL', f'{W} WRITES text · gh release create: main.js, manifest.json, styles.css [the human’s yes, a screenshot pass]')
ROLL     = line('u', 'LD', 'UOV', '▶️ RUNS · update-open-vaults.sh &lt;vault&gt;…')
ROLLW    = line('w', 'UOV', 'PLUGDIR', f'{W} WRITES text · the release’s three files [no window raised, BRAT left as found]')
ROLLR    = line('u', 'UOV', 'OBS', '▶️ RUNS · the obsidian CLI: reload the plugin [the vault is open]')
BRATR    = line('r', 'REL', 'BRAT', '📖 READS the newest release [in the vaults where it is on]')
BRATW    = line('w', 'BRAT', 'PLUGDIR', f'{W} WRITES text · the release’s files [in the vaults where it is on]')
MIRSTART = line('s', 'LAUNCHD', 'MIRROR', '🚀 STARTS · ⏰ every 15 min · launchd')
MIRPUSH  = line('p', 'GH', 'UMB', f'{G["push"]} PUSHES · every local branch to refs/mirror/susanbones/, by git-branch-mirror')
MIRRUN   = line('u', 'MIRROR', 'GIT', '▶️ RUNS · git push umbridge (every local branch)')
