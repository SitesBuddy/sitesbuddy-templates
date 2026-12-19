/* SitesBuddy Starter Templates: more section designs (Robert 2026-12-18: pages
   looked alike, same footers and bottom calls to action). Same rules as
   blocks.js: plain HTML, all design from CSS variables, no scripts. */
(function (root) {
  'use strict';

  function blocks(h) {
    const { esc, img, btn, head, sec, ghost } = h;
    const n2 = (i) => String(i + 1).padStart(2, '0');
    const tel = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
    const links = (c) => (c.links || []).map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('');
    return {
      // A quiet row of short promises under the hero (calm alternative to the marquee).
      'trust-strip': (c) => `<div class="sb-trust"><div class="sb-wrap"><ul>${c.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`,

      'svc-numbered': (c) => sec(c.id || 'services', 'sb-numbered', `<div class="sb-head sb-head-split">${head(c)}</div><ol class="sb-nb">${c.items.map((i, k) => `<li><span class="sb-nb-n">${n2(k)}</span><div><h3 class="sb-h3">${esc(i.name)}</h3><p>${esc(i.desc)}</p></div>${i.price ? `<p class="sb-nb-price">${esc(i.price)}</p>` : '<span></span>'}</li>`).join('')}</ol>`),

      'svc-bento': (c, P) => sec(c.id || 'services', 'sb-sbento', `<div class="sb-head">${head(c)}</div><div class="sb-sb">${c.items.map((i, k) => `<div class="sb-sb-t sb-sb-${k + 1}${i.photo ? ' sb-sb-ph' : ''}">${i.photo ? img(P[i.photo], i.alt) : ''}<div class="sb-sb-body"><h3 class="sb-h3">${esc(i.name)}</h3><p>${esc(i.desc)}</p>${i.price ? `<p class="sb-sb-price">${esc(i.price)}</p>` : ''}</div></div>`).join('')}</div>`),

      'svc-checklist': (c) => sec(c.id || 'services', 'sb-check', `<div class="sb-ck-side">${head(c)}${c.cta ? `<div class="sb-row">${btn(c.cta)}</div>` : ''}</div><ul class="sb-ck">${c.items.map((i) => `<li><span class="sb-ck-mark" aria-hidden="true">✓</span><div><h3 class="sb-h3">${esc(i.name)}</h3><p>${esc(i.desc)}</p></div></li>`).join('')}</ul>`),

      'svc-menu': (c) => sec(c.id || 'services', 'sb-menu', `<div class="sb-head sb-head-c">${head(c)}</div><div class="sb-mn">${c.groups.map((g) => `<div class="sb-mn-g"><h3 class="sb-h3">${esc(g.name)}</h3>${g.items.map((i) => `<div class="sb-mn-i"><p class="sb-mn-row"><span>${esc(i.name)}</span><i aria-hidden="true"></i><b>${esc(i.price)}</b></p>${i.desc ? `<p class="sb-mn-d">${esc(i.desc)}</p>` : ''}</div>`).join('')}</div>`).join('')}</div>${c.foot ? `<p class="sb-note sb-head-c">${esc(c.foot)}</p>` : ''}`),

      'about-twocol': (c) => sec(c.id || 'about', 'sb-twocol' + (c.ghost ? ' sb-has-ghost' : ''), `${ghost(c.ghost)}${c.kicker ? `<p class="sb-kicker">${esc(c.kicker)}</p>` : ''}<div class="sb-tc"><h2 class="sb-h2 sb-tc-h">${esc(c.title)}</h2><div class="sb-tc-p">${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${c.sign ? `<p class="sb-sign">${esc(c.sign)}</p>` : ''}</div></div>`),

      'about-wide': (c, P) => `<section id="${c.id || 'about'}" class="sb-section sb-wide"><div class="sb-wrap"><div class="sb-wd">${img(P[c.photo], c.alt, 'sb-wd-photo')}<div class="sb-wd-card">${head(c)}${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${c.sign ? `<p class="sb-sign">${esc(c.sign)}</p>` : ''}</div></div></div></section>`,

      'about-values': (c) => sec(c.id || 'about', 'sb-values', `<div class="sb-head">${head(c)}</div><div class="sb-vl">${c.items.map((v, k) => `<div><p class="sb-vl-n">${n2(k)}</p><h3 class="sb-h3">${esc(v.name)}</h3><p>${esc(v.text)}</p></div>`).join('')}</div>`),

      'proc-cards': (c) => sec(c.id || 'process', 'sb-pcards', `<div class="sb-head">${head(c)}</div><ol class="sb-pc">${c.steps.map((s, k) => `<li><span class="sb-pc-n">${k + 1}</span><h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

      // Photo band that moves by itself (pauses on hover; with reduced motion it becomes a scroll row).
      // Every photo is in the page twice, so use it with small or placeholder photos only.
      'gal-auto': (c, P) => { const row = c.photos.map((p) => `<figure>${img(P[p.photo], p.alt)}${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}</figure>`).join(''); return `<section id="${c.id || 'gallery'}" class="sb-section sb-auto"><div class="sb-wrap"><div class="sb-head sb-head-c">${head(c)}</div></div><div class="sb-au" aria-label="${esc(c.title)}"><div class="sb-au-track"><div>${row}</div><div aria-hidden="true">${row}</div></div></div></section>`; },

      'gal-masonry': (c, P) => sec(c.id || 'gallery', 'sb-masonry', `<div class="sb-head sb-head-split">${head(c)}</div><div class="sb-mas">${c.photos.map((p, k) => `<figure class="sb-mas-${(k % 3) + 1}">${img(P[p.photo], p.alt)}${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}</figure>`).join('')}</div>`),

      'gal-duo': (c, P) => sec(c.id || 'gallery', 'sb-duo', `<div class="sb-head">${head(c)}</div><div class="sb-du">${c.photos.map((p) => `<figure>${img(P[p.photo], p.alt)}${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}</figure>`).join('')}</div>`),

      'rev-cards': (c) => sec(c.id || 'reviews', 'sb-rcards', `<div class="sb-head">${head(c)}</div><div class="sb-rc">${c.items.map((r) => `<figure><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.by)}</figcaption></figure>`).join('')}</div>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}`),

      'rev-center': (c) => sec(c.id || 'reviews', 'sb-rcenter', `<p class="sb-rcn-mark" aria-hidden="true">“</p><p class="sb-kicker">${esc(c.kicker)}</p><blockquote class="sb-rcn-text">${esc(c.text)}</blockquote><p class="sb-qby">${esc(c.by)}</p>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}`),

      'faq-cards': (c) => sec(c.id || 'faq', 'sb-fcards', `<div class="sb-head sb-head-c">${head(c)}</div><div class="sb-fc">${c.items.map((q) => `<div><h3 class="sb-h3">${esc(q.q)}</h3><p>${esc(q.a)}</p></div>`).join('')}</div>`),

      'cta-boxed': (c) => sec('contact', 'sb-cboxed', `<div class="sb-cbx"><div><h2 class="sb-h2">${esc(c.title)}</h2>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}</div><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.info ? `<p class="sb-cbx-info">${esc(c.info)}</p>` : ''}</div>`),

      'cta-split': (c, P) => `<section id="contact" class="sb-section sb-csplit"><div class="sb-cs-text"><div>${c.kicker ? `<p class="sb-kicker">${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${esc(c.title)}</h2>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}<div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.info ? `<p class="sb-cs-info">${esc(c.info)}</p>` : ''}</div></div><div class="sb-cs-photo">${img(P[c.photo], c.alt)}</div></section>`,

      'cta-giant': (c) => sec('contact', 'sb-cgiant', `<h2 class="sb-cg-h">${esc(c.title)}</h2><div class="sb-cg-row">${c.info ? `<p class="sb-cg-info">${esc(c.info)}</p>` : '<span></span>'}<div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div>`),

      'contact-cards': (c) => sec('contact', 'sb-ccards', `<div class="sb-head sb-head-c">${head(c)}</div><div class="sb-cc"><a class="sb-cc-t" href="${tel(c.phone)}"><p class="sb-cc-k">Call</p><p class="sb-cc-v">${esc(c.phone)}</p>${c.phoneNote ? `<p class="sb-cc-s">${esc(c.phoneNote)}</p>` : ''}</a><a class="sb-cc-t" href="mailto:${esc(c.email)}"><p class="sb-cc-k">Write</p><p class="sb-cc-v sb-cc-mail">${esc(c.email).replace('@', '<wbr>@')}</p>${c.emailNote ? `<p class="sb-cc-s">${esc(c.emailNote)}</p>` : ''}</a><div class="sb-cc-t sb-cc-main"><p class="sb-cc-k">Visit</p><p class="sb-cc-v">${esc(c.address)}</p>${c.hours ? `<p class="sb-cc-s">${esc(c.hours)}</p>` : ''}${c.cta ? btn(c.cta) : ''}</div></div>`),

      'footer-big': (c) => `<footer class="sb-footer sb-fbig"><div class="sb-wrap"><div class="sb-fb-top"><p class="sb-ft-text">${esc(c.text)}</p><nav class="sb-fb-links">${links(c)}</nav><p class="sb-ft-text">${esc(c.small)}</p></div><p class="sb-fb-word" aria-hidden="true" style="--n:${Math.max(8, String(c.brand).length)}">${esc(c.brand)}</p></div></footer>`,

      'footer-columns': (c) => `<footer class="sb-footer sb-fcols"><div class="sb-wrap"><div class="sb-fc-grid"><div><p class="sb-brand" data-sb-role="brand">${esc(c.brand)}</p><p class="sb-ft-text">${esc(c.text)}</p></div><div><p class="sb-fc-t">Pages</p><nav class="sb-ft-links">${links(c)}</nav></div>${(c.cols || []).map((col) => `<div><p class="sb-fc-t">${esc(col.title)}</p>${col.lines.map((l) => `<p class="sb-ft-text">${esc(l)}</p>`).join('')}</div>`).join('')}</div><p class="sb-fc-small">${esc(c.small)}</p></div></footer>`,

      'footer-center': (c) => `<footer class="sb-fcenter"><div class="sb-wrap"><p class="sb-brand" data-sb-role="brand">${esc(c.brand)}</p>${c.text ? `<p class="sb-fce-text">${esc(c.text)}</p>` : ''}<nav class="sb-fce-links">${links(c)}</nav><p class="sb-fce-small">${esc(c.small)}</p></div></footer>`,

      'footer-strip': (c) => `<footer class="sb-fstrip"><div class="sb-wrap"><p class="sb-brand" data-sb-role="brand">${esc(c.brand)}</p><nav class="sb-fs-links">${links(c)}</nav><p class="sb-fst-small">${esc(c.small)}</p></div></footer>`,
    };
  }

  const css = `
/* ── More section designs (blocks-more.js) ── */
.sb-head-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px 48px;align-items:end}
.sb-head-split .sb-kicker{grid-column:1 / -1;margin:0}
.sb-head-split .sb-intro{margin:0}
.sb-head-c{text-align:center}
.sb-head-c .sb-intro{margin-left:auto;margin-right:auto}
@container (max-width:760px){.sb-head-split{grid-template-columns:1fr}}

.sb-trust{border-block:1px solid color-mix(in srgb,var(--ink) 12%,transparent);background:var(--bg)}
.sb-trust ul{list-style:none;margin:0;padding:18px 0;display:flex;flex-wrap:wrap;justify-content:center;gap:10px 36px;font-weight:600;font-size:.98rem}
.sb-trust li{display:flex;align-items:center;gap:10px}
.sb-trust li::before{content:"✓";display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-size:.75rem}

.sb-nb{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
.sb-nb li{display:grid;grid-template-columns:90px minmax(0,1fr) auto;gap:24px;align-items:baseline;padding:28px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 16%,transparent);transition:padding .25s}
.sb-nb li:hover{padding-left:12px}
.sb-nb-n{font-family:var(--fh);font-weight:var(--hw);font-size:clamp(1.6rem,1rem + 1.6cqi,2.4rem);color:var(--accent-text,var(--accent));line-height:1}
.sb-nb .sb-h3{font-size:clamp(1.3rem,1rem + 1cqi,1.7rem)}
.sb-nb p{margin:6px 0 0;color:var(--muted);max-width:60ch}
.sb-nb .sb-nb-price{margin:0;color:var(--ink);font-weight:600;white-space:nowrap}
@container (max-width:760px){.sb-nb li{grid-template-columns:56px minmax(0,1fr)}.sb-nb .sb-nb-price{grid-column:2}}

.sb-sb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(190px,auto);gap:14px}
.sb-sb-t{position:relative;background:var(--surface);border-radius:var(--rc);border:var(--bd);overflow:hidden;display:flex;align-items:flex-end;isolation:isolate}
.sb-sb-body{padding:24px 26px}
.sb-sb-body p{margin:8px 0 0;color:var(--muted)}
.sb-sb-body .sb-sb-price{color:var(--ink);font-weight:600}
.sb-sb-1{grid-column:span 2;grid-row:span 2}
.sb-sb-2{grid-column:span 2;background:var(--accent);color:var(--accent-ink)}
.sb-sb-2 .sb-sb-body p{color:color-mix(in srgb,var(--accent-ink) 82%,transparent)}
.sb-sb-5{grid-column:span 2}
.sb-sb-5:last-child{grid-column:1/-1}
.sb-sb-6:last-child{grid-column:span 2}
.sb-sb-ph{color:#fff}
.sb-sb-ph>img{position:absolute;inset:0;z-index:-1;transition:transform .5s}
.sb-sb-ph::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(0,0,0,.72),rgba(0,0,0,0) 62%)}
.sb-sb-ph .sb-sb-body p{color:rgba(255,255,255,.86)}
.sb-sb-ph:hover>img{transform:scale(1.04)}
.sb-sb-1:not(.sb-sb-ph){background:var(--inv-bg);color:var(--inv-ink);border-color:transparent}
.sb-sb-1:not(.sb-sb-ph) .sb-sb-body p{color:color-mix(in srgb,var(--inv-ink) 78%,transparent)}
.sb-sb-1:not(.sb-sb-ph) .sb-h3{font-family:var(--fh);font-size:clamp(1.5rem,1rem + 1.4cqi,2.1rem)}
@container (max-width:760px){.sb-sb{grid-template-columns:1fr}.sb-sb-t{grid-column:auto!important;grid-row:auto!important}.sb-sb-1{min-height:300px}}

