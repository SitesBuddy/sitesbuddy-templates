/* SitesBuddy Starter Templates: block engine (build-time only, see build.js).
   Every block is plain HTML driven by CSS variables, so one template can take
   any style, palette and font pair. render(template, look) returns the page. */
(function (root) {
  'use strict';

  const L = root.sbaiLookVars ? root : require('./looks.js');

  // Hero headline: *word* = the one key word, with a drawn underline in the
  // accent colour (Robert 2026-12-18: wireframes all use this pattern).
  const hl = (t) => esc(t).replace(/\*([^*]+)\*([.,!?]?)/g, '<span class="sb-hl">$1$2<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C50 4 130 4 196 11"/></svg></span>');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // pos (optional) = object-position, for photos where the middle crop cuts off something that matters.
  const img = (src, alt, cls = '', pos = '') => `<img class="${cls}"${pos ? ` style="object-position:${pos}"` : ''} src="${src}" alt="${esc(alt)}" loading="lazy">`;
  const btn = (b, ghost) => b ? `<a class="sb-btn${ghost ? ' sb-ghost' : ''}" href="${esc(b.href || '#contact')}">${esc(b.label)}</a>` : '';
  const head = (c) => `${c.kicker ? `<p class="sb-kicker">${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${esc(c.title)}</h2>${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}`;
  // Small round sticker with circle text (hero corner). CSS-only spin, stops for reduced motion.
  const badge = (b) => b ? `<div class="sb-badge" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="sbBadgeRing" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#sbBadgeRing">${esc(b.ring)}</textPath></text></svg><span>${esc(b.mid || '✦')}</span></div>` : '';
  // Giant outline word behind a section.
  const ghost = (w) => w ? `<span class="sb-ghost-word" aria-hidden="true" style="--n:${Math.max(5, String(w).length)}">${esc(w)}</span>` : '';
  const sec = (id, cls, inner, extra = '') => `<section id="${id}" class="sb-section ${cls}"${extra}><div class="sb-wrap">${inner}</div></section>`;

  const BLOCKS = {
    // Desktop links + a phone menu (<details>, works without scripts).
    nav: (c) => { const links = c.links.map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join(''); return `<header class="sb-nav"><div class="sb-wrap"><div class="sb-nav-in"><a class="sb-brand" data-sb-role="brand" href="#top">${esc(c.brand)}</a><nav class="sb-links" aria-label="Main">${links}</nav>${btn(c.cta)}<details class="sb-navmenu"><summary aria-label="Menu"><span></span></summary><nav class="sb-navmenu-panel" aria-label="Menu">${links}${btn(c.cta)}</nav></details></div></div></header>`; },

    'hero-circle': (c, P) => sec('top', 'sb-hero sb-hero-circle', `<div class="sb-hc-text"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}</div>
<div class="sb-hc-art"><svg class="sb-hc-ring" viewBox="0 0 300 300" aria-hidden="true"><defs><path id="sbRing" d="M150,150 m-128,0 a128,128 0 1,1 256,0 a128,128 0 1,1 -256,0"/></defs><text><textPath href="#sbRing">${esc(c.ring)}</textPath></text></svg>${img(P[c.photo], c.alt, 'sb-hc-photo')}</div>`),

    'hero-fullbleed': (c, P) => `<section id="top" class="sb-section sb-hero sb-hero-full"><div class="sb-hf-bg">${img(P[c.photo], c.alt)}</div><div class="sb-wrap sb-hf-in"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div></section>`,

    'hero-sideband': (c, P) => `<section id="top" class="sb-section sb-hero sb-hero-side"><div class="sb-hs-band"><div><p class="sb-kicker">${esc(c.kicker)}</p><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div></div><div class="sb-hs-photo">${img(P[c.photo], c.alt, '', c.photoPos)}</div></section>`,

    'svc-pricelist': (c) => sec(c.id || 'services', 'sb-pricelist', `<div class="sb-head">${head(c)}</div><div class="sb-pl-groups">${c.groups.map((g) => `<div class="sb-pl-group"><h3 class="sb-h3">${esc(g.name)}</h3>${g.items.map((i) => `<div class="sb-pl-item"><div><p class="sb-pl-name">${esc(i.name)}</p><p class="sb-pl-desc">${esc(i.desc)}</p></div><p class="sb-pl-price">${esc(i.price)}</p></div>`).join('')}</div>`).join('')}</div>${c.foot ? `<p class="sb-note">${esc(c.foot)}</p>` : ''}`),

    'svc-packages': (c) => sec(c.id || 'services', 'sb-packages', `<div class="sb-head">${head(c)}</div><div class="sb-pk-grid">${c.items.map((p) => `<div class="sb-pk${p.main ? ' sb-pk-main' : ''}"><h3 class="sb-h3">${esc(p.name)}</h3><p class="sb-pk-price">${esc(p.price)}<span>${esc(p.per || '')}</span></p><p class="sb-pk-desc">${esc(p.desc)}</p><ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>${btn({ label: p.cta || 'Start here' }, !p.main)}</div>`).join('')}</div>${c.foot ? `<p class="sb-note">${esc(c.foot)}</p>` : ''}`),

    'svc-altrows': (c, P) => sec(c.id || 'services', 'sb-altrows', `<div class="sb-head">${head(c)}</div>${c.items.map((r) => `<div class="sb-ar">${img(P[r.photo], r.alt, 'sb-ar-photo')}<div class="sb-ar-text"><h3 class="sb-h3">${esc(r.name)}</h3><p>${esc(r.desc)}</p>${r.price ? `<p class="sb-ar-price">${esc(r.price)}</p>` : ''}${r.link ? `<a class="sb-link" href="#contact">${esc(r.link)}</a>` : ''}</div></div>`).join('')}`),

    'about-letter': (c, P) => sec(c.id || 'about', 'sb-letter', `${img(P[c.photo], c.alt, 'sb-lt-photo')}<div class="sb-lt-text">${head(c)}${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="sb-sign">${esc(c.sign)}</p></div>`),

    'about-quote': (c) => sec(c.id || 'about', 'sb-quote' + (c.ghost ? ' sb-has-ghost' : ''), `${ghost(c.ghost)}<p class="sb-kicker">${esc(c.kicker)}</p><blockquote class="sb-bigquote">${esc(c.quote)}</blockquote><p class="sb-qby">${esc(c.by)}</p>`),

    'about-band': (c) => sec(c.id || 'about', 'sb-band' + (c.ghost ? ' sb-has-ghost' : ''), `${ghost(c.ghost)}<h2 class="sb-band-h">${esc(c.title)}</h2><div class="sb-facts">${c.facts.map((f) => `<div><p class="sb-fact-big">${esc(f.big)}</p><p>${esc(f.text)}</p></div>`).join('')}</div>`),

    'proc-row': (c) => sec(c.id || 'process', 'sb-steps', `<div class="sb-head">${head(c)}</div><ol class="sb-st-row">${c.steps.map((s) => `<li><span class="sb-dot" aria-hidden="true"></span><h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

    'proc-timeline': (c) => sec(c.id || 'process', 'sb-timeline', `<div class="sb-tl-side">${head(c)}</div><ol class="sb-tl">${c.steps.map((s) => `<li><p class="sb-tl-when">${esc(s.when)}</p><h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

    // Photo scroller (Robert 2026-12-18: the plain grey scrollbar looked unfinished): bleeds to the
    // page edge, hidden native scrollbar, an accent progress line that follows the scroll, a hint.
    'gal-strip': (c, P) => sec(c.id || 'gallery', 'sb-strip', `<div class="sb-head sb-strip-head"><div>${head(c)}</div><div class="sb-strip-ctrl"><button type="button" class="sb-strip-btn" data-sb-dir="-1" aria-label="Previous photos">←</button><button type="button" class="sb-strip-btn" data-sb-dir="1" aria-label="Next photos">→</button></div></div><div class="sb-strip-row" tabindex="0" aria-label="${esc(c.title)}">${c.photos.map((p, i) => `<figure><span class="sb-strip-n">${String(i + 1).padStart(2, '0')}</span>${img(P[p.photo], p.alt)}<figcaption>${esc(p.cap)}</figcaption></figure>`).join('')}</div><div class="sb-strip-bar" aria-hidden="true"><i></i></div>`),

    'rev-single': (c) => sec(c.id || 'reviews', 'sb-review', `<p class="sb-kicker">${esc(c.kicker)}</p><blockquote class="sb-rv-text">${esc(c.text)}</blockquote><p class="sb-qby">${esc(c.by)}</p>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}`),

    'faq-accordion': (c) => sec(c.id || 'faq', 'sb-faq', `<div class="sb-head">${head(c)}</div><div class="sb-acc">${c.items.map((q, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}</div>`),

    'faq-split': (c) => sec(c.id || 'faq', 'sb-faqsplit', `<div class="sb-fs-side">${head(c)}${btn(c.cta)}</div><div class="sb-fs-list">${c.items.map((q) => `<div class="sb-fs-item"><h3 class="sb-h3">${esc(q.q)}</h3><p>${esc(q.a)}</p></div>`).join('')}</div>`),

    'contact-hours': (c) => sec('contact', 'sb-contact sb-ch', `<div>${head(c)}<p class="sb-ch-line"><strong>${esc(c.address)}</strong></p><p class="sb-ch-line"><a href="tel:${esc(c.phone.replace(/\s/g, ''))}">${esc(c.phone)}</a> · <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p><div class="sb-row">${btn(c.cta)}</div></div><div class="sb-hours"><h3 class="sb-h3">${esc(c.hoursTitle || 'Opening hours')}</h3>${c.hours.map((h) => `<div class="sb-hr"><span>${esc(h[0])}</span><span>${esc(h[1])}</span></div>`).join('')}</div>`),

    'contact-band': (c) => sec('contact', 'sb-contact sb-cb', `<h2 class="sb-band-h">${esc(c.title)}</h2><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div><p class="sb-cb-info">${esc(c.address)} · ${esc(c.phone)} · ${esc(c.hours)}</p>`),

    'contact-photo': (c, P) => `<section id="contact" class="sb-section sb-contact sb-cp"><div class="sb-cp-bg">${img(P[c.photo], c.alt)}</div><div class="sb-wrap"><div class="sb-cp-card">${head(c)}<p class="sb-ch-line"><strong>${esc(c.address)}</strong></p><p class="sb-ch-line">${esc(c.phone)} · ${esc(c.email)}</p>${c.hours.map((h) => `<div class="sb-hr"><span>${esc(h[0])}</span><span>${esc(h[1])}</span></div>`).join('')}<div class="sb-row">${btn(c.cta)}</div></div></div></section>`,

    // ── Heroes added for the style Starter Templates ──
    'hero-split': (c, P) => sec('top', 'sb-hero sb-hero-split', `<div class="sb-hsp-text">${c.kicker ? `<p class="sb-kicker">${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}</div>${img(P[c.photo], c.alt, 'sb-hsp-photo')}`),

    'hero-bigtype': (c, P) => sec('top', 'sb-hero sb-hero-big', `<h1 class="sb-h1 sb-big-h">${hl(c.title)}</h1><div class="sb-big-row"><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div>${c.photo ? img(P[c.photo], c.alt, 'sb-big-photo') : ''}`),

    'hero-centered': (c, P) => sec('top', 'sb-hero sb-hero-center', `${c.kicker ? `<p class="sb-kicker">${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.photo ? `<div class="sb-hcn-frame">${img(P[c.photo], c.alt)}</div>` : ''}`),

    'hero-bento': (c, P) => sec('top', 'sb-hero sb-hero-bento', `<div class="sb-bt-main"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-bt-photo">${img(P[c.photo], c.alt)}${badge(c.badge)}</div>${c.tiles.map((t, i) => `<div class="sb-bt-tile${i === 0 ? ' sb-bt-accent' : ''}"><p class="sb-h3">${esc(t.name)}</p><p>${esc(t.text)}</p></div>`).join('')}`),

    'hero-collage': (c, P) => sec('top', 'sb-hero sb-hero-collage', `<div class="sb-cl-a">${img(P[c.photos[0]], c.alt)}</div><div class="sb-cl-text"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-cl-b">${img(P[c.photos[1]], c.alt)}</div>${badge(c.badge)}<div class="sb-cl-c">${img(P[c.photos[2]], c.alt)}</div>`),

    'hero-mosaic': (c, P) => sec('top', 'sb-hero sb-hero-mosaic', `<div class="sb-ms-text"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}</div></div>${c.photos.map((k, i) => `<div class="sb-ms-p sb-ms-p${i + 1}">${img(P[k], c.alt)}</div>`).join('')}`),

    'hero-slides': (c, P) => `<section id="top" class="sb-section sb-hero sb-hero-full sb-hero-slides"><div class="sb-hf-bg">${c.photos.map((k) => `<div class="sb-sl">${img(P[k], c.alt)}</div>`).join('')}</div><div class="sb-wrap sb-hf-in"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div></section>`,

    // ── More sections ──
    'marquee': (c) => { const row = c.words.map((w) => `<span>${esc(w)}</span><i aria-hidden="true">✦</i>`).join(''); return `<div class="sb-marquee" role="marquee" aria-label="${esc(c.words.join(', '))}"><div class="sb-mq-track" aria-hidden="true"><div>${row.repeat(3)}</div><div>${row.repeat(3)}</div></div></div>`; },
    'svc-cards': (c, P) => sec(c.id || 'services', 'sb-cards', `<div class="sb-head">${head(c)}</div><div class="sb-cd-grid">${c.items.map((i) => `<div class="sb-cd">${img(P[i.photo], i.alt, 'sb-cd-photo')}<div class="sb-cd-body"><h3 class="sb-h3">${esc(i.name)}</h3><p>${esc(i.desc)}</p>${i.price ? `<p class="sb-cd-price">${esc(i.price)}</p>` : ''}</div></div>`).join('')}</div>`),

    'gal-grid': (c, P) => sec(c.id || 'gallery', 'sb-galgrid', `<div class="sb-head">${head(c)}</div><div class="sb-gg">${c.photos.map((p, i) => `<figure class="sb-gg-${i + 1}">${img(P[p.photo], p.alt)}${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}</figure>`).join('')}</div>`),

    footer: (c) => `<footer class="sb-footer"><div class="sb-wrap sb-ft-in"><div><p class="sb-brand" data-sb-role="brand">${esc(c.brand)}</p><p class="sb-ft-text">${esc(c.text)}</p></div><nav class="sb-ft-links">${c.links.map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('')}</nav><p class="sb-ft-text">${esc(c.small)}</p></div></footer>`,
  };

  const CSS = `
.sb-page{container-type:inline-size;background:var(--bg);color:var(--ink);font-family:var(--fb),system-ui,sans-serif;font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:clip}
.sb-page *{box-sizing:border-box;min-width:0}
.sb-page img{display:block;width:100%;height:100%;object-fit:cover}
.sb-page a{color:inherit}
.sb-page [hidden]{display:none!important}
.sb-wrap{max-width:var(--wrap,1200px);margin:0 auto;padding:0 clamp(18px,4cqi,40px)}
.sb-section{padding:var(--pad) 0}
.sb-h1,.sb-h2,.sb-h3,.sb-band-h,.sb-bigquote,.sb-brand,.sb-pk-price,.sb-fact-big,.sb-rv-text{font-family:var(--fh),Georgia,serif;font-weight:var(--hw);letter-spacing:var(--ls);text-transform:var(--tt);margin:0}
.sb-h1{font-size:clamp(2.6rem,1rem + 6.2cqi,var(--hs));line-height:var(--lh1)}
.sb-hl{position:relative;display:inline-block;white-space:nowrap;z-index:0}
.sb-hl svg{position:absolute;left:-2%;bottom:-.06em;width:104%;height:.3em;z-index:-1;overflow:visible}
.sb-hl path{fill:none;stroke:var(--accent);stroke-width:9;stroke-linecap:round;opacity:.9}
[data-sb-palette="0"] .sb-hero-full .sb-hl path,[data-sb-palette="0"] .sb-hs-band .sb-hl path{stroke:currentColor;opacity:.6}
.sb-h2{font-size:clamp(2rem,1rem + 3.6cqi,calc(var(--hs) * .66));line-height:1.08}
.sb-h3{font-size:1.2rem;line-height:1.25;letter-spacing:0;font-weight:max(500,var(--hw))}
.sb-kicker{margin:0 0 14px;font-size:.95rem;font-weight:600;color:var(--accent-text,var(--accent))}
.sb-intro,.sb-lead{color:var(--muted);font-size:1.12rem;max-width:56ch;margin:16px 0 0}
.sb-note{color:var(--muted);font-size:.9rem;margin:18px 0 0}
.sb-head{margin-bottom:clamp(32px,5cqi,56px)}
.sb-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.sb-btn{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:var(--rb);background:var(--accent);color:var(--accent-ink)!important;text-decoration:none;font-weight:600;border:var(--bbd);box-shadow:var(--bsh);transition:transform .15s}
.sb-btn:hover{transform:translateY(-2px)}
.sb-ghost{background:transparent;color:var(--ink)!important;border:1.5px solid currentColor;box-shadow:none}
.sb-link{color:var(--accent-text,var(--accent))!important;font-weight:600;text-underline-offset:4px}
.sb-nav{position:relative;z-index:5;background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-nav-in{display:flex;align-items:center;gap:24px;min-height:76px}
.sb-brand{font-size:1.3rem;text-decoration:none;text-transform:none;letter-spacing:-0.01em}
.sb-links{display:flex;gap:22px;margin-left:auto;font-size:.95rem}
.sb-links a{text-decoration:none;white-space:nowrap;color:var(--muted);transition:color .15s}
.sb-links a:hover{color:var(--ink)}
.sb-nav .sb-btn{min-height:42px;padding:0 18px}
.sb-navmenu{display:none}
.sb-navmenu summary{list-style:none;display:grid;place-items:center;width:44px;height:44px;border-radius:var(--rb);cursor:pointer;border:1px solid color-mix(in srgb,var(--ink) 18%,transparent)}
.sb-navmenu summary::-webkit-details-marker{display:none}
.sb-navmenu summary span,.sb-navmenu summary span::before,.sb-navmenu summary span::after{display:block;width:18px;height:2px;border-radius:2px;background:var(--ink);transition:transform .2s,opacity .2s}
.sb-navmenu summary span{position:relative}
.sb-navmenu summary span::before,.sb-navmenu summary span::after{content:"";position:absolute;left:0}
.sb-navmenu summary span::before{top:-6px}.sb-navmenu summary span::after{top:6px}
.sb-navmenu[open] summary span{background:transparent}
.sb-navmenu[open] summary span::before{transform:translateY(6px) rotate(45deg)}
.sb-navmenu[open] summary span::after{transform:translateY(-6px) rotate(-45deg)}
.sb-navmenu-panel{position:absolute;left:0;right:0;top:100%;display:flex;flex-direction:column;gap:4px;padding:12px clamp(18px,4cqi,40px) 22px;background:var(--bg);color:var(--ink);border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent);box-shadow:0 18px 30px -18px rgba(0,0,0,.25)}
.sb-navmenu-panel a:not(.sb-btn){padding:12px 0;font-family:var(--fh),system-ui,sans-serif;font-size:1.35rem;text-decoration:none;border-bottom:1px solid color-mix(in srgb,var(--ink) 9%,transparent)}
.sb-navmenu-panel .sb-btn{margin-top:14px;justify-content:center;min-height:50px}
@container (max-width:760px){.sb-links{display:none}.sb-nav-in>.sb-btn{margin-left:auto}.sb-navmenu{display:block}.sb-nav-in{gap:12px;min-height:68px}}
@container (max-width:420px){.sb-nav-in>.sb-btn{display:none}.sb-navmenu{margin-left:auto}}

.sb-hero-circle .sb-wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(32px,6cqi,80px);align-items:center}
.sb-hc-art{position:relative;aspect-ratio:1;max-width:520px;width:100%;justify-self:center}
.sb-hc-photo{position:absolute;inset:13%;width:74%!important;height:74%!important;border-radius:50%}
.sb-hc-ring{position:absolute;inset:0;width:100%;height:100%;animation:sbspin 28s linear infinite;fill:var(--ink);font-family:var(--fb);font-size:15px;letter-spacing:.14em;text-transform:uppercase}
@keyframes sbspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.sb-hc-ring{animation:none}.sb-btn{transition:none}}
@container (max-width:760px){.sb-hero-circle .sb-wrap{grid-template-columns:1fr}.sb-hc-art{max-width:380px}}

.sb-hero-full{position:relative;padding:0;min-height:clamp(520px,62cqi,760px);display:flex;align-items:flex-end;color:#fff;isolation:isolate}
.sb-hf-bg{position:absolute;inset:0;z-index:-1}
.sb-hf-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.82) 0%,rgba(0,0,0,.35) 55%,rgba(0,0,0,.15) 100%)}
.sb-hf-in{width:100%;padding-top:120px;padding-bottom:clamp(48px,7cqi,88px)}
.sb-hero-full .sb-h1{max-width:14ch;color:#fff}
.sb-hero-full .sb-lead{color:rgba(255,255,255,.86)}
.sb-hero-full .sb-ghost{color:#fff!important}

.sb-hero-side{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);padding:0;min-height:clamp(520px,56cqi,720px)}
.sb-hs-band{background:var(--inv-bg);color:var(--inv-ink);display:flex;align-items:center;padding:clamp(40px,6cqi,88px) clamp(24px,5cqi,72px)}
.sb-hs-band .sb-lead{color:color-mix(in srgb,var(--inv-ink) 78%,transparent)}
.sb-hs-band .sb-ghost{color:var(--inv-ink)!important}
.sb-hs-band .sb-btn:not(.sb-ghost){background:var(--accent);color:var(--accent-ink)!important}
.sb-hs-band .sb-kicker{color:color-mix(in srgb,var(--inv-ink) 70%,transparent)}
@container (max-width:760px){.sb-hero-side{grid-template-columns:1fr}.sb-hs-photo{height:320px;order:-1}}

.sb-pl-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:24px 64px}
.sb-pl-group .sb-h3{padding-bottom:12px;border-bottom:2px solid var(--ink);margin-bottom:4px}
.sb-pl-item{display:flex;justify-content:space-between;gap:20px;padding:18px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-pl-name{margin:0;font-weight:600}
.sb-pl-desc{margin:4px 0 0;color:var(--muted);font-size:.95rem}
.sb-pl-price{margin:0;font-weight:600;white-space:nowrap;color:var(--accent-text,var(--accent))}

.sb-pk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:20px}
.sb-pk{background:var(--surface);border-radius:var(--rc);border:var(--bd);box-shadow:var(--sh);padding:32px;display:flex;flex-direction:column}
.sb-pk-main{background:var(--accent);color:var(--accent-ink)}
.sb-pk.sb-pk-main .sb-pk-desc,.sb-pk.sb-pk-main li{color:color-mix(in srgb,var(--accent-ink) 80%,transparent)}
.sb-pk-main .sb-btn{background:var(--accent-ink);color:var(--accent)!important}
.sb-pk-price{font-size:clamp(2.6rem,1rem + 4cqi,3.6rem);line-height:1;margin:18px 0 6px}
.sb-pk-price span{font-family:var(--fb);font-size:1rem;letter-spacing:0;text-transform:none;opacity:.7;margin-left:6px}
.sb-pk-desc{color:var(--muted);margin:0 0 16px}
.sb-pk ul{margin:0 0 28px;padding:0;list-style:none;flex:1}
.sb-pk li{padding:8px 0;border-top:1px solid color-mix(in srgb,currentColor 15%,transparent);color:var(--muted)}
.sb-pk .sb-btn{align-self:flex-start}

.sb-ar{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(28px,6cqi,88px);align-items:center;margin-top:clamp(40px,6cqi,80px)}
.sb-ar:nth-of-type(even) .sb-ar-photo{order:2}
.sb-ar-photo{aspect-ratio:4/3;border-radius:var(--ri)}
.sb-ar-text p{color:var(--muted)}
.sb-ar-price{font-family:var(--fh);font-size:1.6rem;color:var(--ink)!important;margin:20px 0}
@container (max-width:760px){.sb-ar{grid-template-columns:1fr}.sb-ar:nth-of-type(even) .sb-ar-photo{order:0}.sb-ar-photo{aspect-ratio:4/3}}

.sb-letter{background:var(--surface)}
.sb-letter .sb-wrap{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(32px,7cqi,96px);align-items:center}
.sb-lt-photo{aspect-ratio:4/5;border-radius:var(--ri)}
.sb-lt-text p{max-width:58ch}
.sb-sign{font-family:var(--fh);font-size:1.5rem;margin-top:24px!important}
@container (max-width:760px){.sb-letter .sb-wrap{grid-template-columns:1fr}.sb-lt-photo{aspect-ratio:4/3}}

.sb-quote .sb-wrap{max-width:1000px;text-align:center}
.sb-bigquote{font-size:clamp(1.9rem,1rem + 3.4cqi,3.4rem);line-height:1.2;margin:0}
.sb-qby{margin:28px 0 0;color:var(--muted)}

.sb-band{background:var(--accent);color:var(--accent-ink)}
.sb-band-h{font-size:clamp(2.2rem,1rem + 4.6cqi,calc(var(--hs) * .8));line-height:1}
.sb-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:28px;margin-top:48px}
.sb-facts div{border-top:2px solid currentColor;padding-top:18px}
.sb-facts p{margin:8px 0 0}
.sb-fact-big{font-size:2.2rem;line-height:1}

.sb-st-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:32px;list-style:none;margin:0;padding:0;position:relative}
.sb-st-row li{position:relative;padding-top:36px}
.sb-st-row li::before{content:"";position:absolute;top:8px;left:0;right:-32px;height:1px;background:color-mix(in srgb,var(--ink) 20%,transparent)}
.sb-st-row li:last-child::before{right:0}
.sb-dot{position:absolute;top:0;left:0;width:17px;height:17px;border-radius:50%;background:var(--accent)}
.sb-st-row p{color:var(--muted);margin:8px 0 0}

.sb-timeline{background:var(--surface)}
.sb-timeline .sb-wrap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(32px,6cqi,88px)}
.sb-tl{list-style:none;margin:0;padding:0;border-left:2px solid var(--accent)}
.sb-tl li{padding:0 0 36px 28px;position:relative}
.sb-tl li::before{content:"";position:absolute;left:-8px;top:6px;width:14px;height:14px;background:var(--accent)}
.sb-tl-when{margin:0 0 4px;color:var(--accent-text,var(--accent));font-weight:600;font-size:.9rem}
.sb-tl p{color:var(--muted)}
@container (max-width:760px){.sb-timeline .sb-wrap{grid-template-columns:1fr}}

.sb-strip{timeline-scope:--sbstrip}
.sb-strip-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 40px}
.sb-strip-ctrl{display:flex;gap:10px}
.sb-strip-btn{display:grid;place-items:center;width:48px;height:48px;padding:0;border-radius:var(--rb);border:1.5px solid color-mix(in srgb,var(--ink) 30%,transparent);background:transparent;color:var(--ink);font:600 1.15rem/1 system-ui,sans-serif;cursor:pointer;transition:background .15s,color .15s,border-color .15s,opacity .15s}
.sb-strip-btn:hover:not(:disabled){background:var(--ink);color:var(--bg);border-color:var(--ink)}
.sb-strip-btn:disabled{opacity:.35;cursor:default}
.sb-strip-fits :is(.sb-strip-ctrl,.sb-strip-bar){display:none}
.sb-strip-btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.sb-strip-row{display:flex;gap:clamp(12px,1.6cqi,20px);overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:0;scrollbar-width:none;margin-right:calc((100% - 100cqi) / 2);padding-right:clamp(18px,4cqi,40px);scroll-timeline:--sbstrip x}
.sb-strip-row::-webkit-scrollbar{display:none}
.sb-strip-row:focus-visible{outline:2px solid var(--accent);outline-offset:6px}
.sb-strip-row figure{flex:0 0 clamp(240px,30cqi,400px);margin:0;scroll-snap-align:start;position:relative}
.sb-strip-row img{aspect-ratio:3/4;height:auto;border-radius:var(--ri)}
.sb-strip-n{position:absolute;z-index:1;top:12px;left:12px;background:var(--bg);color:var(--ink);font-weight:600;font-size:.8rem;padding:3px 9px;border-radius:var(--rb)}
.sb-strip-row figcaption{margin-top:12px;color:var(--muted);font-size:.95rem}
.sb-strip-bar{margin-top:22px;height:3px;border-radius:3px;background:color-mix(in srgb,var(--ink) 12%,transparent);overflow:hidden;max-width:420px}
.sb-strip-bar i{display:block;height:100%;width:100%;background:var(--accent);transform-origin:0 50%;transform:scaleX(.25)}
@supports (animation-timeline:scroll()){.sb-strip-bar i{animation:sbstripbar linear both;animation-timeline:--sbstrip}}
@keyframes sbstripbar{from{transform:scaleX(.18)}to{transform:scaleX(1)}}
@container (max-width:560px){.sb-strip-row figure{flex-basis:78%}.sb-strip-btn{width:42px;height:42px}}

.sb-review .sb-wrap{max-width:900px}
.sb-rv-text{font-size:clamp(1.6rem,1rem + 2.4cqi,2.6rem);line-height:1.25;margin:0;border-left:4px solid var(--accent);padding-left:clamp(18px,3cqi,32px)}

.sb-acc{max-width:820px;border-top:1px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.sb-acc details{border-bottom:1px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.sb-acc summary{cursor:pointer;list-style:none;padding:22px 40px 22px 0;font-weight:600;font-size:1.08rem;position:relative}
.sb-acc summary::-webkit-details-marker{display:none}
.sb-acc summary::after{content:"+";position:absolute;right:4px;top:16px;font-size:1.6rem;color:var(--accent);transition:transform .2s}
.sb-acc details[open] summary::after{transform:rotate(45deg)}
.sb-acc p{margin:0 0 22px;color:var(--muted);max-width:64ch}

.sb-faqsplit .sb-wrap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(32px,6cqi,88px)}
.sb-fs-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:36px 40px}
.sb-fs-item p{color:var(--muted);margin:10px 0 0}
@container (max-width:760px){.sb-faqsplit .sb-wrap{grid-template-columns:1fr}}

.sb-ch .sb-wrap{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(32px,6cqi,88px);align-items:start}
.sb-ch-line{margin:14px 0 0}
.sb-hours{background:var(--surface);border-radius:var(--rc);border:var(--bd);padding:28px}
.sb-hours .sb-h3{margin-bottom:10px}
.sb-hr{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-hr:last-child{border-bottom:0}
@container (max-width:760px){.sb-ch .sb-wrap{grid-template-columns:1fr}}

.sb-cb{background:var(--accent);color:var(--accent-ink)}
.sb-cb .sb-lead{color:color-mix(in srgb,var(--accent-ink) 80%,transparent)}
.sb-cb .sb-btn:not(.sb-ghost){background:var(--accent-ink);color:var(--accent)!important}
.sb-cb .sb-ghost{color:var(--accent-ink)!important}
.sb-cb-info{margin:36px 0 0;font-weight:600}

.sb-cp{position:relative;isolation:isolate}
.sb-cp-bg{position:absolute;inset:0;z-index:-1}
.sb-cp-card{background:var(--bg);max-width:520px;padding:clamp(28px,4cqi,48px);border-radius:var(--rc);border:var(--bd)}

.sb-footer{background:var(--inv-bg);color:var(--inv-ink);padding:56px 0}
.sb-ft-in{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:28px;align-items:start}
.sb-ft-text{color:color-mix(in srgb,var(--inv-ink) 70%,transparent);margin:10px 0 0;font-size:.95rem}
.sb-ft-links{display:flex;flex-direction:column;gap:8px}
.sb-ft-links a{text-decoration:none;color:color-mix(in srgb,var(--inv-ink) 80%,transparent)}

/* Placeholder photo slots (Starter Templates): a soft tint in the page colors. A real photo covers it. */
.sb-page img[src^="data:image/svg+xml"]:not([data-sbai-logo-img]){background:linear-gradient(140deg,color-mix(in srgb,var(--accent) 26%,var(--surface)),color-mix(in srgb,var(--accent) 8%,var(--bg)))}

.sb-hero-split .sb-wrap{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(32px,6cqi,80px);align-items:center}
.sb-hsp-photo{aspect-ratio:4/5;border-radius:var(--ri);max-height:640px}
@container (max-width:760px){.sb-hero-split .sb-wrap{grid-template-columns:1fr}.sb-hsp-photo{aspect-ratio:4/3}}

.sb-big-h{font-size:clamp(3rem,1rem + 9cqi,calc(var(--hs) * 1.45));line-height:.95;max-width:14ch}
.sb-big-row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 40px;margin-top:28px}
.sb-big-row .sb-lead{margin:0}
.sb-big-row .sb-row{margin:0}
.sb-big-photo{aspect-ratio:21/8;margin-top:clamp(32px,5cqi,56px);border-radius:var(--ri)}
@container (max-width:760px){.sb-big-photo{aspect-ratio:4/3}}

.sb-hero-center .sb-wrap{text-align:center;display:flex;flex-direction:column;align-items:center}
.sb-hero-center .sb-h1{max-width:18ch}
.sb-hero-center .sb-lead{margin-left:auto;margin-right:auto}
.sb-hero-center .sb-row{justify-content:center}
.sb-hcn-frame{width:100%;margin-top:clamp(36px,5cqi,64px);padding:10px;background:var(--surface);border:var(--bd);border-radius:calc(var(--rc) + 8px);box-shadow:var(--sh)}
.sb-hcn-frame img{aspect-ratio:16/8;border-radius:var(--rc)}

.sb-hero-bento .sb-wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(150px,auto);gap:16px}
.sb-bt-main{grid-column:span 2;grid-row:span 2;background:var(--surface);border-radius:var(--rc);padding:clamp(28px,4cqi,48px);display:flex;flex-direction:column;justify-content:flex-end}
.sb-bt-photo{grid-column:span 2;grid-row:span 2;border-radius:var(--rc);overflow:hidden;min-height:320px}
.sb-bt-tile{grid-column:span 2;background:var(--surface);border-radius:var(--rc);padding:24px 28px}
.sb-bt-tile p:last-child{margin:6px 0 0;color:var(--muted)}
.sb-bt-accent{background:var(--accent);color:var(--accent-ink)}
.sb-bt-accent p:last-child{color:color-mix(in srgb,var(--accent-ink) 82%,transparent)}
@container (max-width:760px){.sb-hero-bento .sb-wrap{grid-template-columns:1fr}.sb-bt-main,.sb-bt-photo,.sb-bt-tile{grid-column:auto;grid-row:auto}.sb-bt-photo{min-height:260px}}

.sb-hero-collage .sb-wrap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.3fr) minmax(0,.8fr);grid-template-rows:auto auto;gap:0 clamp(20px,3cqi,40px);align-items:center}
.sb-cl-text{grid-column:2;grid-row:1 / span 2;text-align:center;padding:20px 0}
.sb-cl-text .sb-lead{margin-left:auto;margin-right:auto}
.sb-cl-text .sb-row{justify-content:center}
.sb-cl-a{grid-column:1;grid-row:1 / span 2;aspect-ratio:3/4;border-radius:var(--ri);overflow:hidden;transform:rotate(-3deg)}
.sb-cl-b{grid-column:3;grid-row:1;aspect-ratio:1;border-radius:var(--ri);overflow:hidden;transform:rotate(3deg) translateY(12%)}
.sb-cl-c{grid-column:3;grid-row:2;aspect-ratio:4/3;width:80%;border-radius:var(--ri);overflow:hidden;transform:rotate(-2deg) translate(-18%,-6%);box-shadow:0 0 0 6px var(--bg)}
@container (max-width:760px){.sb-hero-collage .sb-wrap{grid-template-columns:1fr 1fr;gap:16px}.sb-cl-text{grid-column:1 / -1;grid-row:1}.sb-cl-a{grid-column:1;grid-row:2;transform:none}.sb-cl-b{grid-column:2;grid-row:2;transform:none}.sb-cl-c{display:none}}

.sb-hero-mosaic .sb-wrap{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,minmax(200px,1fr));gap:10px;max-width:1400px}
.sb-ms-text{grid-column:1 / span 2;grid-row:1;background:var(--inv-bg);color:var(--inv-ink);padding:clamp(24px,4cqi,48px);display:flex;flex-direction:column;justify-content:flex-end;border-radius:var(--rc)}
.sb-ms-text .sb-lead{color:color-mix(in srgb,var(--inv-ink) 78%,transparent)}
.sb-ms-p{border-radius:var(--rc);overflow:hidden;min-height:200px}
.sb-ms-p1{grid-column:3;grid-row:1 / span 2}
.sb-ms-p2{grid-column:4;grid-row:1}
.sb-ms-p3{grid-column:1;grid-row:2}
.sb-ms-p4{grid-column:2;grid-row:2}
.sb-ms-p5{grid-column:4;grid-row:2}
@container (max-width:760px){.sb-hero-mosaic .sb-wrap{grid-template-columns:1fr 1fr;grid-template-rows:none}.sb-ms-text{grid-column:1 / -1;grid-row:auto}.sb-ms-p{grid-column:auto!important;grid-row:auto!important;min-height:160px}.sb-ms-p5{display:none}}

.sb-hero-slides .sb-sl{position:absolute;inset:0;opacity:0;animation:sbfade 18s infinite}
.sb-hero-slides .sb-sl:nth-child(1){opacity:1;animation-delay:0s}
.sb-hero-slides .sb-sl:nth-child(2){animation-delay:6s}
.sb-hero-slides .sb-sl:nth-child(3){animation-delay:12s}
@keyframes sbfade{0%{opacity:0}4%{opacity:1}33%{opacity:1}38%{opacity:0}100%{opacity:0}}
.sb-hero-slides .sb-hf-bg::after{z-index:1}
@media (prefers-reduced-motion:reduce){.sb-hero-slides .sb-sl{animation:none}.sb-hero-slides .sb-sl:not(:first-child){display:none}}

.sb-cd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:20px}
.sb-cd{background:var(--surface);border-radius:var(--rc);border:var(--bd);box-shadow:var(--sh);overflow:hidden;display:flex;flex-direction:column}
.sb-cd-photo{aspect-ratio:4/3;height:auto!important}
.sb-cd-body{padding:24px}
.sb-cd-body p{color:var(--muted);margin:8px 0 0}
.sb-cd-body .sb-cd-price{color:var(--ink);font-weight:600;margin-top:14px}

.sb-gg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:clamp(160px,22cqi,280px);gap:12px}
.sb-gg figure{margin:0;position:relative;border-radius:var(--ri);overflow:hidden}
.sb-gg-1{grid-row:span 2}
.sb-gg figcaption{position:absolute;left:10px;bottom:10px;background:var(--bg);color:var(--ink);font-size:.85rem;padding:4px 10px;border-radius:var(--rb)}
@container (max-width:760px){.sb-gg{grid-template-columns:1fr 1fr}.sb-gg-1{grid-row:auto;grid-column:span 2}}

/* Modern details (Robert 2026-12-18): marquee band, spinning badge, outline word, hover polish. CSS only. */
.sb-marquee{background:var(--accent);color:var(--accent-ink);overflow:hidden;padding:clamp(14px,2cqi,22px) 0;border-block:var(--bd)}
/* Each half holds the words 3 times, so it is always wider than the screen and the loop never shows a gap. */
.sb-mq-track{display:flex;width:max-content;animation:sbmarquee 96s linear infinite}
.sb-mq-track>div{display:flex;align-items:center;gap:clamp(18px,2.4cqi,32px);padding-right:clamp(18px,2.4cqi,32px)}
.sb-mq-track span{font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);letter-spacing:var(--ls);font-size:clamp(1.4rem,1rem + 2.2cqi,2.6rem);line-height:1;white-space:nowrap}
.sb-mq-track i{font-style:normal;font-size:clamp(1rem,.8rem + 1cqi,1.5rem);opacity:.8}
.sb-marquee:hover .sb-mq-track{animation-play-state:paused}
@keyframes sbmarquee{to{transform:translateX(-50%)}}

.sb-badge{position:absolute;z-index:2;width:clamp(96px,11cqi,132px);aspect-ratio:1;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;top:-18px;right:-18px;box-shadow:var(--bsh)}
.sb-badge svg{position:absolute;inset:0;width:100%;height:100%;animation:sbspin 16s linear infinite;fill:currentColor;font-family:var(--fb),sans-serif;font-size:19px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
.sb-badge span{font-size:1.4rem;line-height:1}
.sb-bt-photo{position:relative;overflow:visible!important}
.sb-bt-photo>img{border-radius:var(--rc)}
.sb-hero-bento .sb-badge{top:auto;bottom:-22px;right:22px}
.sb-hero-collage .sb-wrap{position:relative}
.sb-hero-collage .sb-badge{top:auto;right:auto;left:clamp(0px,1cqi,16px);bottom:-14px}
@container (max-width:760px){.sb-badge{width:92px;top:-12px;right:-6px}.sb-hero-collage .sb-badge{left:auto;right:8px;top:auto;bottom:-24px}}

.sb-has-ghost{position:relative;overflow:hidden;isolation:isolate}
@container (max-width:600px){.sb-page .sb-has-ghost{padding-bottom:calc(var(--pad) + 22cqi)}}
.sb-ghost-word{position:absolute;z-index:-1;right:-.04em;bottom:-.14em;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);letter-spacing:var(--ls);font-size:min(clamp(7rem,4rem + 18cqi,19rem),calc(150cqi / var(--n,6)));line-height:.8;white-space:nowrap;-webkit-text-fill-color:transparent;-webkit-text-stroke:2px currentColor;opacity:.2;pointer-events:none;user-select:none}

.sb-btn{gap:0}
.sb-btn:not(.sb-ghost)::after{content:"→";display:inline-block;max-width:0;overflow:hidden;opacity:0;transition:max-width .2s,margin .2s,opacity .2s}
.sb-btn:not(.sb-ghost):hover::after{max-width:1.2em;margin-left:.5em;opacity:1}
.sb-cd,.sb-pk{transition:transform .25s,box-shadow .25s}
.sb-cd:hover,.sb-pk:hover{transform:translateY(-4px);box-shadow:var(--sh),0 14px 30px color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-cd{overflow:hidden}
.sb-cd-photo,.sb-gg img,.sb-ar-photo,.sb-strip-row img{transition:transform .5s ease}
.sb-cd:hover .sb-cd-photo,.sb-gg figure:hover img{transform:scale(1.04)}
.sb-strip-row figure{overflow:hidden;border-radius:var(--ri)}
.sb-strip-row figure:hover img{transform:scale(1.03)}
@media (prefers-reduced-motion:reduce){.sb-mq-track,.sb-badge svg{animation:none}.sb-btn::after,.sb-cd,.sb-pk,.sb-cd-photo,.sb-gg img,.sb-ar-photo,.sb-strip-row img{transition:none}}

/* Style accents */
.sb-page[data-sb-style="colorblock"] :is(.sb-cd,.sb-hours,.sb-pk:not(.sb-pk-main),.sb-letter,.sb-timeline,.sb-bt-main,.sb-bt-tile:not(.sb-bt-accent)){color:var(--bg)}
.sb-page[data-sb-style="colorblock"] :is(.sb-cd,.sb-hours,.sb-pk:not(.sb-pk-main),.sb-letter,.sb-timeline,.sb-bt-main,.sb-bt-tile:not(.sb-bt-accent)) :is(p,li,.sb-lead,.sb-intro){color:color-mix(in srgb,var(--bg) 84%,transparent)}
.sb-page[data-sb-style="colorblock"] :is(.sb-letter,.sb-timeline) .sb-kicker{color:var(--bg)}
.sb-page[data-sb-style="gallery"] .sb-ms-text .sb-btn{background:var(--inv-ink);color:var(--inv-bg)!important}
.sb-page[data-sb-style="energy"] .sb-hero-full{clip-path:polygon(0 0,100% 0,100% 92%,0 100%)}
.sb-page[data-sb-style="energy"] .sb-band,.sb-page[data-sb-style="energy"] .sb-cb{clip-path:polygon(0 4%,100% 0,100% 96%,0 100%);padding:calc(var(--pad) + 30px) 0}
.sb-page[data-sb-style="energy"] .sb-h3{text-transform:uppercase;font-family:var(--fh);font-weight:var(--hw);font-size:1.5rem;letter-spacing:.01em}
.sb-page[data-sb-style="luxeserif"] .sb-btn{background:transparent;color:var(--ink)!important;border:1px solid currentColor}
.sb-page[data-sb-style="luxeserif"] :is(.sb-hero-full,.sb-cs-text) .sb-btn{color:#fff!important;border-color:rgba(255,255,255,.85)}
.sb-page[data-sb-style="luxeserif"] .sb-cs-text .sb-btn{color:var(--inv-ink)!important}
.sb-page[data-sb-style="luxeserif"] .sb-hs-band .sb-btn{color:var(--inv-ink)!important;background:transparent}
.sb-page[data-sb-style="luxeserif"] .sb-cc-main .sb-btn{background:var(--accent-ink);color:var(--accent)!important;border-color:var(--accent-ink)}
.sb-page[data-sb-style="luxeserif"] .sb-h3{font-family:var(--fh);font-weight:500;font-size:1.6rem}
.sb-page[data-sb-style="calmnature"] .sb-hours,.sb-page[data-sb-style="calmnature"] .sb-pk{border-radius:28px}
.sb-page[data-sb-style="retro70"] .sb-hc-photo{border-radius:50%}
`;

  // More section designs live in blocks-more.js (footers, bottom calls to action, ...).
  const MORE = root.SBST_MORE || require('./blocks-more.js');
  Object.assign(BLOCKS, MORE.blocks({ esc, img, btn, head, sec, ghost }));
  // Class and studio designs (dance schools, workshops) live in blocks-classes.js.
  const CLASSES = root.SBST_CLASSES || require('./blocks-classes.js');
  Object.assign(BLOCKS, CLASSES.blocks({ esc, img, btn, head, sec, ghost }));
  // Music and creator designs (bands, DJs, podcasts, link in bio) live in blocks-stage.js.
  const HOME = root.SBST_HOME || require('./blocks-home.js');
  Object.assign(BLOCKS, HOME.blocks({ esc, img, btn, head, sec, ghost }));
  const STAGE = root.SBST_STAGE || require('./blocks-stage.js');
  Object.assign(BLOCKS, STAGE.blocks({ esc, img, btn, head, sec, ghost }));
  // Selling and coaching designs (sales pages, courses, coaches, agents) live in blocks-sell.js.
  const SELL = root.SBST_SELL || require('./blocks-sell.js');
  Object.assign(BLOCKS, SELL.blocks({ esc, img, btn, head, sec, ghost }));
  // Local and event designs (conferences, charities, venues, studios, cafés) live in blocks-local.js.
  const LOCAL = root.SBST_LOCAL || require('./blocks-local.js');
  Object.assign(BLOCKS, LOCAL.blocks({ esc, img, btn, head, sec, ghost }));
  const CORP = root.SBST_CORP || require('./blocks-corp.js');
  Object.assign(BLOCKS, CORP.blocks({ esc, img, btn, head, sec, ghost }));
  const INVITE = root.SBST_INVITE || require('./blocks-invite.js');
  Object.assign(BLOCKS, INVITE.blocks({ esc, img, btn, head, sec, ghost }));
  const ALL_CSS = CSS + MORE.css + CLASSES.css;
  // Newer family CSS only goes into pages that use those sections, so older
  // pages stay exactly as they were (and keep their size). menu = the family's
  // phone menu links, closed after a tap by PAGE_JS.
  const FAMILIES = [
    { re: /^e-/, css: HOME.css, menu: '.sb-ebar-n a' }, // always visible; the games' script sits in e-footer
    { re: /^m-/, css: STAGE.css, menu: '.sb-mbar-panel a' },
    { re: /^x-/, css: SELL.css, menu: '.sb-xbar-panel a' },
    { re: /^z-/, css: LOCAL.css, menu: '.sb-zbar-panel a' },
    { re: /^j-/, css: CORP.css, menu: '.sb-jbar-panel a' },
    { re: /^y-/, css: INVITE.css, js: INVITE.js }, // no menu; js = the family's own page script
  ];
  const famsOf = (t) => FAMILIES.filter((f) => t.sections.some((s) => f.re.test(s.block)));
  const pageCss = (t) => ALL_CSS + famsOf(t).map((f) => f.css).join('');
  const pageJs = (t) => { const own = famsOf(t).map((f) => f.js || '').join(''); const m = famsOf(t).map((f) => f.menu).filter(Boolean); return (m.length ? PAGE_JS.replace(".sb-kn-panel a'", ['.sb-kn-panel a', ...m].join(',') + "'") : PAGE_JS) + own; };

  // look = { style (deck entry), palette, fonts: [head, body] }; photos = { key: dataURI }
  function render(template, look, photos) {
    const used = new Set();
    const body = template.sections.map((s) => {
      const fn = BLOCKS[s.block];
      if (!fn) throw new Error('Unknown block ' + s.block);
      // Sections share the page width (Robert 2026-12-18: cohesive pages; the
      // width varies per template instead). Section ids stay unique.
      return fn(s.c, photos).replace(/^(<(?:section|header|footer)[^>]*\sid=")([^"]+)"/, (m, pre, id) => {
        let n = id, k = 2;
        while (used.has(n)) n = id + '-' + k++;
        used.add(n);
        return pre + n + '"';
      });
    }).join('\n');
    const p = Math.max(0, L.sbaiPalettes(look.style).indexOf(look.palette));
    const f = Math.max(0, look.style.fonts.indexOf(look.fonts));
    return `<main class="sb-page" data-sb-template="${template.id}"${template.width ? ` data-sb-width="${template.width}"` : ''} data-sb-style="${look.style.id}" data-sb-palette="${p}" data-sb-fonts="${f}" style="${L.sbaiLookVars(look.style, look.palette, look.fonts)}">\n${body}\n</main>`;
  }

  // Small page script: photo strip arrows, and the phone menu closes after a tap.
  const PAGE_JS = "(function(){document.querySelectorAll('.sb-strip').forEach(function(s){var r=s.querySelector('.sb-strip-row');if(!r)return;var b=s.querySelectorAll('[data-sb-dir]');function u(){s.classList.toggle('sb-strip-fits',r.scrollWidth<=r.clientWidth+4);b.forEach(function(x){var d=+x.getAttribute('data-sb-dir');x.disabled=d<0?r.scrollLeft<4:r.scrollLeft+r.clientWidth>=r.scrollWidth-4;});}b.forEach(function(x){x.addEventListener('click',function(){var f=r.querySelector('figure');r.scrollBy({left:+x.getAttribute('data-sb-dir')*((f?f.offsetWidth:300)+16),behavior:'smooth'});});});r.addEventListener('scroll',u,{passive:true});window.addEventListener('resize',u);window.addEventListener('load',u);u();});document.querySelectorAll('.sb-navmenu-panel a,.sb-kn-panel a').forEach(function(a){a.addEventListener('click',function(){var d=a.closest('details');if(d)d.open=false;});});})();";

  // Full HTML document, ready for a Google Sites full-page embed.
  function renderDocument(template, look, photos) {
    return `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(template.name)}</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link id="sb-fonts" rel="stylesheet" href="${L.sbaiLookFontsUrl(look.fonts)}"><style>html,body{margin:0}${pageCss(template)}</style></head><body>\n${render(template, look, photos)}\n<script>${pageJs(template)}</script>\n</body></html>`;
  }

  root.SBST = { BLOCKS, CSS: ALL_CSS + FAMILIES.map((f) => f.css).join(''), render, renderDocument };
  if (typeof module !== 'undefined') module.exports = root.SBST;
})(typeof globalThis !== 'undefined' ? globalThis : this);
