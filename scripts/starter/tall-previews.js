// Tall previews for the Library hover preview (Robert 2026-12-18): a shot of
// the whole page, 400px wide, saved as starter/<id>/preview-tall.webp next to
// preview.webp. The extension scrolls it when a card is hovered.
// Usage: node scripts/starter/tall-previews.js [id,id,...]   (needs playwright + python3 Pillow)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const repo = path.join(__dirname, '..', '..');
const only = process.argv[2] ? process.argv[2].split(',') : null;
const entries = JSON.parse(fs.readFileSync(path.join(repo, 'starter.json'), 'utf8'))
  .filter(e => e.kind !== 'style' && (!only || only.includes(e.id)));
(async () => {
  const b = await chromium.launch();
  for (const e of entries) {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    await p.goto('file://' + path.join(repo, 'starter', e.id, 'index.html'));
    await p.evaluate(() => document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }));
    await p.addStyleTag({ content: '*{animation-play-state:paused!important;scroll-behavior:auto!important}' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(900);
    const png = path.join(require('os').tmpdir(), 'tall-' + e.id + '.png');
    await p.screenshot({ path: png, fullPage: true });
    await p.close();
    const out = path.join(repo, 'starter', e.id, 'preview-tall.webp');
    execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB")\nim=im.resize((400,round(im.height*400/im.width)),Image.LANCZOS)\nim.save(sys.argv[2],"WEBP",quality=55,method=6)', png, out]);
    console.log(e.id, Math.round(fs.statSync(out).size / 1024) + ' KB');
  }
  await b.close();
})();