.sb-check .sb-wrap{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(32px,6cqi,96px);align-items:start}
.sb-ck{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:30px 36px}
.sb-ck li{display:flex;gap:16px}
.sb-ck-mark{flex:0 0 32px;height:32px;border-radius:50%;background:color-mix(in srgb,var(--accent) 16%,var(--bg));color:var(--accent-text,var(--accent));display:grid;place-items:center;font-weight:700}
.sb-ck p{margin:6px 0 0;color:var(--muted)}
@container (max-width:760px){.sb-check .sb-wrap{grid-template-columns:1fr}}

.sb-menu{background:var(--surface)}
.sb-mn{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:20px 72px;max-width:1040px;margin:0 auto}
.sb-mn-g .sb-h3{font-family:var(--fh);font-size:1.6rem;margin-bottom:8px}
.sb-mn-i{padding:12px 0}
.sb-mn-row{display:flex;align-items:baseline;gap:10px;margin:0;font-weight:600}
.sb-mn-row i{flex:1;border-bottom:2px dotted color-mix(in srgb,var(--ink) 30%,transparent);transform:translateY(-5px)}
.sb-mn-row b{color:var(--accent-text,var(--accent))}
.sb-mn-d{margin:2px 0 0;color:var(--muted);font-size:.95rem}

