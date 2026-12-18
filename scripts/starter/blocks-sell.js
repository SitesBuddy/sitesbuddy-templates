/* SitesBuddy Starter Templates: selling and coaching designs (Robert 2026-12-18:
   "use different pattern and design, not just the one from current templates").
   A new family of sections for sales pages, online courses, coaches,
   therapists, freelancers and estate agents: marker-pen highlights, a product
   stage with a price sticker, a course player card, an arched calm portrait,
   fanned project cards, a property search bar, before and after panels,
   sticky notes, a ticket-shaped offer, folder-tab plans, a letter with a
   pinned photo, browser-framed case studies, listing cards, a drawn area map
   and a booking calendar card.
   Same rules as blocks.js: plain HTML, every colour, font and shape from the
   CSS variables, so the look switch keeps working. Class names start with sb-x,
   block names with x-. Drawn icons share the .sb-ki classes of the class family. */
(function (root) {
  'use strict';

  const S = 'class="s"';
  // 64x64 drawn icons in the class family style (f = accent, l = light, s = outline).
  const ICONS = {
    book: `<path class="l" d="M8 14c8-3 16-3 24 2v38c-8-5-16-5-24-2z"/><path class="f" d="M56 14c-8-3-16-3-24 2v38c8-5 16-5 24-2z"/><path ${S} d="M8 14c8-3 16-3 24 2 8-5 16-5 24-2v38c-8-3-16-3-24 2-8-5-16-5-24-2zM32 16v38"/>`,
    laptop: `<rect class="l" x="12" y="14" width="40" height="28" rx="3"/><path class="f" d="M6 46h52l-4 6H10z"/><path ${S} d="M12 42V17a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v25M6 46h52l-4 6H10zM26 28l4 4 8-8"/>`,
    chat: `<path class="l" d="M8 14h34a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-10 8v-8H8a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z"/><path class="f" d="M50 24h6a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4h-2v8l-10-8H30a4 4 0 0 1-4-4v-2"/><path ${S} d="M8 14h34a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H22l-10 8v-8H8a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4zM14 24h22M14 31h14"/>`,
    compass: `<circle class="l" cx="32" cy="32" r="24"/><path class="f" d="M40 22l-5 15-11 5 5-15z"/><path ${S} d="M32 8a24 24 0 1 1 0 48 24 24 0 1 1 0-48M40 22l-5 15-11 5 5-15zM32 4v4M32 56v4M4 32h4M56 32h4"/>`,
    house: `<path class="l" d="M12 30L32 12l20 18v24H12z"/><path class="f" d="M26 54V40h12v14z"/><path ${S} d="M6 32L32 9l26 23M12 27v27h40V27M26 54V40h12v14"/>`,
    key: `<circle class="f" cx="20" cy="38" r="12"/><path ${S} d="M20 26a12 12 0 1 1 0 24 12 12 0 1 1 0-24M29 30l24-20M44 18l6 6M38 23l5 5"/><circle class="l" cx="20" cy="38" r="4"/>`,
    bed: `<path class="l" d="M6 34h52v12H6z"/><path class="f" d="M12 24h16v10H12z"/><path ${S} d="M6 20v32M58 52V38a4 4 0 0 0-4-4H6M6 46h52M12 24h16v10H12z"/>`,
    bath: `<path class="l" d="M6 32h52v6a12 12 0 0 1-12 12H18A12 12 0 0 1 6 38z"/><path class="f" d="M12 18a6 6 0 0 1 12 0v2H12z"/><path ${S} d="M4 32h56M6 32v6a12 12 0 0 0 12 12h28a12 12 0 0 0 12-12v-6M14 32V16a6 6 0 0 1 10-4M16 50l-3 6M48 50l3 6"/>`,
    area: `<rect class="l" x="10" y="10" width="44" height="44" rx="3"/><path class="f" d="M10 40h14v14H10z"/><path ${S} d="M10 13a3 3 0 0 1 3-3h38a3 3 0 0 1 3 3v38a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3zM18 4v6M46 4v6M4 18h6M4 46h6M24 22h18v18"/>`,
    check: `<circle class="f" cx="32" cy="32" r="24"/><path ${S} d="M32 8a24 24 0 1 1 0 48 24 24 0 1 1 0-48M21 33l8 8 15-17"/>`,
    pen: `<path class="l" d="M10 54l4-14 28-28 10 10-28 28z"/><path class="f" d="M42 12l6-6 10 10-6 6z"/><path ${S} d="M10 54l4-14 34-34 10 10-34 34zM36 18l10 10M14 40l10 10"/>`,
    layout: `<rect class="l" x="6" y="10" width="52" height="44" rx="4"/><path class="f" d="M6 14a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v6H6z"/><path ${S} d="M6 14a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v36a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4zM6 20h52M26 20v34M32 30h20M32 38h14"/>`,
    code: `<rect class="l" x="6" y="10" width="52" height="44" rx="4"/><path class="f" d="M30 46l6-28h4l-6 28z"/><path ${S} d="M6 14a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4v36a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4zM22 24l-8 8 8 8M42 24l8 8-8 8"/>`,
    chart: `<path class="l" d="M8 8h48v48H8z"/><path class="f" d="M16 40h8v10h-8zM28 30h8v20h-8zM40 20h8v30h-8z"/><path ${S} d="M8 8v48h48M16 40h8v10h-8zM28 30h8v20h-8zM40 20h8v30h-8z"/>`,
    sofa: `<path class="l" d="M12 22a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v10H12z"/><path class="f" d="M6 32a5 5 0 0 1 10 0v4h32v-4a5 5 0 0 1 10 0v16H6z"/><path ${S} d="M12 28v-6a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v6M6 32a5 5 0 0 1 10 0v4h32v-4a5 5 0 0 1 10 0v16H6zM12 48v6M52 48v6"/>`,
    shield: `<path class="l" d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14z"/><path class="f" d="M32 6v52C20 54 10 44 10 30V14z"/><path ${S} d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14zM22 31l7 7 13-14"/>`,
    gift: `<rect class="l" x="10" y="26" width="44" height="28" rx="3"/><path class="f" d="M6 18h52v10H6zM28 26h8v28h-8z"/><path ${S} d="M6 18h52v10H6zM10 28v26h44V28M32 18v36M32 18c-4-10-16-10-14-2 1 3 8 2 14 2 6 0 13 1 14-2 2-8-10-8-14 2"/>`,
    play2: `<rect class="l" x="6" y="12" width="52" height="40" rx="6"/><path class="f" d="M27 23l14 9-14 9z"/><path ${S} d="M6 18a6 6 0 0 1 6-6h40a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6zM27 23l14 9-14 9z"/>`,
    path: `<circle class="f" cx="14" cy="48" r="6"/><circle class="l" cx="50" cy="16" r="8"/><path ${S} d="M14 48c0-14 12-10 18-18s4-14 18-14M14 42a6 6 0 1 1 0 12 6 6 0 1 1 0-12M50 8a8 8 0 1 1 0 16 8 8 0 1 1 0-16"/>`,
    calendar2: `<rect class="l" x="8" y="14" width="48" height="40" rx="5"/><path class="f" d="M8 19a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v7H8z"/><path ${S} d="M8 19a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5zM8 26h48M20 8v10M44 8v10M24 40l6 6 10-12"/>`,
    phone: `<rect class="l" x="18" y="6" width="28" height="52" rx="5"/><path class="f" d="M18 14h28v34H18z"/><path ${S} d="M23 6h18a5 5 0 0 1 5 5v42a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5zM28 52h8"/>`,
    download: `<path class="l" d="M10 40h44v14H10z"/><path class="f" d="M26 8h12v18h8L32 42 18 26h8z"/><path ${S} d="M26 8h12v18h8L32 42 18 26h8zM10 40v10a4 4 0 0 0 4 4h36a4 4 0 0 0 4-4V40"/>`,
    pan: `<circle class="l" cx="26" cy="34" r="18"/><path class="f" d="M18 30a8 6 0 0 1 16 0 8 6 0 0 1-16 0z"/><path ${S} d="M26 16a18 18 0 1 1 0 36 18 18 0 1 1 0-36M43 30l15-6M18 30a8 6 0 0 1 16 0 8 6 0 0 1-16 0"/>`,
    bowl: `<path class="l" d="M8 30h48a24 24 0 0 1-48 0z"/><path class="f" d="M14 30c2-6 8-8 12-4 3-6 11-6 13 0 4-4 10-2 11 4z"/><path ${S} d="M8 30h48a24 24 0 0 1-48 0zM22 54h20M24 18c-2-4 2-6 0-10M34 18c-2-4 2-6 0-10"/>`,
  };

  function blocks(h) {
    const { esc, img, btn } = h;
    const C = root.SBST_CLASSES || require('./blocks-classes.js');
    const M = root.SBST_STAGE || require('./blocks-stage.js');
    const ALL = { ...C.ICONS, ...M.ICONS, ...ICONS };
    const icon = (k, cls = 'sb-ki sb-xi') => ALL[k] ? `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${ALL[k]}</svg>` : '';
    const tel = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
    // *word* in a title gets a marker-pen highlight behind it.
    const hl = (t) => esc(t).replace(/\*([^*]+)\*([.,!?]?)/g, '<mark class="sb-xhl">$1</mark>$2');
    const kick = (k, cls = '') => k ? `<p class="sb-xk${cls}"><i></i>${esc(k)}</p>` : '';
    const xh = (c, center) => `<div class="sb-xh${center ? ' sb-xh-c' : ''}">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}</div>`;
    // Filter script for x-listings + x-hero-search (plain JS, no inline handlers).
    // Booking card: shows the real next 7 days (open weekdays from the template), a tap picks
    // a day and time, the button opens an email that already names them. No backend needed.
    const CAL_JS = "(function(){var cal=document.currentScript.closest('[data-sb-cal]');if(!cal)return;var N=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],M=['January','February','March','April','May','June','July','August','September','October','November','December'];var days=[].slice.call(cal.querySelectorAll('.sb-xcal-days button')),times=[].slice.call(cal.querySelectorAll('.sb-xcal-times button')),go=cal.querySelector('.sb-xcal-go'),open={},label=go.textContent;days.forEach(function(b){if(b.classList.contains('on'))open[b.getAttribute('data-wd')]=1;});var t=new Date();t.setHours(12,0,0,0);var first=-1;days.forEach(function(b,k){var d=new Date(t.getTime()+(k+1)*864e5),wd=N[d.getDay()],ok=!!open[wd];b.querySelector('small').textContent=wd;b.querySelector('b').textContent=d.getDate();b.setAttribute('data-date',wd+' '+d.getDate()+' '+M[d.getMonth()]);b.disabled=!ok;b.classList.toggle('on',ok);b.classList.remove('pick');b.setAttribute('aria-pressed','false');if(ok&&first<0)first=k;});function pick(list,b,cls){list.forEach(function(x){var on=x===b;x.classList.toggle(cls,on);x.setAttribute('aria-pressed',on?'true':'false');});}function upd(){var d=cal.querySelector('.sb-xcal-days .pick'),h=cal.querySelector('.sb-xcal-times .on');if(!d||!h){go.textContent=label;return;}var when=d.getAttribute('data-date')+' at '+h.textContent;go.textContent=label+': '+d.querySelector('small').textContent+' '+d.querySelector('b').textContent+', '+h.textContent;var m=cal.getAttribute('data-mail');if(m){var base=m.split('?')[0],q=m.indexOf('?')>0?m.slice(m.indexOf('?')+1):'';var sub=(q.match(/subject=([^&]*)/)||[])[1];sub=sub?decodeURIComponent(sub):cal.getAttribute('data-what');go.href=base+'?subject='+encodeURIComponent(sub+': '+when)+'&body='+encodeURIComponent('Hello,\\n\\nI would like to book: '+cal.getAttribute('data-what')+', '+when+'.\\n\\nMy name:\\nMy phone:\\n');}}if(first>=0)pick(days,days[first],'pick');days.forEach(function(b){b.addEventListener('click',function(){if(!b.disabled){pick(days,b,'pick');upd();}});});times.forEach(function(b){b.addEventListener('click',function(){pick(times,b,'on');upd();});});upd();})();";
    const LIST_JS = "(function(){var sec=document.currentScript.closest('section');if(!sec)return;var cards=[].slice.call(sec.querySelectorAll('.sb-xli-c')),none=sec.querySelector('.sb-xli-none'),pills=[].slice.call(sec.querySelectorAll('.sb-xli-filter button')),form=document.querySelector('[data-sb-search]'),st={deal:'',area:'',type:'',max:0};function uniq(k){var o=[];cards.forEach(function(c){var v=c.getAttribute('data-'+k);if(v&&o.indexOf(v)<0)o.push(v);});return o.sort();}function show(){var n=0;cards.forEach(function(c){var ok=(!st.deal||c.getAttribute('data-deal')===st.deal)&&(!st.area||c.getAttribute('data-area')===st.area)&&(!st.type||c.getAttribute('data-type')===st.type)&&(!st.max||+c.getAttribute('data-price')<=st.max);c.hidden=!ok;if(ok)n++;});if(none)none.hidden=n>0;}function press(list,b){list.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});}pills.forEach(function(b){b.addEventListener('click',function(){press(pills,b);st={deal:b.getAttribute('data-deal')||'',area:'',type:b.getAttribute('data-type')||'',max:0};if(form){form.reset();var tb=[].slice.call(form.querySelectorAll('.sb-xsearch-tabs button'));if(tb[0])press(tb,tb[0]);prices();}show();});});if(!form)return;var tabs=[].slice.call(form.querySelectorAll('.sb-xsearch-tabs button'));var sel={};[].slice.call(form.querySelectorAll('select')).forEach(function(s){sel[s.getAttribute('data-key')]=s;if(s.options.length<2&&(s.getAttribute('data-key')==='area'||s.getAttribute('data-key')==='type'))uniq(s.getAttribute('data-key')).forEach(function(v){s.add(new Option(v,v));});});function deal(){var b=form.querySelector('.sb-xsearch-tabs button.on');return b?b.getAttribute('data-deal'):'';}function prices(){var s=sel.price;if(!s)return;var d=deal();[].slice.call(s.options).forEach(function(o){var od=o.getAttribute('data-deal');o.hidden=!!(od&&d&&od!==d);});if(s.selectedOptions[0]&&s.selectedOptions[0].hidden)s.value='';}tabs.forEach(function(b){b.addEventListener('click',function(){press(tabs,b);prices();});});prices();form.addEventListener('submit',function(e){e.preventDefault();st={deal:deal(),area:sel.area?sel.area.value:'',type:sel.type?sel.type.value:'',max:sel.price?+sel.price.value||0:0};press(pills,null);show();sec.scrollIntoView({behavior:'smooth',block:'start'});});})();";
    const xsec = (id, cls, inner) => `<section id="${id}" class="sb-section sb-x ${cls}"><div class="sb-wrap">${inner}</div></section>`;
    const links = (ls) => (ls || []).map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('');
    const tick = '<svg class="sb-xt" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';
    const cross = '<svg class="sb-xt sb-xt-no" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>';
    // Hand-drawn arrow that points at a button.
    const arrow = '<svg class="sb-xarrow" viewBox="0 0 120 60" aria-hidden="true"><path d="M6 10c20 30 60 40 98 30"/><path d="M92 28l14 12-16 8"/></svg>';
    const initial = (b) => esc(String(b || '').trim().charAt(0).toUpperCase());

    return {
      'x-nav': (c) => `<header id="top-nav" class="sb-xnav"><div class="sb-wrap"><div class="sb-xbar"><a class="sb-xbar-brand" href="#top"><span class="sb-xbar-mark" aria-hidden="true">${initial(c.brand)}</span><span>${esc(c.brand)}</span></a><nav class="sb-xbar-links">${links(c.links)}</nav>${c.cta ? `<a class="sb-xbar-cta" href="${esc(c.cta.href || '#contact')}">${esc(c.cta.label)}<i aria-hidden="true">→</i></a>` : ''}<details class="sb-xbar-menu"><summary aria-label="Menu"><span></span></summary><nav class="sb-xbar-panel">${links(c.links)}${btn(c.cta)}</nav></details></div></div></header>`,

      // Sales page: the product on a stage with a price sticker, price next to the button.
      'x-hero-sales': (c, P) => `<section id="top" class="sb-section sb-x sb-xhs"><div class="sb-wrap"><div class="sb-xhs-text">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p>${c.checks ? `<ul class="sb-xchecks">${c.checks.map((x) => `<li>${tick}${esc(x)}</li>`).join('')}</ul>` : ''}<div class="sb-xbuy">${btn(c.cta)}${c.price ? `<p class="sb-xbuy-p"><b>${esc(c.price.now)}</b>${c.price.was ? `<s>${esc(c.price.was)}</s>` : ''}<small>${esc(c.price.note || '')}</small></p>` : ''}</div></div><div class="sb-xhs-stage"><div class="sb-xhs-back" aria-hidden="true"></div><div class="sb-xhs-photo">${img(P[c.photo], c.alt)}</div>${c.sticker ? `<p class="sb-xhs-sticker"><span>${esc(c.sticker)}</span></p>` : ''}${c.note ? `<p class="sb-xnote sb-xhs-note">${esc(c.note)}</p>` : ''}</div></div></section>`,

      // Online course: text and facts, photo with a course player card on top.
      'x-hero-course': (c, P) => `<section id="top" class="sb-section sb-x sb-xhc"><div class="sb-wrap"><div class="sb-xhc-text">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.facts ? `<dl class="sb-xfacts">${c.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}</div><div class="sb-xhc-media"><div class="sb-xhc-photo">${img(P[c.photo], c.alt)}</div><div class="sb-xplayer"><p class="sb-xplayer-l">${esc(c.card.label || 'Your course')}</p><p class="sb-xplayer-t">${esc(c.card.title)}</p><div class="sb-xplayer-bar" style="--p:${+c.card.progress || 30}%"><i></i></div><ol>${c.card.lessons.map((l) => `<li class="${l.done ? 'done' : ''}${l.now ? ' now' : ''}"><span class="sb-xplayer-c" aria-hidden="true">${l.done ? tick : ''}</span><span>${esc(l.name)}</span><small>${esc(l.time || '')}</small></li>`).join('')}</ol></div></div></div></section>`,

      // Coach or therapist: calm text, arched portrait, soft circle and a small note card.
      'x-hero-calm': (c, P) => `<section id="top" class="sb-section sb-x sb-xhm"><div class="sb-wrap"><div class="sb-xhm-text">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.pills ? `<ul class="sb-xpills">${c.pills.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</div><div class="sb-xhm-media"><span class="sb-xhm-sun" aria-hidden="true"></span><div class="sb-xhm-arch">${img(P[c.photo], c.alt)}</div>${c.note ? `<div class="sb-xhm-note">${icon(c.note.icon || 'leaf')}<p><b>${esc(c.note.title)}</b><span>${esc(c.note.text)}</span></p></div>` : ''}</div></div></section>`,

      // Freelancer: big name and role, status dot, a fan of project cards.
      'x-hero-work': (c, P) => `<section id="top" class="sb-section sb-x sb-xhw"><div class="sb-wrap"><div class="sb-xhw-text">${c.status ? `<p class="sb-xstatus"><i></i>${esc(c.status)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-xhw-fan">${c.photos.map((p, k) => `<figure class="sb-xhw-card sb-xhw-c${k}"><span class="sb-xwin" aria-hidden="true"><i></i><i></i><i></i></span>${img(P[p.photo], p.alt)}<figcaption>${esc(p.cap)}</figcaption></figure>`).join('')}</div></div></section>`,

      // Estate agent: big rounded photo with the headline, search bar card over its edge.
      // Property search: real dropdowns. The listing script (in x-listings) fills empty
      // dropdowns from the cards and hides cards that don't match. Sell = a plain link.
      'x-hero-search': (c, P) => `<section id="top" class="sb-x sb-xhq"><div class="sb-wrap"><div class="sb-xhq-photo">${img(P[c.photo], c.alt)}<div class="sb-xhq-text">${c.kicker ? `<p class="sb-xhq-k">${esc(c.kicker)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p></div></div><form class="sb-xsearch" data-sb-search action="#${esc(c.target || 'listings')}"><div class="sb-xsearch-tabs" role="group" aria-label="Buy or rent">${c.tabs.map((t, k) => { const o = typeof t === 'string' ? { label: t } : t; const deal = o.deal !== undefined ? o.deal : (/rent/i.test(o.label) ? 'rent' : /buy/i.test(o.label) ? 'buy' : ''); return deal ? `<button type="button" data-deal="${esc(deal)}"${k === 0 ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(o.label)}</button>` : `<a href="${esc(o.href || '#contact')}">${esc(o.label)}</a>`; }).join('')}</div><div class="sb-xsearch-row">${c.fields.map((f) => { const key = f.key || f.k.toLowerCase(); const opts = (f.options || []).map((o) => typeof o === 'string' ? `<option value="${esc(o)}">${esc(o)}</option>` : `<option value="${esc(o.max != null ? o.max : o.value)}"${o.deal ? ` data-deal="${esc(o.deal)}"` : ''}>${esc(o.label)}</option>`).join(''); return `<label class="sb-xsearch-f"><small>${esc(f.k)}</small><select name="${esc(key)}" data-key="${esc(key)}"><option value="">${esc(f.v)}</option>${opts}</select><i aria-hidden="true"></i></label>`; }).join('')}<button type="submit" class="sb-btn">${esc(c.cta.label)}</button></div></form></div></section>`,

      // Before and after: two panels and a round arrow between them.
      'x-problem': (c) => xsec(c.id || 'why', 'sb-xprob', `${xh(c, true)}<div class="sb-xpb"><div class="sb-xpb-p sb-xpb-before"><p class="sb-xpb-t">${esc(c.before.title)}</p><ul>${c.before.items.map((x) => `<li>${cross}${esc(x)}</li>`).join('')}</ul></div><span class="sb-xpb-go" aria-hidden="true">→</span><div class="sb-xpb-p sb-xpb-after"><p class="sb-xpb-t">${esc(c.after.title)}</p><ul>${c.after.items.map((x) => `<li>${tick}${esc(x)}</li>`).join('')}</ul></div></div>`),

      // What is inside or services: a table of contents with dotted leaders.
      'x-includes': (c) => xsec(c.id || 'inside', 'sb-xinc', `<div class="sb-xinc-side">${xh(c)}${c.tools ? `<div class="sb-xtools"><p>${esc(c.toolsTitle || 'Tools')}</p><ul>${c.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}</div><ol class="sb-xtoc">${c.items.map((i) => `<li><span class="sb-xtoc-ic">${icon(i.icon || 'check')}</span><div class="sb-xtoc-b"><p class="sb-xtoc-n"><b>${esc(i.name)}</b><span class="sb-xtoc-dots" aria-hidden="true"></span>${i.tag ? `<em>${esc(i.tag)}</em>` : ''}</p><p class="sb-xtoc-t">${esc(i.text)}</p></div></li>`).join('')}</ol>`),

      // Course modules: open and close, lessons inside.
      'x-modules': (c) => xsec(c.id || 'modules', 'sb-xmod', `${xh(c)}<div class="sb-xm">${c.items.map((m, k) => `<details class="sb-xm-d"${k === 0 ? ' open' : ''}><summary><span class="sb-xm-no">${String(k + 1).padStart(2, '0')}</span><span class="sb-xm-h"><b>${esc(m.name)}</b><small>${esc(m.text)}</small></span><span class="sb-xm-meta">${esc(m.meta || (m.lessons.length + ' lessons'))}</span><span class="sb-xm-pm" aria-hidden="true"></span></summary><ol class="sb-xm-l">${m.lessons.map((l) => `<li>${icon(l.icon || 'play2', 'sb-ki sb-xi sb-xi-s')}<span>${esc(l.name || l)}</span>${l.time ? `<small>${esc(l.time)}</small>` : ''}</li>`).join('')}</ol></details>`).join('')}</div>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}`),

      // How it works as a path with numbered stops, left and right.
      'x-path': (c) => xsec(c.id || 'how', 'sb-xpath', `${xh(c, true)}<ol class="sb-xp">${c.items.map((s, k) => `<li class="sb-xp-s"><span class="sb-xp-n" aria-hidden="true">${k + 1}</span><div class="sb-xp-card">${s.when ? `<p class="sb-xp-w">${esc(s.when)}</p>` : ''}<h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></div></li>`).join('')}</ol>${c.cta ? `<div class="sb-row sb-xh-c sb-xrow-c">${btn(c.cta)}</div>` : ''}`),

      // The offer as a ticket: what you get, a torn edge, price, button and promise.
      'x-offer': (c) => xsec(c.id || 'buy', 'sb-xoffer', `${xh(c, true)}<div class="sb-xo"><div class="sb-xo-main"><p class="sb-xo-name">${esc(c.name)}</p><ul class="sb-xchecks sb-xchecks-col">${c.items.map((x) => `<li>${tick}${esc(x)}</li>`).join('')}</ul></div><div class="sb-xo-cut" aria-hidden="true"></div><div class="sb-xo-buy"><p class="sb-xo-price"><b>${esc(c.price)}</b>${c.was ? `<s>${esc(c.was)}</s>` : ''}</p><p class="sb-xo-per">${esc(c.per || '')}</p>${btn(c.cta)}${c.small ? `<small>${esc(c.small)}</small>` : ''}</div>${c.seal ? `<p class="sb-xo-seal" aria-hidden="true"><b>${esc(c.seal.big)}</b><span>${esc(c.seal.small)}</span></p>` : ''}</div>${c.promise ? `<div class="sb-xpromise">${icon(c.promise.icon || 'shield')}<p><b>${esc(c.promise.title)}</b><span>${esc(c.promise.text)}</span></p></div>` : ''}`),

      // Packages as folders: a tab on top, the chosen one in the dark colour.
      'x-plans': (c) => xsec(c.id || 'prices', 'sb-xplans', `${xh(c, true)}<div class="sb-xpl" style="--n:${c.items.length}">${c.items.map((p) => `<article class="sb-xpl-c${p.featured ? ' sb-xpl-f' : ''}"><p class="sb-xpl-tab">${esc(p.featured || p.tab || p.name)}</p><div class="sb-xpl-b"><h3 class="sb-h3">${esc(p.name)}</h3><p class="sb-xpl-price"><b>${esc(p.price)}</b><span>${esc(p.per || '')}</span></p><p class="sb-xpl-text">${esc(p.text || '')}</p><ul>${(p.lines || []).map((l) => `<li>${tick}${esc(l)}</li>`).join('')}</ul>${btn(p.cta, !p.featured)}</div></article>`).join('')}</div>${c.note ? `<p class="sb-note sb-xh-c">${esc(c.note)}</p>` : ''}`),

      // Who it is for, as sticky notes with tape, plus a short "not for you" list.
      'x-for': (c) => xsec(c.id || 'for', 'sb-xfor', `${xh(c, true)}<ul class="sb-xsticky">${c.yes.map((x, k) => `<li style="--r:${[-2.2, 1.6, -1, 2, -1.6, 1.2][k % 6]}deg"><span class="sb-xtape" aria-hidden="true"></span>${esc(x)}</li>`).join('')}</ul>${c.no ? `<div class="sb-xnot"><p>${esc(c.noTitle || 'Probably not for you if')}</p><ul>${c.no.map((x) => `<li>${cross}${esc(x)}</li>`).join('')}</ul></div>` : ''}`),

      // About as a letter: paper sheet, pinned photo, signature and short facts.
      'x-letter': (c, P) => xsec(c.id || 'about', 'sb-xletter', `<div class="sb-xl"><figure class="sb-xl-photo"><span class="sb-xtape" aria-hidden="true"></span>${img(P[c.photo], c.alt)}${c.cap ? `<figcaption>${esc(c.cap)}</figcaption>` : ''}</figure><div class="sb-xl-paper">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}${c.sign ? `<p class="sb-xl-sign">${esc(c.sign)}<small>${esc(c.role || '')}</small></p>` : ''}${c.facts ? `<dl class="sb-xl-facts">${c.facts.map((f) => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}</div></div>`),

      // Topics as soft pills of different sizes, with a side note.
      'x-topics': (c) => xsec(c.id || 'help', 'sb-xtopics', `<div class="sb-xtp">${xh(c)}<ul class="sb-xtp-cloud">${c.items.map((t, k) => `<li class="sb-xtp-${[2, 0, 1, 0, 2, 1, 0, 1, 2, 0, 1, 0][k % 12]}">${esc(t)}</li>`).join('')}</ul></div>${c.note ? `<div class="sb-xtp-note">${icon(c.note.icon || 'heart')}<div><p class="sb-xtp-nt">${esc(c.note.title)}</p><p>${esc(c.note.text)}</p></div></div>` : ''}`),

      // A first session or first week, step by step across the page.
      'x-session': (c) => xsec(c.id || 'first', 'sb-xsess', `${xh(c)}<ol class="sb-xse" style="--n:${c.items.length}">${c.items.map((s) => `<li><p class="sb-xse-time">${esc(s.time)}</p><span class="sb-xse-dot" aria-hidden="true"></span><h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>${c.aside ? `<div class="sb-xse-aside">${icon(c.aside.icon || 'chat')}<p><b>${esc(c.aside.title)}</b> ${esc(c.aside.text)}</p></div>` : ''}`),

      // Case studies in browser windows, left and right.
      'x-cases': (c, P) => xsec(c.id || 'work', 'sb-xcases', `${xh(c)}<div class="sb-xc">${c.items.map((w) => `<article class="sb-xc-r"><a class="sb-xc-win" href="${esc(w.href || '#')}"><span class="sb-xwin" aria-hidden="true"><i></i><i></i><i></i><em>${esc(w.url || '')}</em></span>${img(P[w.photo], w.alt)}</a><div class="sb-xc-t"><p class="sb-xc-client">${esc(w.client)}</p><h3 class="sb-h3">${esc(w.name)}</h3><p>${esc(w.text)}</p>${w.did ? `<ul class="sb-xc-did">${w.did.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}<a class="sb-xlink" href="${esc(w.href || '#')}">${esc(w.go || 'See the project')} <i aria-hidden="true">→</i></a></div></article>`).join('')}</div>`),

      // Property listings with a filter row and spec icons.
      // Listing cards carry data-deal/area/type/price so the search bar and the filter
      // pills really filter them (script below, only on pages with this block).
      'x-listings': (c, P) => { const id = c.id || 'listings'; const num = (v) => +(String(v).replace(/[^0-9.]/g, '')) || 0; return xsec(id, 'sb-xlist', `<div class="sb-xli-head">${xh(c)}${c.filters ? `<div class="sb-xli-filter" role="group" aria-label="Filter homes">${c.filters.map((f, k) => { const o = typeof f === 'string' ? { label: f } : f; return `<button type="button"${o.type ? ` data-type="${esc(o.type)}"` : ''}${o.deal ? ` data-deal="${esc(o.deal)}"` : ''}${k === 0 ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(o.label)}</button>`; }).join('')}</div>` : ''}</div><div class="sb-xli">${c.items.map((h) => `<a class="sb-xli-c" href="${esc(h.href || '#contact')}" data-deal="${esc(h.deal || (/rent/i.test(h.status || '') ? 'rent' : 'buy'))}" data-area="${esc(h.area || h.place)}" data-type="${esc(h.type || '')}" data-price="${num(h.price)}"><div class="sb-xli-ph">${img(P[h.photo], h.alt)}${h.status ? `<span class="sb-xli-st">${esc(h.status)}</span>` : ''}</div><div class="sb-xli-b"><p class="sb-xli-price">${esc(h.price)}</p><h3 class="sb-h3">${esc(h.name)}</h3><p class="sb-xli-place">${icon('pin', 'sb-ki sb-xi sb-xi-s')}${esc(h.place)}</p><ul class="sb-xli-spec">${h.beds ? `<li>${icon('bed', 'sb-ki sb-xi sb-xi-s')}${esc(h.beds)}</li>` : ''}${h.baths ? `<li>${icon('bath', 'sb-ki sb-xi sb-xi-s')}${esc(h.baths)}</li>` : ''}${h.size ? `<li>${icon('area', 'sb-ki sb-xi sb-xi-s')}${esc(h.size)}</li>` : ''}</ul></div></a>`).join('')}</div><p class="sb-xli-none" hidden>${esc(c.empty || 'Nothing matches that search right now. Ask us: new homes often come in before they are listed.')} <a href="${esc((c.cta && c.cta.href) || '#contact')}">${esc(c.emptyCta || 'Ask us')}</a></p>${c.cta ? `<div class="sb-row sb-xrow-c">${btn(c.cta, true)}</div>` : ''}<script>${LIST_JS}</script>`); },

      // Neighbourhoods on a drawn map with numbered pins.
      'x-area': (c) => xsec(c.id || 'area', 'sb-xarea', `<div class="sb-xa"><div class="sb-xa-map" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect class="m0" width="400" height="300"/><path class="m1" d="M40 40c30-20 70-10 80 15s-20 45-50 40-50-35-30-55zM270 190c25-15 70-10 85 15s-15 50-50 45-55-45-35-60z"/><path class="m2" d="M-10 210c60-20 90 10 140-10s80-70 140-60 90 20 140 0"/><path class="m3" d="M0 120h400M0 250h400M110 0v300M230 0v300M330 0v300M0 60l400 140"/><path class="m4" d="M0 180h400M170 0v300M290 0v300M60 0v300"/></svg>${c.items.map((a, k) => `<span class="sb-xa-pin" style="left:${a.x ?? [26, 62, 44, 80, 16][k % 5]}%;top:${a.y ?? [30, 22, 62, 70, 74][k % 5]}%"><b>${k + 1}</b></span>`).join('')}</div><div class="sb-xa-text">${xh(c)}<ol class="sb-xa-list">${c.items.map((a, k) => `<li><span class="sb-xa-n">${k + 1}</span><div><p class="sb-xa-name"><b>${esc(a.name)}</b>${a.tag ? `<em>${esc(a.tag)}</em>` : ''}</p><p>${esc(a.text)}</p></div></li>`).join('')}</ol></div></div>`),

      // FAQ: heading and a help card on the left, questions with plus marks on the right.
      'x-faq': (c) => xsec(c.id || 'faq', 'sb-xfaq', `<div class="sb-xf-side">${xh(c)}${c.help ? `<div class="sb-xf-help">${icon(c.help.icon || 'chat')}<p>${esc(c.help.text)}</p>${c.help.cta ? `<a class="sb-xlink" href="${esc(c.help.cta.href || '#contact')}">${esc(c.help.cta.label)} <i aria-hidden="true">→</i></a>` : ''}</div>` : ''}</div><div class="sb-xf">${c.items.map((q, k) => `<details${k === 0 ? ' open' : ''}><summary><span>${esc(q.q)}</span><i aria-hidden="true"></i></summary><p>${esc(q.a)}</p></details>`).join('')}</div>`),

      // Booking: text and contact rows, a calendar card with free times.
      'x-book': (c) => `<section id="contact" class="sb-section sb-x sb-xbook"><div class="sb-wrap"><div class="sb-xb"><div class="sb-xb-text">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}<div class="sb-row">${btn(c.cta)}${c.phone ? btn({ label: 'Call ' + c.phone, href: tel(c.phone) }, true) : btn(c.cta2, true)}</div>${c.info ? `<dl class="sb-xb-info">${c.info.map((i) => `<div><dt>${esc(i.k)}</dt><dd>${i.href ? `<a href="${esc(i.href)}">${esc(i.v)}</a>` : esc(i.v)}</dd></div>`).join('')}</dl>` : ''}${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}</div>${(() => { const mailOf = (h) => (h && /^mailto:/i.test(h) ? h : ''); const mail = mailOf(c.cta && c.cta.href) || mailOf(((c.info || []).find((i) => mailOf(i.href)) || {}).href) || ''; return `<div class="sb-xcal" data-sb-cal data-mail="${esc(mail)}" data-what="${esc(c.cal.title)}"><p class="sb-xcal-t">${icon('calendar2', 'sb-ki sb-xi sb-xi-s')}${esc(c.cal.title)}</p><p class="sb-xcal-s">${esc(c.cal.sub || '')}</p><ul class="sb-xcal-days">${c.cal.days.map((d) => `<li><button type="button" data-wd="${esc(d.d)}" class="${d.on ? 'on' : ''}${d.pick ? ' pick' : ''}"${d.on ? '' : ' disabled'} aria-pressed="${d.pick ? 'true' : 'false'}"><small>${esc(d.d)}</small><b>${esc(d.n)}</b></button></li>`).join('')}</ul><ul class="sb-xcal-times">${c.cal.times.map((t, k) => `<li><button type="button"${k === 1 ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${esc(t)}</button></li>`).join('')}</ul><a class="sb-btn sb-xcal-go" href="${esc(mail || '#contact')}">${esc(c.cal.button || 'Request this time')}</a>${c.cal.foot ? `<p class="sb-xcal-f">${esc(c.cal.foot)}</p>` : ''}<script>${CAL_JS}</script></div>`; })()}</div></div></div></section>`,

      // Closing call on the accent colour with a drawn arrow to the button.
      'x-close': (c) => `<section id="${esc(c.id || 'start')}" class="sb-section sb-x sb-xclose"><div class="sb-wrap"><div class="sb-xcl"><div><h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p>${esc(c.lead)}</p>` : ''}</div><div class="sb-xcl-go">${arrow}${btn(c.cta)}${c.small ? `<small>${esc(c.small)}</small>` : ''}</div></div></div></section>`,

      // Footer: brand, one line and a button on the left, link columns on the right.
      'x-footer': (c) => `<footer class="sb-xfoot"><div class="sb-wrap"><div class="sb-xfoot-top"><div class="sb-xfoot-main"><p class="sb-xfoot-brand"><span class="sb-xbar-mark" aria-hidden="true">${initial(c.brand)}</span>${esc(c.brand)}</p><p class="sb-xfoot-text">${esc(c.text)}</p>${c.cta ? btn(c.cta) : ''}</div>${(c.cols || []).map((col) => `<div class="sb-xfoot-col"><p>${esc(col.title)}</p><ul>${col.lines.map((l) => `<li>${l.href ? `<a href="${esc(l.href)}">${esc(l.label)}</a>` : esc(l.label || l)}</li>`).join('')}</ul></div>`).join('')}<div class="sb-xfoot-col"><p>${esc(c.linksTitle || 'On this page')}</p><ul>${(c.links || []).map((l) => `<li><a href="#${l.id}">${esc(l.label)}</a></li>`).join('')}</ul></div></div><div class="sb-xfoot-bottom"><p>${esc(c.small || '')}</p>${c.socials ? `<ul>${c.socials.map((s) => `<li><a href="${esc(s.href || '#')}">${esc(s.label)}</a></li>`).join('')}</ul>` : ''}</div></div></footer>`,
    };
  }

  const css = `
/* ── Selling and coaching family (sb-x) ── */
[data-sb-style="colorblock"] :is(.sb-x,.sb-xnav){--surface:var(--surface-tint,#EFEFEF)}
:where(.sb-x,.sb-xnav,.sb-xfoot) .sb-ki{display:block;overflow:visible}
.sb-xi{width:44px;height:44px;flex:none}
.sb-xi-s{width:18px!important;height:18px!important}
.sb-xhl{background:linear-gradient(transparent 56%,color-mix(in srgb,var(--accent) 40%,transparent) 56% 90%,transparent 90%);color:inherit;padding:0 .06em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.sb-xk{display:inline-flex;align-items:center;gap:9px;margin:0 0 18px;padding:6px 14px 6px 10px;border-radius:999px;background:color-mix(in srgb,var(--ink) 6%,transparent);font-size:.84rem;font-weight:600;color:var(--ink)}
.sb-xk i{width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent)}
.sb-xh{margin-bottom:clamp(30px,5cqi,54px);max-width:720px}
.sb-xh-c{text-align:center;margin-left:auto;margin-right:auto}
.sb-xh-c .sb-intro{margin-left:auto;margin-right:auto}
.sb-xrow-c{justify-content:center}
.sb-xt{width:20px;height:20px;flex:none;margin-top:3px;border-radius:50%;background:var(--accent);padding:3px}
.sb-xt path{fill:none;stroke:var(--accent-ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.sb-xt-no{background:color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-xt-no path{stroke:var(--ink);stroke-width:2.2}
.sb-xchecks{list-style:none;padding:0;margin:26px 0 0;display:flex;flex-wrap:wrap;gap:10px 22px}
.sb-xchecks li{display:flex;gap:10px;font-weight:600;font-size:.98rem}
.sb-xchecks-col{flex-direction:column}
.sb-xlink{display:inline-flex;align-items:center;gap:6px;font-weight:700;text-decoration:none;border-bottom:2px solid var(--accent);padding-bottom:2px}
.sb-xlink i{transition:transform .2s}
.sb-xlink:hover i{transform:translateX(4px)}
.sb-xnote{margin:0;padding:12px 16px;background:var(--surface);border-radius:calc(var(--rc) * .6);box-shadow:0 14px 30px -18px rgba(0,0,0,.45);font-size:.9rem;font-weight:600}
.sb-xtape{position:absolute;left:50%;top:-12px;width:84px;height:24px;transform:translateX(-50%) rotate(-3deg);background:color-mix(in srgb,var(--accent) 30%,var(--surface));opacity:.9;box-shadow:0 1px 2px rgba(0,0,0,.08)}
.sb-xwin{display:flex;align-items:center;gap:6px;padding:10px 12px;background:var(--surface);border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-xwin i{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--ink) 22%,transparent)}
.sb-xwin i:first-child{background:var(--accent)}
.sb-xwin em{margin-left:10px;font-style:normal;font-size:.75rem;color:var(--muted);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.sb-xarrow{width:110px;height:56px;overflow:visible}
.sb-xarrow path{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}

/* Nav */
.sb-xnav{position:relative;z-index:5}
.sb-xbar{display:flex;align-items:center;gap:22px;min-height:80px}
.sb-xbar-brand{display:inline-flex;align-items:center;gap:12px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.08rem;text-decoration:none;white-space:nowrap}
.sb-xbar-mark{display:inline-grid;place-items:center;width:36px;height:36px;flex:none;border-radius:calc(var(--rb) * .5 + 4px);background:var(--accent);color:var(--accent-ink);font-family:var(--fh),sans-serif;font-weight:700;font-size:1.05rem;transform:rotate(-6deg)}
.sb-xbar-links{display:flex;gap:4px;margin-left:auto;font-size:.95rem;font-weight:500}
.sb-xbar-links a{position:relative;padding:8px 12px;text-decoration:none;white-space:nowrap}
.sb-xbar-links a::after{content:"";position:absolute;left:12px;right:12px;bottom:4px;height:2px;background:var(--accent);transform:scaleX(0);transform-origin:left;transition:transform .2s}
.sb-xbar-links a:hover::after{transform:scaleX(1)}
.sb-xbar-cta{display:inline-flex;align-items:center;gap:10px;min-height:44px;padding:0 8px 0 18px;border-radius:999px;background:var(--ink);color:var(--bg)!important;font-size:.92rem;font-weight:700;text-decoration:none;white-space:nowrap}
.sb-xbar-cta i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-style:normal;transition:transform .2s}
.sb-xbar-cta:hover i{transform:rotate(-45deg)}
.sb-xbar-menu{display:none;position:relative;margin-left:auto}
.sb-xbar-menu summary{list-style:none;cursor:pointer;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:color-mix(in srgb,var(--ink) 8%,transparent)}
.sb-xbar-menu summary::-webkit-details-marker{display:none}
.sb-xbar-menu summary span,.sb-xbar-menu summary span::before,.sb-xbar-menu summary span::after{display:block;width:18px;height:2px;background:currentColor;border-radius:2px;position:relative;transition:transform .2s}
.sb-xbar-menu summary span::before,.sb-xbar-menu summary span::after{content:"";position:absolute;left:0}
.sb-xbar-menu summary span::before{top:-6px}.sb-xbar-menu summary span::after{top:6px}
.sb-xbar-menu[open] summary span{background:transparent}
.sb-xbar-menu[open] summary span::before{transform:translateY(6px) rotate(45deg)}
.sb-xbar-menu[open] summary span::after{transform:translateY(-6px) rotate(-45deg)}
.sb-xbar-panel{position:absolute;right:0;top:calc(100% + 10px);display:grid;gap:4px;min-width:230px;padding:12px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 20px 40px -16px rgba(0,0,0,.4)}
.sb-xbar-panel a:not(.sb-btn){padding:10px 12px;text-decoration:none;font-weight:600;border-radius:8px}
.sb-xbar-panel a:not(.sb-btn):hover{background:color-mix(in srgb,var(--ink) 7%,transparent)}
.sb-xbar-panel .sb-btn{justify-content:center;margin-top:6px}
@container (max-width:900px){.sb-xbar-links,.sb-xbar-cta{display:none}.sb-xbar-menu{display:block}}
@container (max-width:560px){.sb-xbar-brand{font-size:.95rem;white-space:normal;line-height:1.2}}

/* Sales hero */
.sb-xhs .sb-wrap{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(36px,6cqi,80px);align-items:center}
.sb-xbuy{display:flex;flex-wrap:wrap;align-items:center;gap:16px 22px;margin-top:30px}
.sb-xbuy .sb-btn{min-height:56px;padding:0 30px;font-size:1.05rem}
.sb-xbuy-p{margin:0;display:grid;grid-template-columns:auto auto;align-items:baseline;gap:0 10px}
.sb-xbuy-p b{font-family:var(--fh),sans-serif;font-size:2rem;line-height:1}
.sb-xbuy-p s{color:var(--muted);font-size:1.05rem}
.sb-xbuy-p small{grid-column:1/-1;color:var(--muted);font-size:.85rem;margin-top:4px}
.sb-xhs-stage{position:relative;padding:22px 22px 0 0}
.sb-xhs-back{position:absolute;inset:0 0 40px 40px;border-radius:var(--rc);background:color-mix(in srgb,var(--accent) 22%,var(--bg))}
.sb-xhs-photo{position:relative;border-radius:var(--rc);overflow:hidden;aspect-ratio:4/3.4;box-shadow:0 30px 60px -30px rgba(0,0,0,.5);transform:rotate(-2deg);transition:transform .35s}
.sb-xhs-stage:hover .sb-xhs-photo{transform:rotate(0)}
.sb-xhs-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sb-xhs-sticker{position:absolute;right:-6px;top:-8px;margin:0;width:118px;height:118px;display:grid;place-items:center;text-align:center;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-weight:800;font-size:.95rem;line-height:1.15;padding:16px;transform:rotate(10deg);box-shadow:0 12px 24px -12px rgba(0,0,0,.5)}
.sb-xhs-sticker::before{content:"";position:absolute;inset:6px;border-radius:50%;border:1.5px dashed currentColor;opacity:.5}
.sb-xhs-note{position:absolute;left:-18px;bottom:28px;max-width:230px;transform:rotate(-3deg)}
@container (max-width:860px){.sb-xhs .sb-wrap{grid-template-columns:1fr}.sb-xhs-stage{max-width:560px}}
@container (max-width:520px){.sb-xhs-sticker{width:96px;height:96px;font-size:.8rem;padding:12px}.sb-xhs-note{left:8px;bottom:8px;max-width:200px}}

/* Course hero */
.sb-xhc .sb-wrap{display:grid;grid-template-columns:1fr 1fr;gap:clamp(36px,6cqi,80px);align-items:center}
.sb-xfacts{display:flex;flex-wrap:wrap;gap:12px;margin:34px 0 0}
.sb-xfacts div{padding:12px 18px;border-radius:calc(var(--rc) * .7);border:1.5px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-xfacts dt{font-size:.75rem;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.08em}
.sb-xfacts dd{margin:2px 0 0;font-weight:700}
.sb-xhc-media{position:relative;padding-bottom:70px}
.sb-xhc-photo{border-radius:var(--rc);overflow:hidden;aspect-ratio:4/3.3}
.sb-xhc-photo img{width:100%;height:100%;object-fit:cover;display:block}
.sb-xplayer{position:absolute;left:-28px;bottom:0;width:min(340px,86%);padding:20px 20px 14px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 26px 50px -24px rgba(0,0,0,.5)}
.sb-xplayer-l{margin:0;font-size:.75rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sb-xplayer-t{margin:4px 0 12px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.15rem;line-height:1.2}
.sb-xplayer-bar{height:8px;border-radius:99px;background:color-mix(in srgb,var(--ink) 10%,transparent);overflow:hidden}
.sb-xplayer-bar i{display:block;height:100%;width:var(--p);background:var(--accent);border-radius:99px}
.sb-xplayer ol{list-style:none;padding:0;margin:12px 0 0;display:grid}
.sb-xplayer li{display:grid;grid-template-columns:24px 1fr auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--ink) 8%,transparent);font-size:.9rem}
.sb-xplayer li small{color:var(--muted);font-variant-numeric:tabular-nums}
.sb-xplayer-c{width:22px;height:22px;border-radius:50%;border:2px solid color-mix(in srgb,var(--ink) 25%,transparent);display:grid;place-items:center}
.sb-xplayer-c .sb-xt{margin:0;width:22px;height:22px}
.sb-xplayer li.done .sb-xplayer-c{border:0}
.sb-xplayer li.done>span:nth-child(2){color:var(--muted)}
.sb-xplayer li.now{font-weight:700}
.sb-xplayer li.now .sb-xplayer-c{border-color:var(--accent);box-shadow:inset 0 0 0 4px var(--surface),inset 0 0 0 11px var(--accent)}
@container (max-width:860px){.sb-xhc .sb-wrap{grid-template-columns:1fr}.sb-xplayer{left:12px}}

/* Calm hero */
.sb-xhm .sb-wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(36px,6cqi,90px);align-items:center}
.sb-xpills{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:30px 0 0}
.sb-xpills li{padding:7px 14px;border-radius:999px;background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);font-size:.88rem;font-weight:500}
.sb-xhm-media{position:relative;max-width:460px;justify-self:center;width:100%}
.sb-xhm-sun{position:absolute;width:62%;aspect-ratio:1;right:-10%;top:-6%;border-radius:50%;background:color-mix(in srgb,var(--accent) 26%,var(--bg))}
.sb-xhm-arch{position:relative;aspect-ratio:4/5.2;border-radius:999px 999px var(--rc) var(--rc);overflow:hidden}
.sb-xhm-arch img{width:100%;height:100%;object-fit:cover;display:block}
.sb-xhm-note{position:absolute;left:-30px;bottom:30px;display:flex;align-items:center;gap:12px;max-width:290px;padding:14px 18px 14px 14px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 20px 40px -20px rgba(0,0,0,.45)}
.sb-xhm-note .sb-xi{width:40px;height:40px}
.sb-xhm-note p{margin:0;display:grid;font-size:.88rem;line-height:1.35}
.sb-xhm-note span{color:var(--muted)}
@container (max-width:860px){.sb-xhm .sb-wrap{grid-template-columns:1fr}.sb-xhm-note{left:0}}

/* Freelancer hero */
.sb-xhw .sb-wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(30px,5cqi,70px);align-items:center}
.sb-xstatus{display:inline-flex;align-items:center;gap:10px;margin:0 0 20px;padding:7px 14px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--ink) 16%,transparent);font-size:.88rem;font-weight:600}
.sb-xstatus i{width:9px;height:9px;border-radius:50%;background:var(--accent);animation:sbXpulse 1.8s ease-out infinite}
@keyframes sbXpulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--accent) 60%,transparent)}100%{box-shadow:0 0 0 12px transparent}}
.sb-xhw-fan{position:relative;height:clamp(340px,44cqi,480px)}
.sb-xhw-card{position:absolute;width:74%;margin:0;border-radius:calc(var(--rc) * .8);overflow:hidden;background:var(--surface);box-shadow:0 26px 50px -24px rgba(0,0,0,.5);transition:transform .35s}
.sb-xhw-card img{display:block;width:100%;aspect-ratio:16/10.5;object-fit:cover}
.sb-xhw-card figcaption{padding:10px 14px;font-size:.85rem;font-weight:700}
.sb-xhw-c0{left:0;top:4%;transform:rotate(-7deg);z-index:1}
.sb-xhw-c1{left:13%;top:18%;transform:rotate(2deg);z-index:2}
.sb-xhw-c2{left:26%;top:34%;transform:rotate(-1deg);z-index:3}
.sb-xhw-fan:hover .sb-xhw-c0{transform:rotate(-10deg) translate(-12px,-10px)}
.sb-xhw-fan:hover .sb-xhw-c1{transform:rotate(4deg) translateY(-6px)}
@container (max-width:860px){.sb-xhw .sb-wrap{grid-template-columns:1fr}.sb-xhw-fan{height:clamp(300px,78cqi,460px)}}

/* Search hero */
.sb-xhq{padding:clamp(8px,2cqi,20px) 0 var(--pad)}
.sb-xhq-photo{position:relative;border-radius:calc(var(--rc) * 1.4);overflow:hidden;min-height:clamp(440px,52cqi,600px);display:flex;align-items:flex-end;color:#fff}
.sb-xhq-photo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sb-xhq-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(200deg,transparent 30%,rgba(0,0,0,.7))}
.sb-xhq-text{position:relative;z-index:1;padding:clamp(26px,5cqi,60px);padding-bottom:clamp(80px,9cqi,110px);max-width:760px}
.sb-xhq-k{margin:0 0 14px;font-weight:700;font-size:.9rem;letter-spacing:.08em;text-transform:uppercase}
.sb-xhq .sb-h1{color:#fff}
.sb-xhq .sb-lead{color:rgba(255,255,255,.88)}
.sb-xhq .sb-xhl{background:linear-gradient(transparent 60%,color-mix(in srgb,var(--accent) 70%,transparent) 60% 90%,transparent 90%)}
.sb-xsearch{position:relative;z-index:2;margin:-56px clamp(12px,4cqi,48px) 0;padding:10px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 30px 60px -30px rgba(0,0,0,.5)}
.sb-xsearch-tabs{display:flex;gap:4px;padding:4px 4px 10px}
.sb-xsearch-tabs a,.sb-xsearch-tabs button{padding:8px 16px;border:0;border-radius:999px;background:none;color:inherit;font:inherit;font-weight:600;font-size:.9rem;text-decoration:none;cursor:pointer}
.sb-xsearch-tabs .on{background:var(--ink);color:var(--bg)}
.sb-xsearch-row{display:grid;grid-template-columns:repeat(3,1fr) auto;gap:8px;align-items:stretch}
.sb-xsearch-f{position:relative;display:grid;margin:0;padding:10px 40px 10px 16px;cursor:pointer;border-radius:calc(var(--rc) * .6);background:color-mix(in srgb,var(--ink) 5%,transparent);text-decoration:none}
.sb-xsearch-f small{font-size:.75rem;color:var(--muted);font-weight:600}
.sb-xsearch-f select{appearance:none;-webkit-appearance:none;width:100%;margin:2px 0 0;padding:0;border:0;background:none;color:var(--ink);font:inherit;font-weight:600;font-size:1.05rem;cursor:pointer;text-overflow:ellipsis}
.sb-xsearch-f select:focus{outline:none}
.sb-xsearch-f:focus-within{box-shadow:0 0 0 2px var(--ink)}
.sb-xsearch-f select option{color:#1c1c1c;background:#fff}
.sb-xsearch-f i{pointer-events:none;position:absolute;right:16px;top:50%;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-70%) rotate(45deg)}
.sb-xsearch-row .sb-btn{min-height:58px;justify-content:center;font-family:inherit;font-size:1rem;cursor:pointer}
@container (max-width:860px){.sb-xsearch-row{grid-template-columns:1fr 1fr}.sb-xsearch-row .sb-btn{grid-column:1/-1}}
@container (max-width:520px){.sb-xsearch-row{grid-template-columns:1fr}.sb-xsearch{margin-left:8px;margin-right:8px}}

/* Before and after */
.sb-xpb{display:grid;grid-template-columns:1fr auto 1fr;gap:clamp(14px,2.4cqi,26px);align-items:center;max-width:1040px;margin:0 auto}
.sb-xpb-p{height:100%;box-sizing:border-box;padding:clamp(24px,3.6cqi,40px);border-radius:var(--rc)}
.sb-xpb-before{background:var(--surface);border:1px dashed color-mix(in srgb,var(--ink) 25%,transparent)}
.sb-xpb-after{background:var(--inv-bg);color:var(--inv-ink)}
.sb-xpb-t{margin:0 0 18px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.35rem}
.sb-xpb ul{list-style:none;padding:0;margin:0;display:grid;gap:14px}
.sb-xpb li{display:flex;gap:12px}
.sb-xpb-before li{color:var(--muted)}
.sb-xpb-go{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-size:1.4rem;font-weight:700}
@container (max-width:760px){.sb-xpb{grid-template-columns:1fr}.sb-xpb-go{justify-self:center;transform:rotate(90deg)}}

/* Table of contents */
.sb-xinc .sb-wrap{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,6cqi,90px);align-items:start}
.sb-xinc-side{position:sticky;top:24px}
.sb-xtools{margin-top:8px}
.sb-xtools p{margin:0 0 10px;font-weight:700;font-size:.85rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-xtools ul{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}
.sb-xtools li{padding:6px 12px;border-radius:8px;background:var(--surface);border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);font-size:.88rem;font-weight:600}
.sb-xtoc{list-style:none;padding:0;margin:0;display:grid}
.sb-xtoc li{display:grid;grid-template-columns:auto 1fr;gap:20px;padding:22px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-xtoc li:first-child{border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-xtoc-ic{width:52px;height:52px;padding:6px;border-radius:calc(var(--rc) * .6);background:var(--surface);box-sizing:border-box}
.sb-xtoc-ic .sb-xi{width:100%;height:100%}
.sb-xtoc-n{display:flex;align-items:baseline;gap:12px;margin:0}
.sb-xtoc-n b{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.2rem}
.sb-xtoc-dots{flex:1;min-width:20px;border-bottom:2px dotted color-mix(in srgb,var(--ink) 30%,transparent);transform:translateY(-4px)}
.sb-xtoc-n em{font-style:normal;font-weight:700;font-size:.9rem;white-space:nowrap}
.sb-xtoc-t{margin:6px 0 0;color:var(--muted)}
@container (max-width:860px){.sb-xinc .sb-wrap{grid-template-columns:1fr}.sb-xinc-side{position:static}}
@container (max-width:520px){.sb-xtoc li{grid-template-columns:1fr;gap:12px}.sb-xtoc-n{flex-wrap:wrap}.sb-xtoc-dots{display:none}.sb-xtoc-n em{width:100%}}

/* Modules */
.sb-xm{display:grid;gap:12px}
.sb-xm-d{border-radius:var(--rc);background:var(--surface);border:1.5px solid transparent;transition:border-color .2s}
.sb-xm-d[open]{border-color:color-mix(in srgb,var(--ink) 18%,transparent)}
.sb-xm-d summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:auto 1fr auto auto;gap:20px;align-items:center;padding:20px 24px}
.sb-xm-d summary::-webkit-details-marker{display:none}
.sb-xm-no{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:2rem;line-height:1;color:var(--accent-text,var(--accent));font-variant-numeric:tabular-nums}
.sb-xm-h{display:grid}
.sb-xm-h b{font-size:1.12rem}
.sb-xm-h small{color:var(--muted);font-size:.92rem}
.sb-xm-meta{font-size:.85rem;font-weight:600;padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--ink) 6%,transparent);white-space:nowrap}
.sb-xm-pm{position:relative;width:30px;height:30px;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--ink) 25%,transparent)}
.sb-xm-pm::before,.sb-xm-pm::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:2px;background:currentColor;transform:translate(-50%,-50%)}
.sb-xm-pm::after{transform:translate(-50%,-50%) rotate(90deg);transition:transform .2s}
.sb-xm-d[open] .sb-xm-pm::after{transform:translate(-50%,-50%) rotate(0)}
.sb-xm-l{list-style:none;margin:0;padding:0 24px 20px 24px;display:grid;grid-template-columns:repeat(2,1fr);gap:8px 28px}
.sb-xm-l li{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px dashed color-mix(in srgb,var(--ink) 15%,transparent)}
.sb-xm-l small{margin-left:auto;color:var(--muted)}
@container (max-width:700px){.sb-xm-d summary{grid-template-columns:auto 1fr auto;gap:14px;padding:18px}.sb-xm-meta{display:none}.sb-xm-l{grid-template-columns:1fr;padding:0 18px 16px}}

/* Path */
.sb-xp{list-style:none;padding:0;margin:0 auto;max-width:980px;position:relative;display:grid;gap:0}
.sb-xp-s+.sb-xp-s{margin-top:clamp(-90px,-7cqi,-40px)}
.sb-xp::before{content:"";position:absolute;left:50%;top:10px;bottom:10px;border-left:3px dashed color-mix(in srgb,var(--ink) 22%,transparent);transform:translateX(-50%)}
.sb-xp-s{display:grid;grid-template-columns:1fr 64px 1fr;align-items:center}
.sb-xp-n{grid-column:2;grid-row:1;justify-self:center;position:relative;z-index:1;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-family:var(--fh),sans-serif;font-weight:700;font-size:1.3rem;box-shadow:0 0 0 8px var(--bg)}
.sb-xp-card{grid-row:1;grid-column:1;padding:clamp(20px,3cqi,30px);border-radius:var(--rc);background:var(--surface);transition:transform .25s}
.sb-xp-s:nth-child(even) .sb-xp-card{grid-column:3}
.sb-xp-card:hover{transform:translateY(-4px)}
.sb-xp-w{margin:0 0 6px;font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-xp-card p:last-child{margin:8px 0 0;color:var(--muted)}
@container (max-width:760px){.sb-xp{gap:18px}.sb-xp-s+.sb-xp-s{margin-top:0}.sb-xp::before{left:26px}.sb-xp-s{grid-template-columns:52px 1fr;gap:16px;align-items:start}.sb-xp-n{grid-column:1}.sb-xp-card,.sb-xp-s:nth-child(even) .sb-xp-card{grid-column:2}}

/* Offer ticket */
.sb-xo{position:relative;display:grid;grid-template-columns:1.3fr auto 1fr;max-width:980px;margin:0 auto;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 30px 60px -36px rgba(0,0,0,.5);border:1.5px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-xo-main{padding:clamp(26px,4cqi,48px)}
.sb-xo-name{margin:0 0 4px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.5rem}
.sb-xo-cut{position:relative;width:0;border-left:2px dashed color-mix(in srgb,var(--ink) 25%,transparent);margin:22px 0}
.sb-xo-cut::before,.sb-xo-cut::after{content:"";position:absolute;left:-17px;width:32px;height:32px;border-radius:50%;background:var(--bg)}
.sb-xo-cut::before{top:-40px}.sb-xo-cut::after{bottom:-40px}
.sb-xo-buy{padding:clamp(26px,4cqi,48px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px}
.sb-xo-price{margin:0;display:flex;align-items:baseline;gap:10px}
.sb-xo-price b{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:clamp(2.8rem,1.6rem + 3cqi,4rem);line-height:1}
.sb-xo-price s{color:var(--muted);font-size:1.2rem}
.sb-xo-per{margin:0 0 14px;color:var(--muted)}
.sb-xo-buy .sb-btn{width:100%;justify-content:center;min-height:54px}
.sb-xo-buy small{color:var(--muted);font-size:.82rem;margin-top:6px}
.sb-xo-seal{position:absolute;right:-22px;top:-30px;margin:0;width:104px;height:104px;border-radius:50%;display:grid;place-content:center;text-align:center;background:var(--inv-bg);color:var(--inv-ink);transform:rotate(12deg);box-shadow:0 0 0 6px var(--bg)}
.sb-xo-seal b{font-family:var(--fh),sans-serif;font-size:1.6rem;line-height:1}
.sb-xo-seal span{font-size:.7rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;max-width:80px}
.sb-xpromise{display:flex;align-items:center;gap:18px;max-width:760px;margin:clamp(30px,4cqi,44px) auto 0;padding:18px 22px;border-radius:var(--rc);border:1.5px dashed color-mix(in srgb,var(--ink) 25%,transparent)}
.sb-xpromise p{margin:0;display:grid;gap:2px}
.sb-xpromise span{color:var(--muted)}
@container (max-width:760px){.sb-xo{grid-template-columns:1fr}.sb-xo-cut{width:auto;height:0;border-left:0;border-top:2px dashed color-mix(in srgb,var(--ink) 25%,transparent);margin:0 22px}.sb-xo-cut::before,.sb-xo-cut::after{top:-17px;bottom:auto}.sb-xo-cut::before{left:-40px}.sb-xo-cut::after{left:auto;right:-40px}.sb-xo-seal{right:6px;top:-40px;width:88px;height:88px}}

/* Plans as folders */
.sb-xpl{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:clamp(16px,2.4cqi,26px);align-items:end;max-width:1100px;margin:0 auto}
.sb-xpl-c{display:flex;flex-direction:column}
.sb-xpl-tab{align-self:flex-start;margin:0;padding:8px 18px 10px;border-radius:calc(var(--rc) * .7) calc(var(--rc) * .7) 0 0;background:var(--surface);font-size:.8rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.sb-xpl-b{flex:1;display:flex;flex-direction:column;padding:clamp(24px,3cqi,34px);border-radius:0 var(--rc) var(--rc) var(--rc);background:var(--surface)}
.sb-xpl-price{display:flex;align-items:baseline;gap:8px;margin:14px 0 0}
.sb-xpl-price b{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:2.4rem;line-height:1}
.sb-xpl-price span{color:var(--muted);font-size:.92rem}
.sb-xpl-text{margin:12px 0 0;color:var(--muted)}
.sb-xpl ul{list-style:none;padding:0;margin:18px 0 26px;display:grid;gap:10px;flex:1}
.sb-xpl li{display:flex;gap:10px;font-size:.96rem}
.sb-xpl .sb-btn{justify-content:center}
.sb-xpl-f .sb-xpl-tab,.sb-xpl-f .sb-xpl-b{background:var(--inv-bg);color:var(--inv-ink)}
.sb-xpl-f .sb-xpl-b{padding-top:clamp(34px,4cqi,46px);padding-bottom:clamp(34px,4cqi,46px)}
.sb-xpl-f .sb-btn:not(.sb-ghost){box-shadow:0 0 0 1.5px color-mix(in srgb,var(--inv-ink) 40%,transparent)}
.sb-xpl-f .sb-xt{box-shadow:0 0 0 1px color-mix(in srgb,var(--inv-ink) 40%,transparent)}
.sb-xpl-f .sb-xpl-price span,.sb-xpl-f .sb-xpl-text{color:inherit;opacity:.8}
@container (max-width:860px){.sb-xpl{grid-template-columns:1fr;max-width:520px}}

/* Sticky notes */
.sb-xsticky{list-style:none;padding:0;margin:0 auto;max-width:1060px;display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(22px,3cqi,34px)}
.sb-xsticky li{flex:0 1 230px;box-sizing:border-box;position:relative;padding:34px 24px 26px;background:color-mix(in srgb,var(--accent) 18%,var(--surface));color:var(--ink);font-weight:600;font-size:1.05rem;line-height:1.45;border-radius:4px 4px 4px 22px;box-shadow:0 16px 26px -20px rgba(0,0,0,.5);transform:rotate(var(--r));transition:transform .25s}
.sb-xsticky li:hover{transform:rotate(0) translateY(-4px)}
.sb-xnot{max-width:760px;margin:clamp(36px,5cqi,56px) auto 0;padding:22px 26px;border-radius:var(--rc);background:var(--surface)}
.sb-xnot p{margin:0 0 12px;font-weight:700}
.sb-xnot ul{list-style:none;padding:0;margin:0;display:grid;gap:10px}
.sb-xnot li{display:flex;gap:12px;color:var(--muted)}

/* Letter */
.sb-xl{display:grid;grid-template-columns:.75fr 1.25fr;gap:clamp(30px,5cqi,70px);align-items:start;max-width:1100px;margin:0 auto}
.sb-xl-photo{position:relative;margin:24px 0 0;padding:12px 12px 16px;background:var(--surface);border-radius:6px;box-shadow:0 26px 40px -26px rgba(0,0,0,.5);transform:rotate(-2.5deg)}
.sb-xl-photo img{display:block;width:100%;aspect-ratio:4/4.6;object-fit:cover;border-radius:3px}
.sb-xl-photo figcaption{padding-top:12px;text-align:center;font-family:var(--fh),sans-serif;font-style:italic}
.sb-xl-paper{padding:clamp(26px,4cqi,52px);background:var(--surface);color:var(--ink);border-radius:var(--rc)}
.sb-xl-paper>p:not(.sb-xk){margin:16px 0 0;line-height:1.7}
.sb-xl-sign{margin-top:26px!important;font-family:var(--fh),serif;font-style:italic;font-size:1.7rem;display:grid}
.sb-xl-sign small{font-family:var(--fb),sans-serif;font-style:normal;font-size:.88rem;color:var(--muted)}
.sb-xl-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:26px 0 0;padding-top:22px;border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-xl-facts dt{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-xl-facts dd{margin:4px 0 0;font-weight:600}
@container (max-width:820px){.sb-xl{grid-template-columns:1fr}.sb-xl-photo{max-width:320px}}

/* Topics */
.sb-xtopics .sb-wrap{display:grid;grid-template-columns:1.4fr .6fr;gap:clamp(30px,5cqi,70px);align-items:end}
.sb-xtp-cloud{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:10px}
.sb-xtp-cloud li{padding:10px 18px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--ink) 16%,transparent);background:var(--surface);font-weight:600;transition:background .2s,border-color .2s}
.sb-xtp-cloud li:hover{border-color:var(--accent)}
.sb-xtp-1{font-size:1.1rem}
.sb-xtp-2{font-size:1.3rem;padding:12px 22px!important}
.sb-xtp-note{display:flex;gap:16px;padding:24px;border-radius:var(--rc);background:var(--inv-bg);color:var(--inv-ink)}
.sb-xtp-note p{margin:0;opacity:.85}
.sb-xtp-note .sb-xtp-nt{margin:0 0 6px;font-weight:700;opacity:1}
.sb-xtp-note .sb-ki .s{stroke:currentColor}
@container (max-width:860px){.sb-xtopics .sb-wrap{grid-template-columns:1fr}}

/* Session steps */
.sb-xse{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:clamp(16px,2.6cqi,30px);position:relative}
.sb-xse::before{content:"";position:absolute;left:0;right:0;top:44px;height:2px;background:color-mix(in srgb,var(--ink) 15%,transparent)}
.sb-xse li{position:relative}
.sb-xse-time{margin:0 0 14px;font-weight:700;font-size:.85rem;color:var(--muted);height:20px}
.sb-xse-dot{display:block;width:20px;height:20px;border-radius:50%;background:var(--bg);border:4px solid var(--accent);margin-bottom:20px;position:relative}
.sb-xse li p:last-child{margin:8px 0 0;color:var(--muted)}
.sb-xse-aside{display:flex;align-items:center;gap:16px;margin-top:clamp(30px,4cqi,46px);padding:18px 22px;border-radius:var(--rc);background:var(--surface)}
.sb-xse-aside p{margin:0}
@container (max-width:860px){.sb-xse{grid-template-columns:1fr 1fr}.sb-xse::before{display:none}}
@container (max-width:520px){.sb-xse{grid-template-columns:1fr}}

/* Case studies */
.sb-xc{display:grid;gap:clamp(40px,6cqi,80px)}
.sb-xc-r{display:grid;grid-template-columns:1.25fr .75fr;gap:clamp(26px,5cqi,64px);align-items:center}
.sb-xc-r:nth-child(even) .sb-xc-win{order:2}
.sb-xc-win{display:block;border-radius:calc(var(--rc) * .8);overflow:hidden;border:1px solid color-mix(in srgb,var(--ink) 12%,transparent);box-shadow:0 30px 60px -36px rgba(0,0,0,.5);transition:transform .3s}
.sb-xc-win:hover{transform:translateY(-6px)}
.sb-xc-win img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
.sb-xc-client{margin:0 0 8px;font-weight:700;font-size:.85rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-xc-t .sb-h3{font-size:clamp(1.4rem,1rem + 1.2cqi,1.9rem)}
.sb-xc-t>p:not(.sb-xc-client){color:var(--muted)}
.sb-xc-did{list-style:none;padding:0;margin:0 0 22px;display:flex;flex-wrap:wrap;gap:8px}
.sb-xc-did li{padding:5px 12px;border-radius:999px;background:color-mix(in srgb,var(--ink) 6%,transparent);font-size:.85rem;font-weight:600}
@container (max-width:820px){.sb-xc-r{grid-template-columns:1fr}.sb-xc-r:nth-child(even) .sb-xc-win{order:0}}

/* Listings */
.sb-xli-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:clamp(26px,4cqi,44px)}
.sb-xli-head .sb-xh{margin-bottom:0}
.sb-xli-filter{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:5px;margin:0;border-radius:999px;background:var(--surface)}
.sb-xli-filter button{display:block;padding:8px 16px;border:0;border-radius:999px;background:none;color:inherit;font:inherit;font-weight:600;font-size:.9rem;cursor:pointer}
.sb-xli-filter button.on{background:var(--ink);color:var(--bg)}
.sb-xli{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:clamp(18px,2.6cqi,28px)}
.sb-xli-c[hidden]{display:none}
.sb-xli-none{margin:0;padding:22px 24px;border-radius:var(--rc);background:var(--surface);text-align:center}
.sb-xli-none[hidden]{display:none}
.sb-xli-none a{font-weight:700}
.sb-xli-c{display:block;text-decoration:none;border-radius:var(--rc);background:var(--surface);overflow:hidden;transition:transform .25s,box-shadow .25s}
.sb-xli-c:hover{transform:translateY(-4px);box-shadow:0 26px 40px -28px rgba(0,0,0,.5)}
.sb-xli-ph{position:relative;aspect-ratio:4/3;overflow:hidden}
.sb-xli-ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}
.sb-xli-c:hover .sb-xli-ph img{transform:scale(1.04)}
.sb-xli-st{position:absolute;left:12px;top:12px;padding:5px 12px;border-radius:999px;background:var(--bg);color:var(--ink);font-size:.8rem;font-weight:700}
.sb-xli-b{padding:18px 20px 20px}
.sb-xli-price{margin:0 0 4px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.55rem;line-height:1.1}
.sb-xli-place{display:flex;align-items:center;gap:6px;margin:6px 0 0;color:var(--muted);font-size:.92rem}
.sb-xli-spec{display:flex;flex-wrap:wrap;gap:8px 16px;list-style:none;padding:14px 0 0;margin:14px 0 0;border-top:1px solid color-mix(in srgb,var(--ink) 10%,transparent);font-size:.9rem;font-weight:600}
.sb-xli-spec li{display:flex;align-items:center;gap:6px}

/* Area map */
.sb-xa{display:grid;grid-template-columns:1fr 1fr;gap:clamp(30px,5cqi,70px);align-items:center}
.sb-xa-map{position:relative;aspect-ratio:4/3.4;border-radius:calc(var(--rc) * 1.2);overflow:hidden;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-xa-map svg{position:absolute;inset:0;width:100%;height:100%}
.sb-xa-map .m0{fill:var(--surface)}
.sb-xa-map .m1{fill:color-mix(in srgb,var(--accent) 22%,var(--surface))}
.sb-xa-map .m2{fill:none;stroke:color-mix(in srgb,var(--accent) 45%,var(--surface));stroke-width:16;stroke-linecap:round}
.sb-xa-map .m3{fill:none;stroke:color-mix(in srgb,var(--ink) 14%,transparent);stroke-width:6}
.sb-xa-map .m4{fill:none;stroke:color-mix(in srgb,var(--ink) 8%,transparent);stroke-width:2.5}
.sb-xa-pin{position:absolute;display:grid;place-items:center;width:38px;height:38px;margin:-38px 0 0 -19px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--ink);color:var(--bg);font-weight:700;box-shadow:0 8px 16px -8px rgba(0,0,0,.6)}
.sb-xa-pin b{transform:rotate(45deg)}
.sb-xa-list{list-style:none;padding:0;margin:0;display:grid;gap:18px}
.sb-xa-list li{display:grid;grid-template-columns:auto 1fr;gap:16px}
.sb-xa-n{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ink);color:var(--bg);font-weight:700;font-size:.9rem}
.sb-xa-name{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin:4px 0 0}
.sb-xa-name em{font-style:normal;font-size:.82rem;font-weight:600;color:var(--muted)}
.sb-xa-list li p:last-child{margin:4px 0 0;color:var(--muted)}
@container (max-width:860px){.sb-xa{grid-template-columns:1fr}}

/* FAQ */
.sb-xfaq .sb-wrap{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,5cqi,80px);align-items:start}
.sb-xf-help{display:grid;gap:12px;padding:22px;border-radius:var(--rc);background:var(--surface)}
.sb-xf-help p{margin:0;color:var(--muted)}
.sb-xf-help .sb-xlink{justify-self:start}
.sb-xf details{border-bottom:1.5px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-xf details:first-child{border-top:1.5px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-xf summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:20px;padding:22px 0;font-weight:700;font-size:1.1rem}
.sb-xf summary::-webkit-details-marker{display:none}
.sb-xf summary i{position:relative;flex:none;width:30px;height:30px;border-radius:calc(var(--rb) * .3 + 4px);background:color-mix(in srgb,var(--ink) 7%,transparent);transition:background .2s}
.sb-xf summary i::before,.sb-xf summary i::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:2px;background:currentColor;transform:translate(-50%,-50%)}
.sb-xf summary i::after{transform:translate(-50%,-50%) rotate(90deg);transition:transform .2s}
.sb-xf details[open] summary i{background:var(--accent);color:var(--accent-ink)}
.sb-xf details[open] summary i::after{transform:translate(-50%,-50%) rotate(0)}
.sb-xf p{margin:0;padding:0 50px 24px 0;color:var(--muted)}
@container (max-width:860px){.sb-xfaq .sb-wrap{grid-template-columns:1fr}.sb-xf p{padding-right:0}}

/* Booking */
.sb-xb{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(30px,5cqi,80px);align-items:center}
.sb-xb-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:30px 0 0}
.sb-xb-info dt{font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-xb-info dd{margin:4px 0 0;font-weight:600;overflow-wrap:anywhere}
.sb-xb-info a{text-decoration:none}
.sb-xcal{padding:clamp(22px,3cqi,32px);border-radius:calc(var(--rc) * 1.2);background:var(--surface);color:var(--ink);box-shadow:0 30px 60px -36px rgba(0,0,0,.5);border:1px solid color-mix(in srgb,var(--ink) 8%,transparent)}
.sb-xcal-t{display:flex;align-items:center;gap:10px;margin:0;font-weight:700;font-size:1.1rem}
.sb-xcal-s{margin:4px 0 18px;color:var(--muted);font-size:.9rem}
.sb-xcal-days{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
.sb-xcal-days button{display:grid;justify-items:center;width:100%;padding:8px 0;border:0;border-radius:10px;background:none;color:var(--muted);font:inherit;cursor:pointer}
.sb-xcal-days button:disabled{cursor:default;opacity:.7}
.sb-xcal-days small{font-size:.72rem;font-weight:600}
.sb-xcal-days b{font-size:1.05rem}
.sb-xcal-days button.on{color:var(--ink);background:color-mix(in srgb,var(--ink) 6%,transparent)}
.sb-xcal-days button.pick{background:var(--accent);color:var(--accent-ink)}
.sb-xcal-times{list-style:none;padding:0;margin:16px 0 0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sb-xcal-times button{display:block;width:100%;background:none;color:inherit;font-family:inherit;cursor:pointer;text-align:center;padding:10px 0;border-radius:10px;border:1.5px solid color-mix(in srgb,var(--ink) 16%,transparent);font-weight:600;font-size:.92rem;text-decoration:none;transition:border-color .15s}
.sb-xcal-times button:hover{border-color:var(--ink)}
.sb-xcal-times button.on{border-color:var(--ink);background:var(--ink);color:var(--bg)}
.sb-xcal-go{display:flex;justify-content:center;width:100%;margin-top:16px;box-sizing:border-box;text-align:center}
.sb-xcal button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.sb-xcal-f{margin:12px 0 0;font-size:.85rem;color:var(--muted)}
@container (max-width:860px){.sb-xb{grid-template-columns:1fr}.sb-xcal{max-width:460px}}

/* Closing call */
.sb-xcl{display:grid;grid-template-columns:1.3fr .7fr;gap:30px;align-items:center;padding:clamp(30px,5cqi,64px);border-radius:calc(var(--rc) * 1.3);background:var(--accent);color:var(--accent-ink)}
.sb-xcl .sb-h2{color:inherit}
.sb-xcl .sb-xhl{background:linear-gradient(transparent 60%,color-mix(in srgb,var(--accent-ink) 22%,transparent) 60% 90%,transparent 90%)}
.sb-xcl p{margin:14px 0 0;max-width:52ch;opacity:.9}
.sb-xcl-go{display:grid;justify-items:center;gap:10px;position:relative}
.sb-xcl-go .sb-xarrow{position:absolute;right:calc(100% - 10px);top:-34px;color:currentColor;opacity:.7}
.sb-xcl .sb-btn{background:var(--accent-ink);color:var(--accent)!important;min-height:56px;padding:0 30px}
.sb-xcl small{opacity:.85;font-size:.85rem}
@container (max-width:760px){.sb-xcl{grid-template-columns:1fr;text-align:center}.sb-xcl p{margin-left:auto;margin-right:auto}.sb-xcl-go .sb-xarrow{display:none}}

/* Footer */
.sb-xfoot{background:var(--inv-bg);color:var(--inv-ink);padding:clamp(44px,6cqi,70px) 0 26px;border-top:6px solid var(--accent)}
.sb-xfoot-top{display:flex;flex-wrap:wrap;gap:30px clamp(30px,5cqi,70px)}
.sb-xfoot-main{flex:1 1 300px}
.sb-xfoot-col{flex:0 1 220px;min-width:150px}
.sb-xfoot-brand{display:flex;align-items:center;gap:12px;margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.3rem}
.sb-xfoot-text{margin:12px 0 20px;opacity:.78;max-width:40ch}
.sb-xfoot-col p{margin:0 0 12px;font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;opacity:.7}
.sb-xfoot-col ul{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.sb-xfoot-col li{overflow-wrap:anywhere}
.sb-xfoot a{text-decoration:none}
.sb-xfoot-col a:hover,.sb-xfoot-bottom a:hover{text-decoration:underline;text-underline-offset:4px}
.sb-xfoot-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;margin-top:clamp(34px,5cqi,54px);padding-top:18px;border-top:1px solid color-mix(in srgb,var(--inv-ink) 18%,transparent);font-size:.88rem}
.sb-xfoot-bottom p{margin:0;opacity:.75}
.sb-xfoot-bottom ul{display:flex;flex-wrap:wrap;gap:16px;list-style:none;padding:0;margin:0}

/* Luxe Minimal draws every button as an outline in the text colour: keep the
   buttons readable on the accent and dark panels. */
.sb-page[data-sb-style="luxeserif"] .sb-xcl .sb-btn{background:var(--accent-ink);color:var(--accent)!important;border-color:var(--accent-ink)}
.sb-page[data-sb-style="luxeserif"] .sb-xpl-f .sb-btn{color:var(--inv-ink)!important;border-color:currentColor}
.sb-page[data-sb-style="luxeserif"] .sb-xfoot .sb-btn{color:var(--inv-ink)!important;border-color:currentColor}

@media (prefers-reduced-motion:reduce){.sb-xstatus i{animation:none}.sb-xhs-photo,.sb-xhw-card,.sb-xp-card,.sb-xsticky li,.sb-xc-win,.sb-xli-c,.sb-xli-ph img,.sb-xbar-cta i,.sb-xlink i{transition:none}}
`;

  const api = { blocks, css, ICONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SBST_SELL = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
