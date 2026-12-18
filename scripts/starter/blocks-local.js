/* SitesBuddy Starter Templates: local and event designs (Robert 2026-12-18:
   "use different pattern and design, not just the one from current templates").
   A new family of sections for conferences, charities, wedding venues, makeup
   artists, tattoo studios, coffee roasters and online trainers: a split nav,
   a lanyard badge hero, a donate card, a photo with a round stamp, a workout
   phone, a day-by-day agenda, drawn speaker avatars, lanyard passes, gift
   impact rows, venue spaces, a photo mosaic, a chalkboard menu, coffee bags,
   a price list, stamped steps, a training plan bar, opening hours and a wavy
   footer.
   Same rules as blocks.js: plain HTML, every colour, font and shape from the
   CSS variables, so the look switch keeps working. Class names start with sb-z,
   block names with z-. Drawn icons share the .sb-ki classes of the class family. */
(function (root) {
  'use strict';

  const S = 'class="s"';
  // 64x64 drawn icons in the class family style (f = accent, l = light, s = outline).
  const ICONS = {
    drop: `<path class="l" d="M32 6c10 14 18 24 18 34a18 18 0 0 1-36 0c0-10 8-20 18-34z"/><path class="f" d="M22 40a10 10 0 0 0 10 10v-6a4 4 0 0 1-4-4z"/><path ${S} d="M32 6c10 14 18 24 18 34a18 18 0 0 1-36 0c0-10 8-20 18-34z"/>`,
    tree: `<circle class="l" cx="32" cy="26" r="18"/><path class="f" d="M28 40h8v18h-8z"/><path ${S} d="M32 8a18 18 0 0 1 8 34H24A18 18 0 0 1 32 8zM32 42v16M22 58h20M32 32l-6-6M32 36l7-7"/>`,
    hand: `<path class="l" d="M14 34l10-8 8 4 12-4 6 6-14 10H20z"/><path class="f" d="M30 10a6 6 0 0 1 10 2 6 6 0 0 1 10-2c3 4 0 9-10 14-10-5-13-10-10-14z"/><path ${S} d="M30 10a6 6 0 0 1 10 2 6 6 0 0 1 10-2c3 4 0 9-10 14-10-5-13-10-10-14zM6 36h8v18H6zM14 38l10-8h10a3 3 0 0 1 0 6H26M34 36l14-6a3 3 0 0 1 3 5L36 46H14"/>`,
    people: `<circle class="l" cx="22" cy="22" r="8"/><circle class="f" cx="44" cy="24" r="7"/><path ${S} d="M22 14a8 8 0 1 1 0 16 8 8 0 1 1 0-16M44 17a7 7 0 1 1 0 14 7 7 0 1 1 0-14M8 52c0-9 6-15 14-15s14 6 14 15M34 38c2-2 6-3 10-3 7 0 12 6 12 14"/>`,
    ring: `<circle class="l" cx="32" cy="40" r="16"/><path class="f" d="M24 8h16l6 8-14 10-14-10z"/><path ${S} d="M32 24a16 16 0 1 1 0 32 16 16 0 1 1 0-32M32 30a10 10 0 1 1 0 20 10 10 0 1 1 0-20M24 8h16l6 8-14 10-14-10z"/>`,
    bean: `<ellipse class="f" cx="32" cy="32" rx="16" ry="22" transform="rotate(30 32 32)"/><path ${S} d="M43 13c9 5 12 19 6 30S29 57 21 51 11 31 17 20s18-12 26-7zM40 14c-8 6-4 14-10 20s-12 8-12 16"/>`,
    mug: `<path class="l" d="M10 24h36v20a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12z"/><path class="f" d="M10 24h36v8H10z"/><path ${S} d="M10 24h36v20a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12zM46 30h4a6 6 0 0 1 0 12h-4M20 8c-2 4 2 6 0 10M30 8c-2 4 2 6 0 10M40 8c-2 4 2 6 0 10"/>`,
    dumbbell: `<path class="l" d="M22 28h20v8H22z"/><path class="f" d="M10 18h8v28h-8zM46 18h8v28h-8z"/><path ${S} d="M10 18h8v28h-8zM46 18h8v28h-8zM18 32h28M4 26h6v12H4zM54 26h6v12h-6z"/>`,
    lipstick: `<path class="l" d="M22 30h20v28H22z"/><path class="f" d="M24 30V14l16-8v24z"/><path ${S} d="M22 30h20v28H22zM24 30V14l16-8v24M22 40h20"/>`,
    needle: `<path class="f" d="M20 44l24-24 6 6-24 24z"/><path ${S} d="M20 44l24-24 6 6-24 24zM14 50l6-6 6 6-6 6zM44 14l6-6 6 6-6 6M10 54l-4 4M30 30l6 6"/>`,
    shield2: `<path class="l" d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14z"/><path class="f" d="M26 26h12v14H26z"/><path ${S} d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14zM26 32v-4a6 6 0 0 1 12 0v4M24 32h16v12H24z"/>`,
    sparkle: `<path class="f" d="M32 6l5 17 17 5-17 5-5 17-5-17-17-5 17-5z"/><path ${S} d="M32 6l5 17 17 5-17 5-5 17-5-17-17-5 17-5zM50 44l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>`,
    bulb: `<path class="l" d="M32 6a18 18 0 0 1 10 33v7H22v-7A18 18 0 0 1 32 6z"/><path class="f" d="M22 46h20v6H22z"/><path ${S} d="M32 6a18 18 0 0 1 10 33v7H22v-7A18 18 0 0 1 32 6zM22 46h20M24 52h16M28 58h8M32 24v12"/>`,
    clock2: `<circle class="l" cx="32" cy="34" r="22"/><path class="f" d="M32 34V18a16 16 0 0 1 14 8z"/><path ${S} d="M32 12a22 22 0 1 1 0 44 22 22 0 1 1 0-44M32 22v12l8 6M26 6h12"/>`,
    sun2: `<circle class="f" cx="32" cy="32" r="11"/><path ${S} d="M32 21a11 11 0 1 1 0 22 11 11 0 1 1 0-22M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/>`,
  };

  function blocks(h) {
    const { esc, img, btn } = h;
    const C = root.SBST_CLASSES || require('./blocks-classes.js');
    const M = root.SBST_STAGE || require('./blocks-stage.js');
    const X = root.SBST_SELL || require('./blocks-sell.js');
    const ALL = { ...C.ICONS, ...M.ICONS, ...X.ICONS, ...ICONS };
    const icon = (k, cls = 'sb-ki sb-zi') => ALL[k] ? `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${ALL[k]}</svg>` : '';
    const tel = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
    // *word* in a title turns italic, in the accent text colour, with a wavy line.
    const hl = (t) => esc(t).replace(/\*([^*]+)\*([.,!?]?)/g, '<em class="sb-zhl">$1</em>$2');
    const kick = (k) => k ? `<p class="sb-zk"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1v18M1 10h18M3.6 3.6l12.8 12.8M16.4 3.6L3.6 16.4"/></svg>${esc(k)}</p>` : '';
    const zh = (c, center) => `<div class="sb-zh${center ? ' sb-zh-c' : ''}">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}</div>`;
    const zsec = (id, cls, inner) => `<section id="${id}" class="sb-section sb-z ${cls}"><div class="sb-wrap">${inner}</div></section>`;
    const links = (ls) => (ls || []).map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('');
    let sid = 0;
    // Donate card: amount + how often update the button text (and the email, for a mailto link).
    const GIVE_JS = "(function(){var g=document.currentScript.closest('[data-sb-give]');if(!g)return;var fr=[].slice.call(g.querySelectorAll('.sb-zgive-freq button')),am=[].slice.call(g.querySelectorAll('.sb-zgive-amt button')),go=g.querySelector('.sb-btn'),line=g.querySelector('.sb-zgive-line span'),base=go.getAttribute('href')||'';function on(list,b){list.forEach(function(x){var o=x===b;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o?'true':'false');});}function upd(){var f=g.querySelector('.sb-zgive-freq .on'),a=g.querySelector('.sb-zgive-amt .on');if(!a)return;var suf=f?f.getAttribute('data-suffix'):'',txt=g.getAttribute('data-verb')+' '+a.textContent+(suf||(f?' once':''));go.textContent=txt;if(line&&a.getAttribute('data-line'))line.textContent=a.getAttribute('data-line');if(/^mailto:/i.test(base)){var m=base.split('?')[0];go.href=m+'?subject='+encodeURIComponent(txt)+'&body='+encodeURIComponent('Hello,\\n\\nI would like to give '+a.textContent+(suf||' once')+'. Please send me the payment link.\\n\\nMy name:\\n');}}fr.forEach(function(b){b.addEventListener('click',function(){on(fr,b);upd();});});am.forEach(function(b){b.addEventListener('click',function(){on(am,b);upd();});});upd();})();";
    // Round stamp: the text runs around a circle and turns slowly.
    // Repeat the words so they fill the ring once, and size the letters so nothing is squeezed.
    const stamp = (text, cls = '') => { const id = 'sbzs' + (++sid); const unit = String(text).length + 3; const reps = Math.max(1, Math.round(30 / unit)); const n = unit * reps; const fs = Math.max(7, Math.min(11.5, 286 / (n * 0.86))).toFixed(1); const t = (esc(text) + ' · ').repeat(reps); return `<span class="sb-zstamp ${cls}" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="${id}" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text style="font-size:${fs}px"><textPath href="#${id}" textLength="286">${t}</textPath></text></svg><i>✳</i></span>`; };
    const initials = (n) => esc(String(n || '').split(/\s+/).map((w) => w.charAt(0)).join('').slice(0, 2).toUpperCase());

    return {
      'z-nav': (c) => `<header id="top-nav" class="sb-znav"><div class="sb-wrap"><div class="sb-zbar"><nav class="sb-zbar-links">${links(c.links)}</nav><a class="sb-zbar-brand" href="#top">${esc(c.brand)}</a>${c.cta ? `<a class="sb-zbar-cta" href="${esc(c.cta.href || '#contact')}">${esc(c.cta.label)}</a>` : ''}<details class="sb-zbar-menu"><summary aria-label="Menu"><span></span></summary><nav class="sb-zbar-panel">${links(c.links)}${btn(c.cta)}</nav></details></div></div></header>`,

      // Conference: big title, a hanging lanyard badge, a wide photo with the facts.
      'z-hero-event': (c, P) => `<section id="top" class="sb-section sb-z sb-zhe"><div class="sb-wrap"><div class="sb-zhe-top"><div class="sb-zhe-text">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-zbadge-wrap"><span class="sb-zbadge-strap" aria-hidden="true"></span><div class="sb-zbadge"><span class="sb-zbadge-hole" aria-hidden="true"></span><p class="sb-zbadge-ev">${esc(c.badge.event)}</p><p class="sb-zbadge-date">${esc(c.badge.date)}</p><p class="sb-zbadge-name">${esc(c.badge.name || 'Your name')}</p><p class="sb-zbadge-role">${esc(c.badge.role || 'Attendee')}</p><span class="sb-zbadge-code" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--w:${[1, 3, 1, 2, 1, 1, 3, 2][i % 8]}px"></i>`).join('')}</span></div></div></div><div class="sb-zhe-photo">${img(P[c.photo], c.alt)}${c.facts ? `<dl class="sb-zhe-facts">${c.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}</div></div></section>`,

      // Charity: photo with the headline, a donate card with amounts.
      'z-hero-cause': (c, P) => `<section id="top" class="sb-z sb-zhd"><div class="sb-zhd-bg">${img(P[c.photo], c.alt)}</div><div class="sb-wrap sb-zhd-in"><div class="sb-zhd-text">${c.kicker ? `<p class="sb-zhd-k">${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p>${c.cta2 ? `<div class="sb-row">${btn(c.cta2, true)}</div>` : ''}</div><div class="sb-zgive" data-sb-give data-verb="${esc(c.donate.verb || 'Donate')}"><p class="sb-zgive-t">${esc(c.donate.title)}</p><div class="sb-zgive-freq" role="group" aria-label="How often">${c.donate.freq.map((f, k) => `<button type="button" data-suffix="${esc(/month/i.test(f) ? ' a month' : /year/i.test(f) ? ' a year' : '')}"${k === 0 ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(f)}</button>`).join('')}</div><ul class="sb-zgive-amt">${c.donate.amounts.map((a, k) => `<li><button type="button"${(c.donate.lines || [])[k] ? ` data-line="${esc(c.donate.lines[k])}"` : ''}${k === (c.donate.pick ?? 1) ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(a)}</button></li>`).join('')}</ul>${c.donate.line ? `<p class="sb-zgive-line">${icon(c.donate.icon || 'heart', 'sb-ki sb-zi sb-zi-s')}<span>${esc(c.donate.line)}</span></p>` : ''}${btn(c.donate.cta)}${c.donate.note ? `<small>${esc(c.donate.note)}</small>` : ''}<script>${GIVE_JS}</script></div></div></div></section>`,

      // Venue, studio, café: photo on one side, text on the other, a turning round stamp.
      'z-hero-stamp': (c, P) => `<section id="top" class="sb-z sb-zhs${c.flip ? ' sb-zhs-flip' : ''}"><div class="sb-zhs-photo">${img(P[c.photo], c.alt)}${c.stamp ? stamp(c.stamp, 'sb-zhs-stamp') : ''}</div><div class="sb-zhs-text">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.info ? `<dl class="sb-zhs-info">${c.info.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}</div></section>`,

      // Online trainer: text, photo and a phone with today's workout.
      'z-hero-app': (c, P) => `<section id="top" class="sb-section sb-z sb-zha"><div class="sb-wrap"><div class="sb-zha-text">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.facts ? `<ul class="sb-zha-facts">${c.facts.map((f) => `<li>${icon(f.icon || 'check', 'sb-ki sb-zi sb-zi-s')}${esc(f.text)}</li>`).join('')}</ul>` : ''}</div><div class="sb-zha-media"><div class="sb-zha-photo">${img(P[c.photo], c.alt)}</div><div class="sb-zphone"><span class="sb-zphone-notch" aria-hidden="true"></span><p class="sb-zphone-day">${esc(c.app.day)}</p><p class="sb-zphone-t">${esc(c.app.title)}</p><ol>${c.app.items.map((i) => `<li class="${i.done ? 'done' : ''}"><span class="sb-zphone-c" aria-hidden="true"></span><b>${esc(i.name)}</b><small>${esc(i.sets)}</small></li>`).join('')}</ol><p class="sb-zphone-go">${esc(c.app.go || 'Start workout')}</p></div></div></div></section>`,

      // Agenda: one column per day, time slots, breaks in a quieter style.
      'z-agenda': (c) => zsec(c.id || 'agenda', 'sb-zagenda', `${zh(c)}<div class="sb-zag" style="--n:${c.days.length}">${c.days.map((d) => `<div class="sb-zag-day"><p class="sb-zag-h"><b>${esc(d.label)}</b><span>${esc(d.date)}</span></p><ol>${d.items.map((s) => `<li class="${s.tag === 'Break' ? 'sb-zag-break' : ''}"><time>${esc(s.time)}</time><div><p class="sb-zag-t">${esc(s.title)}</p>${s.who ? `<p class="sb-zag-w">${esc(s.who)}</p>` : ''}</div>${s.tag && s.tag !== 'Break' ? `<span class="sb-zag-tag">${esc(s.tag)}</span>` : ''}</li>`).join('')}</ol></div>`).join('')}</div>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}`),

      // Speakers as drawn initials (no photos needed), with their talk.
      'z-speakers': (c) => zsec(c.id || 'speakers', 'sb-zspeak', `${zh(c, true)}<div class="sb-zsp">${c.items.map((s, k) => `<article class="sb-zsp-c" style="--r:${[-3, 2, -1.5, 3, -2.5, 1.5][k % 6]}deg"><span class="sb-zsp-av" aria-hidden="true">${initials(s.name)}</span><h3 class="sb-h3">${esc(s.name)}</h3><p class="sb-zsp-role">${esc(s.role)}</p><p class="sb-zsp-talk">${esc(s.talk)}</p></article>`).join('')}</div>`),

      // Tickets or packages as lanyard passes with a punched hole.
      'z-passes': (c) => zsec(c.id || 'tickets', 'sb-zpasses', `${zh(c, true)}<div class="sb-zps" style="--n:${c.items.length}">${c.items.map((p) => `<article class="sb-zps-c${p.featured ? ' sb-zps-f' : ''}"><div class="sb-zps-band"><span class="sb-zps-hole" aria-hidden="true"></span><p>${esc(p.featured || p.label || 'Pass')}</p></div><div class="sb-zps-b"><h3 class="sb-h3">${esc(p.name)}</h3><p class="sb-zps-price"><b>${esc(p.price)}</b><span>${esc(p.per || '')}</span></p><ul>${(p.lines || []).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>${btn(p.cta, !p.featured)}${p.note ? `<small>${esc(p.note)}</small>` : ''}</div></article>`).join('')}</div>${c.note ? `<p class="sb-note sb-zh-c">${esc(c.note)}</p>` : ''}`),

      // What a gift does: big amounts and what they pay for.
      'z-impact': (c) => zsec(c.id || 'impact', 'sb-zimpact', `<div class="sb-zim">${zh(c)}<ol class="sb-zim-l">${c.items.map((i) => `<li><span class="sb-zim-a">${esc(i.amount)}</span><span class="sb-zim-ic">${icon(i.icon || 'heart')}</span><p>${esc(i.text)}</p></li>`).join('')}</ol></div>${c.cta ? `<div class="sb-row sb-zrow-c">${btn(c.cta)}</div>` : ''}`),

      // Venue spaces with capacity.
      'z-spaces': (c, P) => zsec(c.id || 'spaces', 'sb-zspaces', `${zh(c)}<div class="sb-zspc">${c.items.map((s) => `<article class="sb-zspc-c"><div class="sb-zspc-ph">${img(P[s.photo], s.alt)}${s.tag ? `<span>${esc(s.tag)}</span>` : ''}</div><h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p><dl>${(s.caps || []).map((k) => `<div><dt>${esc(k.k)}</dt><dd>${esc(k.v)}</dd></div>`).join('')}</dl></article>`).join('')}</div>`),

      // Photo mosaic: one big photo and smaller ones with captions.
      'z-mosaic': (c, P) => zsec(c.id || 'gallery', 'sb-zmosaic', `${zh(c)}<div class="sb-zmo sb-zmo-${c.photos.length}">${c.photos.map((p) => `<figure>${img(P[p.photo], p.alt)}${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ''}</figure>`).join('')}</div>`),

      // Chalkboard menu with dotted leaders.
      'z-menu': (c) => zsec(c.id || 'menu', 'sb-zmenu', `<div class="sb-zmn">${zh(c, true)}<div class="sb-zmn-cols">${c.cols.map((col) => `<div><p class="sb-zmn-h">${icon(col.icon || 'mug', 'sb-ki sb-zi sb-zi-m')}${esc(col.title)}</p><ul>${col.items.map((i) => `<li><p><b>${esc(i.name)}</b><span aria-hidden="true"></span><em>${esc(i.price)}</em></p>${i.note ? `<small>${esc(i.note)}</small>` : ''}</li>`).join('')}</ul></div>`).join('')}</div>${c.note ? `<p class="sb-zmn-note">${esc(c.note)}</p>` : ''}</div>`),

      // Coffee (or any product) as bags with a folded top and roast dots.
      'z-bags': (c) => zsec(c.id || 'shop', 'sb-zbags', `${zh(c, true)}<div class="sb-zbg">${c.items.map((b) => `<a class="sb-zbg-c" href="${esc(b.href || '#contact')}"><span class="sb-zbg-fold" aria-hidden="true"></span><span class="sb-zbg-label"><small>${esc(b.region)}</small><b>${esc(b.name)}</b><span class="sb-zbg-notes">${esc(b.notes)}</span><span class="sb-zbg-roast"><small>${esc(c.scale || 'Roast')}</small>${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= (b.level || 3) ? 'on' : ''}"></i>`).join('')}</span></span><span class="sb-zbg-foot"><span>${esc(b.size || '')}</span><b>${esc(b.price)}</b></span></a>`).join('')}</div>${c.note ? `<p class="sb-note sb-zh-c">${esc(c.note)}</p>` : ''}`),

      // Price list in groups, with a time pill on each row.
      'z-prices': (c) => zsec(c.id || 'prices', 'sb-zprices', `${zh(c)}<div class="sb-zpr">${c.groups.map((g) => `<div class="sb-zpr-g"><p class="sb-zpr-h">${icon(g.icon || 'sparkle', 'sb-ki sb-zi sb-zi-m')}${esc(g.title)}</p><ul>${g.items.map((i) => `<li><div><p class="sb-zpr-n"><b>${esc(i.name)}</b>${i.time ? `<span>${esc(i.time)}</span>` : ''}</p>${i.text ? `<p class="sb-zpr-t">${esc(i.text)}</p>` : ''}</div><em>${esc(i.price)}</em></li>`).join('')}</ul></div>`).join('')}</div>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}`),

      // Steps as round stamps joined by a dotted arrow.
      'z-steps': (c) => zsec(c.id || 'how', 'sb-zsteps', `${zh(c, true)}<ol class="sb-zst" style="--n:${c.items.length}">${c.items.map((s, k) => `<li><span class="sb-zst-n" aria-hidden="true">${String(k + 1).padStart(2, '0')}</span><h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

      // Training plan: weeks as a bar split into phases, then phase cards.
      'z-program': (c) => zsec(c.id || 'plan', 'sb-zprog', `${zh(c)}<div class="sb-zpg-bar" aria-hidden="true">${c.phases.map((p, k) => `<span style="--w:${p.weeks};--o:${0.35 + k * 0.3}"><b>${esc(p.label || ('Weeks ' + p.range))}</b></span>`).join('')}</div><ol class="sb-zpg">${c.phases.map((p, k) => `<li><p class="sb-zpg-k">${esc(p.label || ('Weeks ' + p.range))}</p><h3 class="sb-h3">${esc(p.name)}</h3><p>${esc(p.text)}</p></li>`).join('')}</ol>`),

      // About: round photo with a stamp, a pull quote and the story.
      'z-about': (c, P) => zsec(c.id || 'about', 'sb-zabout', `<div class="sb-zab"><div class="sb-zab-media"><div class="sb-zab-photo">${img(P[c.photo], c.alt)}</div>${c.stamp ? stamp(c.stamp, 'sb-zab-stamp') : ''}</div><div class="sb-zab-text">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.quote ? `<blockquote class="sb-zab-q">${esc(c.quote)}</blockquote>` : ''}${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${c.facts ? `<ul class="sb-zab-facts">${c.facts.map((f) => `<li><b>${esc(f.v)}</b><span>${esc(f.k)}</span></li>`).join('')}</ul>` : ''}</div></div>`),

      // Good to know: icon cards with a dashed edge.
      'z-notes': (c) => zsec(c.id || 'info', 'sb-znotes', `${zh(c, true)}<div class="sb-zno">${c.items.map((n) => `<article>${icon(n.icon || 'bulb')}<h3 class="sb-h3">${esc(n.title)}</h3><p>${esc(n.text)}</p></article>`).join('')}</div>`),

      // FAQ as a two-column set of cards.
      'z-faq': (c) => zsec(c.id || 'faq', 'sb-zfaq', `${zh(c, true)}<div class="sb-zfq">${c.items.map((q, k) => `<details${k === 0 ? ' open' : ''}><summary><span>${esc(q.q)}</span><i aria-hidden="true"></i></summary><p>${esc(q.a)}</p></details>`).join('')}</div>`),

      // Visit: address, opening hours, a small drawn map and the buttons.
      'z-visit': (c) => `<section id="contact" class="sb-section sb-z sb-zvisit"><div class="sb-wrap"><div class="sb-zv"><div class="sb-zv-text">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}<div class="sb-row">${btn(c.cta)}${c.phone ? btn({ label: 'Call ' + c.phone, href: tel(c.phone) }, true) : btn(c.cta2, true)}</div>${c.info ? `<dl class="sb-zv-info">${c.info.map((i) => `<div><dt>${esc(i.k)}</dt><dd>${i.href ? `<a href="${esc(i.href)}">${esc(i.v)}</a>` : esc(i.v)}</dd></div>`).join('')}</dl>` : ''}</div><div class="sb-zv-card"><div class="sb-zv-map" aria-hidden="true"><svg viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice"><rect class="m0" width="300" height="140"/><path class="m1" d="M0 96h300M0 34h300M80 0v140M210 0v140"/><path class="m2" d="M0 60c60 10 120-30 180-10s90 40 120 30"/><circle class="m3" cx="80" cy="96" r="18"/></svg><span class="sb-zv-pin"></span></div><p class="sb-zv-addr"><b>${esc(c.place)}</b><span>${esc(c.address)}</span></p>${c.hours ? `<table class="sb-zv-hours">${c.hours.map((r) => `<tr><th>${esc(r.d)}</th><td>${esc(r.t)}</td></tr>`).join('')}</table>` : ''}</div></div></div></section>`,

      // Closing band with a big turning stamp.
      'z-cta': (c) => `<section id="${esc(c.id || 'join')}" class="sb-section sb-z sb-zcta"><div class="sb-wrap"><div class="sb-zc">${c.stamp ? stamp(c.stamp, 'sb-zc-stamp') : ''}<div class="sb-zc-text"><h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p>${esc(c.lead)}</p>` : ''}</div><div class="sb-zc-go">${btn(c.cta)}${btn(c.cta2, true)}</div></div></div></section>`,

      // Footer with a wavy top edge, the brand in the middle.
      'z-footer': (c) => `<footer class="sb-zfoot"><svg class="sb-zfoot-wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40V20C100 0 200 0 300 20s200 20 300 0 200-20 300 0 200 20 300 0v20z"/></svg><div class="sb-zfoot-in"><div class="sb-wrap"><p class="sb-zfoot-brand">${esc(c.brand)}</p><p class="sb-zfoot-text">${esc(c.text)}</p><nav class="sb-zfoot-links">${links(c.links)}</nav>${c.cols ? `<div class="sb-zfoot-cols">${c.cols.map((col) => `<div><p>${esc(col.title)}</p><ul>${col.lines.map((l) => `<li>${l.href ? `<a href="${esc(l.href)}">${esc(l.label)}</a>` : esc(l.label || l)}</li>`).join('')}</ul></div>`).join('')}</div>` : ''}<div class="sb-zfoot-bottom"><p>${esc(c.small || '')}</p>${c.socials ? `<ul>${c.socials.map((s) => `<li><a href="${esc(s.href || '#')}">${esc(s.label)}</a></li>`).join('')}</ul>` : ''}</div></div></div></footer>`,
    };
  }

  const css = `
/* ── Local and events family (sb-z) ── */
[data-sb-style="colorblock"] :is(.sb-z,.sb-znav){--surface:var(--surface-tint,#EFEFEF)}
:where(.sb-z,.sb-znav,.sb-zfoot) .sb-ki{display:block;overflow:visible}
.sb-zi{width:48px;height:48px;flex:none}
.sb-zi-s{width:18px!important;height:18px!important}
.sb-zi-m{width:28px!important;height:28px!important}
.sb-zhl{font-style:italic;color:var(--accent-text,var(--accent));text-decoration:underline wavy color-mix(in srgb,var(--accent) 70%,transparent);text-decoration-thickness:.06em;text-underline-offset:.16em;text-decoration-skip-ink:none}
.sb-z .sb-h1{padding-bottom:.14em}
.sb-zk{display:inline-flex;align-items:center;gap:10px;margin:0 0 16px;font-size:.8rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.sb-zk svg{width:16px;height:16px;flex:none}
.sb-zk path{fill:none;stroke:var(--accent);stroke-width:2.4;stroke-linecap:round}
.sb-zh{margin-bottom:clamp(30px,5cqi,52px);max-width:740px}
.sb-zh-c{text-align:center;margin-left:auto;margin-right:auto}
.sb-zh-c .sb-intro{margin-left:auto;margin-right:auto}
.sb-zrow-c{justify-content:center}
.sb-zstamp{position:absolute;display:grid;place-items:center;width:132px;height:132px;border-radius:50%;background:var(--accent);color:var(--accent-ink);box-shadow:0 14px 30px -16px rgba(0,0,0,.55)}
.sb-zstamp svg{position:absolute;inset:0;width:100%;height:100%;animation:sbZspin 22s linear infinite}
.sb-zstamp text{fill:currentColor;font-size:11.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-family:var(--fb),sans-serif}
.sb-zstamp i{font-style:normal;font-size:1.8rem;line-height:1}
@keyframes sbZspin{to{transform:rotate(360deg)}}

/* Nav: links left, brand in the middle, button right */
.sb-znav{position:relative;z-index:5;border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-zbar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;min-height:84px}
.sb-zbar-links{display:flex;flex-wrap:wrap;gap:2px 18px;font-size:.9rem;font-weight:600}
.sb-zbar-links a{text-decoration:none;padding:6px 0;background:linear-gradient(var(--accent),var(--accent)) 0 100%/0 2px no-repeat;transition:background-size .2s}
.sb-zbar-links a:hover{background-size:100% 2px}
.sb-zbar-brand{font-family:var(--fh),serif;font-weight:var(--hw);font-size:1.25rem;letter-spacing:var(--ls);text-transform:var(--tt);text-decoration:none;text-align:center;line-height:1.15}
.sb-zbar-cta{justify-self:end;display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:var(--rb);border:1.5px solid var(--ink);font-weight:700;font-size:.92rem;text-decoration:none;white-space:nowrap;transition:background .15s,color .15s}
.sb-zbar-cta:hover{background:var(--ink);color:var(--bg)}
.sb-zbar-menu{display:none;justify-self:end;position:relative}
.sb-zbar-menu summary{list-style:none;cursor:pointer;display:grid;place-items:center;width:46px;height:46px;border-radius:var(--rb);border:1.5px solid currentColor}
.sb-zbar-menu summary::-webkit-details-marker{display:none}
.sb-zbar-menu summary span,.sb-zbar-menu summary span::before,.sb-zbar-menu summary span::after{display:block;width:18px;height:2px;background:currentColor;border-radius:2px;position:relative;transition:transform .2s}
.sb-zbar-menu summary span::before,.sb-zbar-menu summary span::after{content:"";position:absolute;left:0}
.sb-zbar-menu summary span::before{top:-6px}.sb-zbar-menu summary span::after{top:6px}
.sb-zbar-menu[open] summary span{background:transparent}
.sb-zbar-menu[open] summary span::before{transform:translateY(6px) rotate(45deg)}
.sb-zbar-menu[open] summary span::after{transform:translateY(-6px) rotate(-45deg)}
.sb-zbar-panel{position:absolute;right:0;top:calc(100% + 10px);display:grid;gap:4px;min-width:230px;padding:12px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 20px 40px -16px rgba(0,0,0,.4)}
.sb-zbar-panel a:not(.sb-btn){padding:10px 12px;text-decoration:none;font-weight:600;border-radius:8px}
.sb-zbar-panel a:not(.sb-btn):hover{background:color-mix(in srgb,var(--ink) 7%,transparent)}
.sb-zbar-panel .sb-btn{justify-content:center;margin-top:6px}
@container (max-width:900px){.sb-zbar{grid-template-columns:1fr auto}.sb-zbar-links,.sb-zbar-cta{display:none}.sb-zbar-brand{text-align:left}.sb-zbar-menu{display:block}}

/* Event hero */
.sb-zhe-top{display:grid;grid-template-columns:1fr 300px;gap:clamp(30px,5cqi,70px);align-items:start}
.sb-zbadge-wrap{position:relative;padding-top:70px;justify-self:center}
.sb-zbadge-strap{position:absolute;left:50%;top:-40px;width:34px;height:126px;transform:translateX(-50%);background:repeating-linear-gradient(45deg,var(--accent) 0 8px,color-mix(in srgb,var(--accent) 70%,var(--ink)) 8px 16px);border-radius:3px}
.sb-zbadge{position:relative;width:250px;padding:44px 24px 22px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 30px 50px -26px rgba(0,0,0,.55);transform:rotate(3deg);transform-origin:top center;animation:sbZswing 5s ease-in-out infinite alternate;border-top:10px solid var(--accent)}
@keyframes sbZswing{from{transform:rotate(3deg)}to{transform:rotate(-2deg)}}
.sb-zbadge-hole{position:absolute;left:50%;top:12px;width:44px;height:10px;transform:translateX(-50%);border-radius:99px;background:var(--bg);box-shadow:inset 0 1px 3px rgba(0,0,0,.3)}
.sb-zbadge-ev{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.3rem;line-height:1.1}
.sb-zbadge-date{margin:6px 0 26px;font-size:.85rem;color:var(--muted);font-weight:600}
.sb-zbadge-name{margin:0;font-family:var(--fh),sans-serif;font-size:1.7rem;line-height:1.1}
.sb-zbadge-role{display:inline-block;margin:10px 0 22px;padding:4px 12px;border-radius:99px;background:var(--ink);color:var(--bg);font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.sb-zbadge-code{display:flex;gap:3px;height:34px}
.sb-zbadge-code i{width:var(--w);background:var(--ink)}
.sb-zhe-photo{position:relative;margin-top:clamp(36px,5cqi,60px);border-radius:var(--rc);overflow:hidden}
.sb-zhe-photo img{display:block;width:100%;aspect-ratio:21/8;object-fit:cover}
.sb-zhe-facts{position:absolute;left:clamp(10px,2cqi,22px);right:clamp(10px,2cqi,22px);bottom:clamp(10px,2cqi,22px);margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:2px;border-radius:calc(var(--rc) * .7);overflow:hidden}
.sb-zhe-facts div{padding:14px 18px;background:var(--surface);color:var(--ink)}
.sb-zhe-facts dt{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sb-zhe-facts dd{margin:2px 0 0;font-weight:700}
@container (max-width:860px){.sb-zhe-top{grid-template-columns:1fr}.sb-zbadge-wrap{padding-top:50px}.sb-zhe-photo img{aspect-ratio:4/3}.sb-zhe-facts{position:static;margin-top:0;border-radius:0}}

/* Cause hero */
.sb-zhd{position:relative;overflow:hidden;color:#fff;min-height:clamp(560px,56cqi,700px);display:flex;align-items:center}
.sb-zhd-bg{position:absolute;inset:0}
.sb-zhd-bg img{width:100%;height:100%;object-fit:cover}
.sb-zhd-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.72),rgba(0,0,0,.25) 70%)}
.sb-zhd-in{position:relative;z-index:1;width:100%;box-sizing:border-box;display:grid;grid-template-columns:1fr 360px;gap:clamp(30px,5cqi,70px);align-items:center;padding-top:clamp(50px,7cqi,90px);padding-bottom:clamp(50px,7cqi,90px)}
.sb-zhd-k{margin:0 0 14px;font-weight:700;font-size:.85rem;letter-spacing:.12em;text-transform:uppercase}
.sb-zhd .sb-h1{color:#fff}
.sb-zhd .sb-lead{color:rgba(255,255,255,.9)}
.sb-zhd .sb-zhl{color:#fff;text-decoration-color:var(--accent)}
.sb-zhd .sb-ghost{color:#fff!important;border-color:rgba(255,255,255,.8);background:transparent}
.sb-zgive{display:grid;gap:14px;padding:26px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 30px 60px -30px rgba(0,0,0,.6)}
.sb-zgive-t{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.4rem}
.sb-zgive-freq{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:999px;background:color-mix(in srgb,var(--ink) 7%,transparent)}
.sb-zgive-freq button{border:0;background:none;color:inherit;font-family:inherit;cursor:pointer;padding:9px;text-align:center;border-radius:999px;font-weight:700;font-size:.9rem;text-decoration:none}
.sb-zgive-freq button.on{background:var(--ink);color:var(--bg)}
.sb-zgive-amt{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.sb-zgive-amt button{display:block;width:100%;background:none;color:inherit;font-family:inherit;cursor:pointer;padding:14px;text-align:center;border-radius:calc(var(--rc) * .5);border:1.5px solid color-mix(in srgb,var(--ink) 18%,transparent);font-weight:800;font-size:1.15rem;text-decoration:none;transition:border-color .15s}
.sb-zgive-amt button:hover{border-color:var(--ink)}
.sb-zgive-amt button.on{border-color:var(--ink);background:var(--ink);color:var(--bg)}
.sb-zgive-line{display:flex;gap:8px;align-items:center;margin:0;font-size:.9rem;color:var(--muted)}
.sb-zgive .sb-btn{justify-content:center;min-height:54px}
.sb-zgive small{text-align:center;color:var(--muted);font-size:.8rem}
@container (max-width:860px){.sb-zhd-in{grid-template-columns:1fr}.sb-zgive{max-width:420px}}

/* Stamp hero */
.sb-zhs{display:grid;grid-template-columns:1fr 1fr;min-height:clamp(520px,54cqi,700px)}
.sb-zhs-photo{position:relative;border-radius:0 calc(var(--rc) * 2) calc(var(--rc) * 2) 0;overflow:visible}
.sb-zhs-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
.sb-zhs-stamp{right:-66px;bottom:12%;z-index:2}
.sb-zhs-text{display:flex;flex-direction:column;justify-content:center;padding:clamp(50px,7cqi,90px) clamp(18px,5cqi,80px) clamp(50px,7cqi,90px) clamp(80px,9cqi,130px);max-width:620px}
.sb-zhs-flip .sb-zhs-photo{order:2;border-radius:calc(var(--rc) * 2) 0 0 calc(var(--rc) * 2)}
.sb-zhs-flip .sb-zhs-stamp{right:auto;left:-66px}
.sb-zhs-flip .sb-zhs-text{padding-left:clamp(18px,5cqi,80px);padding-right:clamp(80px,9cqi,130px);justify-self:end}
.sb-zhs-info{display:flex;flex-wrap:wrap;gap:14px 34px;margin:34px 0 0;padding-top:22px;border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-zhs-info dt{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sb-zhs-info dd{margin:3px 0 0;font-weight:600}
@container (max-width:860px){.sb-zhs{grid-template-columns:1fr}.sb-zhs-photo,.sb-zhs-flip .sb-zhs-photo{order:0;min-height:58cqi;border-radius:0 0 calc(var(--rc) * 2) calc(var(--rc) * 2)}.sb-zhs-stamp,.sb-zhs-flip .sb-zhs-stamp{right:18px;left:auto;bottom:-56px;width:112px;height:112px}.sb-zhs-text,.sb-zhs-flip .sb-zhs-text{padding:70px clamp(18px,4cqi,40px) 50px}}

/* App hero */
.sb-zha .sb-wrap{display:grid;grid-template-columns:1fr 1fr;gap:clamp(36px,6cqi,80px);align-items:center}
.sb-zha-facts{list-style:none;padding:0;margin:30px 0 0;display:grid;gap:10px}
.sb-zha-facts li{display:flex;gap:10px;align-items:center;font-weight:600}
.sb-zha-media{position:relative;padding:0 0 40px 0}
.sb-zha-photo{width:82%;margin-left:auto;border-radius:var(--rc);overflow:hidden;aspect-ratio:4/4.6}
.sb-zha-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sb-zphone{position:absolute;left:0;bottom:0;width:min(230px,52%);padding:30px 16px 18px;border-radius:30px;background:var(--surface);color:var(--ink);border:7px solid var(--ink);box-shadow:0 30px 50px -24px rgba(0,0,0,.55)}
.sb-zphone-notch{position:absolute;left:50%;top:8px;width:56px;height:8px;border-radius:99px;transform:translateX(-50%);background:var(--ink)}
.sb-zphone-day{margin:0;font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sb-zphone-t{margin:2px 0 12px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.1rem;line-height:1.2}
.sb-zphone ol{list-style:none;padding:0;margin:0;display:grid;gap:6px}
.sb-zphone li{display:grid;grid-template-columns:18px 1fr;gap:2px 8px;align-items:center;padding:8px 10px;border-radius:12px;background:color-mix(in srgb,var(--ink) 5%,transparent);font-size:.82rem}
.sb-zphone li small{grid-column:2;color:var(--muted)}
.sb-zphone-c{grid-row:span 2;width:16px;height:16px;border-radius:50%;border:2px solid color-mix(in srgb,var(--ink) 30%,transparent)}
.sb-zphone li.done .sb-zphone-c{border-color:var(--accent);background:var(--accent)}
.sb-zphone-go{margin:12px 0 0;padding:10px;border-radius:999px;background:var(--accent);color:var(--accent-ink);text-align:center;font-weight:700;font-size:.85rem}
@container (max-width:860px){.sb-zha .sb-wrap{grid-template-columns:1fr}.sb-zha-media{display:grid;padding:0}.sb-zha-photo,.sb-zphone{grid-area:1/1}.sb-zha-photo{aspect-ratio:auto;height:100%;min-height:320px}.sb-zphone{position:relative;align-self:end;margin:40px 0 -24px}}

/* Agenda */
.sb-zag{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:clamp(16px,2.6cqi,30px)}
.sb-zag-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0 0 12px;padding:14px 18px;border-radius:calc(var(--rc) * .7);background:var(--inv-bg);color:var(--inv-ink)}
.sb-zag-h b{font-family:var(--fh),sans-serif;font-size:1.2rem}
.sb-zag-h span{opacity:.8;font-size:.9rem}
.sb-zag ol{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.sb-zag li{display:grid;grid-template-columns:62px 1fr auto;gap:14px;align-items:start;padding:14px 16px;border-radius:calc(var(--rc) * .7);background:var(--surface);transition:transform .2s}
.sb-zag li:hover{transform:translateX(4px)}
.sb-zag time{font-weight:800;font-variant-numeric:tabular-nums}
.sb-zag-t{margin:0;font-weight:700;line-height:1.35}
.sb-zag-w{margin:3px 0 0;font-size:.9rem;color:var(--muted)}
.sb-zag-tag{padding:3px 10px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--ink) 20%,transparent);font-size:.75rem;font-weight:700;white-space:nowrap}
.sb-zag-break{background:transparent!important;border:1.5px dashed color-mix(in srgb,var(--ink) 18%,transparent);color:var(--muted)}
.sb-zag-break .sb-zag-t{font-weight:500}
@container (max-width:820px){.sb-zag{grid-template-columns:1fr}}
@container (max-width:440px){.sb-zag li{grid-template-columns:52px 1fr}.sb-zag-tag{grid-column:2;justify-self:start}}

/* Speakers */
.sb-zsp{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:clamp(18px,2.6cqi,28px);max-width:1040px;margin:0 auto}
.sb-zsp-c{padding:26px 22px;border-radius:var(--rc);background:var(--surface);text-align:center;transition:transform .25s}
.sb-zsp-c:hover{transform:translateY(-4px)}
.sb-zsp-av{display:grid;place-items:center;width:96px;height:96px;margin:0 auto 18px;border-radius:50%;background:color-mix(in srgb,var(--accent) 18%,var(--surface));color:var(--ink);font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:2rem;box-shadow:0 0 0 4px var(--surface),0 0 0 6px var(--accent);transform:rotate(var(--r))}
.sb-zsp-role{margin:4px 0 0;font-size:.9rem;color:var(--muted)}
.sb-zsp-talk{margin:14px 0 0;padding-top:14px;border-top:1px dashed color-mix(in srgb,var(--ink) 20%,transparent);font-weight:600;font-style:italic}

/* Passes */
.sb-zps{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:clamp(16px,2.4cqi,26px);max-width:1080px;margin:0 auto;align-items:stretch}
.sb-zps-c{display:flex;flex-direction:column;border-radius:var(--rc);background:var(--surface);overflow:hidden;box-shadow:0 20px 40px -32px rgba(0,0,0,.5);transition:transform .25s}
.sb-zps-c:hover{transform:translateY(-6px) rotate(-.6deg)}
.sb-zps-band{position:relative;padding:34px 22px 16px;background:color-mix(in srgb,var(--ink) 8%,transparent);text-align:center}
.sb-zps-band p{margin:0;font-size:.78rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.sb-zps-hole{position:absolute;left:50%;top:12px;width:40px;height:9px;transform:translateX(-50%);border-radius:99px;background:var(--bg)}
.sb-zps-f .sb-zps-band{background:var(--accent);color:var(--accent-ink)}
.sb-zps-b{flex:1;display:flex;flex-direction:column;padding:24px 24px 26px}
.sb-zps-price{display:flex;align-items:baseline;gap:8px;margin:10px 0 0}
.sb-zps-price b{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:2.5rem;line-height:1}
.sb-zps-price span{color:var(--muted);font-size:.9rem}
.sb-zps-b ul{flex:1;margin:18px 0 24px;padding:0 0 0 18px;display:grid;gap:8px;align-content:start}
.sb-zps-b li::marker{color:var(--accent)}
.sb-zps-b .sb-btn{justify-content:center}
.sb-zps-b small{margin-top:10px;text-align:center;color:var(--muted);font-size:.82rem}
.sb-zps-f{outline:2px solid var(--ink);outline-offset:-2px}
@container (max-width:860px){.sb-zps{grid-template-columns:1fr;max-width:480px}}

/* Impact */
.sb-zim{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,5cqi,80px);align-items:start}
.sb-zim-l{list-style:none;padding:0;margin:0;display:grid}
.sb-zim-l li{display:grid;grid-template-columns:minmax(110px,auto) 56px 1fr;gap:20px;align-items:center;padding:20px 0;border-bottom:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-zim-l li:first-child{border-top:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-zim-a{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:clamp(2rem,1.2rem + 2.4cqi,3rem);line-height:1}
.sb-zim-ic .sb-zi{width:52px;height:52px}
.sb-zim-l p{margin:0;font-size:1.05rem}
@container (max-width:820px){.sb-zim{grid-template-columns:1fr}}
@container (max-width:480px){.sb-zim-l li{grid-template-columns:auto 1fr;gap:6px 16px}.sb-zim-ic{display:none}.sb-zim-l p{grid-column:1/-1}}

/* Spaces */
.sb-zspc{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:clamp(18px,3cqi,32px)}
.sb-zspc-ph{position:relative;border-radius:var(--rc);overflow:hidden;aspect-ratio:4/3;margin-bottom:18px}
.sb-zspc-ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}
.sb-zspc-c:hover .sb-zspc-ph img{transform:scale(1.04)}
.sb-zspc-ph span{position:absolute;left:12px;top:12px;padding:5px 12px;border-radius:999px;background:var(--bg);color:var(--ink);font-size:.8rem;font-weight:700}
.sb-zspc-c>p{margin:8px 0 0;color:var(--muted)}
.sb-zspc-c dl{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}
.sb-zspc-c dl div{padding:8px 14px;border-radius:calc(var(--rc) * .5);border:1.5px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-zspc-c dt{font-size:.7rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-zspc-c dd{margin:0;font-weight:700}

/* Mosaic */
.sb-zmo{display:grid;gap:clamp(10px,1.6cqi,18px);grid-template-columns:1.4fr 1fr;grid-auto-rows:clamp(160px,20cqi,260px)}
.sb-zmo figure{position:relative;margin:0;border-radius:var(--rc);overflow:hidden}
.sb-zmo img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s}
.sb-zmo figure:hover img{transform:scale(1.05)}
.sb-zmo figcaption{position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:var(--bg);color:var(--ink);font-size:.82rem;font-weight:700}
.sb-zmo figure:first-child{grid-row:span 2}
.sb-zmo-4{grid-template-columns:1.4fr 1fr 1fr}
.sb-zmo-4 figure:nth-child(2){grid-column:span 2}
@container (max-width:640px){.sb-zmo,.sb-zmo-4{grid-template-columns:1fr 1fr;grid-auto-rows:42cqi}.sb-zmo figure:first-child{grid-column:1/-1;grid-row:auto}.sb-zmo-4 figure:nth-child(2){grid-column:auto}}

/* Chalkboard menu */
.sb-zmn{padding:clamp(30px,5cqi,64px);border-radius:calc(var(--rc) * 1.2);background:var(--inv-bg);color:var(--inv-ink);box-shadow:inset 0 0 0 10px color-mix(in srgb,var(--inv-ink) 8%,transparent)}
.sb-zmn .sb-h2{color:inherit}
.sb-zmn .sb-intro{color:inherit;opacity:.8}
.sb-zmn .sb-zhl{color:inherit}
.sb-zmn .sb-zk{color:inherit}
.sb-zmn-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:clamp(26px,4cqi,56px)}
.sb-zmn-h{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.3rem}
.sb-zmn .sb-ki .s{stroke:currentColor}
.sb-zmn ul{list-style:none;padding:0;margin:0;display:grid;gap:14px}
.sb-zmn li p{display:flex;align-items:baseline;gap:10px;margin:0}
.sb-zmn li span{flex:1;border-bottom:2px dotted color-mix(in srgb,var(--inv-ink) 35%,transparent);transform:translateY(-4px)}
.sb-zmn li em{font-style:normal;font-weight:800}
.sb-zmn li small{display:block;margin-top:2px;opacity:.75;font-size:.88rem}
.sb-zmn-note{margin:30px 0 0;text-align:center;opacity:.8;font-size:.92rem}

/* Bags */
.sb-zbg{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:clamp(18px,2.6cqi,28px)}
.sb-page .sb-zbg-c{position:relative;display:flex;flex-direction:column;padding:34px 18px 18px;border-radius:10px 10px var(--rc) var(--rc);background:var(--inv-bg);color:var(--inv-ink);text-decoration:none;transition:transform .25s}
.sb-zbg-c:hover{transform:translateY(-6px)}
.sb-zbg-fold{position:absolute;left:0;right:0;top:0;height:18px;border-radius:10px 10px 0 0;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--inv-ink) 18%,transparent) 0 2px,transparent 2px 10px)}
.sb-zbg-label{display:grid;gap:6px;padding:18px;border-radius:calc(var(--rc) * .6);background:var(--surface);color:var(--ink);text-align:center}
.sb-zbg-label>small{font-size:.72rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.sb-zbg-label>b{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.35rem;line-height:1.15}
.sb-zbg-notes{font-size:.9rem;color:var(--muted);font-style:italic}
.sb-zbg-roast{display:flex;justify-content:center;align-items:center;gap:5px;margin-top:6px}
.sb-zbg-roast small{margin-right:6px;font-size:.72rem;font-weight:700;color:var(--muted)}
.sb-zbg-roast i{width:10px;height:10px;border-radius:50%;border:1.5px solid var(--ink)}
.sb-zbg-roast i.on{background:var(--ink)}
.sb-zbg-foot{display:flex;justify-content:space-between;align-items:baseline;margin-top:14px;padding:0 4px}
.sb-zbg-foot span{opacity:.8;font-size:.88rem}
.sb-zbg-foot b{font-size:1.2rem}

/* Price list */
.sb-zpr{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:clamp(24px,4cqi,56px)}
.sb-zpr-h{display:flex;align-items:center;gap:10px;margin:0 0 6px;padding-bottom:12px;border-bottom:2px solid var(--ink);font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.3rem}
.sb-zpr ul{list-style:none;padding:0;margin:0}
.sb-zpr li{display:grid;grid-template-columns:1fr auto;gap:16px;align-items:start;padding:16px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-zpr-n{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:0}
.sb-zpr-n span{padding:2px 10px;border-radius:999px;background:color-mix(in srgb,var(--ink) 7%,transparent);font-size:.78rem;font-weight:700}
.sb-zpr-t{margin:4px 0 0;color:var(--muted);font-size:.94rem}
.sb-zpr em{font-style:normal;font-weight:800;font-size:1.1rem;white-space:nowrap}
@container (max-width:420px){.sb-zpr{grid-template-columns:1fr}}

/* Steps */
.sb-zst{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:clamp(18px,3cqi,36px);text-align:center}
.sb-zst li{position:relative}
.sb-zst li+li::before{content:"";position:absolute;top:44px;right:calc(50% + 56px);width:calc(100% - 112px + clamp(18px,3cqi,36px));border-top:3px dotted color-mix(in srgb,var(--ink) 30%,transparent)}
.sb-zst-n{display:grid;place-items:center;width:88px;height:88px;margin:0 auto 18px;border-radius:50%;border:2px dashed var(--ink);font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.7rem;transform:rotate(-8deg);background:var(--bg);box-shadow:inset 0 0 0 6px var(--bg),inset 0 0 0 40px color-mix(in srgb,var(--accent) 22%,var(--bg))}
.sb-zst li p{margin:8px auto 0;color:var(--muted);max-width:30ch}
@container (max-width:760px){.sb-zst{grid-template-columns:1fr 1fr}.sb-zst li::before{display:none}}
@container (max-width:460px){.sb-zst{grid-template-columns:1fr}}

/* Program */
.sb-zpg-bar{display:flex;gap:4px;height:58px;margin-bottom:22px}
.sb-zpg-bar span{flex:var(--w);display:flex;align-items:center;padding:0 16px;border-radius:calc(var(--rc) * .5);background:color-mix(in srgb,var(--accent) calc(var(--o) * 100%),var(--surface));min-width:0}
.sb-zpg-bar b{font-size:.85rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink)}
.sb-zpg-bar span:last-child{background:var(--accent)}
.sb-zpg-bar span:last-child b{color:var(--accent-ink)}
.sb-zpg{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:clamp(16px,2.4cqi,26px)}
.sb-zpg li{padding:22px;border-radius:var(--rc);border:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-zpg-k{margin:0 0 6px;font-size:.78rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sb-zpg li p:last-child{margin:8px 0 0;color:var(--muted)}
@container (max-width:560px){.sb-zpg-bar{display:none}}

/* About */
.sb-zab{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(36px,6cqi,90px);align-items:center}
.sb-zab-media{position:relative;max-width:440px;justify-self:center;width:100%}
.sb-zab-photo{border-radius:50%;overflow:hidden;aspect-ratio:1;box-shadow:0 0 0 10px var(--surface)}
.sb-zab-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sb-zab-stamp{right:-4px;bottom:4px}
.sb-zab-q{margin:0 0 20px;padding-left:20px;border-left:4px solid var(--accent);font-family:var(--fh),serif;font-size:clamp(1.3rem,1rem + 1cqi,1.7rem);line-height:1.35;font-style:italic}
.sb-zab-text>p:not(.sb-zk){margin:14px 0 0;color:var(--muted)}
.sb-zab-text .sb-h2{margin-bottom:20px}
.sb-zab-facts{display:flex;flex-wrap:wrap;gap:12px;list-style:none;padding:0;margin:26px 0 0}
.sb-zab-facts li{display:grid;padding:12px 18px;border-radius:calc(var(--rc) * .6);background:var(--surface)}
.sb-zab-facts b{font-size:1.05rem}
.sb-zab-facts span{font-size:.8rem;color:var(--muted)}
@container (max-width:820px){.sb-zab{grid-template-columns:1fr}.sb-zab-media{max-width:320px}}

/* Notes */
.sb-zno{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:clamp(16px,2.4cqi,26px)}
.sb-zno article{padding:26px;border-radius:var(--rc);border:2px dashed color-mix(in srgb,var(--ink) 20%,transparent);transition:border-color .2s}
.sb-zno article:hover{border-color:var(--accent)}
.sb-zno .sb-zi{margin-bottom:16px}
.sb-zno p{margin:8px 0 0;color:var(--muted)}

/* FAQ */
.sb-zfq{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start;max-width:1080px;margin:0 auto}
.sb-zfq details{padding:0 22px;border-radius:var(--rc);background:var(--surface);transition:box-shadow .2s}
.sb-zfq details[open]{box-shadow:inset 0 0 0 2px var(--ink)}
.sb-zfq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;padding:20px 0;font-weight:700}
.sb-zfq summary::-webkit-details-marker{display:none}
.sb-zfq summary i{flex:none;width:12px;height:12px;margin-top:6px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg);transition:transform .2s}
.sb-zfq details[open] summary i{transform:rotate(-135deg) translate(-4px,-4px)}
.sb-zfq p{margin:0;padding:0 0 22px;color:var(--muted)}
@container (max-width:760px){.sb-zfq{grid-template-columns:1fr}}

/* Visit */
.sb-zv{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(30px,5cqi,80px);align-items:center}
.sb-zv-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:30px 0 0}
.sb-zv-info dt{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sb-zv-info dd{margin:4px 0 0;font-weight:600;overflow-wrap:anywhere}
.sb-zv-info a{text-decoration:none}
.sb-zv-card{border-radius:calc(var(--rc) * 1.2);background:var(--surface);color:var(--ink);overflow:hidden;box-shadow:0 30px 60px -40px rgba(0,0,0,.5)}
.sb-zv-map{position:relative;height:150px}
.sb-zv-map svg{position:absolute;inset:0;width:100%;height:100%}
.sb-zv-map .m0{fill:color-mix(in srgb,var(--ink) 5%,var(--surface))}
.sb-zv-map .m1{fill:none;stroke:color-mix(in srgb,var(--ink) 14%,transparent);stroke-width:7}
.sb-zv-map .m2{fill:none;stroke:color-mix(in srgb,var(--accent) 40%,var(--surface));stroke-width:12}
.sb-zv-map .m3{fill:color-mix(in srgb,var(--accent) 22%,transparent)}
.sb-zv-pin{position:absolute;left:calc(80 / 300 * 100%);top:calc(96 / 140 * 100%);width:30px;height:30px;margin:-30px 0 0 -15px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--ink);box-shadow:inset 0 0 0 8px var(--ink),inset 0 0 0 20px var(--surface)}
.sb-zv-addr{display:grid;margin:0;padding:22px 24px 6px}
.sb-zv-addr b{font-size:1.1rem}
.sb-zv-addr span{color:var(--muted)}
.sb-zv-hours{width:calc(100% - 48px);margin:10px 24px 24px;border-collapse:collapse;font-size:.95rem}
.sb-zv-hours th{text-align:left;font-weight:600;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-zv-hours td{text-align:right;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--ink) 10%,transparent);font-variant-numeric:tabular-nums}
@container (max-width:860px){.sb-zv{grid-template-columns:1fr}.sb-zv-card{max-width:460px}}

/* Closing band */
.sb-zc{position:relative;display:grid;grid-template-columns:1fr auto;gap:30px;align-items:center;padding:clamp(34px,5cqi,64px);padding-left:clamp(34px,13cqi,190px);border-radius:calc(var(--rc) * 1.3);background:var(--inv-bg);color:var(--inv-ink)}
.sb-zc .sb-h2{color:inherit}
.sb-zc .sb-zhl{color:inherit;text-decoration-color:var(--accent)}
.sb-zc p{margin:12px 0 0;opacity:.85;max-width:54ch}
.sb-zc-stamp{left:clamp(-30px,-2cqi,-10px);top:50%;margin-top:-66px}
.sb-zc-go{display:flex;flex-wrap:wrap;gap:12px}
.sb-zc .sb-btn:not(.sb-ghost),.sb-zc-stamp{box-shadow:0 0 0 1px color-mix(in srgb,var(--inv-ink) 40%,transparent),0 14px 30px -16px rgba(0,0,0,.55)}
.sb-zc .sb-ghost{color:var(--inv-ink)!important;border-color:color-mix(in srgb,var(--inv-ink) 60%,transparent);background:transparent}
@container (max-width:760px){.sb-zc{grid-template-columns:1fr;padding:110px 26px 34px;text-align:center}.sb-zc-stamp{left:50%;top:-40px;margin:0 0 0 -66px}.sb-zc p{margin-left:auto;margin-right:auto}.sb-zc-go{justify-content:center}}

/* Footer */
.sb-zfoot{margin-top:clamp(20px,4cqi,40px);color:var(--inv-ink)}
.sb-zfoot-wave{display:block;width:100%;height:clamp(18px,3cqi,40px)}
.sb-zfoot-wave path{fill:var(--inv-bg)}
.sb-zfoot-in{background:var(--inv-bg);padding:clamp(30px,5cqi,56px) 0 26px;margin-top:-1px;text-align:center}
.sb-zfoot-brand{margin:0;font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(1.6rem,1rem + 2.4cqi,2.6rem);letter-spacing:var(--ls);text-transform:var(--tt);line-height:1.1}
.sb-zfoot-text{margin:10px auto 0;opacity:.78;max-width:50ch}
.sb-zfoot-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 24px;margin:26px 0 0;font-weight:600}
.sb-zfoot a{text-decoration:none}
.sb-zfoot-links a:hover,.sb-zfoot-cols a:hover,.sb-zfoot-bottom a:hover{text-decoration:underline;text-underline-offset:4px}
.sb-zfoot-cols{display:flex;flex-wrap:wrap;justify-content:center;gap:24px 70px;margin:34px 0 0}
.sb-zfoot-cols p{margin:0 0 8px;font-size:.75rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.7}
.sb-zfoot-cols ul{list-style:none;padding:0;margin:0;display:grid;gap:6px}
.sb-zfoot-cols li{overflow-wrap:anywhere}
.sb-zfoot-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;margin-top:clamp(30px,5cqi,50px);padding-top:18px;border-top:1px solid color-mix(in srgb,var(--inv-ink) 18%,transparent);font-size:.88rem;text-align:left}
.sb-zfoot-bottom p{margin:0;opacity:.75}
.sb-zfoot-bottom ul{display:flex;flex-wrap:wrap;gap:16px;list-style:none;padding:0;margin:0}

/* Luxe Minimal draws every button as an outline in the text colour: keep the
   buttons readable on the dark, accent and photo panels. */
.sb-page[data-sb-style="luxeserif"] :is(.sb-zc,.sb-zhd) .sb-btn{color:#fff!important;border-color:currentColor}
.sb-page[data-sb-style="luxeserif"] .sb-zc .sb-btn{color:var(--inv-ink)!important}
.sb-page[data-sb-style="luxeserif"] .sb-zgive .sb-btn{color:var(--ink)!important}

@media (prefers-reduced-motion:reduce){.sb-zstamp svg,.sb-zbadge{animation:none}.sb-zag li,.sb-zsp-c,.sb-zps-c,.sb-zspc-ph img,.sb-zmo img,.sb-zbg-c{transition:none}}
`;

  const api = { blocks, css, ICONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SBST_LOCAL = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
