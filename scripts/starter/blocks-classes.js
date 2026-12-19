/* SitesBuddy Starter Templates: class and studio designs (Robert 2026-12-18:
   "do not use template patterns we already have... beautiful new templates
   which can later be used as new patterns"). A new family of sections for
   dance schools, workshops and classes: arch and stage heroes, taped photo
   frames, a weekly timetable, ticket price cards, a learning path, polaroid
   walls and small drawn illustrations. Same rules as blocks.js: plain HTML,
   all colour, type and shape from the CSS variables, so the look switch and
   the colour and font buttons keep working. Class names start with sb-k. */
(function (root) {
  'use strict';

  // Drawn illustrations: 64x64, cartoon style. f = accent fill, l = light fill,
  // s = ink outline. Kept small; each is a few shapes.
  const S = 'class="s"';
  const ICONS = {
    sneaker: `<path class="l" d="M8 40c0-8 4-14 8-16l6 4 6-6c8 6 18 10 28 12 2 1 3 3 3 6v4H8z"/><path class="f" d="M6 44h54v6H6z"/><path ${S} d="M8 40c0-8 4-14 8-16l6 4 6-6c8 6 18 10 28 12 2 1 3 3 3 6v4H8zM6 44h54v6H6zM24 30l4 4M30 27l4 4M36 30l3 3"/>`,
    note: `<path class="f" d="M20 46a7 6 0 1 1-1-0zM44 40a7 6 0 1 1-1-0z"/><path ${S} d="M26 46V14l24-6v32M26 22l24-6M20 46a7 6 0 1 1 0 .1M44 40a7 6 0 1 1 0 .1"/>`,
    heart: `<path class="f" d="M32 52S10 39 10 24c0-7 5-12 11-12 5 0 9 3 11 7 2-4 6-7 11-7 6 0 11 5 11 12 0 15-22 28-22 28z"/><path ${S} d="M32 52S10 39 10 24c0-7 5-12 11-12 5 0 9 3 11 7 2-4 6-7 11-7 6 0 11 5 11 12 0 15-22 28-22 28zM18 24c0-3 2-5 4-5"/>`,
    star: `<path class="f" d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z"/><path ${S} d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z"/>`,
    bottle: `<path class="l" d="M24 22h16v32a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z"/><path class="f" d="M24 34h16v10H24z"/><path ${S} d="M27 8h10v8h-10zM26 16h12l2 6H24zM24 22h16v32a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4zM24 34h16M24 44h16"/>`,
    towel: `<path class="l" d="M14 12h30v40H14z"/><path class="f" d="M14 40h30v6H14z"/><path ${S} d="M14 12h30v40H14zM44 12h6v34h-6M14 40h30M14 46h30"/>`,
    clock: `<circle class="l" cx="32" cy="34" r="20"/><path ${S} d="M32 14a20 20 0 1 1 0 40 20 20 0 1 1 0-40zM32 22v12l8 5M24 8h16"/><circle class="f" cx="32" cy="34" r="3"/>`,
    slipper: `<path class="f" d="M10 42c0-10 10-16 22-16s22 4 22 12c0 6-6 10-14 10H18c-5 0-8-2-8-6z"/><path class="l" d="M22 34c4-3 14-4 20-1-2 4-7 6-12 6s-7-2-8-5z"/><path ${S} d="M10 42c0-10 10-16 22-16s22 4 22 12c0 6-6 10-14 10H18c-5 0-8-2-8-6zM22 34c4-3 14-4 20-1M30 26c-4-8-10-12-16-14M34 26c2-8 8-14 14-16"/>`,
    mic: `<rect class="f" x="22" y="8" width="20" height="30" rx="10"/><path ${S} d="M22 18a10 10 0 0 1 20 0v10a10 10 0 0 1-20 0zM16 28a16 16 0 0 0 32 0M32 44v10M24 56h16M22 22h20"/>`,
    vinyl: `<circle class="l" cx="32" cy="32" r="24"/><circle class="f" cx="32" cy="32" r="9"/><path ${S} d="M32 8a24 24 0 1 1 0 48 24 24 0 1 1 0-48zM32 23a9 9 0 1 1 0 18 9 9 0 1 1 0-18M16 30a16 16 0 0 1 8-12M48 34a16 16 0 0 1-8 12"/><circle cx="32" cy="32" r="2" fill="currentColor"/>`,
    vase: `<path class="f" d="M24 10h16v6c0 4 10 8 10 20 0 10-8 18-18 18s-18-8-18-18c0-12 10-16 10-20z"/><path class="l" d="M16 34h32c0 2-1 6-2 8H18c-1-2-2-6-2-8z"/><path ${S} d="M24 10h16v6c0 4 10 8 10 20 0 10-8 18-18 18s-18-8-18-18c0-12 10-16 10-20zM22 10h20M16 34h32M18 42h28"/>`,
    brush: `<path class="f" d="M14 50c2-8 8-10 12-8 3 2 3 7-1 10-4 2-9 1-11-2z"/><path class="l" d="M28 40l20-26 4 4-20 26z"/><path ${S} d="M14 50c2-8 8-10 12-8 3 2 3 7-1 10-4 2-9 1-11-2zM28 40l20-26 4 4-20 26M44 20l4 4"/>`,
    palette: `<path class="l" d="M32 10C18 10 8 20 8 32s10 22 22 22c4 0 6-3 4-6s0-7 4-7h6c7 0 12-5 12-11C56 18 45 10 32 10z"/><circle class="f" cx="22" cy="26" r="4"/><circle class="f" cx="34" cy="20" r="4"/><circle class="f" cx="45" cy="28" r="4"/><path ${S} d="M32 10C18 10 8 20 8 32s10 22 22 22c4 0 6-3 4-6s0-7 4-7h6c7 0 12-5 12-11C56 18 45 10 32 10zM18 40a4 4 0 1 1 0 .1"/>`,
    camera: `<rect class="l" x="8" y="20" width="48" height="32" rx="6"/><circle class="f" cx="32" cy="36" r="10"/><path ${S} d="M8 26a6 6 0 0 1 6-6h8l4-6h12l4 6h8a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6zM32 26a10 10 0 1 1 0 20 10 10 0 1 1 0-20M47 27h3"/>`,
    guitar: `<path class="f" d="M28 30c-6-2-14 0-16 8-3 8 3 16 11 16s12-6 12-10c4-2 6-6 4-10-3-4-8-5-11-4z"/><path ${S} d="M28 30c-6-2-14 0-16 8-3 8 3 16 11 16s12-6 12-10c4-2 6-6 4-10-3-4-8-5-11-4zM30 40l22-26M48 10l6 6M22 42a4 4 0 1 1 .1 0"/>`,
    needle: `<path class="f" d="M14 50c10-4 6-16 18-18s14 10 22 6"/><path ${S} d="M48 8L20 46M48 8l-2 8M44 12a2 2 0 1 0 .1 0"/><path class="s" style="stroke:var(--accent-text,var(--accent))" d="M14 50c10-4 6-16 18-18s14 10 22 6"/>`,
    scissors: `<circle class="f" cx="18" cy="46" r="7"/><circle class="f" cx="38" cy="50" r="7"/><path ${S} d="M18 39a7 7 0 1 1 0 14 7 7 0 1 1 0-14zM38 43a7 7 0 1 1 0 14 7 7 0 1 1 0-14M22 40L50 10M34 44L26 18"/>`,
    apron: `<path class="f" d="M20 22h24l6 32H14z"/><path class="l" d="M26 36h12v8H26z"/><path ${S} d="M20 22h24l6 32H14zM24 22c0-8 4-12 8-12s8 4 8 12M14 28H8M50 28h6M26 36h12v8H26z"/>`,
    flower: `<g class="f"><circle cx="32" cy="18" r="8"/><circle cx="44" cy="28" r="8"/><circle cx="20" cy="28" r="8"/><circle cx="26" cy="40" r="7"/><circle cx="38" cy="40" r="7"/></g><circle class="l" cx="32" cy="30" r="6"/><path ${S} d="M32 46v12M32 54c-6-4-10-2-12 0M32 52c5-4 9-3 11-1M32 24a6 6 0 1 1 0 12 6 6 0 1 1 0-12"/>`,
    leaf: `<path class="f" d="M12 52C12 26 28 12 54 10c0 26-16 42-42 42z"/><path ${S} d="M12 52C12 26 28 12 54 10c0 26-16 42-42 42zM12 52L42 22M24 40h10M30 34v-10"/>`,
    cup: `<path class="l" d="M12 24h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14z"/><path class="f" d="M12 24h34v6H12z"/><path ${S} d="M12 24h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14zM46 28h4a6 6 0 0 1 0 12h-5M22 8c-2 4 2 6 0 10M32 8c-2 4 2 6 0 10"/>`,
    ticket: `<path class="f" d="M8 18h48v8a6 6 0 0 0 0 12v8H8v-8a6 6 0 0 0 0-12z"/><path ${S} d="M8 18h48v8a6 6 0 0 0 0 12v8H8v-8a6 6 0 0 0 0-12zM24 20v24" stroke-dasharray="3 4"/>`,
    pin: `<path class="f" d="M32 58S14 38 14 26a18 18 0 0 1 36 0c0 12-18 32-18 32z"/><circle class="l" cx="32" cy="26" r="7"/><path ${S} d="M32 58S14 38 14 26a18 18 0 0 1 36 0c0 12-18 32-18 32zM32 19a7 7 0 1 1 0 14 7 7 0 1 1 0-14"/>`,
    film: `<rect class="l" x="10" y="14" width="44" height="36" rx="4"/><rect class="f" x="20" y="22" width="24" height="20" rx="2"/><path ${S} d="M10 18a4 4 0 0 1 4-4h36a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4zM20 22h24v20H20zM14 20h2M14 28h2M14 36h2M14 44h2M48 20h2M48 28h2M48 36h2M48 44h2"/>`,
    spark: `<path class="f" d="M32 6c2 14 6 22 20 26-14 4-18 12-20 26-2-14-6-22-20-26 14-4 18-12 20-26z"/><path ${S} d="M32 6c2 14 6 22 20 26-14 4-18 12-20 26-2-14-6-22-20-26 14-4 18-12 20-26z"/>`,
    sun: `<circle class="f" cx="32" cy="32" r="11"/><path ${S} d="M32 21a11 11 0 1 1 0 22 11 11 0 1 1 0-22M32 6v8M32 50v8M6 32h8M50 32h8M14 14l6 6M44 44l6 6M14 50l6-6M44 20l6-6"/>`,
    moon: `<path class="f" d="M40 10a22 22 0 1 0 14 34A18 18 0 0 1 40 10z"/><path ${S} d="M40 10a22 22 0 1 0 14 34A18 18 0 0 1 40 10zM50 14v6M47 17h6"/>`,
    hands: `<path class="l" d="M10 44l10-20c2-3 6-2 6 2v10l8-14c2-3 6-2 6 1l-2 12 8-8c3-2 6 1 4 4L36 50c-4 5-10 6-16 4z"/><path ${S} d="M10 44l10-20c2-3 6-2 6 2v10l8-14c2-3 6-2 6 1l-2 12 8-8c3-2 6 1 4 4L36 50c-4 5-10 6-16 4z"/><path class="f" d="M44 10l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>`,
  };
  const icon = (k, cls = 'sb-ki') => ICONS[k] ? `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${ICONS[k]}</svg>` : '';

  // Loose doodles for decoration.
  const DOODLE = {
    squiggle: '<svg class="sb-kd sb-kd-sq" viewBox="0 0 120 30" aria-hidden="true"><path d="M3 18c10-14 20 14 30 0s20 14 30 0 20 14 30 0 14 8 24 0"/></svg>',
    swirl: '<svg class="sb-kd sb-kd-sw" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 30c0-4 6-4 6 0 0 8-12 8-12 0 0-12 18-12 18 0 0 16-24 16-24 0"/></svg>',
    burst: '<svg class="sb-kd sb-kd-bu" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 6v12M30 42v12M6 30h12M42 30h12M13 13l8 8M39 39l8 8M13 47l8-8M39 21l8-8"/></svg>',
    arrow: '<svg class="sb-kd sb-kd-ar" viewBox="0 0 120 80" aria-hidden="true"><path d="M6 10c30-6 70 4 84 46"/><path d="M76 50l14 8 6-16"/></svg>',
  };

  function blocks(h) {
    const { esc, img, btn } = h;
    const tel = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
    // *word* in a title gets the hand-drawn underline.
    const hl = (t) => esc(t).replace(/\*([^*]+)\*([.,!?]?)/g, '<span class="sb-khl">$1$2<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C50 4 130 4 196 11"/></svg></span>');
    const kh = (c, center) => `<div class="sb-kh${center ? ' sb-kh-c' : ''}">${c.kicker ? `<p class="sb-kk">${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${hl(c.title)}</h2>${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}</div>`;
    const ksec = (id, cls, inner) => `<section id="${id}" class="sb-section sb-k ${cls}"><div class="sb-wrap">${inner}</div></section>`;
    const links = (ls) => (ls || []).map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('');
    const dots = (n) => `<span class="sb-klv" aria-label="Level ${n} of 3">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;

    return {
      'k-nav': (c) => `<header id="top-nav" class="sb-knav"><div class="sb-wrap"><div class="sb-kn"><a class="sb-kn-brand" data-sb-role="brand" href="#top"><span class="sb-kn-mark">${icon(c.mark || 'spark')}</span>${esc(c.brand)}</a><nav class="sb-kn-links">${links(c.links)}</nav>${btn(c.cta)}<details class="sb-kn-menu"><summary aria-label="Menu"><span></span></summary><nav class="sb-kn-panel">${links(c.links)}${btn(c.cta)}</nav></details></div></div></header>`,

      'k-hero-arch': (c, P) => `<section id="top" class="sb-section sb-k sb-kha"><div class="sb-wrap"><div class="sb-kha-text">${c.kicker ? `<p class="sb-kchip"><i></i>${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.chips ? `<ul class="sb-kpills">${c.chips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div><div class="sb-kha-art"><div class="sb-kha-arch">${img(P[c.photo], c.alt)}</div>${c.seal ? `<div class="sb-kseal"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2l7 9 11-4 3 11 11 1-2 11 10 6-6 9 6 9-10 6 2 11-11 1-3 11-11-4-7 9-7-9-11 4-3-11-11-1 2-11-10-6 6-9-6-9 10-6-2-11 11-1 3-11 11 4z"/></svg><p><b>${esc(c.seal.big)}</b><span>${esc(c.seal.small)}</span></p></div>` : ''}${c.float ? `<div class="sb-kfloat">${icon(c.float.icon || 'clock')}<p><span>${esc(c.float.k)}</span><b>${esc(c.float.v)}</b></p></div>` : ''}${DOODLE.squiggle}${DOODLE.burst}</div></div></section>`,

      'k-hero-stage': (c, P) => `<section id="top" class="sb-k sb-kst"><div class="sb-kst-bg">${img(P[c.photo], c.alt)}</div><div class="sb-wrap sb-kst-in"><div class="sb-kst-text">${c.kicker ? `<p class="sb-kchip sb-kchip-light"><i></i>${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div>${c.next ? `<aside class="sb-kticket"><p class="sb-kt-top">${esc(c.next.label)}</p><p class="sb-kt-big">${esc(c.next.day)}</p><p class="sb-kt-time">${esc(c.next.time)}</p><p class="sb-kt-place">${icon('pin', 'sb-ki sb-ki-s')}${esc(c.next.place)}</p></aside>` : ''}</div></section>`,

      'k-hero-frame': (c, P) => `<section id="top" class="sb-section sb-k sb-khf"><div class="sb-wrap"><div class="sb-khf-text">${c.kicker ? `<p class="sb-kchip"><i></i>${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-khf-art"><figure class="sb-kframe sb-kframe-a"><span class="sb-ktape"></span>${img(P[c.photos[0]], c.alt)}</figure><figure class="sb-kframe sb-kframe-b"><span class="sb-ktape"></span>${img(P[c.photos[1]], c.alt2 || c.alt)}</figure>${c.note ? `<p class="sb-khf-note">${esc(c.note)}</p>${DOODLE.arrow}` : ''}${icon(c.icon || 'spark', 'sb-ki sb-khf-ic')}</div></div></section>`,

      'k-ribbons': (c) => { const row = (w) => w.map((x) => `<span>${esc(x)}</span><i aria-hidden="true">✺</i>`).join(''); const half = (w) => `<p>${row(w).repeat(6)}</p>`; return `<div class="sb-kribbons" aria-label="${esc(c.words.join(', '))}"><div class="sb-krb sb-krb-a" aria-hidden="true"><div>${half(c.words)}${half(c.words)}</div></div><div class="sb-krb sb-krb-b" aria-hidden="true"><div>${half(c.words2 || c.words)}${half(c.words2 || c.words)}</div></div></div>`; },

      'k-styles': (c) => ksec(c.id || 'classes', 'sb-kstyles', `${kh(c)}<div class="sb-ks">${c.items.map((i) => `<article class="sb-ks-card"><div class="sb-ks-art">${icon(i.icon)}</div><h3 class="sb-h3">${esc(i.name)}</h3><p>${esc(i.text)}</p><p class="sb-ks-meta">${i.level ? dots(i.level) : ''}<span>${esc(i.meta || '')}</span></p></article>`).join('')}</div>`),

      'k-timetable': (c) => ksec(c.id || 'timetable', 'sb-ktt', `${kh(c)}<div class="sb-ktt-grid" style="--days:${c.days.length}">${c.days.map((d) => `<div class="sb-ktt-day"><p class="sb-ktt-d">${esc(d.day)}</p><div class="sb-ktt-list">${d.classes.length ? d.classes.map((k) => `<div class="sb-ktt-c sb-lv${k.level || 1}"><b>${esc(k.time)}</b><span>${esc(k.name)}</span>${k.note ? `<small>${esc(k.note)}</small>` : ''}</div>`).join('') : '<p class="sb-ktt-rest">Rest day</p>'}</div></div>`).join('')}</div>${c.legend ? `<ul class="sb-ktt-legend">${c.legend.map((l, i) => `<li><i class="sb-lv${i + 1}"></i>${esc(l)}</li>`).join('')}</ul>` : ''}`),

      'k-passes': (c) => ksec(c.id || 'prices', 'sb-kpasses', `${kh(c, true)}<div class="sb-kp">${c.items.map((p) => `<article class="sb-kp-t${p.featured ? ' sb-kp-f' : ''}">${p.featured ? `<p class="sb-kp-flag">${esc(p.featured)}</p>` : ''}<div class="sb-kp-top"><h3 class="sb-h3">${esc(p.name)}</h3><p class="sb-kp-price">${esc(p.price)}<small>${esc(p.per || '')}</small></p></div><div class="sb-kp-cut" aria-hidden="true"></div><ul>${p.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>${btn(p.cta || { label: 'Choose' })}</article>`).join('')}</div>${c.note ? `<p class="sb-note sb-kh-c">${esc(c.note)}</p>` : ''}`),

      'k-teacher': (c, P) => ksec(c.id || 'about', 'sb-kteach', `<div class="sb-kte-art"><div class="sb-kte-photo">${img(P[c.photo], c.alt)}</div>${c.tag ? `<p class="sb-kte-tag">${esc(c.tag)}</p>${DOODLE.arrow}` : ''}${DOODLE.swirl}</div><div class="sb-kte-text">${c.kicker ? `<p class="sb-kk">${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${hl(c.title)}</h2>${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${c.facts ? `<dl class="sb-kte-facts">${c.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}${c.sign ? `<p class="sb-kte-sign">${esc(c.sign)}</p>` : ''}</div>`),

      'k-path': (c) => ksec(c.id || 'path', 'sb-kpath', `${kh(c, true)}<div class="sb-kpa" style="--n:${c.steps.length}"><svg class="sb-kpa-line" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 C 120 0, 220 120, 340 60 S 560 0, 670 60 S 880 120, 1000 60"/></svg>${c.steps.map((s, k) => `<div class="sb-kpa-s"><span class="sb-kpa-n">${s.icon ? icon(s.icon) : k + 1}</span>${s.when ? `<p class="sb-kpa-w">${esc(s.when)}</p>` : ''}<h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>`),

      'k-wall': (c, P) => ksec(c.id || 'gallery', 'sb-kwall', `${kh(c, true)}<div class="sb-kw">${c.photos.map((p) => `<figure><span class="sb-ktape"></span>${img(P[p.photo], p.alt)}<figcaption>${esc(p.cap)}</figcaption></figure>`).join('')}</div>`),

      'k-bring': (c) => ksec(c.id || 'bring', 'sb-kbring', `${kh(c, true)}<ul class="sb-kb">${c.items.map((i) => `<li><span class="sb-kb-ic">${icon(i.icon)}</span><h3 class="sb-h3">${esc(i.name)}</h3><p>${esc(i.text)}</p></li>`).join('')}</ul>`),

      'k-make': (c) => ksec(c.id || 'make', 'sb-kmake', `${kh(c)}<div class="sb-km">${c.items.map((i) => `<article class="sb-km-c"><div class="sb-km-art">${icon(i.icon)}${i.time ? `<span class="sb-km-time">${esc(i.time)}</span>` : ''}</div><div class="sb-km-body"><h3 class="sb-h3">${esc(i.name)}</h3><p>${esc(i.text)}</p>${i.take ? `<p class="sb-km-take">${icon('spark', 'sb-ki sb-ki-s')}${esc(i.take)}</p>` : ''}${i.price ? `<p class="sb-km-price">${esc(i.price)}</p>` : ''}</div></article>`).join('')}</div>`),

      'k-voices': (c) => ksec(c.id || 'reviews', 'sb-kvoices', `${kh(c, true)}<div class="sb-kv">${c.items.map((r) => `<figure><blockquote>${esc(r.text)}</blockquote><figcaption><span class="sb-kv-av" aria-hidden="true">${esc((r.by || '?').trim()[0])}</span>${esc(r.by)}</figcaption></figure>`).join('')}</div>${c.note ? `<p class="sb-note sb-kh-c">${esc(c.note)}</p>` : ''}`),

      'k-faq': (c) => ksec(c.id || 'faq', 'sb-kfaq', `<aside class="sb-kf-side">${icon(c.icon || 'heart')}${kh(c)}${c.aside ? `<p>${esc(c.aside)}</p>` : ''}${c.cta ? `<div class="sb-row">${btn(c.cta)}</div>` : ''}</aside><div class="sb-kf-list">${c.items.map((q, k) => `<details${k === 0 ? ' open' : ''}><summary><span class="sb-kf-n">${String(k + 1).padStart(2, '0')}</span><span class="sb-kf-q">${esc(q.q)}</span><span class="sb-kf-x" aria-hidden="true"></span></summary><p>${esc(q.a)}</p></details>`).join('')}</div>`),

      'k-join': (c) => `<section id="contact" class="sb-section sb-k sb-kjoin"><div class="sb-wrap"><div class="sb-kj"><div class="sb-kj-stub"><p class="sb-kj-big">${esc(c.stub.big)}</p><p class="sb-kj-small">${esc(c.stub.small)}</p>${icon(c.icon || 'ticket')}</div><div class="sb-kj-main">${c.kicker ? `<p class="sb-kk">${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}<dl class="sb-kj-info">${c.info.map((r) => `<div><dt>${esc(r.k)}</dt><dd>${r.href ? `<a href="${esc(r.href)}">${esc(r.v)}</a>` : esc(r.v)}</dd></div>`).join('')}</dl><div class="sb-row">${btn(c.cta)}${c.phone ? btn({ label: 'Call ' + c.phone, href: tel(c.phone) }, true) : btn(c.cta2, true)}</div></div></div></div></section>`,

      'k-footer': (c) => `<footer class="sb-kfoot"><svg class="sb-kfoot-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60V30C120 0 240 0 360 24s240 36 360 12 240-36 360-18 240 30 360 12V60z"/></svg><div class="sb-kfoot-in"><div class="sb-wrap"><div class="sb-kfoot-top"><div><p class="sb-kfoot-brand" data-sb-role="brand">${esc(c.brand)}</p><p class="sb-kfoot-text">${esc(c.text)}</p></div><nav class="sb-kfoot-links">${links(c.links)}</nav></div><p class="sb-kfoot-word" aria-hidden="true" style="--n:${Math.max(8, String(c.word || c.brand).length)}">${esc(c.word || c.brand)}</p><p class="sb-kfoot-small">${esc(c.small)}</p></div></div></footer>`,
    };
  }

  const css = `
/* ── Class and studio family (sb-k) ── */
:where(.sb-k) .sb-ki{width:100%;height:100%;overflow:visible}
.sb-ki .f{fill:var(--accent)}
.sb-ki .l{fill:color-mix(in srgb,var(--accent) 16%,var(--surface))}
.sb-ki .s{fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.sb-ki-s{width:18px!important;height:18px!important;flex:none}
.sb-kd{position:absolute;fill:none;stroke:var(--accent-text,var(--accent));stroke-width:3;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.sb-kk{margin:0 0 14px;font-size:.82rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-kh{margin-bottom:clamp(32px,5cqi,56px);max-width:760px}
.sb-kh-c{text-align:center;margin-left:auto;margin-right:auto}
.sb-kh-c .sb-intro{margin-left:auto;margin-right:auto}
.sb-khl{position:relative;display:inline-block;white-space:nowrap;z-index:0}
.sb-khl svg{position:absolute;left:-2%;bottom:-.08em;width:104%;height:.32em;z-index:-1;overflow:visible}
.sb-khl path{fill:none;stroke:var(--accent);stroke-width:9;stroke-linecap:round;opacity:.9}
.sb-kchip{display:inline-flex;align-items:center;gap:10px;margin:0 0 22px;padding:7px 14px 7px 10px;border-radius:999px;background:color-mix(in srgb,var(--accent) 14%,var(--surface));font-size:.9rem;font-weight:600}
.sb-kchip i{width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 30%,transparent)}
.sb-kchip-light{background:rgba(255,255,255,.14);color:#fff;backdrop-filter:blur(6px)}
.sb-kpills{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:26px 0 0}
.sb-kpills li{padding:6px 12px;border:1.5px dashed color-mix(in srgb,var(--ink) 28%,transparent);border-radius:999px;font-size:.88rem;color:var(--muted)}
.sb-ktape{position:absolute;z-index:2;top:-12px;left:50%;width:84px;height:24px;transform:translateX(-50%) rotate(-3deg);background:color-mix(in srgb,var(--accent) 45%,transparent);opacity:.85;mix-blend-mode:multiply}

/* Nav: a floating rounded bar */
.sb-knav{position:relative;z-index:6;padding:14px 0 0}
.sb-page:has(>.sb-knav+.sb-kst){position:relative}
.sb-knav:has(+ .sb-kst){position:absolute;top:0;left:0;right:0}
.sb-kn{display:flex;align-items:center;gap:22px;min-height:64px;padding:8px 8px 8px 18px;border-radius:calc(var(--rb) + 8px);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);box-shadow:0 10px 30px -18px color-mix(in srgb,var(--ink) 40%,transparent)}
.sb-kn-brand{display:inline-flex;align-items:center;gap:10px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.15rem;letter-spacing:-.01em;white-space:nowrap;text-decoration:none}
.sb-kn-mark{display:grid;place-items:center;width:36px;height:36px;padding:6px;border-radius:50%;background:color-mix(in srgb,var(--accent) 20%,var(--surface))}
.sb-kn-links{display:flex;gap:4px;margin-left:auto;font-size:.95rem}
.sb-kn-links a{padding:8px 12px;border-radius:999px;text-decoration:none;color:color-mix(in srgb,var(--ink) 80%,var(--surface));white-space:nowrap;transition:background .15s,color .15s}
.sb-kn-links a:hover{background:color-mix(in srgb,var(--accent) 12%,transparent);color:var(--ink)}
.sb-kn>.sb-btn{min-height:46px}
.sb-kn-menu{display:none;position:relative}
.sb-kn-menu summary{list-style:none;cursor:pointer;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--ink)}
.sb-kn-menu summary::-webkit-details-marker{display:none}
.sb-kn-menu summary span,.sb-kn-menu summary span::before,.sb-kn-menu summary span::after{display:block;width:18px;height:2px;background:var(--bg);border-radius:2px;position:relative;transition:transform .2s}
.sb-kn-menu summary span::before,.sb-kn-menu summary span::after{content:"";position:absolute;left:0}
.sb-kn-menu summary span::before{top:-6px}.sb-kn-menu summary span::after{top:6px}
.sb-kn-menu[open] summary span{background:transparent}
.sb-kn-menu[open] summary span::before{transform:translateY(6px) rotate(45deg)}
.sb-kn-menu[open] summary span::after{transform:translateY(-6px) rotate(-45deg)}
.sb-kn-panel{position:absolute;right:0;top:calc(100% + 10px);width:min(300px,86cqi);display:flex;flex-direction:column;gap:2px;padding:12px;border-radius:calc(var(--rc) + 4px);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 12%,transparent);box-shadow:0 24px 50px -20px color-mix(in srgb,var(--ink) 50%,transparent)}
.sb-kn-panel a:not(.sb-btn){padding:12px 14px;border-radius:12px;text-decoration:none;font-weight:600}
.sb-kn-panel a:not(.sb-btn):hover{background:color-mix(in srgb,var(--accent) 12%,transparent)}
.sb-kn-panel .sb-btn{margin-top:8px;justify-content:center}
@container (max-width:900px){.sb-kn-links{display:none}.sb-kn>.sb-btn{margin-left:auto}.sb-kn-menu{display:block}}
@container (max-width:440px){.sb-kn>.sb-btn{display:none}.sb-kn-menu{margin-left:auto}}

/* Hero: arch photo, seal sticker, drawn marks */
.sb-kha{padding-top:clamp(40px,6cqi,80px)}
.sb-kha .sb-wrap{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:clamp(36px,6cqi,90px);align-items:center}
.sb-kha .sb-h1{max-width:13ch}
.sb-kha-art{position:relative;padding:20px 20px 30px}
.sb-kha-arch{aspect-ratio:4/5;border-radius:999px 999px var(--rc) var(--rc);overflow:hidden;box-shadow:0 30px 60px -30px color-mix(in srgb,var(--ink) 60%,transparent);border:6px solid var(--surface)}
.sb-kseal{position:absolute;left:-14px;top:12%;width:clamp(110px,14cqi,150px);aspect-ratio:1;display:grid;place-items:center;transform:rotate(-12deg);animation:sbKwob 6s ease-in-out infinite}
.sb-kseal svg{position:absolute;inset:0;width:100%;height:100%;fill:var(--accent);filter:drop-shadow(0 10px 16px color-mix(in srgb,var(--ink) 25%,transparent))}
.sb-kseal p{position:relative;margin:0;text-align:center;color:var(--accent-ink);line-height:1.05;padding:0 12%}
.sb-kseal b{display:block;font-family:var(--fh),serif;font-size:clamp(1.2rem,2.4cqi,1.6rem)}
.sb-kseal span{display:block;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-top:4px}
.sb-kfloat{position:absolute;right:-6px;bottom:4%;display:flex;align-items:center;gap:12px;padding:12px 18px 12px 12px;border-radius:calc(var(--rc) + 4px);background:var(--surface);box-shadow:0 20px 40px -20px color-mix(in srgb,var(--ink) 55%,transparent);border:1px solid color-mix(in srgb,var(--ink) 8%,transparent)}
.sb-kfloat svg{width:42px;height:42px;flex:none}
.sb-kfloat p{margin:0;line-height:1.2}
.sb-kfloat span{display:block;font-size:.78rem;color:var(--muted)}
.sb-kfloat b{font-size:1rem}
.sb-kha .sb-kd-sq{width:120px;right:4%;top:0;transform:rotate(-8deg)}
.sb-kha .sb-kd-bu{width:56px;left:6%;bottom:2%}
@keyframes sbKwob{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(-4deg) translateY(-6px)}}
@container (max-width:800px){.sb-kha .sb-wrap{grid-template-columns:1fr}.sb-kha-art{max-width:440px;margin:0 auto;width:100%}.sb-kseal{left:0}}

/* Hero: stage photo with ticket */
.sb-kst{position:relative;min-height:clamp(560px,64cqi,780px);display:flex;align-items:flex-end;color:#fff;overflow:hidden;isolation:isolate}
.sb-kst-bg{position:absolute;inset:0;z-index:-1}
.sb-kst-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25) 0%,rgba(0,0,0,.1) 35%,rgba(0,0,0,.82) 100%),linear-gradient(90deg,color-mix(in srgb,var(--accent) 40%,transparent),transparent 60%);mix-blend-mode:normal}
.sb-kst-in{position:relative;width:100%;display:flex;align-items:flex-end;justify-content:space-between;gap:40px;padding-top:120px;padding-bottom:clamp(40px,6cqi,72px)}
.sb-kst .sb-h1{color:#fff;max-width:12ch;text-shadow:0 4px 30px rgba(0,0,0,.3)}
.sb-kst .sb-lead{color:rgba(255,255,255,.86)}
.sb-kst .sb-ghost{color:#fff!important;border-color:rgba(255,255,255,.8)}
.sb-kst .sb-khl path{stroke:var(--accent)}
[data-sb-palette="0"] .sb-kst .sb-khl path{stroke:currentColor;opacity:.6}
[data-sb-style="colorblock"] :is(.sb-k,.sb-knav,.sb-kfoot){--surface:var(--surface-tint,#EFEFEF)}
.sb-kticket{position:relative;flex:none;width:250px;padding:20px 22px 20px 30px;border-radius:var(--rc);background:var(--surface);color:var(--ink);box-shadow:0 30px 60px -20px rgba(0,0,0,.6);transform:rotate(2deg)}
.sb-kticket::before{content:"";position:absolute;left:12px;top:14px;bottom:14px;border-left:2px dashed color-mix(in srgb,var(--ink) 25%,transparent)}
.sb-kticket p{margin:0}
.sb-kt-top{font-size:.75rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-kt-big{font-family:var(--fh),serif;font-weight:var(--hw);font-size:2rem;line-height:1.1;margin-top:6px!important;text-transform:var(--tt)}
.sb-kt-time{font-size:1.05rem;font-weight:600}
.sb-kt-place{display:flex;gap:6px;align-items:center;margin-top:10px!important;font-size:.88rem;color:var(--muted)}
@container (max-width:760px){.sb-kst-in{flex-direction:column;align-items:flex-start}.sb-kticket{transform:none}}

/* Hero: taped photo frames on dotted paper */
.sb-khf{background-image:radial-gradient(color-mix(in srgb,var(--ink) 12%,transparent) 1.2px,transparent 1.4px);background-size:22px 22px}
.sb-khf .sb-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(36px,6cqi,90px);align-items:center}
.sb-khf .sb-h1{max-width:12ch}
.sb-khf-art{position:relative;min-height:clamp(380px,42cqi,520px)}
.sb-kframe{position:absolute;margin:0;padding:12px;background:var(--surface);box-shadow:0 26px 50px -24px color-mix(in srgb,var(--ink) 60%,transparent);border-radius:4px}
.sb-kframe img{border-radius:2px}
.sb-kframe-a{left:0;top:4%;width:64%;aspect-ratio:4/5;transform:rotate(-5deg)}
.sb-kframe-b{right:0;bottom:2%;width:56%;aspect-ratio:1;transform:rotate(4deg)}
.sb-khf-note{position:absolute;right:2%;top:2%;max-width:15ch;margin:0;font-family:var(--fh),serif;font-size:1.15rem;line-height:1.2;transform:rotate(4deg);text-align:right}
.sb-khf .sb-kd-ar{width:90px;right:16%;top:13%;transform:scaleX(-1) rotate(-20deg)}
.sb-khf-ic{position:absolute;left:52%;top:-2%;width:64px!important;height:64px!important;transform:rotate(12deg)}
@container (max-width:800px){.sb-khf .sb-wrap{grid-template-columns:1fr}.sb-khf-art{min-height:clamp(320px,90cqi,440px)}.sb-khf-ic{left:34%;top:-4%;width:48px!important;height:48px!important}}

/* Two crossing ribbons */
.sb-kribbons{position:relative;height:150px;overflow:hidden;margin:-10px 0}
.sb-krb{position:absolute;left:-5%;right:-5%;top:50%;overflow:hidden;white-space:nowrap;padding:14px 0;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);font-size:clamp(1.1rem,2.4cqi,1.6rem)}
/* Two equal halves (words x6 each, wider than any screen), each ending in one gap, so -50% lands exactly on the start of the second half. */
.sb-krb>div{display:inline-flex;align-items:center;animation:sbKrb 204s linear infinite}
.sb-krb>div>p{display:inline-flex;align-items:center;gap:24px;padding-right:24px;margin:0}
.sb-krb span{white-space:nowrap}
.sb-krb i{font-style:normal;opacity:.7}
.sb-krb-a{background:var(--accent);color:var(--accent-ink);transform:translateY(-50%) rotate(-3deg);z-index:2}
.sb-krb-b{background:var(--inv-bg);color:var(--inv-ink);transform:translateY(-50%) rotate(2.5deg)}
.sb-krb-b>div{animation-direction:reverse}
@keyframes sbKrb{to{transform:translateX(-50%)}}

/* Class types: illustrated cards */
.sb-ks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:18px}
.sb-ks-card{position:relative;padding:26px 24px 22px;border-radius:calc(var(--rc) + 6px);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 9%,transparent);transition:transform .25s,box-shadow .25s}
.sb-ks-card:hover{transform:translateY(-6px) rotate(-.6deg);box-shadow:0 24px 40px -26px color-mix(in srgb,var(--ink) 55%,transparent)}
.sb-ks-art{width:84px;height:84px;padding:14px;margin-bottom:18px;border-radius:28% 72% 63% 37% / 39% 41% 59% 61%;background:color-mix(in srgb,var(--accent) 18%,var(--bg))}
.sb-ks-card:nth-child(2n) .sb-ks-art{border-radius:63% 37% 30% 70% / 50% 45% 55% 50%}
.sb-ks-card p{margin:8px 0 0;color:var(--muted)}
.sb-ks-meta{display:flex;align-items:center;gap:10px;margin-top:18px!important;padding-top:14px;border-top:1px dashed color-mix(in srgb,var(--ink) 18%,transparent);font-size:.88rem}
.sb-klv{display:inline-flex;gap:4px}
.sb-klv i{width:9px;height:9px;border-radius:50%;border:1.5px solid var(--accent-text,var(--accent))}
.sb-klv i.on{background:var(--accent)}

/* Weekly timetable */
.sb-ktt-grid{display:grid;grid-template-columns:repeat(var(--days),minmax(0,1fr));gap:10px}
.sb-ktt-day{border-radius:var(--rc);background:color-mix(in srgb,var(--ink) 4%,var(--bg));padding:10px;min-height:220px}
.sb-ktt-d{margin:4px 4px 12px;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);font-size:1rem}
.sb-ktt-list{display:flex;flex-direction:column;gap:8px}
.sb-ktt-c{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:calc(var(--rc) * .7 + 2px);font-size:.92rem;line-height:1.3;transition:transform .15s}
.sb-ktt-c:hover{transform:scale(1.03)}
.sb-ktt-c b{font-size:.8rem;letter-spacing:.04em}
.sb-ktt-c small{font-size:.76rem;opacity:.8}
.sb-lv1{background:color-mix(in srgb,var(--accent) 16%,var(--surface));color:var(--ink)}
.sb-lv2{background:color-mix(in srgb,var(--accent) 42%,var(--surface));color:var(--ink)}
.sb-lv3{background:var(--inv-bg);color:var(--inv-ink);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--ink) 22%,transparent)}
.sb-ktt-rest{margin:4px;font-size:.85rem;color:var(--muted);font-style:italic}
.sb-ktt-legend{display:flex;flex-wrap:wrap;gap:18px;list-style:none;padding:0;margin:22px 0 0;font-size:.9rem;color:var(--muted)}
.sb-ktt-legend li{display:flex;align-items:center;gap:8px}
.sb-ktt-legend i{width:14px;height:14px;border-radius:4px}
@container (max-width:860px){.sb-ktt-grid{grid-template-columns:1fr}.sb-ktt-day{display:grid;grid-template-columns:88px 1fr;gap:10px;min-height:0;align-items:start}.sb-ktt-d{margin:10px 4px}}

/* Prices as tickets */
.sb-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:22px;align-items:stretch}
.sb-kp-t{position:relative;display:flex;flex-direction:column;padding:28px 26px 26px;border-radius:calc(var(--rc) + 4px);background:var(--surface);border:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-kp-f{background:var(--inv-bg);color:var(--inv-ink);border-color:transparent;transform:translateY(-10px)}
.sb-kp-flag{position:absolute;top:-14px;left:26px;margin:0;padding:4px 12px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.sb-kp-top{display:flex;flex-direction:column;gap:6px}
.sb-kp-price{margin:0;font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(2.2rem,4cqi,2.8rem);line-height:1}
.sb-kp-price small{font-family:var(--fb),sans-serif;font-size:.9rem;font-weight:500;margin-left:6px;opacity:.7}
.sb-kp-cut{position:relative;margin:22px -26px;border-top:2px dashed color-mix(in srgb,currentColor 22%,transparent)}
.sb-kp-cut::before,.sb-kp-cut::after{content:"";position:absolute;top:-13px;width:24px;height:24px;border-radius:50%;background:var(--bg)}
.sb-kp-cut::before{left:-13px}.sb-kp-cut::after{right:-13px}
.sb-kp-t ul{list-style:none;padding:0;margin:0 0 24px;display:flex;flex-direction:column;gap:10px;flex:1}
.sb-kp-t li{position:relative;padding-left:26px;font-size:.96rem}
.sb-kp-t li::before{content:"";position:absolute;left:0;top:.35em;width:14px;height:14px;border-radius:50%;background:color-mix(in srgb,var(--accent) 30%,transparent);box-shadow:inset 0 0 0 4px var(--accent)}
.sb-kp-t .sb-btn{justify-content:center}
.sb-kp-f .sb-btn{background:var(--accent);color:var(--accent-ink)!important}
@container (max-width:760px){.sb-kp-f{transform:none}}

/* Teacher: arch portrait with a handwritten tag */
.sb-kteach .sb-wrap{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(36px,7cqi,100px);align-items:center}
.sb-kte-art{position:relative;padding:0 0 40px}
.sb-kte-photo{aspect-ratio:4/5;border-radius:var(--rc) var(--rc) 999px 999px;overflow:hidden;background:color-mix(in srgb,var(--accent) 20%,var(--surface))}
.sb-kte-tag{position:absolute;right:-4%;bottom:0;margin:0;padding:8px 16px;background:var(--accent);color:var(--accent-ink);font-family:var(--fh),serif;font-size:1.1rem;transform:rotate(-4deg);border-radius:6px}
.sb-kteach .sb-kd-ar{width:80px;right:14%;bottom:30px;transform:rotate(160deg)}
.sb-kteach .sb-kd-sw{width:54px;left:-12px;top:-14px}
.sb-kte-text>p:not(.sb-kk):not(.sb-kte-sign){color:var(--muted);font-size:1.06rem;margin:16px 0 0;max-width:58ch}
.sb-kte-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:28px 0 0}
.sb-kte-facts div{padding:14px 16px;border-radius:var(--rc);border:1.5px dashed color-mix(in srgb,var(--ink) 20%,transparent)}
.sb-kte-facts dt{font-size:.75rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-kte-facts dd{margin:4px 0 0;font-weight:600}
.sb-kte-sign{margin:24px 0 0;font-family:var(--fh),serif;font-size:1.3rem;font-style:italic}
@container (max-width:800px){.sb-kteach .sb-wrap{grid-template-columns:1fr}.sb-kte-art{max-width:400px;width:100%}}

/* Learning path: a drawn wavy line with stops */
.sb-kpa{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(16px,3cqi,36px);padding-top:10px}
.sb-kpa-line{position:absolute;left:5%;right:5%;top:0;width:90%;height:120px;fill:none;stroke:var(--accent-text,var(--accent));stroke-width:3;stroke-dasharray:2 12;stroke-linecap:round;vector-effect:non-scaling-stroke}
.sb-kpa-s{position:relative;text-align:center;padding:0 6px}
.sb-kpa-s:nth-child(odd){margin-top:60px}
.sb-kpa-n{display:grid;place-items:center;width:84px;height:84px;margin:0 auto 18px;padding:16px;border-radius:50%;background:var(--surface);border:3px solid var(--accent);font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.8rem;box-shadow:0 0 0 8px var(--bg)}
.sb-kpa-w{margin:0 0 6px;font-size:.78rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-kpa-s>p:last-child{margin:8px 0 0;color:var(--muted);font-size:.96rem}
@container (max-width:800px){.sb-kpa{grid-template-columns:1fr;padding-left:6px}.sb-kpa-line{display:none}.sb-kpa-s,.sb-kpa-s:nth-child(odd){margin:0;text-align:left;display:grid;grid-template-columns:72px 1fr;column-gap:18px;padding:0 0 26px}.sb-kpa-s::before{content:"";position:absolute;left:35px;top:72px;bottom:0;border-left:3px dotted var(--accent)}.sb-kpa-s:last-child::before{display:none}.sb-kpa-n{grid-row:span 3;width:72px;height:72px;margin:0}.sb-kpa-s>*:not(.sb-kpa-n){grid-column:2}}

/* Polaroid wall */
.sb-kw{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:clamp(24px,4cqi,48px);padding:20px clamp(0px,2cqi,30px)}
.sb-kw figure{position:relative;margin:0;padding:12px 12px 0;background:#fff;color:#222;box-shadow:0 22px 40px -22px rgba(0,0,0,.55);transform:rotate(-3deg);transition:transform .3s}
.sb-kw figure:nth-child(2n){transform:rotate(2.5deg) translateY(18px)}
.sb-kw figure:nth-child(3n){transform:rotate(-1deg) translateY(-8px)}
.sb-kw figure:hover{transform:rotate(0) scale(1.03);z-index:2}
.sb-kw img{height:auto;aspect-ratio:1}
.sb-kw figcaption{color:#222;padding:14px 4px 18px;text-align:center;font-family:var(--fh),serif;font-size:1.05rem;text-transform:none;letter-spacing:0}

/* What to bring: sticker icons */
.sb-kb{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:26px;list-style:none;padding:0;margin:0}
.sb-kb li{text-align:center}
.sb-kb-ic{display:grid;place-items:center;width:110px;height:110px;margin:0 auto 16px;padding:22px;border-radius:50%;background:var(--surface);outline:2px dashed color-mix(in srgb,var(--accent) 70%,transparent);outline-offset:-8px;transition:transform .3s}
.sb-kb li:hover .sb-kb-ic{transform:rotate(-8deg) scale(1.05)}
.sb-kb p{margin:6px auto 0;color:var(--muted);font-size:.95rem;max-width:26ch}

/* What you'll make: project cards */
.sb-km{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:20px}
.sb-km-c{display:flex;flex-direction:column;border-radius:calc(var(--rc) + 6px);overflow:hidden;background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 9%,transparent)}
.sb-km-art{position:relative;display:grid;place-items:center;height:190px;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--accent) 26%,var(--bg)),color-mix(in srgb,var(--accent) 8%,var(--bg)))}
.sb-km-art>svg{width:108px;height:108px;transition:transform .35s}
.sb-km-c:hover .sb-km-art>svg{transform:rotate(-8deg) scale(1.08)}
.sb-km-time{position:absolute;right:14px;top:14px;padding:5px 11px;border-radius:999px;background:var(--surface);font-size:.8rem;font-weight:700}
.sb-km-body{padding:22px 24px 24px;display:flex;flex-direction:column;flex:1}
.sb-km-body>p{margin:8px 0 0;color:var(--muted)}
.sb-km-take{display:flex;gap:8px;align-items:flex-start;margin-top:16px!important;padding-top:14px;border-top:1px dashed color-mix(in srgb,var(--ink) 18%,transparent);color:var(--ink)!important;font-size:.92rem;font-weight:600}
.sb-km-price{margin-top:auto!important;padding-top:14px;font-family:var(--fh),serif;font-size:1.5rem;color:var(--ink)!important}

/* Voices: speech bubbles */
.sb-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:22px;align-items:start}
.sb-kv figure{margin:0}
.sb-kv figure:nth-child(2){margin-top:36px}
.sb-kv blockquote{position:relative;margin:0 0 22px;padding:24px 24px;border-radius:calc(var(--rc) + 10px);background:var(--surface);border:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent);font-size:1.02rem;line-height:1.55}
.sb-kv blockquote::after{content:"";position:absolute;left:34px;bottom:-11px;width:20px;height:20px;background:var(--surface);border-right:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent);border-bottom:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent);transform:rotate(45deg)}
.sb-kv figure:nth-child(2) blockquote{background:var(--accent);color:var(--accent-ink);border-color:transparent}
.sb-kv figure:nth-child(2) blockquote::after{background:var(--accent);border-color:transparent}
.sb-kv figcaption{display:flex;align-items:center;gap:10px;padding-left:20px;font-size:.92rem;color:var(--muted)}
.sb-kv-av{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--inv-bg);color:var(--inv-ink);font-weight:700}

/* FAQ with a side card */
.sb-kfaq .sb-wrap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(32px,6cqi,80px);align-items:start}
.sb-kf-side{position:sticky;top:24px;padding:28px;border-radius:calc(var(--rc) + 8px);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}
.sb-kf-side>svg{width:64px;height:64px;margin-bottom:12px;transform:rotate(-8deg)}
.sb-kf-side .sb-kh{margin-bottom:0}
.sb-kf-side>p{color:var(--muted);margin:14px 0 0}
.sb-kf-list details{border-bottom:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-kf-list summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:44px 1fr 30px;align-items:center;gap:8px;padding:22px 0;font-weight:600;font-size:1.08rem}
.sb-kf-list summary::-webkit-details-marker{display:none}
.sb-kf-n{font-family:var(--fh),sans-serif;color:var(--accent-text,var(--accent));font-size:.95rem}
.sb-kf-x{position:relative;width:30px;height:30px;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--ink) 25%,transparent);transition:transform .25s,background .25s}
.sb-kf-x::before,.sb-kf-x::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:2px;background:currentColor;transform:translate(-50%,-50%)}
.sb-kf-x::after{transform:translate(-50%,-50%) rotate(90deg)}
.sb-kf-list details[open] .sb-kf-x{transform:rotate(45deg);background:var(--accent);color:var(--accent-ink);border-color:transparent}
.sb-kf-list details p{margin:0 0 22px 52px;color:var(--muted);max-width:60ch}
@container (max-width:800px){.sb-kfaq .sb-wrap{grid-template-columns:1fr}.sb-kf-side{position:static}.sb-kf-list details p{margin-left:0}}

/* Join: a big ticket */
.sb-kj{display:grid;grid-template-columns:minmax(0,.42fr) minmax(0,1fr);border-radius:calc(var(--rc) + 10px);overflow:hidden;background:var(--surface);box-shadow:0 40px 80px -40px color-mix(in srgb,var(--ink) 60%,transparent);border:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-kj-stub{position:relative;display:flex;flex-direction:column;justify-content:center;padding:40px 36px;background:var(--accent);color:var(--accent-ink);overflow:hidden}
.sb-kj-stub::after{content:"";position:absolute;right:0;top:0;bottom:0;border-right:3px dashed color-mix(in srgb,var(--accent-ink) 40%,transparent)}
.sb-kj-big{margin:0;font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(2.2rem,5cqi,3.6rem);line-height:.95;text-transform:var(--tt)}
.sb-kj-small{margin:12px 0 0;font-weight:600;opacity:.85}
.sb-kj-stub>svg{position:absolute;right:-18px;bottom:-18px;width:130px;height:130px;opacity:.35;transform:rotate(-16deg)}
.sb-kj-stub>svg .f{fill:var(--accent-ink)}.sb-kj-stub>svg .l{fill:transparent}.sb-kj-stub>svg .s{stroke:var(--accent-ink)}
.sb-kj-main{position:relative;padding:clamp(28px,5cqi,56px)}
.sb-kj-main .sb-lead{color:color-mix(in srgb,var(--ink) 78%,var(--surface))}
.sb-kj-main::before,.sb-kj-main::after{content:"";position:absolute;left:-15px;width:30px;height:30px;border-radius:50%;background:var(--bg)}
.sb-kj-main::before{top:-15px}.sb-kj-main::after{bottom:-15px}
.sb-kj-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px 24px;margin:26px 0 0}
.sb-kj-info dt{font-size:.75rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-kj-info dd{margin:3px 0 0;font-weight:600}
.sb-kj-info a{text-decoration:none}
@container (max-width:760px){.sb-kj{grid-template-columns:1fr}.sb-kj-stub::after{left:0;right:0;top:auto;bottom:0;border-right:0;border-bottom:3px dashed color-mix(in srgb,var(--accent-ink) 40%,transparent)}.sb-kj-main::before,.sb-kj-main::after{display:none}}

/* Footer with a wave and a giant word */
.sb-kfoot{position:relative;margin-top:clamp(20px,4cqi,40px);color:var(--inv-ink)}
.sb-kfoot-wave{display:block;width:100%;height:clamp(30px,4cqi,60px);fill:var(--inv-bg)}
.sb-kfoot-in{background:var(--inv-bg);padding:clamp(30px,5cqi,60px) 0 28px;overflow:hidden}
.sb-kfoot-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:24px}
.sb-kfoot-brand{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.4rem;color:var(--inv-ink)}
.sb-kfoot-text{margin:8px 0 0;opacity:.75;max-width:40ch}
.sb-kfoot-links{display:flex;flex-wrap:wrap;gap:8px 22px}
.sb-kfoot-links a{text-decoration:none;opacity:.85}
.sb-kfoot-links a:hover{opacity:1;text-decoration:underline;text-underline-offset:4px}
.sb-kfoot-word{margin:clamp(24px,4cqi,40px) 0 0;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);font-size:min(clamp(3.4rem,13cqi,11rem),calc(140cqi / var(--n,8)));line-height:.85;letter-spacing:-.03em;white-space:nowrap;color:transparent;-webkit-text-stroke:1.5px color-mix(in srgb,var(--inv-ink) 45%,transparent)}
.sb-kfoot-small{margin:18px 0 0;font-size:.85rem;opacity:.65}

@media (prefers-reduced-motion:reduce){.sb-kseal,.sb-krb>div{animation:none}.sb-ks-card,.sb-kw figure,.sb-kb-ic,.sb-km-art>svg,.sb-ktt-c{transition:none}}
`;

  const api = { blocks, css, ICONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SBST_CLASSES = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
