// preview.webp (480x600) and preview-tall.webp (400px wide) for the learning at
// home pages: like previews.js and tall-previews.js, but with the first picture
// partly colored and two cards turned over, so a card shows what the page does.
// Usage: node scripts/starter/home-previews.js id,id,...   (needs playwright + python3 Pillow)
const { chromium } = require('playwright');
const path = require('path');
const { execFileSync } = require('child_process');
const repo = path.join(__dirname, '..', '..');
const ids = (process.argv[2] || '').split(',').filter(Boolean);
const COLORS = { sky: 'blue', sun: 'yellow', hill: 'green', barn: 'red', 'barn door': 'brown', pig: 'pink', tree: 'green', 'hen comb': 'red', 'hen beak': 'orange' };
async function play(p) {
  await p.evaluate((colors) => {
    for (const [area, color] of Object.entries(colors)) {
      document.querySelector(`[data-e-paint][data-e-say="${color}"]`)?.click();
      document.querySelector(`[data-e-area="${area}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
    const cards = [...document.querySelectorAll('.sb-ecard')];
    const twin = cards.findIndex((c, i) => i && c.dataset.eSay === cards[0].dataset.eSay);
    if (cards.length) { cards[0].click(); cards[twin].click(); }
    document.querySelector('[data-e-max="10"]')?.click();
  }, COLORS);
}
module.exports = { play };
if (require.main === module) (async () => {
  const b = await chromium.launch();
  for (const id of ids) {
    const p = await b.newPage({ viewport: { width: 1280, height: 1600 } });
    await p.goto('file://' + path.join(repo, 'starter', id, 'index.html'));
    await p.waitForTimeout(1000);
    await play(p);
    await p.waitForTimeout(900);
    const png = path.join(require('os').tmpdir(), 'home-' + id + '.png');
    await p.screenshot({ path: png, fullPage: true });
    execFileSync('python3', ['-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert("RGB")\nim.crop((0,0,1280,1600)).resize((480,600),Image.LANCZOS).save(sys.argv[2]+"/preview.webp","WEBP",quality=72,method=6)\nim.resize((400,round(im.height*400/im.width)),Image.LANCZOS).save(sys.argv[2]+"/preview-tall.webp","WEBP",quality=55,method=6)', png, path.join(repo, 'starter', id)]);
    await p.close();
    console.log(id);
  }
  await b.close();
})();
