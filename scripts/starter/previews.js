// Card previews (preview.webp) after a text change: the top of the page at
// 1280px wide, saved at the size the file already has (480x600 for pages,
// 800x500 for style cards). A page without a preview yet gets 480x600.
// Usage: node scripts/starter/previews.js id,id,...   (needs playwright + python3 Pillow)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const repo = path.join(__dirname, '..', '..');
const ids = (process.argv[2] || '').split(',').filter(Boolean);
(async () => {
  const b = await chromium.launch();
  for (const id of ids) {
    const out = path.join(repo, 'starter', id, 'preview.webp');
    // A new page has no preview yet: pages get 480x600.
    const [w, h] = fs.existsSync(out) ? JSON.parse(execFileSync('python3', ['-c', 'import sys,json\nfrom PIL import Image\nprint(json.dumps(Image.open(sys.argv[1]).size))', out]).toString()) : [480, 600];
    const H = Math.round(1280 * h / w);
    const p = await b.newPage({ viewport: { width: 1280, height: Math.max(800, H) } });
    await p.goto('file://' + path.join(repo, 'starter', id, 'index.html'));
    await p.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }));
    await p.addStyleTag({ content: '*{animation-play-state:paused!important;scroll-behavior:auto!important}' });
    await p.waitForTimeout(1200);
    const png = path.join(require('os').tmpdir(), 'prev-' + id + '.png');
    await p.screenshot({ path: png, clip: { x: 0, y: 0, width: 1280, height: H } });
    await p.close();
    execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB").resize((int(sys.argv[3]),int(sys.argv[4])),Image.LANCZOS)\nim.save(sys.argv[2],"WEBP",quality=72,method=6)', png, out, String(w), String(h)]);
    console.log(id, w + 'x' + h, Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
  await b.close();
})();
