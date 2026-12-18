#!/usr/bin/env python3
"""Fail if any template or widget would break, or be hosted by us, once a user adds it.

Checks every entry in templates.json, widgets.json and starter.json:
  - its HTML and thumbnail exist
  - no reference to sitesbuddy.github.io (published pages must not load from our account)
  - no relative image paths (they break once the HTML is pasted into Google Sites)
  - every embedded data:image decodes to a real image
  - total HTML size stays under the Google Sites embed budget
  - data-sb-focus head bands (see scripts/focus.json) are well formed
    (whether heads stay in view is checked by rendering, in the extension's
    tests/template-library-addtosites.e2e.js)
Other https images (e.g. images.pexels.com) are allowed and listed.
No dependencies. Run from repo root: python3 scripts/check_templates.py
"""
import base64, json, os, re, sys

MAX_BYTES = 800 * 1024   # hard fail
WARN_BYTES = 600 * 1024
OUR_HOST = 'sitesbuddy.github.io'
REF_RE = re.compile(r'''(?:src|poster)=["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)''')
IMG_EXT = re.compile(r'\.(jpe?g|png|webp|gif|svg|avif)(\?.*)?$', re.I)
MAGIC = (b'\x89PNG', b'\xff\xd8\xff', b'GIF8', b'<svg', b'<?xml')


def entries():
    out = []
    for f in ('templates.json', 'widgets.json', 'starter.json'):
        if not os.path.exists(f):
            continue
        d = json.load(open(f))
        d = d if isinstance(d, list) else next(v for v in d.values() if isinstance(v, list))
        out += [(f, e) for e in d]
    return out


def check(e):
    errs, notes = [], []
    h = e.get('html')
    if not h or not os.path.exists(h):
        return [f'HTML file missing: {h}'], notes
    if e.get('thumbnail') and not os.path.exists(e['thumbnail']):
        errs.append(f"thumbnail missing: {e['thumbnail']}")
    s = open(h, encoding='utf-8').read()
    size = len(s.encode())
    if OUR_HOST in s:
        errs.append(f'links to {OUR_HOST} ({s.count(OUR_HOST)}x): published pages would load from our account')
    for m in REF_RE.finditer(s):
        ref = (m.group(1) or m.group(2)).strip()
        if ref.startswith('data:image/'):
            head, _, b64 = ref.partition(',')
            try:
                raw = base64.b64decode(b64, validate=True) if ';base64' in head else b64.encode()
            except Exception:
                errs.append('embedded image is not valid base64'); continue
            ok = (raw[:4] == b'RIFF' and raw[8:12] == b'WEBP') or raw.startswith(MAGIC) or 'svg' in head
            if not ok or len(raw) < 64 and 'gif' not in head:
                errs.append(f'embedded image is broken ({head[:30]})')
        elif ref.startswith(('http://', 'https://')):
            if IMG_EXT.search(ref.split('?')[0]) or 'images.pexels.com' in ref:
                notes.append('external image: ' + ref.split('/')[2])
        elif ref.startswith(('#', 'blob:', 'data:')) or not IMG_EXT.search(ref):
            continue
        else:
            errs.append(f'relative image path breaks in Google Sites: {ref}')
    for f in re.findall(r'data-sb-focus="([^"]*)"', s):
        try:
            x, y0, y1 = map(float, f.split())
            assert 0 <= x <= 1 and 0 <= y0 < y1 <= 1
        except Exception:
            errs.append(f'bad data-sb-focus "{f}" (want "x yTop yBottom", fractions 0-1)')
    if size > MAX_BYTES:
        errs.append(f'{size // 1024} KB is over the {MAX_BYTES // 1024} KB embed budget')
    elif size > WARN_BYTES:
        notes.append(f'large: {size // 1024} KB')
    return errs, sorted(set(notes))


if __name__ == '__main__':
    failed = 0
    for src, e in entries():
        errs, notes = check(e)
        label = f"{src.split('.')[0]}/{e.get('id')}"
        for n in notes:
            print(f'  note  {label}: {n}')
        for x in errs:
            print(f'  FAIL  {label}: {x}')
        failed += bool(errs)
    total = len(entries())
    print(f'\n{total - failed}/{total} entries OK')
    sys.exit(1 if failed else 0)
