// Logo check: every Starter page must take the user's own logo cleanly.
// Runs the extension's logo code (logo-tools.js, a copy of the extension's
// js/logo-tools.js: keep in sync) on each page, puts in a test logo, and fails when
//  - no logo spot is found in the header, or the spot is not the brand
//    (data-sb-role="brand"), or
//  - a page without a header has no brand in its footer, or the logo tool
//    does not add its own logo spot at the top there, or
//  - a placeholder badge (the letters "BP", a coloured square...) is still
//    visible next to the new logo, or
//  - page CSS draws a background box behind a transparent logo.
// Usage: node scripts/starter/check-logo.js [id,id,...]   (needs playwright)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const repo = path.join(__dirname, '..', '..');
const tools = fs.readFileSync(path.join(__dirname, 'logo-tools.js'), 'utf8');
const all = JSON.parse(fs.readFileSync(path.join(repo, 'starter.json'), 'utf8'));
const list = (Array.isArray(all) ? all : all.templates || []).map((t) => t.id);
const ids = process.argv[2] ? process.argv[2].split(',') : list;
const LOGO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"><rect width="120" height="40" fill="#e11"/></svg>');

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const bad = [];
  for (const id of ids) {
    const file = path.join(repo, 'starter', id, 'index.html');
    if (!fs.existsSync(file)) continue;
    await p.goto('file://' + file);
    await p.addScriptTag({ content: tools });
    const r = await p.evaluate((logo) => {
      const out = [];
      const vis = (e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
      // A link-in-bio page has no header: only its footer brand is checked.
      const noHeader = !document.querySelector('header');
      const targets = sbaiFindLogoTargets(document);
      const header = targets.filter((t) => sbaiLogoArea(t) !== 'footer');
      if (!header.length && !noHeader) out.push('no logo spot in the header');
      if (noHeader && !targets.length) out.push('no header and no brand in the footer');
      // No header: the logo tool must offer a logo and add its own spot at the top.
      if (noHeader && !sbaiHasTextLogoSpot(document)) out.push('no header and the logo tool offers no logo spot');
      targets.forEach((t) => { if (t.getAttribute('data-sb-role') !== 'brand') out.push(`logo spot is not the brand: <${t.tagName.toLowerCase()} class="${t.className}">`); });
      sbaiApplyLogo(document, logo, { keepName: true });
      const placed = sbaiFindLogoTargets(document);
      if (noHeader) {
        const top = document.querySelectorAll('[data-sbai-logo-top] img[data-sbai-logo-img]');
        if (top.length !== 1) out.push(`no header: expected 1 logo at the top, found ${top.length}`);
      }
      for (const t of placed) {
        const where = sbaiLogoArea(t) || 'page';
        const near = [...t.querySelectorAll('*'), t.previousElementSibling].filter(Boolean);
        for (const e of near) {
          if (e.matches('img[data-sbai-logo-img], sbai-name') || !vis(e)) continue;
          const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
          const s = getComputedStyle(e);
          const filled = s.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(s.borderTopWidth) > 0 || s.backgroundImage !== 'none';
          const inName = e.closest('sbai-name');
          if (own.length <= 4 && filled && (!inName || own.length > 0)) out.push(`${where}: badge "${own}" still shows next to the logo (${e.tagName.toLowerCase()}.${e.className})`);
        }
        const img = t.tagName === 'IMG' ? t : t.querySelector('img[data-sbai-logo-img]');
        if (!img) out.push(`${where}: logo not placed`);
        else { const s = getComputedStyle(img); if (s.backgroundImage !== 'none' || s.backgroundColor !== 'rgba(0, 0, 0, 0)') out.push(`${where}: page CSS draws a box behind the logo`); }
      }
      return out;
    }, LOGO);
    if (r.length) bad.push(`${id}\n  ${[...new Set(r)].join('\n  ')}`);
  }
  await b.close();
  if (bad.length) { console.log(bad.join('\n')); console.log(`\nLogo check FAILED: ${bad.length} of ${ids.length} pages`); process.exit(1); }
  console.log(`Logo OK: ${ids.length} pages`);
})();
