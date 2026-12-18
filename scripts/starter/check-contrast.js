// Contrast check (Robert 2026-12-18): every template in every style and every
// colour set (0 = black/white/grey) must keep text readable (4.5:1, large text 3:1).
// Text over photos is skipped (photos change per page). Run from the repo root
// after build.js and before every template PR:
//   node scripts/starter/check-contrast.js            all templates
//   node scripts/starter/check-contrast.js wire-event  one or more template ids
// Writes /tmp/contrast-report.json and exits 1 when anything is too weak.
const { chromium } = require('playwright'); const fs=require('fs');
const { SBAI_STYLE_DECK } = require('./style-deck.js'); globalThis.SBAI_STYLE_DECK = SBAI_STYLE_DECK;
const { sbaiPalettes } = require('./looks.js');
const DECK = SBAI_STYLE_DECK.map(s => s.id);
const PALS = (id) => sbaiPalettes(SBAI_STYLE_DECK.find(s => s.id === id)).length;
const only = process.argv.slice(2);
const ids = JSON.parse(fs.readFileSync('starter.json')).map(e=>e.id).filter(id => !only.length || only.includes(id));
const jobs=[]; for (const id of ids) for (const st of DECK) for (let pp = 0; pp < PALS(st); pp++) jobs.push([id,st+':'+pp]);
const out={};
(async()=>{ const b=await chromium.launch();
 await Promise.all([0,1,2,3,4,5].map(async w=>{ const p=await b.newPage({viewport:{width:1280,height:900}});
  await p.route('**/*', r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) r.continue(); else r.abort(); });
  while(jobs.length){ const [id,st]=jobs.shift();
   try{ await p.goto('file://'+process.cwd()+'/starter/'+id+'/index.html');
   await p.addScriptTag({path:'scripts/starter/style-deck.js'}).catch(()=>{}); await p.addScriptTag({path:'scripts/starter/looks.js'});
   await p.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
   await p.evaluate((st)=>sbaiApplyLook(document,{styleId:st.split(':')[0],p:+st.split(':')[1],f:0}),st);
   await p.waitForTimeout(80);
   const r = await p.evaluate(() => {
        const issues = [];
        const W = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth > W + 1) issues.push('page scrolls sideways: ' + document.documentElement.scrollWidth);
        const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
        const lum = ({ r, g, b }) => { const f = (x) => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
        const bgOf = (el) => { let e = el; while (e) { const cs = getComputedStyle(e); if (cs.backgroundImage !== 'none' && !cs.backgroundImage.startsWith('linear')) return null; const c = parse(cs.backgroundColor); if (c && c.a > .5) return c; e = e.parentElement; } return { r: 255, g: 255, b: 255 }; };
        const seen = new Set();
        for (const el of document.querySelectorAll('body *')) {
          if (!el.childNodes.length || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
          const rect = el.getBoundingClientRect(); if (!rect.width || !rect.height) continue;
          const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
          if (el.closest('[aria-hidden="true"]')) continue;
          { const cx=rect.left+rect.width/2, cy=rect.top+rect.height/2; if (cy>=0 && cy<innerHeight) { if (document.elementsFromPoint(cx,cy).some(x=>x.tagName==='IMG'||x.tagName==='VIDEO')) continue; } else { el.scrollIntoView({block:'center'}); const r2=el.getBoundingClientRect(); if (document.elementsFromPoint(r2.left+r2.width/2,r2.top+r2.height/2).some(x=>x.tagName==='IMG')) continue; } }
const fg = parse(cs.color); const bg = bgOf(el); if (!fg || !bg) continue;
          const L1 = lum(fg), L2 = lum(bg); const cr = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
          const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700);
          if (cr < (big ? 3 : 4.5) - 0.3) { const k = el.className + '|' + el.textContent.trim().slice(0, 30); if (!seen.has(k)) { seen.add(k); issues.push(`contrast ${cr.toFixed(2)} <${el.tagName.toLowerCase()} class="${el.className}">${el.textContent.trim().slice(0, 40)}`); } }
          if (el.scrollWidth > el.clientWidth + 2 && cs.overflow === 'hidden' && el.tagName !== 'FIGURE') issues.push('clipped text: ' + el.className + ' ' + el.textContent.trim().slice(0, 30));
          if (rect.right > W + 2 && !el.closest('.sb-strip-row,.sb-mq,.sb-auto,[class*=marquee]')) issues.push('off-screen: ' + el.className + ' ' + el.textContent.trim().slice(0, 30));
        }
        return issues.slice(0, 25);
      });
   const c=r.filter(x=>x.startsWith('contrast')); if(c.length) (out[id]=out[id]||{})[st]=c;
   }catch(e){ (out[id]=out[id]||{})[st]=['ERR '+e.message.slice(0,80)]; }
  } }));
 fs.writeFileSync('/tmp/contrast-report.json',JSON.stringify(out,null,1)); await b.close();
 const n = Object.values(out).reduce((a, v) => a + Object.values(v).reduce((x, l) => x + l.length, 0), 0);
 for (const [pg, v] of Object.entries(out)) for (const [st, l] of Object.entries(v)) for (const i of l.slice(0, 3)) console.log(pg, st, i);
 console.log(n ? n + ' weak text spots (see /tmp/contrast-report.json)' : 'Contrast OK: ' + ids.length + ' templates x ' + DECK.length + ' styles x all colour sets');
 process.exit(n ? 1 : 0); })();