.sb-tc{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(28px,6cqi,96px);align-items:start}
.sb-tc-h{font-size:clamp(2rem,1rem + 3.8cqi,calc(var(--hs) * .72))}
.sb-tc-p p{margin:0 0 16px;color:var(--muted);font-size:1.08rem;max-width:56ch}
.sb-tc-p .sb-sign{color:var(--ink)}
@container (max-width:760px){.sb-tc{grid-template-columns:1fr}}

.sb-wd{position:relative}
.sb-wd-photo{aspect-ratio:21/9;border-radius:var(--rc);height:auto!important;min-height:340px}
.sb-wd-card{position:relative;margin:-140px 0 0 clamp(16px,5cqi,64px);max-width:560px;background:var(--bg);border-radius:var(--rc);border:var(--bd);box-shadow:var(--sh);padding:clamp(26px,4cqi,44px)}
.sb-wd-card p{color:var(--muted)}
.sb-wd-card .sb-sign{color:var(--ink)}
@container (max-width:760px){.sb-wd-card{margin:-60px 12px 0}.sb-wd-photo{min-height:260px;aspect-ratio:4/3}}

.sb-vl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:36px}
.sb-vl>div{border-top:1px solid color-mix(in srgb,var(--ink) 20%,transparent);padding-top:22px}
.sb-vl-n{margin:0 0 18px;font-weight:600;color:var(--accent-text,var(--accent));font-size:.95rem}
.sb-vl p:last-child{color:var(--muted);margin:8px 0 0}

