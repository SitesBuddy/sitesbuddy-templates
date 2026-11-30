// Record every cover-cropped photo at desktop, laptop, tablet and phone widths:
//   - <img> with object-fit: cover            -> key "<template>#<img index>"
//   - element with an inline background photo  -> key "<template>#bg<index>"
//     (index among elements whose style attribute has background-image: url(data:...))
// Usage: node scripts/scan_covers.js [repo-root]  -> /tmp/sbai-covers.json (needs Playwright)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const R = process.argv[2] || process.cwd();
const VPS = [[1920, 900], [1440, 900], [1024, 768], [390, 844]];

(async () => {
  const b = await chromium.launch();
  const out = {};
  const ents = [...JSON.parse(fs.readFileSync(R + '/templates.json')), ...JSON.parse(fs.readFileSync(R + '/widgets.json'))].filter(e => e.html);
  for (const [w, h] of VPS) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.route('**/*', r => (/^(file|data):/.test(r.request().url()) ? r.continue() : r.abort()));
    for (const e of ents) {
      await p.goto('file://' + path.join(R, e.html), { waitUntil: 'load' }).catch(() => {});
      await p.waitForTimeout(150);
      const items = await p.evaluate(async () => {
        const res = [];
        document.querySelectorAll('img').forEach((i, idx) => {
          const s = getComputedStyle(i); const r = i.getBoundingClientRect();
          if (s.objectFit === 'cover' && r.width > 0 && i.naturalWidth > 0) {
            res.push({ idx, bw: r.width, bh: r.height, nw: i.naturalWidth, nh: i.naturalHeight });
          }
        });
        const bgs = [...document.querySelectorAll('[style*="background-image"]')]
          .filter(el => /url\(["']?data:image/.test(el.getAttribute('style') || ''));
        for (let n = 0; n < bgs.length; n++) {
          const el = bgs[n]; const s = getComputedStyle(el); const r = el.getBoundingClientRect();
          if (s.backgroundSize !== 'cover' || !r.width) continue;
          const url = (s.backgroundImage.match(/url\("?(.*?)"?\)/) || [])[1];
          const im = new Image(); im.src = url; await im.decode().catch(() => {});
          if (im.naturalWidth) res.push({ idx: 'bg' + n, bw: r.width, bh: r.height, nw: im.naturalWidth, nh: im.naturalHeight });
        }
        return res;
      });
      (out[e.id] = out[e.id] || {})[w] = items;
    }
    await p.close();
  }
  fs.writeFileSync('/tmp/sbai-covers.json', JSON.stringify(out));
  await b.close();
})();
