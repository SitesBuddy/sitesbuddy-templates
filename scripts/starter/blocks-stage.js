/* SitesBuddy Starter Templates: music and creator designs (Robert 2026-12-18:
   "use different pattern and design, not just the one from current templates").
   A new family of sections for bands, DJs, singers, music schools, podcasts
   and link-in-bio pages: gig-poster and record-sleeve heroes, an on-air
   player, tour dates, record sleeves, tracklists, episodes, cassette price
   cards, a night timeline, a press kit panel and an equalizer footer.
   Same rules as blocks.js: plain HTML, every colour, font and shape from the
   CSS variables, so the look switch keeps working. Class names start with sb-m,
   block names with m-. Drawn icons share the .sb-ki classes of the class family. */
(function (root) {
  'use strict';

  const S = 'class="s"';
  // 64x64 drawn icons in the class family style (f = accent, l = light, s = outline).
  const ICONS = {
    drums: `<ellipse class="l" cx="32" cy="40" rx="20" ry="8"/><path class="f" d="M12 40v10c0 4 9 8 20 8s20-4 20-8V40c0 4-9 8-20 8s-20-4-20-8z"/><path ${S} d="M12 40a20 8 0 1 0 40 0 20 8 0 1 0-40 0M12 40v10c0 4 9 8 20 8s20-4 20-8V40M22 30L10 10M42 30L54 10"/>`,
    keys: `<rect class="l" x="6" y="18" width="52" height="30" rx="4"/><path class="f" d="M15 18h5v18h-5zM28 18h5v18h-5zM41 18h5v18h-5z"/><path ${S} d="M6 22a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4zM17 36v12M30 36v12M43 36v12M15 18v18h5V18M28 18v18h5V18M41 18v18h5V18"/>`,
    headphones: `<path class="f" d="M10 36h10v18H14a4 4 0 0 1-4-4zM54 36H44v18h6a4 4 0 0 0 4-4z"/><path ${S} d="M10 40v-6a22 22 0 0 1 44 0v6M10 36h10v18H14a4 4 0 0 1-4-4zM54 36H44v18h6a4 4 0 0 0 4-4z"/>`,
    bass: `<path class="f" d="M24 34c-6-2-13 1-14 8-2 8 4 14 11 14s11-5 11-9c4-2 6-6 3-10-2-3-7-4-11-3z"/><path ${S} d="M24 34c-6-2-13 1-14 8-2 8 4 14 11 14s11-5 11-9c4-2 6-6 3-10-2-3-7-4-11-3zM27 42l26-32M50 6l7 7M17 46h8"/>`,
    play: `<circle class="l" cx="32" cy="32" r="24"/><path class="f" d="M27 21l17 11-17 11z"/><path ${S} d="M32 8a24 24 0 1 1 0 48 24 24 0 1 1 0-48M27 21l17 11-17 11z"/>`,
    link: `<path class="l" d="M10 26h20v12H10z"/><path ${S} d="M26 22h-8a10 10 0 0 0 0 20h8M38 22h8a10 10 0 0 1 0 20h-8M22 32h20"/><circle class="f" cx="50" cy="14" r="6"/>`,
    mail: `<rect class="l" x="8" y="16" width="48" height="34" rx="5"/><path class="f" d="M8 21l24 16 24-16v-1a4 4 0 0 0-4-4H12a4 4 0 0 0-4 4z"/><path ${S} d="M8 21a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5zM8 21l24 16 24-16"/>`,
    calendar: `<rect class="l" x="8" y="14" width="48" height="40" rx="5"/><path class="f" d="M8 19a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v7H8z"/><path ${S} d="M8 19a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5zM8 26h48M20 8v10M44 8v10M18 36h6M30 36h6M42 36h6M18 45h6M30 45h6"/>`,
    bag: `<path class="l" d="M12 22h40l-3 32H15z"/><path class="f" d="M12 22h40v8H12z"/><path ${S} d="M12 22h40l-3 32H15zM24 22v-4a8 8 0 0 1 16 0v4"/>`,
    wave: `<path class="f" d="M8 28h6v8H8zM18 20h6v24h-6zM28 12h6v40h-6zM38 22h6v20h-6zM48 26h6v12h-6z"/><path ${S} d="M8 28h6v8H8zM18 20h6v24h-6zM28 12h6v40h-6zM38 22h6v20h-6zM48 26h6v12h-6z"/>`,
  };

  // Same deterministic "random" bar heights everywhere (equalizers, waveforms).
  const bars = (n, seed = 7) => { const out = []; let x = seed; for (let i = 0; i < n; i++) { x = (x * 9301 + 49297) % 233280; out.push(22 + Math.round((x / 233280) * 78)); } return out; };

  function blocks(h) {
    const { esc, img, btn } = h;
    const C = root.SBST_CLASSES || require('./blocks-classes.js');
    const ALL = { ...C.ICONS, ...ICONS };
    const icon = (k, cls = 'sb-ki') => ALL[k] ? `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${ALL[k]}</svg>` : '';
    const tel = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
    // *word* in a title gets the drawn underline (same mark as the class family).
    const hl = (t) => esc(t).replace(/\*([^*]+)\*([.,!?]?)/g, '<span class="sb-khl">$1$2<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14C50 4 130 4 196 11"/></svg></span>');
    const mh = (c, center) => `<div class="sb-mh${center ? ' sb-mh-c' : ''}">${c.kicker ? `<p class="sb-mk"><i></i>${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${hl(c.title)}</h2>${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}</div>`;
    const msec = (id, cls, inner) => `<section id="${id}" class="sb-section sb-m ${cls}"><div class="sb-wrap">${inner}</div></section>`;
    const links = (ls) => (ls || []).map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('');
    const eq = (n, cls = 'sb-meq') => `<span class="${cls}" aria-hidden="true">${bars(n, n * 3 + 1).map((v, i) => `<i style="--h:${v}%;--d:${(i % 5) * 0.13}s"></i>`).join('')}</span>`;
    // Listening platforms: a pill without its own link goes to the platform's home page.
    // Outside links open in a new tab, because a Sites embed cannot show Spotify and co. inside itself.
    const PLAT = { 'spotify': 'https://open.spotify.com/', 'apple music': 'https://music.apple.com/', 'apple podcasts': 'https://podcasts.apple.com/', 'youtube': 'https://www.youtube.com/', 'youtube music': 'https://music.youtube.com/', 'bandcamp': 'https://bandcamp.com/', 'soundcloud': 'https://soundcloud.com/', 'mixcloud': 'https://www.mixcloud.com/', 'tidal': 'https://tidal.com/', 'deezer': 'https://www.deezer.com/' };
    const platHref = (p) => (p && p.href) || PLAT[String((p && p.label) || p || '').toLowerCase()] || '';
    const out = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
    const firstPlat = (ps) => (ps || []).map(platHref).find(Boolean) || '';
    const pills = (ps) => ps && ps.length ? `<ul class="sb-mplat">${ps.map((p) => { const h = platHref(p); return h ? `<li><a href="${esc(h)}"${out(h)}>${esc(p.label || p)}</a></li>` : `<li><span>${esc(p.label || p)}</span></li>`; }).join('')}</ul>` : '';
    // Record sleeve: a photo, or drawn cover art in the page colours.
    const sleeve = (r, P) => r.photo ? img(P[r.photo], r.alt || r.name) : `<div class="sb-mart sb-mart-${esc(r.art || 'rings')}" aria-hidden="true"><b>${esc(r.cover || r.name)}</b></div>`;

    return {
      'm-nav': (c) => `<header id="top-nav" class="sb-mnav"><div class="sb-wrap"><div class="sb-mbar"><a class="sb-mbar-brand" href="#top">${eq(4, 'sb-meq sb-mbar-eq')}<span>${esc(c.brand)}</span></a><nav class="sb-mbar-links">${links(c.links)}</nav>${c.cta ? `<a class="sb-mbar-cta" href="${esc(c.cta.href || '#contact')}"><i aria-hidden="true"></i>${esc(c.cta.label)}</a>` : ''}<details class="sb-mbar-menu"><summary aria-label="Menu"><span></span></summary><nav class="sb-mbar-panel">${links(c.links)}${btn(c.cta)}</nav></details></div></div></header>`,

      // Gig poster: full photo, dark wash, huge title, next show strip.
      'm-hero-poster': (c, P) => `<section id="top" class="sb-m sb-mhp"><div class="sb-mhp-bg">${img(P[c.photo], c.alt)}</div><div class="sb-wrap sb-mhp-in"><div class="sb-mhp-text">${c.kicker ? `<p class="sb-mhp-k">${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div>${c.next ? `<a class="sb-mhp-next" href="${esc(c.next.href || '#tour')}"><span class="sb-mhp-nl">${esc(c.next.label || 'Next show')}</span><span class="sb-mhp-nd">${esc(c.next.date)}</span><span class="sb-mhp-nv">${esc(c.next.place)}</span><span class="sb-mhp-ng">${esc(c.next.go || 'Tickets')} →</span></a>` : ''}</div></section>`,

      // Record sleeve with a vinyl sliding out, plus a now-playing bar.
      'm-hero-cover': (c, P) => `<section id="top" class="sb-section sb-m sb-mhc"><div class="sb-wrap"><div class="sb-mhc-art"><div class="sb-mhc-disc" aria-hidden="true"><i></i></div><div class="sb-mhc-sleeve">${img(P[c.photo], c.alt)}</div>${c.sticker ? `<p class="sb-mhc-sticker">${esc(c.sticker)}</p>` : ''}</div><div class="sb-mhc-text">${c.kicker ? `<p class="sb-mk"><i></i>${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.playing ? (() => { const h = c.playing.href || firstPlat(c.platforms) || 'https://soundcloud.com/'; return `<a class="sb-mnow" href="${esc(h)}"${out(h)} aria-label="Play ${esc(c.playing.title)}"><span class="sb-mnow-play" aria-hidden="true"></span><p><small>${esc(c.playing.label || 'Now playing')}</small><b>${esc(c.playing.title)}</b></p>${eq(14)}<span class="sb-mnow-t">${esc(c.playing.time || '')}</span></a>`; })() : ''}${pills(c.platforms)}</div></div></section>`,

      // Podcast: on-air lamp + an episode player card.
      'm-hero-onair': (c, P) => `<section id="top" class="sb-section sb-m sb-mho"><div class="sb-wrap"><div class="sb-mho-text"><p class="sb-mho-lamp"><i></i>${esc(c.lamp || 'On air')}</p><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${pills(c.platforms)}</div><div class="sb-mho-card"><div class="sb-mho-cover">${img(P[c.photo], c.alt)}<span class="sb-mho-ep">${esc(c.episode.no)}</span></div><p class="sb-mho-label">${esc(c.episode.label || 'Latest episode')}</p><h2 class="sb-h3">${esc(c.episode.title)}</h2><p class="sb-mho-guest">${esc(c.episode.guest || '')}</p><div class="sb-mho-wave" aria-hidden="true">${bars(46, 11).map((v, i) => `<i class="${i < 13 ? 'on' : ''}" style="--h:${v}%"></i>`).join('')}</div><div class="sb-mho-ctrl"><span>${esc(c.episode.at || '0:00')}</span><a class="sb-mho-btn" href="${esc(c.episode.href || firstPlat(c.platforms) || '#episodes')}"${out(c.episode.href || firstPlat(c.platforms) || '')} aria-label="Play the latest episode"><i></i></a><span>${esc(c.episode.length || '')}</span></div></div></div></section>`,

      // Music school: headline over a drawn keyboard, round photos on top.
      'm-hero-keys': (c, P) => `<section id="top" class="sb-section sb-m sb-mhk"><div class="sb-wrap"><div class="sb-mhk-text">${c.kicker ? `<p class="sb-mk sb-mk-c"><i></i>${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-mhk-stage"><div class="sb-mhk-photos">${c.photos.map((p, k) => `<figure class="sb-mhk-p sb-mhk-p${k}">${img(P[p.photo], p.alt)}<figcaption>${icon(p.icon || 'note', 'sb-ki sb-ki-s')}${esc(p.cap)}</figcaption></figure>`).join('')}</div><div class="sb-mhk-keys" aria-hidden="true">${Array.from({ length: 21 }, (_, i) => `<i class="${[3, 7, 8, 14, 17].includes(i) ? 'on' : ''}"></i>`).join('')}${[1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16, 18, 19, 20].map((i) => `<b style="--i:${i}"></b>`).join('')}</div><span class="sb-mhk-n sb-mhk-n1" aria-hidden="true">${icon('note')}</span><span class="sb-mhk-n sb-mhk-n2" aria-hidden="true">${icon('star')}</span></div></div></section>`,

      // Link in bio: avatar, name, short bio, socials, big link buttons.
      'm-links': (c, P) => `<section id="top" class="sb-section sb-m sb-mlinks"><div class="sb-wrap"><div class="sb-ml"><div class="sb-ml-av"><span class="sb-ml-ring" aria-hidden="true"></span>${img(P[c.photo], c.alt)}</div><h1 class="sb-h1 sb-ml-name">${hl(c.name)}</h1><p class="sb-ml-role">${esc(c.role)}</p><p class="sb-ml-bio">${esc(c.bio)}</p>${c.socials ? `<ul class="sb-ml-soc">${c.socials.map((s) => `<li><a href="${esc(s.href || '#')}">${esc(s.label)}</a></li>`).join('')}</ul>` : ''}<ul class="sb-ml-list">${c.items.map((l, k) => `<li><a class="sb-ml-a${l.featured ? ' sb-ml-f' : ''}" href="${esc(l.href || '#')}"><span class="sb-ml-ic">${icon(l.icon || 'link')}</span><span class="sb-ml-t"><b>${esc(l.label)}</b>${l.sub ? `<small>${esc(l.sub)}</small>` : ''}</span><span class="sb-ml-go" aria-hidden="true">→</span></a></li>`).join('')}</ul></div></div></section>`,

      // One featured piece of work, news or release.
      'm-feature': (c, P) => msec(c.id || 'latest', 'sb-mfeat', `<article class="sb-mf"><div class="sb-mf-photo">${img(P[c.photo], c.alt)}${c.tag ? `<span class="sb-mf-tag">${esc(c.tag)}</span>` : ''}</div><div class="sb-mf-text">${c.kicker ? `<p class="sb-mk"><i></i>${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${hl(c.title)}</h2>${(c.paras || []).map((p) => `<p>${esc(p)}</p>`).join('')}<div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div></article>`),

      // Small shop: a few products with price and a buy link.
      'm-picks': (c, P) => msec(c.id || 'shop', 'sb-mpicks', `${mh(c, true)}<div class="sb-mp">${c.items.map((i) => `<a class="sb-mp-c" href="${esc(i.href || '#')}"><div class="sb-mp-ph">${i.photo ? img(P[i.photo], i.alt) : `<div class="sb-mart sb-mart-${esc(i.art || 'sun')}" aria-hidden="true"><b>${esc(i.cover || '')}</b></div>`}</div><p class="sb-mp-n">${esc(i.name)}</p><p class="sb-mp-m"><span>${esc(i.meta || '')}</span><b>${esc(i.price)}</b></p></a>`).join('')}</div>${c.note ? `<p class="sb-note sb-mh-c">${esc(c.note)}</p>` : ''}`),

      // Record sleeves (releases, albums, mixes).
      'm-releases': (c, P) => msec(c.id || 'music', 'sb-mrel', `${mh(c)}<div class="sb-mr">${c.items.map((r) => `<article class="sb-mr-c"><div class="sb-mr-sleeve"><span class="sb-mr-disc" aria-hidden="true"></span><div class="sb-mr-cover">${sleeve(r, P)}</div></div><p class="sb-mr-type">${esc(r.type)}${r.year ? ` · ${esc(r.year)}` : ''}</p><h3 class="sb-h3">${esc(r.name)}</h3>${r.text ? `<p class="sb-mr-text">${esc(r.text)}</p>` : ''}<a class="sb-mr-go" href="${esc(r.href || '#')}">${esc(r.go || 'Listen')} →</a></article>`).join('')}</div>`),

      // Tour and show dates.
      'm-tour': (c) => msec(c.id || 'tour', 'sb-mtour', `${mh(c)}<ol class="sb-mt">${c.items.map((t) => `<li class="sb-mt-r${t.status === 'Sold out' ? ' sb-mt-out' : ''}"><p class="sb-mt-d"><b>${esc(t.day)}</b><span>${esc(t.month)}</span><small>${esc(t.wd || '')}</small></p><div class="sb-mt-w"><h3 class="sb-h3">${esc(t.city)}</h3><p>${esc(t.venue)}</p></div>${t.status ? `<p class="sb-mt-s">${esc(t.status)}</p>` : '<span></span>'}${t.status === 'Sold out' ? '<span class="sb-mt-none">Sold out</span>' : `<a class="sb-btn" href="${esc(t.href || '#')}">${esc(t.go || 'Tickets')}</a>`}</li>`).join('')}</ol>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}`),

      // Numbered tracklist or mixes.
      'm-tracks': (c) => msec(c.id || 'mixes', 'sb-mtracks', `<div class="sb-mtr-side">${mh(c)}${c.cta ? `<div class="sb-row">${btn(c.cta)}</div>` : ''}</div><ol class="sb-mtr">${c.items.map((t, k) => `<li><a href="${esc(t.href || c.href || 'https://www.mixcloud.com/')}"${out(t.href || c.href || 'https://www.mixcloud.com/')} aria-label="Play ${esc(t.name)}"><span class="sb-mtr-n">${String(k + 1).padStart(2, '0')}</span><span class="sb-mtr-t"><b>${esc(t.name)}</b><small>${esc(t.sub || '')}</small></span>${eq(5, 'sb-meq sb-mtr-eq')}<span class="sb-mtr-l">${esc(t.length || '')}</span></a></li>`).join('')}</ol>`),

      // Podcast episodes.
      'm-episodes': (c) => msec(c.id || 'episodes', 'sb-meps', `${mh(c)}<div class="sb-me">${c.items.map((e, k) => `<article class="sb-me-c${k === 0 ? ' sb-me-f' : ''}"><p class="sb-me-no" aria-hidden="true">${esc(e.no)}</p><div class="sb-me-body"><p class="sb-me-meta">${esc(e.meta || '')}</p><h3 class="sb-h3">${esc(e.title)}</h3><p>${esc(e.text)}</p></div><a class="sb-me-play" href="${esc(e.href || c.href || 'https://open.spotify.com/')}"${out(e.href || c.href || 'https://open.spotify.com/')} aria-label="Play ${esc(e.title)}"><i></i></a></article>`).join('')}</div>${c.cta ? `<div class="sb-row">${btn(c.cta, true)}</div>` : ''}`),

      // Video: framed photo with a big play button (link to the video).
      'm-video': (c, P) => msec(c.id || 'video', 'sb-mvideo', `${mh(c, true)}<a class="sb-mv" href="${esc(c.href || 'https://www.youtube.com/')}"${out(c.href || 'https://www.youtube.com/')}><span class="sb-mv-ph">${img(P[c.photo], c.alt)}</span><span class="sb-mv-btn" aria-hidden="true"><i></i></span><span class="sb-mv-cap">${esc(c.caption)}</span></a>`),

      // About as liner notes: photo + text + credits with dotted leaders.
      'm-about': (c, P) => msec(c.id || 'about', 'sb-mabout', `<div class="sb-ma-photo">${img(P[c.photo], c.alt)}${c.sticker ? `<p class="sb-ma-sticker">${esc(c.sticker)}</p>` : ''}</div><div class="sb-ma-text">${c.kicker ? `<p class="sb-mk"><i></i>${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${hl(c.title)}</h2>${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${c.credits ? `<dl class="sb-ma-cr">${c.credits.map((r) => `<div><dt>${esc(r.k)}</dt><dd>${esc(r.v)}</dd></div>`).join('')}</dl>` : ''}${c.sign ? `<p class="sb-ma-sign">${esc(c.sign)}</p>` : ''}</div>`),

      // People: band members, teachers, hosts (drawn instruments, no photos).
      'm-members': (c) => msec(c.id || 'team', 'sb-mmem', `${mh(c, true)}<div class="sb-mm">${c.items.map((m) => `<article class="sb-mm-c"><span class="sb-mm-ic">${icon(m.icon || 'mic')}</span><h3 class="sb-h3">${esc(m.name)}</h3><p class="sb-mm-role">${esc(m.role)}</p><p>${esc(m.text)}</p></article>`).join('')}</div>`),

      // Lessons or services as instrument cards.
      'm-lessons': (c) => msec(c.id || 'lessons', 'sb-mles', `${mh(c)}<div class="sb-mlz">${c.items.map((l) => `<article class="sb-mlz-c"><div class="sb-mlz-top"><span class="sb-mlz-ic">${icon(l.icon || 'note')}</span><p class="sb-mlz-age">${esc(l.who || '')}</p></div><h3 class="sb-h3">${esc(l.name)}</h3><p>${esc(l.text)}</p><p class="sb-mlz-foot"><span>${esc(l.meta || '')}</span><b>${esc(l.price || '')}</b></p></article>`).join('')}</div>`),

      // Prices as cassette tapes.
      'm-rates': (c) => msec(c.id || 'prices', 'sb-mrates', `${mh(c, true)}<div class="sb-mc">${c.items.map((p) => `<article class="sb-mc-t${p.featured ? ' sb-mc-f' : ''}"><div class="sb-mc-label"><h3 class="sb-h3">${esc(p.name)}</h3>${p.featured ? `<span>${esc(p.featured)}</span>` : ''}</div><div class="sb-mc-win" aria-hidden="true"><i></i><b></b><i></i></div><p class="sb-mc-price">${esc(p.price)}<small>${esc(p.per || '')}</small></p><ul>${p.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>${btn(p.cta || { label: 'Choose' }, !p.featured)}</article>`).join('')}</div>${c.note ? `<p class="sb-note sb-mh-c">${esc(c.note)}</p>` : ''}`),

      // The night or the term as bars on a timeline.
      'm-night': (c) => msec(c.id || 'night', 'sb-mnight', `${mh(c, true)}<ol class="sb-mng" style="--n:${c.items.length}">${c.items.map((s) => `<li style="--lv:${s.level || 3}"><span class="sb-mng-bar" aria-hidden="true"></span><p class="sb-mng-time">${esc(s.time)}</p><h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

      // Where to listen.
      'm-listen': (c) => `<section id="${esc(c.id || 'listen')}" class="sb-m sb-mlisten"><div class="sb-wrap"><div class="sb-mli"><p class="sb-mli-t">${icon(c.icon || 'headphones', 'sb-ki sb-mli-ic')}${esc(c.title)}</p><ul>${c.items.map((p) => `<li><a href="${esc(p.href || '#')}">${esc(p.label)}</a></li>`).join('')}</ul></div></div></section>`,

      // Booking and press kit on a dark panel.
      'm-booking': (c) => msec(c.id || 'booking', 'sb-mbook', `<div class="sb-mb"><div class="sb-mb-main">${c.kicker ? `<p class="sb-mk"><i></i>${esc(c.kicker)}</p>` : ''}<h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p class="sb-mb-lead">${esc(c.lead)}</p>` : ''}<ul class="sb-mb-list">${c.items.map((i) => `<li><b>${esc(i.name)}</b><span>${esc(i.text)}</span></li>`).join('')}</ul></div><aside class="sb-mb-kit">${icon(c.icon || 'vinyl')}<p class="sb-mb-kt">${esc(c.kit.title)}</p><p>${esc(c.kit.text)}</p>${btn(c.kit.cta)}<dl>${c.kit.rows.map((r) => `<div><dt>${esc(r.k)}</dt><dd>${r.href ? `<a href="${esc(r.href)}">${esc(r.v)}</a>` : esc(r.v)}</dd></div>`).join('')}</dl></aside></div>`),

      // Mailing list call.
      'm-subscribe': (c) => msec(c.id || 'list', 'sb-msub', `<div class="sb-ms">${icon(c.icon || 'mail', 'sb-ki sb-ms-ic')}<div><h2 class="sb-h2">${hl(c.title)}</h2><p>${esc(c.lead)}</p></div><div class="sb-ms-go">${btn(c.cta)}${c.note ? `<small>${esc(c.note)}</small>` : ''}</div></div>`),

      // FAQ: centred list, play arrow turns when open.
      'm-faq': (c) => msec(c.id || 'faq', 'sb-mfaq', `${mh(c, true)}<div class="sb-mq">${c.items.map((q, k) => `<details${k === 0 ? ' open' : ''}><summary><span class="sb-mq-i" aria-hidden="true"></span><span class="sb-mq-q">${esc(q.q)}</span><span class="sb-mq-n">${String(k + 1).padStart(2, '0')}</span></summary><p>${esc(q.a)}</p></details>`).join('')}</div>`),

      // Closing call with a half record rising from the bottom.
      'm-contact': (c) => `<section id="contact" class="sb-section sb-m sb-mcon"><div class="sb-wrap"><div class="sb-mco">${c.kicker ? `<p class="sb-mk sb-mk-c"><i></i>${esc(c.kicker)}</p>` : ''}<h2 class="sb-mco-h">${hl(c.title)}</h2>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}<div class="sb-row">${btn(c.cta)}${c.phone ? btn({ label: 'Call ' + c.phone, href: tel(c.phone) }, true) : btn(c.cta2, true)}</div><dl class="sb-mco-info">${c.info.map((r) => `<div><dt>${esc(r.k)}</dt><dd>${r.href ? `<a href="${esc(r.href)}">${esc(r.v)}</a>` : esc(r.v)}</dd></div>`).join('')}</dl></div></div><div class="sb-mco-disc" aria-hidden="true"><i></i></div></section>`,

      // Footer with an equalizer skyline.
      'm-footer': (c) => `<footer class="sb-mfoot${c.edge === 'plain' ? ' sb-mfoot-plain' : ''}">${c.edge === 'plain' ? '' : `<div class="sb-mfoot-eq" aria-hidden="true">${bars(64, 5).map((v, i) => `<i style="--h:${v}%;--d:${(i % 7) * 0.11}s"></i>`).join('')}</div>`}<div class="sb-wrap"><div class="sb-mfoot-top"><div><p class="sb-mfoot-brand">${esc(c.brand)}</p><p class="sb-mfoot-text">${esc(c.text)}</p></div><nav class="sb-mfoot-links">${links(c.links)}</nav></div>${c.socials ? `<ul class="sb-mfoot-soc">${c.socials.map((s) => `<li><a href="${esc(s.href || '#')}">${esc(s.label)}</a></li>`).join('')}</ul>` : ''}<p class="sb-mfoot-small">${esc(c.small)}</p></div></footer>`,
    };
  }

  const css = `
/* ── Music and creator family (sb-m) ── */
[data-sb-style="colorblock"] :is(.sb-m,.sb-mnav){--surface:var(--surface-tint,#EFEFEF)}
.sb-mk{display:inline-flex;align-items:center;gap:10px;margin:0 0 16px;font-size:.8rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-mk i{width:22px;height:2px;background:currentColor}
.sb-mk-c{justify-content:center}
.sb-mh{margin-bottom:clamp(30px,5cqi,52px);max-width:760px}
.sb-mh-c{text-align:center;margin-left:auto;margin-right:auto}
.sb-mh-c .sb-intro{margin-left:auto;margin-right:auto}
.sb-meq{display:inline-flex;align-items:flex-end;gap:3px;height:22px}
.sb-meq i{display:block;width:4px;height:var(--h);border-radius:2px;background:var(--accent);transform-origin:bottom;animation:sbMeq 1.1s ease-in-out var(--d) infinite alternate}
@keyframes sbMeq{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.sb-mplat{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:26px 0 0}
.sb-mplat :is(a,span){display:inline-block;padding:7px 14px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--ink) 22%,transparent);font-size:.88rem;font-weight:600;text-decoration:none;transition:background .15s,border-color .15s}
.sb-mplat a:hover{border-color:var(--ink);background:color-mix(in srgb,var(--ink) 6%,transparent)}

/* Drawn record covers (no photo needed) */
.sb-mart{position:relative;width:100%;height:100%;display:grid;place-items:end start;padding:8%;overflow:hidden;background:var(--inv-bg);color:var(--inv-ink)}
.sb-mart b{position:relative;z-index:1;padding:.3em .45em;background:var(--inv-bg);border-radius:4px;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);font-size:clamp(1.1rem,3.2cqi,1.7rem);line-height:1;letter-spacing:-.02em;max-width:90%}
.sb-mart::before{content:"";position:absolute;inset:0}
.sb-mart-rings::before{background:repeating-radial-gradient(circle at 70% 30%,var(--accent) 0 9px,transparent 9px 22px);opacity:.85}
.sb-mart-stripes::before{background:repeating-linear-gradient(-35deg,var(--accent) 0 14px,transparent 14px 34px);opacity:.8}
.sb-mart-sun::before{background:radial-gradient(circle at 50% 42%,var(--accent) 0 28%,transparent 28.5%),linear-gradient(transparent 62%,color-mix(in srgb,var(--accent) 45%,transparent) 62% 66%,transparent 66% 72%,color-mix(in srgb,var(--accent) 45%,transparent) 72% 75%,transparent 75%)}
.sb-mart-grid::before{background:radial-gradient(circle,var(--accent) 0 4px,transparent 4.5px) 0 0/26px 26px;opacity:.9}
.sb-mart-half::before{background:linear-gradient(120deg,var(--accent) 0 48%,transparent 48%)}
.sb-mart-half b,.sb-mart-sun b{color:var(--inv-ink)}

/* Nav */
.sb-mnav{position:relative;z-index:6;background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-page:has(>.sb-mnav+.sb-mhp){position:relative}
.sb-mnav:has(+ .sb-mhp){position:absolute;top:0;left:0;right:0;background:transparent;border-bottom-color:rgba(255,255,255,.18);color:#fff}
.sb-mbar{display:flex;align-items:center;gap:26px;min-height:78px}
.sb-mbar-brand{display:inline-flex;align-items:center;gap:12px;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:uppercase;letter-spacing:.06em;font-size:1rem;text-decoration:none;white-space:nowrap}
.sb-mbar-eq{height:18px}
.sb-mbar-eq i{width:3px}
.sb-mbar-links{display:flex;gap:6px;margin-left:auto;font-size:.82rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase}
.sb-mbar-links a{position:relative;padding:8px 10px;text-decoration:none;white-space:nowrap;opacity:.8;transition:opacity .15s}
.sb-mbar-links a:hover{opacity:1}
.sb-mbar-links a+a::before{content:"/";position:absolute;left:-6px;opacity:.35}
.sb-mbar-cta{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 18px;border:1.5px solid currentColor;border-radius:var(--rb);font-size:.9rem;font-weight:700;text-decoration:none;white-space:nowrap;transition:background .15s,color .15s}
.sb-mbar-cta i{width:0;height:0;border-left:8px solid var(--accent);border-top:5px solid transparent;border-bottom:5px solid transparent}
.sb-mbar-cta:hover{background:var(--ink);color:var(--bg)}
.sb-mnav:has(+ .sb-mhp) .sb-mbar-cta:hover{background:#fff;color:#111}
.sb-mbar-menu{display:none;position:relative;margin-left:auto}
.sb-mbar-menu summary{list-style:none;cursor:pointer;display:grid;place-items:center;width:46px;height:46px;border:1.5px solid currentColor;border-radius:var(--rb)}
.sb-mbar-menu summary::-webkit-details-marker{display:none}
.sb-mbar-menu summary span,.sb-mbar-menu summary span::before,.sb-mbar-menu summary span::after{display:block;width:18px;height:2px;background:currentColor;border-radius:2px;position:relative;transition:transform .2s}
.sb-mbar-menu summary span::before,.sb-mbar-menu summary span::after{content:"";position:absolute;left:0}
.sb-mbar-menu summary span::before{top:-6px}.sb-mbar-menu summary span::after{top:6px}
.sb-mbar-menu[open] summary span{background:transparent}
.sb-mbar-menu[open] summary span::before{transform:translateY(6px) rotate(45deg)}
.sb-mbar-menu[open] summary span::after{transform:translateY(-6px) rotate(-45deg)}
.sb-mbar-panel{position:absolute;right:0;top:calc(100% + 10px);display:grid;gap:4px;min-width:230px;padding:12px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 20px 40px -16px rgba(0,0,0,.4)}
.sb-mbar-panel a:not(.sb-btn){padding:10px 12px;text-decoration:none;font-weight:600;border-radius:8px}
.sb-mbar-panel a:not(.sb-btn):hover{background:color-mix(in srgb,var(--ink) 7%,transparent)}
.sb-mbar-panel .sb-btn{justify-content:center;margin-top:6px}
@container (max-width:900px){.sb-mbar-links,.sb-mbar-cta{display:none}.sb-mbar-menu{display:block}}
@container (max-width:560px){.sb-mbar-brand{font-size:.88rem;letter-spacing:.03em}}

/* Hero: gig poster */
.sb-mhp{position:relative;display:flex;align-items:flex-end;min-height:clamp(600px,92cqi,880px);color:#fff;overflow:hidden;isolation:isolate}
.sb-mhp-bg{position:absolute;inset:0;z-index:-1}
.sb-mhp-bg img{filter:grayscale(.35) contrast(1.05)}
.sb-mhp-bg::before{content:"";position:absolute;inset:0;z-index:1;background:var(--accent);mix-blend-mode:multiply;opacity:.38}
.sb-mhp-bg::after{content:"";position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,rgba(0,0,0,.55) 0,rgba(0,0,0,.15) 30%,rgba(0,0,0,.35) 55%,rgba(0,0,0,.86) 100%)}
.sb-mhp-in{width:100%;padding-top:150px;padding-bottom:clamp(28px,4cqi,44px)}
.sb-mhp-k{display:inline-block;margin:0 0 18px;padding:6px 12px;background:var(--accent);color:var(--accent-ink);font-size:.8rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.sb-mhp .sb-h1{font-size:clamp(3rem,1rem + 9cqi,calc(var(--hs) * 1.35));line-height:.92;max-width:13ch;color:#fff}
.sb-mhp .sb-lead{color:rgba(255,255,255,.86);max-width:50ch}
.sb-mhp .sb-ghost{color:#fff!important;border-color:rgba(255,255,255,.7)}
.sb-mhp .sb-khl path{stroke:var(--accent)}
[data-sb-palette="0"] .sb-mhp .sb-khl path{stroke:currentColor;opacity:.6}
.sb-mhp-next{display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:10px 28px;margin-top:clamp(40px,7cqi,80px);padding:18px 0 0;border-top:1px solid rgba(255,255,255,.3);color:#fff;text-decoration:none}
.sb-mhp-nl{font-size:.75rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.75}
.sb-mhp-nd{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.3rem}
.sb-mhp-nv{opacity:.85}
.sb-mhp-ng{font-weight:700}
.sb-mhp-next:hover .sb-mhp-ng{text-decoration:underline;text-underline-offset:4px}
@container (max-width:700px){.sb-mhp-next{grid-template-columns:1fr auto}.sb-mhp-nl{grid-column:1/-1}.sb-mhp-nv{grid-column:1}.sb-mhp-ng{grid-row:2/4;grid-column:2}}

/* Hero: record sleeve */
.sb-mhc .sb-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,7cqi,96px);align-items:center}
.sb-mhc-art{position:relative;margin-right:18%}
.sb-mhc-sleeve{position:relative;z-index:1;aspect-ratio:1;overflow:hidden;border-radius:calc(var(--ri) / 3);box-shadow:0 30px 60px -30px rgba(0,0,0,.55)}
.sb-mhc-disc{position:absolute;top:4%;bottom:4%;right:-22%;aspect-ratio:1;border-radius:50%;background:repeating-radial-gradient(circle,#161616 0 2px,#262626 2px 4px);box-shadow:inset 0 0 0 6px #111;display:grid;place-items:center;animation:sbMspin 9s linear infinite}
.sb-mhc-disc i{width:34%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#111 0 6%,var(--accent) 7%)}
@keyframes sbMspin{to{transform:rotate(360deg)}}
.sb-mhc-sticker{position:absolute;z-index:2;left:-14px;bottom:22px;margin:0;padding:8px 14px;background:var(--accent);color:var(--accent-ink);font-weight:800;font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;transform:rotate(-4deg)}
.sb-mhc .sb-h1{max-width:14ch}
.sb-mnow{color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
.sb-mnow:hover{border-color:var(--accent);transform:translateY(-1px)}
.sb-mnow{display:flex;align-items:center;gap:14px;margin-top:30px;padding:12px 16px;border-radius:var(--rc);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);max-width:460px}
.sb-mnow-play{flex:none;width:38px;height:38px;border-radius:50%;background:var(--ink);position:relative}
.sb-mnow-play::after{content:"";position:absolute;left:15px;top:12px;border-left:11px solid var(--bg);border-top:7px solid transparent;border-bottom:7px solid transparent}
.sb-mnow p{margin:0;display:grid;line-height:1.25;flex:1}
.sb-mnow small{font-size:.72rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.sb-mnow b{font-size:.98rem}
.sb-mnow .sb-meq{height:26px}
.sb-mnow-t{font-size:.85rem;color:var(--muted);font-variant-numeric:tabular-nums}
@container (max-width:820px){.sb-mhc .sb-wrap{grid-template-columns:1fr}.sb-mhc-art{max-width:420px;margin:0 22% 0 0}}
@container (max-width:460px){.sb-mnow .sb-meq{display:none}}

/* Hero: on air */
.sb-mho .sb-wrap{display:grid;grid-template-columns:1.15fr .85fr;gap:clamp(36px,6cqi,80px);align-items:center}
.sb-mho-lamp{display:inline-flex;align-items:center;gap:10px;margin:0 0 22px;padding:8px 16px;border-radius:999px;border:2px solid var(--ink);font-weight:800;font-size:.82rem;letter-spacing:.18em;text-transform:uppercase}
.sb-mho-lamp i{width:10px;height:10px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 0 var(--accent);animation:sbMlamp 1.6s ease-out infinite}
@keyframes sbMlamp{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--accent) 70%,transparent)}100%{box-shadow:0 0 0 12px transparent}}
.sb-mho .sb-h1{max-width:13ch}
.sb-mho-card{padding:18px 18px 22px;border-radius:calc(var(--rc) + 6px);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);box-shadow:0 30px 60px -36px rgba(0,0,0,.45);transform:rotate(1.5deg)}
.sb-mho-cover{position:relative;aspect-ratio:4/3;overflow:hidden;border-radius:var(--rc)}
.sb-mho-ep{position:absolute;left:12px;top:12px;padding:5px 10px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-weight:800;font-size:.8rem}
.sb-mho-label{margin:18px 0 6px;font-size:.75rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-mho-guest{margin:6px 0 0;color:var(--muted);font-size:.95rem}
.sb-mho-wave{display:flex;align-items:center;gap:2px;height:44px;margin:18px 0 10px}
.sb-mho-wave i{flex:1;height:var(--h);border-radius:2px;background:color-mix(in srgb,var(--ink) 22%,transparent)}
.sb-mho-wave i.on{background:var(--accent)}
.sb-mho-ctrl{display:flex;align-items:center;justify-content:space-between;font-size:.85rem;color:var(--muted);font-variant-numeric:tabular-nums}
.sb-mho-btn{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--accent);transition:transform .15s}
.sb-mho-btn:hover{transform:scale(1.06)}
.sb-mho-btn i{margin-left:4px;border-left:16px solid var(--accent-ink);border-top:10px solid transparent;border-bottom:10px solid transparent}
@container (max-width:860px){.sb-mho .sb-wrap{grid-template-columns:1fr}.sb-mho-card{max-width:440px;transform:none}}

/* Hero: keys */
.sb-mhk{overflow:hidden}
.sb-mhk-text{text-align:center;max-width:860px;margin:0 auto}
.sb-mhk .sb-lead{margin-left:auto;margin-right:auto}
.sb-mhk .sb-row{justify-content:center}
.sb-mhk-stage{position:relative;margin-top:clamp(40px,6cqi,72px)}
.sb-mhk-photos{position:relative;z-index:2;display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,3cqi,36px);padding:0 4%;margin-bottom:-56px}
.sb-mhk-p{margin:0;position:relative}
.sb-mhk-p img{aspect-ratio:1;border-radius:50%;border:6px solid var(--bg);box-shadow:0 24px 40px -26px rgba(0,0,0,.5)}
.sb-mhk-p1{transform:translateY(-26px)}
.sb-mhk-p figcaption{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:var(--surface);font-weight:700;font-size:.85rem;white-space:nowrap;box-shadow:0 6px 18px -8px rgba(0,0,0,.35)}
.sb-mhk-keys{position:relative;display:grid;grid-template-columns:repeat(21,1fr);height:clamp(120px,16cqi,190px);padding:0;border-radius:var(--rc);overflow:hidden;border:2px solid var(--ink);background:var(--ink);gap:2px}
.sb-mhk-keys i{background:var(--surface);border-radius:0 0 6px 6px}
.sb-mhk-keys i.on{background:color-mix(in srgb,var(--accent) 55%,var(--surface))}
.sb-mhk-keys b{position:absolute;top:0;left:calc(var(--i) * 100% / 21 - 1.6%);width:3.2%;height:60%;background:var(--ink);border-radius:0 0 4px 4px}
.sb-mhk-n{position:absolute;z-index:3;width:clamp(40px,6cqi,64px);animation:sbMfloat 4s ease-in-out infinite alternate}
.sb-mhk-n1{left:1%;top:-8%}.sb-mhk-n2{right:2%;top:-14%;animation-delay:-2s}
@keyframes sbMfloat{to{transform:translateY(-14px) rotate(8deg)}}
@container (max-width:640px){.sb-mhk-photos{margin-bottom:-30px;gap:10px;padding:0}.sb-mhk-p img{border-width:4px}.sb-mhk-p figcaption{font-size:.72rem;padding:4px 8px;bottom:-6px}.sb-mhk-p figcaption svg{display:none}.sb-mhk-p1{transform:translateY(-14px)}}

/* Link in bio */
.sb-mlinks{position:relative;overflow:hidden}
.sb-mlinks::before,.sb-mlinks::after{content:"";position:absolute;z-index:0;border-radius:50%;filter:blur(10px);opacity:.5;pointer-events:none}
.sb-mlinks::before{width:380px;height:380px;left:-150px;top:-60px;background:color-mix(in srgb,var(--accent) 30%,transparent)}
.sb-mlinks::after{width:320px;height:320px;right:-110px;bottom:12%;background:color-mix(in srgb,var(--accent) 20%,transparent)}
.sb-ml{position:relative;z-index:1;max-width:560px;margin:0 auto;text-align:center}
.sb-ml-av{position:relative;width:132px;height:132px;margin:0 auto 22px}
.sb-ml-av img{border-radius:50%;position:relative;z-index:1;border:5px solid var(--bg)}
.sb-ml-ring{position:absolute;inset:-9px;border-radius:50%;border:2px dashed var(--accent);animation:sbMspin 24s linear infinite}
.sb-ml-name{font-size:clamp(2.2rem,1rem + 4cqi,3.4rem);line-height:1.05}
.sb-ml-role{margin:10px 0 0;font-weight:700;font-size:.85rem;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-ml-bio{margin:14px auto 0;color:var(--muted);max-width:44ch}
.sb-ml-soc{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:20px 0 0}
.sb-ml-soc a{display:inline-block;padding:6px 12px;border-radius:999px;background:color-mix(in srgb,var(--ink) 7%,transparent);font-size:.85rem;font-weight:600;text-decoration:none}
.sb-ml-soc a:hover{background:color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-ml-list{display:grid;gap:12px;list-style:none;padding:0;margin:32px 0 0;text-align:left}
.sb-ml-a{display:flex;align-items:center;gap:14px;padding:12px 18px 12px 12px;border-radius:calc(var(--rc) + 2px);background:var(--surface);border:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent);text-decoration:none;transition:transform .15s,border-color .15s,box-shadow .15s}
.sb-ml-a:hover{transform:translateY(-2px);border-color:var(--ink);box-shadow:0 10px 24px -16px rgba(0,0,0,.4)}
.sb-ml-ic{flex:none;display:grid;place-items:center;width:48px;height:48px;padding:9px;border-radius:calc(var(--rc) / 1.5);background:color-mix(in srgb,var(--accent) 16%,var(--surface))}
.sb-ml-t{display:grid;flex:1;line-height:1.3}
.sb-ml-t b{font-size:1.02rem}
.sb-ml-t small{color:var(--muted);font-size:.88rem}
.sb-ml-go{font-weight:700;transition:transform .15s}
.sb-ml-a:hover .sb-ml-go{transform:translateX(4px)}
.sb-ml-f{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)!important}
.sb-ml-f .sb-ml-t small{color:inherit;opacity:.85}
.sb-ml-f .sb-ml-ic{background:color-mix(in srgb,var(--accent-ink) 18%,transparent)}
.sb-ml-f .sb-ki .s{stroke:currentColor}
.sb-ml-f .sb-ki .f{fill:var(--accent-ink)}
.sb-ml-f .sb-ki .l{fill:color-mix(in srgb,var(--accent-ink) 25%,var(--accent))}

/* Feature */
.sb-mf{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(30px,5cqi,70px);align-items:center}
.sb-mf-photo{position:relative;aspect-ratio:5/4;overflow:hidden;border-radius:var(--ri)}
.sb-mf-tag{position:absolute;right:14px;top:14px;padding:6px 12px;border-radius:999px;background:var(--bg);font-weight:700;font-size:.82rem}
.sb-mf-text p{color:var(--muted)}
.sb-mf-text p.sb-mk{color:var(--accent-text,var(--accent))}
@container (max-width:780px){.sb-mf{grid-template-columns:1fr}}

/* Picks (small shop) */
.sb-mp{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:clamp(16px,3cqi,28px)}
.sb-mp-c{display:block;text-decoration:none}
.sb-mp-ph{aspect-ratio:4/5;overflow:hidden;border-radius:var(--rc);background:var(--surface)}
.sb-mp-ph img{transition:transform .4s}
.sb-mp-c:hover .sb-mp-ph img{transform:scale(1.04)}
.sb-mp-n{margin:14px 0 2px;font-weight:700}
.sb-mp-m{display:flex;justify-content:space-between;gap:10px;margin:0;color:var(--muted);font-size:.92rem}
.sb-mp-m b{color:var(--ink)}
@container (max-width:520px){.sb-mp-ph{aspect-ratio:4/3}}

/* Releases */
.sb-mr{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:clamp(24px,4cqi,44px) clamp(18px,3cqi,32px)}
.sb-mr-sleeve{position:relative;margin-right:14%}
.sb-mr-cover{position:relative;z-index:1;aspect-ratio:1;overflow:hidden;border-radius:calc(var(--ri) / 4);box-shadow:0 18px 30px -22px rgba(0,0,0,.6)}
.sb-mr-disc{position:absolute;top:5%;bottom:5%;right:-16%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--accent) 0 16%,#151515 16.5% 18%,transparent 18.5%),repeating-radial-gradient(circle,#161616 0 2px,#262626 2px 4px);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.sb-mr-c:hover .sb-mr-disc{transform:translateX(18%) rotate(40deg)}
.sb-mr-type{margin:18px 0 4px;font-size:.75rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-mr-text{margin:6px 0 0;color:var(--muted);font-size:.95rem}
.sb-mr-go{display:inline-block;margin-top:10px;font-weight:700;text-decoration:none;border-bottom:2px solid var(--accent)}

/* Tour dates */
.sb-mt{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
.sb-mt-r{display:grid;grid-template-columns:110px minmax(0,1fr) auto auto;align-items:center;gap:12px clamp(16px,3cqi,36px);padding:18px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 16%,transparent);transition:background .15s,padding .2s}
.sb-mt-r:hover{background:color-mix(in srgb,var(--accent) 8%,transparent);padding-left:12px;padding-right:12px}
.sb-mt-d{display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:end;margin:0;line-height:1}
.sb-mt-d b{grid-row:1/3;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:2.6rem;letter-spacing:-.03em}
.sb-mt-d span{font-weight:800;text-transform:uppercase;font-size:.85rem;letter-spacing:.1em}
.sb-mt-d small{color:var(--muted);font-size:.8rem}
.sb-mt-w p{margin:4px 0 0;color:var(--muted)}
.sb-mt-s{margin:0;padding:5px 10px;border-radius:999px;font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;border:1.5px solid currentColor;color:var(--accent-text,var(--accent));white-space:nowrap}
.sb-mt-r .sb-btn{min-height:42px;padding:0 18px}
.sb-mt-none{font-weight:700;color:var(--muted);padding:0 18px;text-decoration:line-through}
.sb-mt-out{opacity:.7}
.sb-mt-out .sb-mt-s{display:none}
@container (max-width:680px){.sb-mt-r{grid-template-columns:84px 1fr;padding:16px 0}.sb-mt-d b{font-size:2rem}.sb-mt-s{grid-column:2;justify-self:start}.sb-mt-r>.sb-btn,.sb-mt-none{grid-column:1/-1;justify-content:center;text-align:center}}

/* Tracklist */
.sb-mtracks .sb-wrap{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,5cqi,70px);align-items:start}
.sb-mtr{list-style:none;margin:0;padding:0;counter-reset:t}
.sb-mtr a{display:grid;grid-template-columns:44px minmax(0,1fr) auto 56px;align-items:center;gap:16px;padding:16px 12px;border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,transparent);text-decoration:none;border-radius:8px;transition:background .15s}
.sb-mtr a:hover{background:var(--surface)}
.sb-mtr-n{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.1rem;color:var(--accent-text,var(--accent));font-variant-numeric:tabular-nums}
.sb-mtr-t{display:grid;line-height:1.3}
.sb-mtr-t small{color:var(--muted);font-size:.88rem}
.sb-mtr-eq{opacity:0;transition:opacity .2s;height:18px}
.sb-mtr a:hover .sb-mtr-eq{opacity:1}
.sb-mtr-l{text-align:right;color:var(--muted);font-variant-numeric:tabular-nums;font-size:.9rem}
@container (max-width:820px){.sb-mtracks .sb-wrap{grid-template-columns:1fr}}
@container (max-width:460px){.sb-mtr a{grid-template-columns:34px 1fr auto;gap:10px}.sb-mtr-eq{display:none}}

/* Episodes */
.sb-me{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(14px,2.4cqi,22px)}
.sb-me-c{position:relative;display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:start;padding:22px;border-radius:var(--rc);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 9%,transparent);transition:transform .15s,box-shadow .15s}
.sb-me-c:hover{transform:translateY(-3px);box-shadow:0 18px 30px -24px rgba(0,0,0,.5)}
.sb-me-f{grid-column:1/-1;padding:30px}
.sb-me-f .sb-h3{font-size:1.6rem}
.sb-me-no{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:2.6rem;line-height:.9;color:transparent;-webkit-text-stroke:1.5px var(--ink);min-width:2.2ch}
.sb-me-f .sb-me-no{font-size:4rem;-webkit-text-stroke-color:var(--accent-text,var(--accent))}
.sb-me-meta{margin:0 0 6px;font-size:.78rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.sb-me-body p:last-child{margin:8px 0 0;color:var(--muted);font-size:.96rem}
.sb-me-play{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;border:2px solid var(--ink);transition:background .15s}
.sb-me-play i{margin-left:3px;border-left:12px solid var(--ink);border-top:8px solid transparent;border-bottom:8px solid transparent}
.sb-me-play:hover,.sb-me-f .sb-me-play{background:var(--accent);border-color:var(--accent)}
.sb-me-play:hover i,.sb-me-f .sb-me-play i{border-left-color:var(--accent-ink)}
@container (max-width:760px){.sb-me{grid-template-columns:1fr}.sb-me-c{grid-template-columns:1fr auto}.sb-me-no{grid-column:1/-1;font-size:2rem!important}}

/* Video */
.sb-mv{position:relative;display:block;max-width:980px;margin:0 auto;aspect-ratio:16/9;overflow:hidden;border-radius:var(--ri);color:#fff;text-decoration:none;isolation:isolate}
.sb-mv-ph{position:absolute;inset:0;z-index:-1}
.sb-mv-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(0,0,0,.7))}
.sb-mv-ph img{transition:transform .6s}
.sb-mv:hover .sb-mv-ph img{transform:scale(1.03)}
.sb-mv-btn{position:absolute;left:50%;top:50%;width:clamp(70px,10cqi,110px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:var(--accent);display:grid;place-items:center;box-shadow:0 0 0 12px color-mix(in srgb,var(--accent) 30%,transparent);transition:transform .2s}
.sb-mv:hover .sb-mv-btn{transform:translate(-50%,-50%) scale(1.08)}
.sb-mv-btn i{margin-left:6px;border-left:26px solid var(--accent-ink);border-top:16px solid transparent;border-bottom:16px solid transparent}
.sb-mv-cap{position:absolute;left:clamp(16px,3cqi,30px);bottom:clamp(14px,3cqi,26px);right:20px;font-weight:700;font-size:clamp(.95rem,2cqi,1.2rem)}

/* About: liner notes */
.sb-mabout .sb-wrap{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(36px,6cqi,90px);align-items:center}
.sb-ma-photo{position:relative}
.sb-ma-photo img{aspect-ratio:4/5;border-radius:var(--ri);filter:saturate(.9)}
.sb-ma-sticker{position:absolute;right:-10px;bottom:28px;margin:0;padding:10px 16px;background:var(--ink);color:var(--bg);font-family:var(--fh),sans-serif;font-weight:var(--hw);transform:rotate(3deg)}
.sb-ma-text>p:not(.sb-mk):not(.sb-ma-sign){color:var(--muted)}
.sb-ma-cr{margin:26px 0 0;display:grid;gap:8px}
.sb-ma-cr div{display:flex;align-items:baseline;gap:10px}
.sb-ma-cr dt{font-weight:700;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap}
.sb-ma-cr div::after{content:"";order:2;flex:1;border-bottom:2px dotted color-mix(in srgb,var(--ink) 30%,transparent);transform:translateY(-4px)}
.sb-ma-cr dd{order:3;margin:0;text-align:right}
.sb-ma-sign{margin-top:22px;font-family:var(--fh),serif;font-style:italic;font-size:1.2rem}
@container (max-width:800px){.sb-mabout .sb-wrap{grid-template-columns:1fr}.sb-ma-photo{max-width:440px}}

/* Members */
.sb-mm{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,300px));justify-content:center;gap:clamp(16px,3cqi,26px)}
.sb-mm-c{padding:26px 22px;border-radius:var(--rc);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 8%,transparent);text-align:center;transition:transform .2s}
.sb-mm-c:hover{transform:translateY(-4px)}
.sb-mm-ic{display:grid;place-items:center;width:96px;height:96px;margin:0 auto 16px;padding:18px;border-radius:50%;background:color-mix(in srgb,var(--accent) 14%,var(--bg));border:2px dashed color-mix(in srgb,var(--ink) 25%,transparent)}
.sb-mm-c:hover .sb-mm-ic svg{animation:sbMwob .6s ease}
@keyframes sbMwob{30%{transform:rotate(-10deg)}60%{transform:rotate(8deg)}}
.sb-mm-role{margin:6px 0 10px;font-size:.78rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-mm-c>p:last-child{margin:0;color:var(--muted);font-size:.95rem}

/* Lessons */
.sb-mlz{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:clamp(16px,3cqi,24px)}
.sb-mlz-c{display:flex;flex-direction:column;padding:24px;border-radius:var(--rc);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 8%,transparent);position:relative;overflow:hidden}
.sb-mlz-c::after{content:"";position:absolute;right:-40px;top:-40px;width:120px;height:120px;border-radius:50%;background:color-mix(in srgb,var(--accent) 12%,transparent);transition:transform .3s}
.sb-mlz-c:hover::after{transform:scale(1.5)}
.sb-mlz-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px;position:relative;z-index:1}
.sb-mlz-ic{width:60px;height:60px}
.sb-mlz-age{margin:0;padding:5px 10px;border-radius:999px;background:var(--bg);font-size:.8rem;font-weight:700}
.sb-mlz-c>p{color:var(--muted);margin:8px 0 0}
.sb-mlz-foot{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-top:auto!important;padding-top:18px;border-top:1px dashed color-mix(in srgb,var(--ink) 22%,transparent)}
.sb-mlz-c .sb-h3{margin-top:0}
.sb-mlz-foot b{color:var(--ink);font-size:1.05rem}

/* Prices as cassettes */
.sb-mc{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:clamp(18px,3cqi,30px);align-items:start}
.sb-mc-t{position:relative;padding:16px 20px 24px;border-radius:calc(var(--rc) / 2 + 6px);background:var(--surface);border:2px solid var(--ink);display:flex;flex-direction:column}
.sb-mc-f{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.sb-mc-label{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;border-radius:6px;background:var(--bg);color:var(--ink);border:1.5px solid color-mix(in srgb,var(--ink) 20%,transparent)}
.sb-mc-label span{font-size:.72rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:4px 8px;border-radius:999px;background:var(--accent);color:var(--accent-ink);white-space:nowrap}
.sb-mc-win{display:flex;align-items:center;justify-content:center;gap:12px;margin:16px auto 4px;padding:10px 18px;border-radius:999px;border:1.5px solid currentColor;opacity:.85}
.sb-mc-win i{width:34px;height:34px;border-radius:50%;border:3px solid currentColor;background:repeating-conic-gradient(currentColor 0 12deg,transparent 12deg 60deg);mask:radial-gradient(circle,transparent 0 5px,#000 5.5px);-webkit-mask:radial-gradient(circle,transparent 0 5px,#000 5.5px);animation:sbMspin 6s linear infinite paused}
.sb-mc-t:hover .sb-mc-win i{animation-play-state:running}
.sb-mc-win b{width:42px;height:12px;border-radius:3px;background:currentColor;opacity:.4}
.sb-mc-price{margin:16px 0 0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:2.6rem;letter-spacing:-.02em;line-height:1}
.sb-mc-price small{display:block;margin-top:6px;font-family:var(--fb),sans-serif;font-weight:500;font-size:.9rem;letter-spacing:0;opacity:.75}
.sb-mc-t ul{list-style:none;margin:18px 0 22px;padding:0;display:grid;gap:8px}
.sb-mc-t li{padding-left:22px;position:relative}
.sb-mc-t li::before{content:"";position:absolute;left:0;top:.55em;width:10px;height:10px;border-radius:50%;border:2px solid currentColor}
.sb-mc-t .sb-btn{margin-top:auto;justify-content:center}
.sb-mc-t .sb-ghost{color:inherit!important}
.sb-mc-f .sb-btn{color:var(--accent-ink)!important}

/* Night timeline */
.sb-mng{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(12px,2cqi,20px);align-items:end}
.sb-mng li{display:grid;grid-template-rows:calc(6 * 34px) auto auto 1fr}
.sb-mng-bar{display:block;height:calc(var(--lv) * 34px);border-radius:var(--rc) var(--rc) 4px 4px;background:linear-gradient(180deg,var(--accent),color-mix(in srgb,var(--accent) 35%,var(--bg)));margin-bottom:16px;align-self:end;transform-origin:bottom;transition:transform .3s}
.sb-mng li:hover .sb-mng-bar{transform:scaleY(1.08)}
.sb-mng-time{margin:0 0 4px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.25rem;font-variant-numeric:tabular-nums}
.sb-mng li>p:last-child{margin:6px 0 0;color:var(--muted);font-size:.92rem}
@container (max-width:760px){.sb-mng{grid-template-columns:1fr;gap:12px}.sb-mng li{grid-template-rows:none;grid-template-columns:calc(var(--lv) * 18px + 20px) 1fr;column-gap:16px;align-items:start}.sb-mng-bar{grid-row:1/4;height:auto;min-height:64px;margin:0;border-radius:4px var(--rc) var(--rc) 4px;align-self:stretch}}

/* Listen strip */
.sb-mlisten{padding:26px 0;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent);border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent);background:var(--surface)}
.sb-mli{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 28px}
.sb-mli-t{display:inline-flex;align-items:center;gap:12px;margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.2rem}
.sb-mli-ic{width:40px!important;height:40px!important}
.sb-mli ul{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:0;padding:0}
.sb-mli a{display:inline-block;padding:10px 18px;border-radius:var(--rb);background:var(--bg);border:1.5px solid color-mix(in srgb,var(--ink) 16%,transparent);font-weight:700;text-decoration:none;transition:border-color .15s,transform .15s}
.sb-mli a:hover{border-color:var(--ink);transform:translateY(-2px)}

/* Booking + press kit */
.sb-mb{display:grid;grid-template-columns:1.25fr .75fr;gap:clamp(18px,3cqi,28px);align-items:stretch}
.sb-mb-main{padding:clamp(28px,5cqi,56px);border-radius:var(--rc);background:var(--inv-bg);color:var(--inv-ink)}
.sb-mb-main .sb-mk{color:inherit;opacity:.8}
.sb-mb-lead{opacity:.8;max-width:52ch}
.sb-mb-list{list-style:none;margin:26px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 26px}
.sb-mb-list li{display:grid;gap:4px;padding-top:14px;border-top:1px solid color-mix(in srgb,var(--inv-ink) 25%,transparent)}
.sb-mb-list span{opacity:.78;font-size:.95rem}
.sb-mb-kit{padding:clamp(24px,4cqi,40px);border-radius:var(--rc);background:var(--surface);border:2px dashed color-mix(in srgb,var(--ink) 25%,transparent);display:flex;flex-direction:column}
.sb-mb-kit>svg{width:64px;height:64px;margin-bottom:12px}
.sb-mb-kt{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.5rem}
.sb-mb-kit>p:not(.sb-mb-kt){color:var(--muted);margin:8px 0 18px}
.sb-mb-kit .sb-btn{align-self:flex-start}
.sb-mb-kit dl{margin:22px 0 0;display:grid;gap:12px}
.sb-mb-kit dt{font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-mb-kit dd{margin:2px 0 0;font-weight:600}
.sb-mb-kit dd a{text-decoration:none}
@container (max-width:840px){.sb-mb{grid-template-columns:1fr}}
@container (max-width:520px){.sb-mb-list{grid-template-columns:1fr}}

/* Mailing list */
.sb-ms{display:grid;grid-template-columns:auto 1fr auto;gap:clamp(18px,3cqi,36px);align-items:center;padding:clamp(26px,4cqi,44px);border-radius:var(--rc);background:var(--accent);color:var(--accent-ink)}
.sb-ms-ic{width:84px!important;height:84px!important}
.sb-ms .sb-ki .s{stroke:currentColor}
.sb-ms .sb-ki .f{fill:var(--accent-ink)}
.sb-ms .sb-ki .l{fill:var(--accent)}
.sb-ms .sb-h2{font-size:clamp(1.7rem,1rem + 2.4cqi,2.6rem);color:inherit}
.sb-ms .sb-khl path{stroke:var(--accent-ink);opacity:.4}
.sb-ms p{margin:10px 0 0;opacity:.9}
.sb-ms-go{display:grid;gap:8px;justify-items:center}
.sb-ms-go small{opacity:.8;font-size:.82rem}
.sb-ms .sb-btn{background:var(--accent-ink);color:var(--accent)!important}
@container (max-width:760px){.sb-ms{grid-template-columns:1fr;text-align:center}.sb-ms-ic{margin:0 auto}}

/* FAQ */
.sb-mq{max-width:820px;margin:0 auto;display:grid;gap:12px}
.sb-mq details{border-radius:var(--rc);background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);transition:border-color .2s}
.sb-mq details[open]{border-color:var(--ink)}
.sb-mq summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:16px;padding:18px 22px;font-weight:700;font-size:1.05rem}
.sb-mq summary::-webkit-details-marker{display:none}
.sb-mq-i{width:30px;height:30px;border-radius:50%;background:var(--accent);position:relative;transition:transform .25s}
.sb-mq-i::after{content:"";position:absolute;left:11px;top:9px;border-left:10px solid var(--accent-ink);border-top:6px solid transparent;border-bottom:6px solid transparent}
.sb-mq details[open] .sb-mq-i{transform:rotate(90deg)}
.sb-mq-n{font-size:.8rem;color:var(--muted);font-variant-numeric:tabular-nums}
.sb-mq p{margin:0;padding:0 22px 22px 68px;color:var(--muted)}
@container (max-width:560px){.sb-mq p{padding-left:22px}.sb-mq-n{display:none}.sb-mq summary{grid-template-columns:auto 1fr}}

/* Closing call */
.sb-mcon{position:relative;overflow:hidden;padding-bottom:0}
.sb-mco{position:relative;z-index:1;text-align:center;max-width:900px;margin:0 auto}
.sb-mco-h{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);text-transform:var(--tt);letter-spacing:var(--ls);font-size:clamp(2.6rem,1rem + 6cqi,calc(var(--hs) * 1.05));line-height:.98}
.sb-mco .sb-lead{margin-left:auto;margin-right:auto}
.sb-mco .sb-row{justify-content:center}
.sb-mco-info{display:flex;flex-wrap:wrap;justify-content:center;gap:14px 40px;margin:36px 0 0}
.sb-mco-info dt{font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-mco-info dd{margin:4px 0 0;font-weight:600}
.sb-mco-info a{text-decoration:none}
.sb-mco-disc{width:min(620px,120%);aspect-ratio:2/1;margin:clamp(40px,6cqi,70px) auto 0;overflow:hidden;position:relative}
.sb-mco-disc::before{content:"";position:absolute;left:0;right:0;top:0;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--bg) 0 2.5%,var(--accent) 3% 16%,transparent 16.5%),repeating-radial-gradient(circle,#161616 0 3px,#262626 3px 6px);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 18%,transparent);animation:sbMspin 30s linear infinite}

/* Footer */
.sb-mfoot{background:var(--inv-bg);color:var(--inv-ink);padding:0 0 30px;overflow:hidden}
.sb-mfoot-eq{display:flex;align-items:flex-end;gap:4px;height:70px;padding:0 6px;background:var(--bg)}
.sb-mfoot-eq i{flex:1;height:var(--h);background:var(--inv-bg);border-radius:3px 3px 0 0;transform-origin:bottom;animation:sbMeq 1.6s ease-in-out var(--d) infinite alternate}
.sb-mfoot-plain{margin-top:clamp(20px,4cqi,40px);border-radius:calc(var(--rc) * 1.5) calc(var(--rc) * 1.5) 0 0}
.sb-mfoot-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:24px;padding-top:clamp(30px,5cqi,54px)}
.sb-mfoot-brand{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.5rem;text-transform:uppercase;letter-spacing:.04em}
.sb-mfoot-text{margin:8px 0 0;opacity:.75;max-width:42ch}
.sb-mfoot-links{display:flex;flex-wrap:wrap;gap:8px 22px;align-content:flex-start}
.sb-mfoot-links a,.sb-mfoot-soc a{text-decoration:none;opacity:.85}
.sb-mfoot-links a:hover,.sb-mfoot-soc a:hover{opacity:1;text-decoration:underline;text-underline-offset:4px}
.sb-mfoot-soc{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:26px 0 0}
.sb-mfoot-soc a{display:inline-block;padding:6px 14px;border-radius:999px;border:1px solid color-mix(in srgb,var(--inv-ink) 35%,transparent)}
.sb-mfoot-small{margin:26px 0 0;padding-top:18px;border-top:1px solid color-mix(in srgb,var(--inv-ink) 18%,transparent);font-size:.85rem;opacity:.7}

/* Luxe Minimal draws every button as an outline in the text color: keep the
   buttons readable on the accent panel, the dark price card and the photo hero. */
.sb-page[data-sb-style="luxeserif"] .sb-ms .sb-btn{background:var(--accent-ink);color:var(--accent)!important;border-color:var(--accent-ink)}
.sb-page[data-sb-style="luxeserif"] .sb-mc-f .sb-btn{color:var(--bg)!important;border-color:currentColor}
.sb-page[data-sb-style="luxeserif"] .sb-mhp .sb-btn{color:#fff!important;border-color:rgba(255,255,255,.85)}

@media (prefers-reduced-motion:reduce){.sb-meq i,.sb-mhc-disc,.sb-ml-ring,.sb-mho-lamp i,.sb-mhk-n,.sb-mfoot-eq i,.sb-mco-disc::before,.sb-mc-win i{animation:none}.sb-mr-disc,.sb-mng-bar,.sb-mm-c,.sb-ml-a{transition:none}}
`;

  const api = { blocks, css, ICONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SBST_STAGE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