.sb-pc{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:18px}
.sb-pc li{background:var(--surface);border-radius:var(--rc);border:var(--bd);box-shadow:var(--sh);padding:30px 28px}
.sb-pc-n{display:grid;place-items:center;width:52px;height:52px;border-radius:var(--rb);background:var(--accent);color:var(--accent-ink);font-family:var(--fh);font-weight:var(--hw);font-size:1.4rem;margin-bottom:22px}
.sb-pc p{color:var(--muted);margin:8px 0 0}

.sb-mas{columns:3 260px;column-gap:14px}
.sb-mas figure{margin:0 0 14px;break-inside:avoid;border-radius:var(--ri);overflow:hidden;position:relative}
.sb-mas img{height:auto!important;transition:transform .5s}
.sb-mas-1 img{aspect-ratio:4/5}
.sb-mas-2 img{aspect-ratio:1}
.sb-mas-3 img{aspect-ratio:4/3}
.sb-mas figure:hover img{transform:scale(1.04)}
.sb-mas figcaption{position:absolute;left:12px;bottom:12px;background:var(--bg);color:var(--ink);font-size:.85rem;padding:4px 10px;border-radius:var(--rb)}

.sb-du{display:grid;grid-template-columns:1.3fr 1fr;gap:16px;align-items:end}
.sb-du figure{margin:0}
.sb-du figure:first-child img{aspect-ratio:4/3}
.sb-du figure:last-child img{aspect-ratio:3/4}
.sb-du img{height:auto!important;border-radius:var(--ri)}
.sb-du figcaption{margin-top:10px;color:var(--muted);font-size:.92rem}
@container (max-width:760px){.sb-du{grid-template-columns:1fr}}

.sb-rcards{background:var(--surface)}
.sb-rc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:18px}
.sb-rc figure{margin:0;background:var(--bg);border-radius:var(--rc);border:var(--bd);padding:30px;display:flex;flex-direction:column;justify-content:space-between;gap:24px}
.sb-rc blockquote{margin:0;font-size:1.12rem;line-height:1.5}
.sb-rc blockquote::before{content:"“";display:block;font-family:var(--fh);font-size:3rem;line-height:.6;color:var(--accent-text,var(--accent));margin-bottom:8px}
.sb-rc figcaption{color:var(--muted);font-size:.92rem}

.sb-rcenter .sb-wrap{max-width:920px;text-align:center}
.sb-rcn-mark{font-family:var(--fh);font-size:clamp(6rem,4rem + 6cqi,9rem);line-height:.6;margin:0 0 6px;color:var(--accent-text,var(--accent))}
.sb-rcn-text{margin:0;font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(1.6rem,1rem + 2.6cqi,2.7rem);line-height:1.25;letter-spacing:var(--ls)}

.sb-fc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.sb-fc>div:last-child:nth-child(odd){grid-column:1/-1}
@container (max-width:700px){.sb-fc{grid-template-columns:1fr}}
.sb-fc>div{background:var(--surface);border-radius:var(--rc);border:var(--bd);padding:26px 28px}
.sb-fc p{color:var(--muted);margin:10px 0 0}

.sb-cbx{display:grid;grid-template-columns:minmax(0,1.3fr) auto;gap:20px 48px;align-items:center;background:var(--accent);color:var(--accent-ink);border-radius:calc(var(--rc) + 8px);padding:clamp(32px,6cqi,72px)}
.sb-cbx .sb-lead{color:color-mix(in srgb,var(--accent-ink) 82%,transparent)}
.sb-cbx .sb-row{margin:0}
.sb-cbx .sb-btn:not(.sb-ghost){background:var(--accent-ink);color:var(--accent)!important}
.sb-cbx .sb-ghost{color:var(--accent-ink)!important}
.sb-cbx-info{grid-column:1 / -1;margin:8px 0 0;padding-top:20px;border-top:1px solid color-mix(in srgb,var(--accent-ink) 25%,transparent);font-weight:600}
@container (max-width:760px){.sb-cbx{grid-template-columns:1fr}}

.sb-csplit{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding:0;min-height:clamp(420px,42cqi,560px)}
.sb-cs-text{background:var(--inv-bg);color:var(--inv-ink);display:flex;align-items:center;padding:clamp(40px,6cqi,88px) clamp(24px,5cqi,72px)}
.sb-cs-text .sb-lead,.sb-cs-info{color:color-mix(in srgb,var(--inv-ink) 76%,transparent)}
.sb-cs-text .sb-kicker{color:color-mix(in srgb,var(--inv-ink) 70%,transparent)}
.sb-cs-text .sb-ghost{color:var(--inv-ink)!important}
.sb-cs-info{margin:28px 0 0;font-size:.95rem}
@container (max-width:760px){.sb-csplit{grid-template-columns:1fr}.sb-cs-photo{height:280px}}

.sb-cgiant{border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-cg-h{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);letter-spacing:var(--ls);font-size:clamp(3rem,1rem + 8.4cqi,calc(var(--hs) * 1.35));line-height:.95;max-width:16ch}
.sb-cg-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:36px}
.sb-cg-row .sb-row{margin:0}
.sb-cg-info{margin:0;color:var(--muted);max-width:44ch}

