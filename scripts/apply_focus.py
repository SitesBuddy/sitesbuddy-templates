#!/usr/bin/env python3
"""Set object-position on cover-cropped photos so people's heads stay in view.

Reads scripts/focus.json ([x, y_top, y_bottom] head band per "template#imgIndex")
and the rendered box sizes from a viewport scan (scripts/scan_covers.js writes
/tmp/sbai-covers.json). Picks the object-position that keeps the head band
inside the visible crop at every scanned width, writes it inline on the <img>
together with data-sb-focus (used by the end-to-end check).
Run: node scripts/scan_covers.js && python3 scripts/apply_focus.py
"""
import json, re

FOCUS = json.load(open('scripts/focus.json'))
COVERS = json.load(open('/tmp/sbai-covers.json'))
ENTS = {e['id']: e for f in ('templates.json', 'widgets.json') for e in json.load(open(f)) if e.get('html')}
MARGIN = 0.04


def best_pos(band_lo, band_hi, fracs):
    """fracs: visible fraction of the photo along one axis, per viewport.
    Among positions that keep the band (plus margin) visible on every screen,
    take the one that centres it best; if none does, the one that cuts least."""
    cropped = [v for v in fracs if v < 0.999]
    if not cropped:
        return 50, 1
    centre = (band_lo + band_hi) / 2
    cands = []
    for p in range(0, 101):
        score, dist = 9, 0
        for v in cropped:
            off = p / 100 * (1 - v)
            score = min(score, (band_lo - MARGIN) - off, (off + v) - (band_hi + MARGIN))
            dist += abs(off + v / 2 - centre)
        cands.append((p, score, dist))
    ok = [c for c in cands if c[1] >= 0]
    p, score, _ = min(ok, key=lambda c: (c[2], abs(c[0] - 50))) if ok else max(cands, key=lambda c: c[1])
    return p, score


changed = {}
for key, val in FOCUS.items():
    if key.startswith('_'):
        continue
    tid, idx = key.split('#')
    idx = idx if idx.startswith('bg') else int(idx)
    x, y0, y1 = val
    vfr, hfr = [], []
    for vp in COVERS[tid].values():
        for it in vp:
            if it['idx'] != idx:
                continue
            ir, br = it['nw'] / it['nh'], it['bw'] / it['bh']
            if br > ir: vfr.append(ir / br)      # box wider than photo: crops top/bottom
            else: hfr.append(br / ir)            # box taller: crops left/right
    if not vfr and not hfr:
        raise SystemExit(f'{key}: no cover-cropped photo found at that index')
    py, sy = best_pos(y0, y1, vfr)
    px, sx = best_pos(x - 0.08, x + 0.08, hfr)
    changed.setdefault(tid, {})[idx] = (px, py, f'{x:g} {y0:g} {y1:g}')
    flag = '' if min(sy, sx) >= 0 else '  (head band cannot fully fit on every screen)'
    print(f'{key}: position {px}% {py}%{flag}')


def set_focus(tag, prop, px, py, focus):
    tag = re.sub(r'\sdata-sb-focus="[^"]*"', '', tag)
    m = re.search(r'\sstyle=(["\'])', tag)
    if m:
        q = m.group(1)
        start = m.end()
        end = tag.index(q, start)
        style = re.sub(prop + r'\s*:[^;]*;?', '', tag[start:end]).strip()
        style = f'{prop}:{px}% {py}%' + (';' + style if style and not style.startswith(';') else style)
        tag = tag[:start] + style + tag[end:]
    else:
        tag = tag[:4] + f' style="{prop}:{px}% {py}%"' + tag[4:]
    sp = tag.index(' ')
    return tag[:sp] + f' data-sb-focus="{focus}"' + tag[sp:]


BG_TAG = re.compile(r"""<[a-zA-Z][\w-]*\s[^>]*?style=(["'])(?:(?!\1).)*background-image(?:(?!\1).)*url\((?:&quot;|["']|)data:image(?:(?!\1).)*\1[^>]*>""", re.S)

for tid, items in changed.items():
    path = ENTS[tid]['html']; html = open(path, encoding='utf-8').read()
    imgs = {k: v for k, v in items.items() if isinstance(k, int)}
    bgs = {int(k[2:]): v for k, v in items.items() if isinstance(k, str)}
    count = {'img': -1, 'bg': -1}

    def fix_img(m):
        count['img'] += 1
        v = imgs.get(count['img'])
        return set_focus(m.group(0), 'object-position', *v) if v else m.group(0)

    def fix_bg(m):
        count['bg'] += 1
        v = bgs.get(count['bg'])
        return set_focus(m.group(0), 'background-position', *v) if v else m.group(0)

    if imgs:
        html = re.sub(r'<img\b[^>]*>', fix_img, html)
    if bgs:
        html = BG_TAG.sub(fix_bg, html)
    open(path, 'w', encoding='utf-8').write(html)
