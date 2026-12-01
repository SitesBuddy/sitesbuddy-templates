#!/usr/bin/env python3
"""Bake every template/widget image into its HTML as compressed WebP data URLs.

Why: a page a user publishes must not load images from our GitHub Pages
account, and the Library preview must show exactly what the user gets.
Run from the repo root:  python3 scripts/embed_images.py [id ...]
Needs Pillow. Images are read from the repo (relative paths or our
sitesbuddy.github.io URLs); other https images (e.g. Pexels) stay links.
"""
import base64, io, json, os, re, sys
from PIL import Image

PREFIX = 'https://sitesbuddy.github.io/sitesbuddy-templates/'
TARGET = 600 * 1024          # bytes of HTML per template after embedding
STEPS = [(1400, 74), (1200, 68), (1000, 62), (850, 56), (700, 50)]
REF_RE = re.compile(r'''((?:src|poster)=["'])([^"']+)(["'])|(url\(\s*["']?)([^"')]+)(["']?\s*\))''')
IMG_EXT = re.compile(r'\.(jpe?g|png|webp|gif)(\?.*)?$', re.I)


def entries():
    out = []
    for f in ('templates.json', 'widgets.json'):
        d = json.load(open(f))
        d = d if isinstance(d, list) else next(v for v in d.values() if isinstance(v, list))
        out += [e for e in d if e.get('html')]
    return out


def local_path(ref, html_path):
    ref = ref.split('?')[0]
    if ref.startswith(PREFIX):
        return ref[len(PREFIX):]
    if ref.startswith(('data:', 'http:', 'https:', '#', 'blob:')):
        return None
    return os.path.normpath(os.path.join(os.path.dirname(html_path), ref))


def encode(path, max_w, q):
    im = Image.open(path)
    alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if alpha else 'RGB')
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=q, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()


def embed(html_path):
    src = open(html_path, encoding='utf-8').read()
    refs = {}
    for m in REF_RE.finditer(src):
        ref = m.group(2) or m.group(5)
        if not IMG_EXT.search(ref):
            continue
        p = local_path(ref, html_path)
        if p is None:
            continue
        if not os.path.exists(p):
            raise SystemExit(f'{html_path}: image not found in repo: {ref}')
        refs[ref] = p
    if not refs:
        return None
    for max_w, q in STEPS:
        data = {ref: encode(p, max_w, q) for ref, p in refs.items()}
        out = REF_RE.sub(lambda m: (m.group(1) + data.get(m.group(2), m.group(2)) + m.group(3)) if m.group(1)
                         else (m.group(4) + data.get(m.group(5), m.group(5)) + m.group(6)), src)
        if len(out.encode()) <= TARGET:
            break
    open(html_path, 'w', encoding='utf-8').write(out)
    return len(refs), max_w, q, len(out.encode()) // 1024


if __name__ == '__main__':
    only = set(sys.argv[1:])
    for e in entries():
        if only and e['id'] not in only:
            continue
        r = embed(e['html'])
        if r:
            print(f"{e['id']}: {r[0]} images, {r[1]}px q{r[2]}, {r[3]} KB")