.sb-cc{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px}
.sb-cc-t{display:block;background:var(--surface);border-radius:var(--rc);border:var(--bd);padding:28px;text-decoration:none;transition:transform .2s}
a.sb-cc-t:hover{transform:translateY(-3px)}
.sb-cc-k{margin:0 0 30px;font-weight:600;color:var(--accent-text,var(--accent))}
.sb-cc-v{margin:0;font-family:var(--fh);font-weight:var(--hw);font-size:1.3rem;line-height:1.3;overflow-wrap:anywhere}
.sb-cc-mail{overflow-wrap:break-word;font-size:clamp(1.05rem,.9rem + .5cqi,1.3rem)}
.sb-cc-s{margin:8px 0 0;color:var(--muted);font-size:.95rem}
.sb-cc-main{background:var(--accent);color:var(--accent-ink)}
.sb-cc-main .sb-cc-k,.sb-cc-main .sb-cc-s{color:color-mix(in srgb,var(--accent-ink) 80%,transparent)}
.sb-cc-main .sb-btn{margin-top:20px;background:var(--accent-ink);color:var(--accent)!important}

.sb-fbig{padding:56px 0 0;overflow:hidden}
.sb-fb-top{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:start}
.sb-fb-top .sb-ft-text{margin:0}
.sb-fb-links{display:flex;flex-wrap:wrap;gap:8px 22px}
.sb-fb-links a{text-decoration:none;color:color-mix(in srgb,var(--inv-ink) 82%,transparent)}
.sb-fb-word{margin:40px 0 0;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);letter-spacing:-0.03em;font-size:min(clamp(4rem,1rem + 16cqi,15rem),calc(140cqi / var(--n,8)));line-height:.86;white-space:nowrap;padding-bottom:.02em}
@container (max-width:760px){.sb-fb-top{grid-template-columns:1fr}}

.sb-fcols{padding:64px 0 28px}
.sb-fc-grid{display:grid;grid-template-columns:minmax(0,1.4fr) repeat(3,minmax(0,1fr));gap:28px}
.sb-fc-t{margin:0 0 12px;font-weight:600;font-size:.9rem;color:color-mix(in srgb,var(--inv-ink) 60%,transparent)}
.sb-fcols .sb-ft-text{margin:0 0 6px}
.sb-footer .sb-ft-text,.sb-footer .sb-ft-small,.sb-page a[href^="mailto:"]{overflow-wrap:break-word}
.sb-fc-small{margin:48px 0 0;padding-top:20px;border-top:1px solid color-mix(in srgb,var(--inv-ink) 16%,transparent);font-size:.88rem;color:color-mix(in srgb,var(--inv-ink) 60%,transparent)}
@container (max-width:760px){.sb-fc-grid{grid-template-columns:1fr 1fr}.sb-fc-grid>div:first-child{grid-column:1 / -1}}

.sb-fcenter{background:var(--surface);padding:64px 0 40px;text-align:center;border-top:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-fcenter .sb-brand{font-size:clamp(1.6rem,1rem + 1.6cqi,2.2rem)}
.sb-fce-text{margin:10px auto 0;color:var(--muted);max-width:46ch}
.sb-fce-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 26px;margin:26px 0}
.sb-fce-links a{text-decoration:none;font-weight:600}
.sb-fce-small{margin:0;color:var(--muted);font-size:.88rem}

.sb-fstrip{background:var(--bg);border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent);padding:26px 0}
.sb-fstrip .sb-wrap{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px}
.sb-fstrip .sb-brand{font-size:1.1rem;margin:0}
.sb-fs-links{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:.92rem}
.sb-fs-links a{text-decoration:none;color:var(--muted)}
.sb-fst-small{margin:0 0 0 auto;color:var(--muted);font-size:.88rem}
@container (max-width:760px){.sb-fst-small{margin:0}}

