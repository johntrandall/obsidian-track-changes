"""common.py: the one drawing routine every generator in this folder calls, so each generator is its layout and its choice of lines and levels.
layout: a list of node ids and frames; a frame is (kind, title, [members], id), kind one of Ariel's frame() kinds (session, external, instance)
or None for a plain group, which Ariel draws untitled-or-titled and unstyled (used here for a host and a process, which Ariel has no frame for)."""
import os, sys
sys.path.insert(0, os.environ.get('ARIEL_NOTATION', '/Users/johnrandall/dev/ariel-notation/notation'))
from notation import init, frame, title, logos_last, SPACER_CLASS, Edges
from nodes import decl
import lines as L

HERE = os.path.dirname(os.path.abspath(__file__))
KEEPERS = ()

def _members(items):
    out = []
    for it in items:
        if isinstance(it, str): out.append(decl(it))
        else:
            kind, t, mem, fid = it
            out.append(frame(kind, t, *_members(mem), id=fid, spacer=24 if kind else 0))
    return out

def draw(name, heading, layout, lines, collapsed=(), glyph=(), direction='TB', wrap=280):
    o = init(direction, 30, 55, wrap=wrap)
    o.insert(2, '  %% registry: model.numbers.json')
    e = Edges(keepers=KEEPERS)
    o.append('  ' + title(heading))
    for m in _members(layout):
        o += ['  ' + l for l in ([m] if isinstance(m, str) else m)]
    o.append('')
    e.collapse(lines, L.BOXES, collapsed=collapsed, glyph=glyph)
    o.append('  ' + SPACER_CLASS)
    first = layout[0] if isinstance(layout[0], str) else layout[0][3]
    o.append(f'  TITLE ~~~ {first}')
    warns = e.agreement(o)
    o += e.lines(); o.append('')
    o += e.styles(1)
    o += e.view_comments()
    open(os.path.join(HERE, f'{name}.ariel.mermaid'), 'w').write('\n'.join(logos_last(o)) + '\n')
    print(f'{name}: {len(e.items)} lines, {len(warns)} agreement warnings')
