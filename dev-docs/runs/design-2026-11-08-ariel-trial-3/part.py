"""part.py: the part drawings' shared frame: a title note, the nodes, the frames, the lines through one Edges, then the file named after
the generator (gen-<name>.py writes <name>.mermaid). Every part drawing renders against model.numbers.json, shared with the whole drawing."""
import os, sys
from notation import logos_last, init, SPACER_CLASS, Edges
HERE = os.path.dirname(os.path.abspath(__file__))
def write(gen_file, title, body, e, direction='TB'):
    o = init(direction, 35, 55, wrap=240)
    o.append(f'  TITLE["{title}"]:::note')
    o += ['  ' + l for l in body]
    o.append('')
    o.append('  ' + SPACER_CLASS)
    e.agreement(o)
    o += e.lines(); o.append('')
    o += e.styles()
    name = os.path.basename(gen_file)[len('gen-'):-len('.py')]
    open(os.path.join(HERE, name + '.mermaid'), 'w').write('\n'.join(logos_last(o)) + '\n')
    print(f'wrote {name}.mermaid: {len(e.items)} lines')