.sb-page[data-sb-style="colorblock"] :is(.sb-sb-t:not(.sb-sb-2):not(.sb-sb-ph),.sb-pc li,.sb-fc>div,.sb-cc-t:not(.sb-cc-main)){color:var(--bg)}
.sb-page[data-sb-style="colorblock"] :is(.sb-sb-t:not(.sb-sb-2):not(.sb-sb-ph),.sb-pc li,.sb-fc>div,.sb-cc-t:not(.sb-cc-main)) :is(p,figcaption){color:color-mix(in srgb,var(--bg) 84%,transparent)}
.sb-page[data-sb-style="colorblock"] .sb-menu{color:var(--bg)}
.sb-page[data-sb-style="colorblock"] .sb-menu :is(.sb-mn-d,.sb-intro){color:color-mix(in srgb,var(--bg) 80%,transparent)}
.sb-page[data-sb-style="colorblock"] .sb-menu .sb-note{color:color-mix(in srgb,var(--bg) 80%,transparent)}
.sb-page[data-sb-style="colorblock"] .sb-fcenter{color:var(--bg)}
.sb-page[data-sb-style="colorblock"] .sb-fcenter :is(.sb-brand,a){color:var(--bg)}
.sb-page[data-sb-style="colorblock"] .sb-fcenter :is(.sb-fce-text,.sb-fce-small){color:color-mix(in srgb,var(--bg) 80%,transparent)}
.sb-page[data-sb-style="colorblock"] :is(.sb-cd,.sb-hours,.sb-pk:not(.sb-pk-main),.sb-letter,.sb-timeline,.sb-bt-main,.sb-bt-tile:not(.sb-bt-accent),.sb-menu,.sb-fcenter,.sb-cc-t:not(.sb-cc-main)) .sb-btn.sb-ghost{color:inherit!important;border-color:currentColor}
.sb-page[data-sb-style="luxeserif"] .sb-cbx .sb-btn.sb-ghost,.sb-page[data-sb-style="luxeserif"] :is(.sb-kp-f,.sb-pk-main,.sb-cb) .sb-btn{color:inherit!important;border-color:currentColor}
.sb-au{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.sb-au-track{display:flex;width:max-content;animation:sbmarquee 48s linear infinite}
.sb-au-track>div{display:flex;gap:16px;padding-right:16px}
.sb-au figure{margin:0;width:clamp(220px,26cqi,340px);position:relative}
.sb-au figure:nth-child(odd) img{aspect-ratio:4/5}
.sb-au figure:nth-child(even) img{aspect-ratio:1;margin-top:clamp(20px,4cqi,56px)}
.sb-au img{height:auto!important;border-radius:var(--ri)}
.sb-au figcaption{margin-top:10px;color:var(--muted);font-size:.92rem}
.sb-au:hover .sb-au-track{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.sb-au{overflow-x:auto;-webkit-mask-image:none;mask-image:none}.sb-au-track{animation:none}.sb-au-track>div[aria-hidden]{display:none}}

/* Widths (Robert 2026-12-18: every page had the same width pattern). Each style has its own page width; sections can be narrow, wide, full or an inset panel. */
.sb-page[data-sb-style="bento"]{--wrap:1240px}.sb-page[data-sb-style="bigtype"]{--wrap:1340px}.sb-page[data-sb-style="softpastel"]{--wrap:1140px}
.sb-page[data-sb-style="darkphoto"]{--wrap:1280px}.sb-page[data-sb-style="swiss"]{--wrap:1320px}.sb-page[data-sb-style="luxeserif"]{--wrap:1100px}
.sb-page[data-sb-style="colorblock"]{--wrap:1280px}.sb-page[data-sb-style="retro70"]{--wrap:1100px}.sb-page[data-sb-style="magazine"]{--wrap:1360px}
.sb-page[data-sb-style="calmnature"]{--wrap:1080px}.sb-page[data-sb-style="product"]{--wrap:1180px}.sb-page[data-sb-style="energy"]{--wrap:1300px}
.sb-page[data-sb-style="craft"]{--wrap:1160px}.sb-page[data-sb-style="gallery"]{--wrap:1440px}.sb-page[data-sb-style="scandi"]{--wrap:1120px}
/* Page width per template (niche): full, wide or narrow; beats the style's default. */
.sb-page[data-sb-width="full"][data-sb-template]{--wrap:100%}
.sb-page[data-sb-width="full"][data-sb-template] .sb-wrap{padding-inline:clamp(18px,4cqi,64px)}
.sb-page[data-sb-width="wide"][data-sb-template]{--wrap:1480px}
.sb-page[data-sb-width="narrow"][data-sb-template]{--wrap:1040px}
.sb-w-narrow>.sb-wrap{max-width:min(var(--wrap,1200px),860px)}
.sb-w-wide>.sb-wrap{max-width:1500px}
.sb-w-full>.sb-wrap{max-width:none;padding-inline:clamp(10px,1.4cqi,20px)}
:where(.sb-w-inset){background:var(--surface)}
.sb-w-inset{margin-inline:clamp(8px,1.6cqi,24px);border-radius:calc(var(--rc) + 10px);overflow:hidden}
.sb-w-inset+.sb-w-inset{margin-top:clamp(8px,1.6cqi,24px)}
.sb-w-inset{margin:clamp(8px,1.6cqi,24px)}
/* Navigation designs per style (they follow the look switch). */
.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"]) .sb-nav{background:transparent;border:0;padding-top:clamp(10px,1.4cqi,16px)}
.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"]) .sb-nav-in{min-height:64px;padding:0 8px 0 24px;border-radius:999px;background:var(--surface);box-shadow:0 1px 2px rgba(0,0,0,.04),0 8px 24px -12px rgba(0,0,0,.18)}
.sb-page[data-sb-style="product"] .sb-nav-in{border-radius:14px;border:1px solid color-mix(in srgb,var(--ink) 8%,transparent)}
.sb-page[data-sb-style="retro70"] .sb-nav-in{background:var(--ink)}
.sb-page[data-sb-style="retro70"] .sb-nav-in>.sb-brand,.sb-page[data-sb-style="retro70"] .sb-links a{color:var(--bg)}
.sb-page[data-sb-style="retro70"] .sb-links a:hover{color:var(--accent)}
.sb-page[data-sb-style="retro70"] .sb-nav-in .sb-navmenu summary{border-color:color-mix(in srgb,var(--bg) 30%,transparent)}
.sb-page[data-sb-style="retro70"] .sb-nav-in .sb-navmenu summary span,.sb-page[data-sb-style="retro70"] .sb-nav-in .sb-navmenu summary span::before,.sb-page[data-sb-style="retro70"] .sb-nav-in .sb-navmenu summary span::after{background:var(--bg)}
.sb-page[data-sb-style="retro70"] .sb-navmenu[open] summary span{background:transparent}
.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"]) .sb-navmenu-panel{top:calc(100% + 8px);border-radius:20px;border:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
/* Center brand: links left, name in the middle, button right. */
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-nav-in{display:grid;grid-template-columns:1fr auto 1fr;min-height:84px}
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-brand{grid-column:2;grid-row:1;font-size:1.5rem}
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-links{grid-column:1;grid-row:1;margin:0}
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-nav-in>.sb-btn,.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-navmenu{grid-column:3;grid-row:1;justify-self:end}
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"]) .sb-links a{font-size:.78rem;letter-spacing:.14em;text-transform:uppercase}
@container (max-width:760px){.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-nav-in{grid-template-columns:auto 1fr auto}.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-brand{grid-column:1}.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="gallery"],[data-sb-style="calmnature"]) .sb-nav-in>.sb-btn{grid-column:2}}
/* Masthead: big centered name over a row of links between rules. */
.sb-page[data-sb-style="magazine"] .sb-nav{border-bottom:3px double color-mix(in srgb,var(--ink) 70%,transparent)}
.sb-page[data-sb-style="magazine"] .sb-nav-in{flex-wrap:wrap;justify-content:center;row-gap:0;padding-top:18px}
.sb-page[data-sb-style="magazine"] .sb-brand{flex:1 0 100%;text-align:center;font-size:clamp(1.8rem,1rem + 2.4cqi,2.8rem);padding-bottom:12px;border-bottom:1px solid color-mix(in srgb,var(--ink) 20%,transparent)}
.sb-page[data-sb-style="magazine"] .sb-links{margin:0;padding:14px 0;gap:30px}
.sb-page[data-sb-style="magazine"] .sb-links a{color:var(--ink);font-size:.82rem;letter-spacing:.12em;text-transform:uppercase}
.sb-page[data-sb-style="magazine"] .sb-nav-in>.sb-btn{display:none}
@container (max-width:760px){.sb-page[data-sb-style="magazine"] .sb-nav-in{flex-wrap:nowrap;justify-content:flex-start;padding-top:0}.sb-page[data-sb-style="magazine"] .sb-brand{flex:0 1 auto;text-align:left;border:0;padding:0;font-size:1.5rem}.sb-page[data-sb-style="magazine"] .sb-navmenu{margin-left:auto}}
/* Solid ink bar, capitals. */
.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-nav{background:var(--inv-bg);border:0}
.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-nav-in>.sb-brand{color:var(--inv-ink)}
.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-links a{color:color-mix(in srgb,var(--inv-ink) 75%,transparent);font-weight:700;font-size:.85rem;letter-spacing:.08em;text-transform:uppercase}
.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-links a:hover{color:var(--accent)}
.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-nav-in .sb-navmenu summary{border-color:color-mix(in srgb,var(--inv-ink) 30%,transparent)}
.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-nav-in .sb-navmenu summary span,.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-nav-in .sb-navmenu summary span::before,.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-nav-in .sb-navmenu summary span::after{background:var(--inv-ink)}
.sb-page:is([data-sb-style="energy"],[data-sb-style="bigtype"]) .sb-navmenu[open] summary span{background:transparent}
/* Numbered links on a hairline. */
.sb-page[data-sb-style="swiss"] .sb-nav{border-bottom:1px solid var(--ink)}
.sb-page[data-sb-style="swiss"] .sb-links{counter-reset:sbnav;gap:28px}
.sb-page[data-sb-style="swiss"] .sb-links a{counter-increment:sbnav;color:var(--ink)}
.sb-page[data-sb-style="swiss"] .sb-links a::before{content:counter(sbnav,decimal-leading-zero);margin-right:6px;font-size:.75em;color:var(--muted)}
/* Accent band. */
.sb-page[data-sb-style="colorblock"] .sb-nav{background:var(--accent);border:0}
.sb-page[data-sb-style="colorblock"] .sb-nav-in>.sb-brand,.sb-page[data-sb-style="colorblock"] .sb-links a{color:var(--accent-ink)}
.sb-page[data-sb-style="colorblock"] .sb-nav-in>.sb-btn{background:var(--accent-ink);color:var(--accent)!important}
.sb-page[data-sb-style="colorblock"] .sb-nav-in .sb-navmenu summary{border-color:currentColor;color:var(--accent-ink)}
.sb-page[data-sb-style="colorblock"] .sb-nav-in .sb-navmenu summary span,.sb-page[data-sb-style="colorblock"] .sb-nav-in .sb-navmenu summary span::before,.sb-page[data-sb-style="colorblock"] .sb-nav-in .sb-navmenu summary span::after{background:var(--accent-ink)}
.sb-page[data-sb-style="colorblock"] .sb-navmenu[open] summary span{background:transparent}
/* Hand-made box with a hard shadow. */
.sb-page[data-sb-style="craft"] .sb-nav{background:transparent;border:0;padding-top:14px}
.sb-page[data-sb-style="craft"] .sb-nav-in{padding:0 10px 0 22px;border:2px solid var(--ink);border-radius:18px;background:var(--surface);box-shadow:4px 4px 0 var(--ink)}
.sb-page[data-sb-style="craft"] .sb-navmenu-panel{top:calc(100% + 10px);border:2px solid var(--ink);border-radius:18px;box-shadow:4px 4px 0 var(--ink)}
/* Quiet underline links. */
.sb-page:is([data-sb-style="scandi"],[data-sb-style="darkphoto"]) .sb-links a{position:relative}
.sb-page:is([data-sb-style="scandi"],[data-sb-style="darkphoto"]) .sb-links a::after{content:"";position:absolute;left:0;right:0;bottom:-4px;height:1.5px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .2s}
.sb-page:is([data-sb-style="scandi"],[data-sb-style="darkphoto"]) .sb-links a:hover::after{transform:scaleX(1)}
.sb-page[data-sb-style="trust"] .sb-nav{box-shadow:0 1px 0 color-mix(in srgb,var(--ink) 6%,transparent);border-top:4px solid var(--accent)}
/* Section headings. Side: big heading left, short text right, a rule on top. */
.sb-page:is([data-sb-style="swiss"],[data-sb-style="scandi"],[data-sb-style="trust"],[data-sb-style="product"],[data-sb-style="bento"],[data-sb-style="darkphoto"],[data-sb-style="gallery"],[data-sb-style="magazine"]) .sb-head:not(.sb-head-c):not(.sb-strip-head){display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);column-gap:clamp(32px,6cqi,96px);align-items:end;padding-top:clamp(22px,2.6cqi,34px);border-top:1px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.sb-page:is([data-sb-style="swiss"],[data-sb-style="scandi"],[data-sb-style="trust"],[data-sb-style="product"],[data-sb-style="bento"],[data-sb-style="darkphoto"],[data-sb-style="gallery"],[data-sb-style="magazine"]) .sb-head:not(.sb-head-c):not(.sb-strip-head)>.sb-kicker{grid-column:1 / -1;margin-bottom:10px}
.sb-page:is([data-sb-style="swiss"],[data-sb-style="scandi"],[data-sb-style="trust"],[data-sb-style="product"],[data-sb-style="bento"],[data-sb-style="darkphoto"],[data-sb-style="gallery"],[data-sb-style="magazine"]) .sb-head:not(.sb-head-c):not(.sb-strip-head)>.sb-h2{grid-column:1;margin:0}
.sb-page:is([data-sb-style="swiss"],[data-sb-style="scandi"],[data-sb-style="trust"],[data-sb-style="product"],[data-sb-style="bento"],[data-sb-style="darkphoto"],[data-sb-style="gallery"],[data-sb-style="magazine"]) .sb-head:not(.sb-head-c):not(.sb-strip-head)>.sb-intro{grid-column:2;margin:0;max-width:26em;justify-self:end;font-size:1.08em}
.sb-page[data-sb-style="swiss"] .sb-head:not(.sb-head-c):not(.sb-strip-head){border-top-color:var(--ink)}
.sb-page[data-sb-style="magazine"] .sb-head:not(.sb-head-c):not(.sb-strip-head){border-top:3px double color-mix(in srgb,var(--ink) 60%,transparent)}
@container (max-width:760px){.sb-page .sb-head:not(.sb-head-c):not(.sb-strip-head){grid-template-columns:1fr!important}.sb-page .sb-head:not(.sb-head-c):not(.sb-strip-head)>.sb-intro{grid-column:1!important;justify-self:start!important;margin-top:14px!important}}
/* Centered headings. */
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="calmnature"],[data-sb-style="softpastel"],[data-sb-style="retro70"]) .sb-head:not(.sb-head-split):not(.sb-strip-head){text-align:center}
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="calmnature"],[data-sb-style="softpastel"],[data-sb-style="retro70"]) .sb-head:not(.sb-head-split):not(.sb-strip-head) .sb-intro{margin-left:auto;margin-right:auto}
/* Floating pill menus over a full photo hero: the pill sits on the photo, no page-color strip behind it. */
.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"],[data-sb-style="craft"]){position:relative}
.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"],[data-sb-style="craft"]) .sb-nav:has(+ .sb-hero-full){position:absolute;top:0;left:0;right:0;background:transparent;border:0;box-shadow:none;padding-top:16px}
.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"],[data-sb-style="craft"]) .sb-nav:has(+ .sb-hero-side){position:absolute;top:0;left:0;right:0;background:transparent;border:0;box-shadow:none;padding-top:16px}
.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"],[data-sb-style="craft"]) .sb-nav+.sb-hero-side .sb-hs-band{padding-top:max(110px,var(--pad))}
@container (max-width:760px){.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"],[data-sb-style="craft"]) .sb-nav+.sb-hero-side .sb-hs-photo{height:380px}.sb-page:is([data-sb-style="bento"],[data-sb-style="softpastel"],[data-sb-style="product"],[data-sb-style="retro70"],[data-sb-style="craft"]) .sb-nav+.sb-hero-side .sb-hs-band{padding-top:var(--pad)}}
.sb-page[data-sb-style="retro70"] .sb-nav:has(+ :is(.sb-hero-full,.sb-hero-side)) .sb-nav-in{box-shadow:0 0 0 1px color-mix(in srgb,var(--bg) 28%,transparent),0 10px 30px -12px rgba(0,0,0,.5)}
/* Long business names on phones: smaller brand, tight lines. */
@container (max-width:560px){.sb-page .sb-brand,.sb-page .sb-kn-brand{font-size:clamp(1rem,4.8cqi,1.3rem)!important;line-height:1.15!important;letter-spacing:0!important}}
/* FAQ list sits centered under a centered heading. */
.sb-page:is([data-sb-style="luxeserif"],[data-sb-style="calmnature"],[data-sb-style="softpastel"],[data-sb-style="retro70"]) .sb-acc{margin-left:auto;margin-right:auto}
/* Colorblock tiles and bands use the strong surface color: text in the page ground color. */
.sb-page[data-sb-style="colorblock"] .sb-rcards>.sb-wrap>:is(.sb-head,.sb-note),.sb-page[data-sb-style="colorblock"] .sb-rcards>.sb-wrap>.sb-head :is(.sb-kicker,.sb-intro),.sb-page[data-sb-style="colorblock"] .sb-menu :is(.sb-kicker,.sb-mn-row b){color:var(--bg)}
@media (prefers-reduced-motion:reduce){.sb-nb li,.sb-sb-ph>img,.sb-mas img,.sb-cc-t{transition:none}}
`;

  const api = { blocks, css };
  root.SBST_MORE = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
