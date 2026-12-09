"""Scope Hélder Palheira's stylesheet under .tl so it can live inside the CeL lab template.
Usage: python3 tools/scope_css.py helder.css > assets/timeline.css"""
import re, sys

def scope_sel(sel):
    out = []
    for s in sel.split(','):
        s = s.strip()
        if not s: continue
        if s in (':root', 'html', 'body'): out.append('.tl'); continue
        m = re.match(r'^body(\.[\w-]+)\s+(.*)$', s)
        if m: out.append(f'body{m.group(1)} .tl {m.group(2)}'); continue
        if s.startswith(':root'): out.append('.tl' + s[5:]); continue
        out.append('.tl ' + s)
    return ', '.join(out)

def walk(css, keyframes=False):
    res, i = [], 0
    while i < len(css):
        j = css.find('{', i)
        if j < 0: res.append(css[i:]); break
        head = css[i:j]
        # matching brace
        d, k = 1, j + 1
        while d:
            if css[k] == '{': d += 1
            elif css[k] == '}': d -= 1
            k += 1
        body = css[j + 1:k - 1]
        pre = re.match(r'^(\s*(?:/\*.*?\*/\s*)*)', head, re.S).group(1)
        h = head[len(pre):].strip()
        if h.startswith('@media') or h.startswith('@supports'):
            res.append(f'{pre}{h} {{{walk(body)}}}')
        elif h.startswith('@keyframes') or keyframes:
            res.append(f'{pre}{h} {{{body}}}')
        else:
            res.append(f'{pre}{scope_sel(h)} {{{body}}}')
        i = k
    return ''.join(res)

print(walk(open(sys.argv[1]).read()))
