/* SitesBuddy Starter Templates: corporate and company designs (Robert 2026-12-18:
   "we need some corporate templates", each batch its own patterns).
   A new family for firms (accounting, law, IT, logistics, manufacturing,
   architecture, insurance, recruiting), a B2B software page and internal
   company sites (intranet, onboarding, HR, team, project status, offsite,
   investor relations): a nav with a utility bar, a hero with a credential
   card, a photo band hero, a drawn app window, service rows with a sticky
   heading, industry tiles, a connected process line, a plan comparison table,
   a coverage sheet, job openings with working filters, a spec sheet, a drawn
   route map, a quote form that writes an email, an intranet start page with a
   greeting and a link finder, news, events, an onboarding checklist that keeps
   its ticks, a first-90-days roadmap, policy tabs, a status board, milestones,
   a day-tab schedule, figure tiles and a document list.
   Same rules as blocks.js: plain HTML, every color, font and shape from the
   CSS variables, so the look switch keeps working. Class names start with sb-j,
   block names with j-. Every control on these pages works without a server. */
(function (root) {
  'use strict';

  const S = 'class="s"';
  // 64x64 drawn icons in the class family style (f = accent, l = light, s = outline).
  const ICONS = {
    calc: `<rect class="l" x="14" y="6" width="36" height="52" rx="5"/><rect class="f" x="20" y="12" width="24" height="10" rx="2"/><path ${S} d="M19 6h26a5 5 0 0 1 5 5v42a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5zM20 12h24v10H20zM22 32h4M30 32h4M38 32h4M22 40h4M30 40h4M38 40v10M22 48h4M30 48h4"/>`,
    scale: `<path class="l" d="M6 34h20l-10-18zM38 34h20l-10-18z"/><path class="f" d="M24 54h16v-4H24z"/><path ${S} d="M32 8v42M14 14h36M16 16 6 34a10 6 0 0 0 20 0zM48 16 38 34a10 6 0 0 0 20 0zM22 54h20M32 8a3 3 0 1 1 0 .1"/>`,
    server: `<rect class="l" x="10" y="8" width="44" height="14" rx="3"/><rect class="f" x="10" y="25" width="44" height="14" rx="3"/><path ${S} d="M13 8h38a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zM13 25h38a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zM13 42h38a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zM18 15h2M18 32h2M18 49h2M40 15h8M40 32h8M40 49h8"/>`,
    truck: `<path class="l" d="M4 16h34v28H4z"/><path class="f" d="M38 24h12l8 10v10H38z"/><path ${S} d="M4 16h34v28H4zM38 24h12l8 10v10H38M16 50a5 5 0 1 1 0-.1M48 50a5 5 0 1 1 0-.1M42 30h8"/>`,
    gear: `<circle class="l" cx="32" cy="32" r="20"/><circle class="f" cx="32" cy="32" r="8"/><path ${S} d="M28 6h8l2 7 6 3 7-3 5 6-3 7 3 6 7 2v8l-7 2-3 6 3 7-6 5-7-3-6 3-2 7h-8l-2-7-6-3-7 3-5-6 3-7-3-6-7-2v-8l7-2 3-6-3-7 6-5 7 3 6-3zM32 24a8 8 0 1 1 0 16 8 8 0 1 1 0-16"/>`,
    building: `<path class="l" d="M10 14h26v44H10z"/><path class="f" d="M36 28h18v30H36z"/><path ${S} d="M10 58V14l26-8v52M36 28h18v30M4 58h56M17 22h4M25 22h4M17 30h4M25 30h4M17 38h4M25 38h4M17 46h4M25 46h4M42 36h6M42 44h6"/>`,
    briefcase: `<rect class="l" x="6" y="18" width="52" height="36" rx="5"/><path class="f" d="M6 30h52v6H6z"/><path ${S} d="M11 18h42a5 5 0 0 1 5 5v26a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V23a5 5 0 0 1 5-5zM24 18v-6h16v6M6 32h52M28 32v6h8v-6"/>`,
    doc: `<path class="l" d="M14 6h24l12 12v40H14z"/><path class="f" d="M22 30h20v4H22zM22 40h20v4H22z"/><path ${S} d="M14 6h24l12 12v40H14zM38 6v12h12M22 30h20M22 40h20M22 50h12"/>`,
    globe: `<circle class="l" cx="32" cy="32" r="24"/><path class="f" d="M20 22c6 2 8 8 4 12s-2 10 2 14c-8-2-14-10-14-16 0-4 3-8 8-10z"/><path ${S} d="M32 8a24 24 0 1 1 0 48 24 24 0 1 1 0-48M8 32h48M32 8c-8 8-8 40 0 48M32 8c8 8 8 40 0 48"/>`,
    box: `<path class="l" d="M32 6l24 12v28L32 58 8 46V18z"/><path class="f" d="M32 30l24-12v28L32 58z"/><path ${S} d="M32 6l24 12v28L32 58 8 46V18zM8 18l24 12 24-12M32 30v28M20 12l24 12"/>`,
    lock: `<rect class="f" x="12" y="28" width="40" height="28" rx="5"/><path ${S} d="M17 28h30a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5V33a5 5 0 0 1 5-5zM20 28v-8a12 12 0 0 1 24 0v8M32 38v8"/>`,
    cloud: `<path class="l" d="M18 48a12 12 0 0 1 0-24 16 16 0 0 1 30 4 10 10 0 0 1-2 20z"/><path ${S} d="M18 48a12 12 0 0 1 0-24 16 16 0 0 1 30 4 10 10 0 0 1-2 20zM26 40l6-6 6 6M32 34v14"/>`,
    target: `<circle class="l" cx="30" cy="34" r="22"/><circle class="f" cx="30" cy="34" r="8"/><path ${S} d="M30 12a22 22 0 1 1 0 44 22 22 0 1 1 0-44M30 22a12 12 0 1 1 0 24 12 12 0 1 1 0-24M30 34L54 10M46 10h8v8"/>`,
    umbrella: `<path class="l" d="M6 32a26 26 0 0 1 52 0z"/><path class="f" d="M22 32a10 26 0 0 1 20 0z"/><path ${S} d="M6 32a26 26 0 0 1 52 0zM32 32v20a5 5 0 0 1-10 0M32 6v2M22 32a10 26 0 0 1 20 0"/>`,
    car: `<path class="l" d="M8 34l6-14h36l6 14v14H8z"/><path class="f" d="M14 20h36l6 14H8z"/><path ${S} d="M8 34l6-14h36l6 14v14H8zM8 34h48M18 48v6M46 48v6M16 40h4M44 40h4"/>`,
    support: `<circle class="l" cx="32" cy="30" r="18"/><path class="f" d="M8 32h8v14H8zM48 32h8v14h-8z"/><path ${S} d="M12 32a20 20 0 0 1 40 0M8 32h8v14H8zM48 32h8v14h-8zM52 46c0 6-6 10-14 10h-4"/>`,
    flag: `<path class="f" d="M14 8h34l-6 10 6 10H14z"/><path ${S} d="M14 58V8h34l-6 10 6 10H14"/>`,
    rocket: `<path class="l" d="M32 4c12 8 16 22 12 38H20C16 26 20 12 32 4z"/><circle class="f" cx="32" cy="24" r="6"/><path ${S} d="M32 4c12 8 16 22 12 38H20C16 26 20 12 32 4zM32 18a6 6 0 1 1 0 12 6 6 0 1 1 0-12M20 42l-8 8 2-14M44 42l8 8-2-14M26 48l6 10 6-10"/>`,
    wallet: `<rect class="l" x="6" y="14" width="52" height="40" rx="6"/><path class="f" d="M40 28h18v14H40z"/><path ${S} d="M12 14h40a6 6 0 0 1 6 6v28a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6zM40 28h18v14H40zM46 35h2M12 14l28-8 4 8"/>`,
    plane: `<path class="f" d="M28 36L8 30l4-6 18 2 14-16a5 5 0 0 1 7 7L35 31l2 18-6 4-6-20z"/><path ${S} d="M28 36L8 30l4-6 18 2 14-16a5 5 0 0 1 7 7L35 31l2 18-6 4-6-20zM12 46l8-8"/>`,
  };

  function blocks(h) {
    const { esc, img, btn } = h;
    const C = root.SBST_CLASSES || require('./blocks-classes.js');
    const M = root.SBST_STAGE || require('./blocks-stage.js');
    const X = root.SBST_SELL || require('./blocks-sell.js');
    const Z = root.SBST_LOCAL || require('./blocks-local.js');
    const ALL = { ...C.ICONS, ...M.ICONS, ...X.ICONS, ...Z.ICONS, ...ICONS };
    const icon = (k, cls = 'sb-ki sb-ji') => ALL[k] ? `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${ALL[k]}</svg>` : '';
    const tel = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
    // *word* in a title gets a solid accent bar under it (a highlighter line, set low).
    const hl = (t) => esc(t).replace(/\*([^*]+)\*([.,!?]?)/g, '<span class="sb-jhl">$1</span>$2');
    const kick = (k) => k ? `<p class="sb-jk"><span aria-hidden="true"></span>${esc(k)}</p>` : '';
    const jh = (c, center) => `<div class="sb-jh${center ? ' sb-jh-c' : ''}">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}</div>`;
    const jsec = (id, cls, inner) => `<section id="${id}" class="sb-section sb-j ${cls}"><div class="sb-wrap">${inner}</div></section>`;
    const links = (ls) => (ls || []).map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('');
    const letters = (n) => String(n || '').split(/\s+/).filter((w) => /^\p{L}/u.test(w)).map((w) => w.charAt(0)).join('').slice(0, 2).toUpperCase();
    const initials = (n) => esc(letters(n));
    const mark = (b, m) => `<span class="sb-jmark sb-brand-mark" aria-hidden="true">${esc(m || letters(b))}</span>`;
    const state = (s) => { const k = String(s || '').toLowerCase().replace(/[^a-z]+/g, '-'); return `<span class="sb-jst sb-jst-${k}">${esc(s)}</span>`; };
    let fid = 0;

    // Small page scripts. Each finds its own section, so a block can appear on any page.
    const FILTER_JS = "(function(){var s=document.currentScript.closest('section');if(!s)return;var q=s.querySelector('[data-j-q]'),bs=[].slice.call(s.querySelectorAll('[data-j-f]')),it=[].slice.call(s.querySelectorAll('[data-j-item]')),none=s.querySelector('.sb-jnone'),f='';function run(){var t=q?q.value.trim().toLowerCase():'',n=0;it.forEach(function(e){var ok=(!f||(' '+e.getAttribute('data-j-tags')+' ').indexOf(' '+f+' ')>=0)&&(!t||e.textContent.toLowerCase().indexOf(t)>=0);e.hidden=!ok;if(ok)n++;});if(none)none.hidden=n>0;}bs.forEach(function(b){b.addEventListener('click',function(){f=b.getAttribute('data-j-f');bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});run();});});if(q)q.addEventListener('input',run);})();";
    const TABS_JS = "(function(){var s=document.currentScript.closest('section');if(!s)return;var t=[].slice.call(s.querySelectorAll('[role=tab]')),p=[].slice.call(s.querySelectorAll('[role=tabpanel]'));function go(i){t.forEach(function(x,k){x.setAttribute('aria-selected',k===i?'true':'false');x.tabIndex=k===i?0:-1;});p.forEach(function(x,k){x.hidden=k!==i;});}t.forEach(function(x,i){x.addEventListener('click',function(){go(i);});x.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var n=(i+d+t.length)%t.length;go(n);t[n].focus();}});});})();";
    const CHECK_JS = "(function(){var s=document.currentScript.closest('section');if(!s)return;var key=s.getAttribute('data-j-key'),bx=[].slice.call(s.querySelectorAll('input[type=checkbox]')),bar=s.querySelector('.sb-jcl-bar i'),out=s.querySelector('.sb-jcl-n'),st={};try{st=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){}function up(){var n=bx.filter(function(b){return b.checked;}).length;if(bar)bar.style.width=(bx.length?n/bx.length*100:0)+'%';if(out)out.textContent=n+' of '+bx.length+' done';}bx.forEach(function(b,i){if(st[i])b.checked=true;b.addEventListener('change',function(){st[i]=b.checked;try{localStorage.setItem(key,JSON.stringify(st));}catch(e){}up();});});up();})();";
    const QUOTE_JS = "(function(){var s=document.currentScript.closest('section');if(!s)return;var f=s.querySelector('form');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),to=f.getAttribute('data-to'),sub=(f.getAttribute('data-subject')||'Request')+(d.get('topic')?': '+d.get('topic'):''),b=[];['name','company','email','phone','topic','message'].forEach(function(k){var v=d.get(k);if(v)b.push(k.charAt(0).toUpperCase()+k.slice(1)+': '+v);});window.location.href='mailto:'+to+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(b.join('\\n'));});})();";
    const SWATCH_JS = "(function(){var s=document.currentScript.closest('section');if(!s)return;[].forEach.call(s.querySelectorAll('[data-j-hex]'),function(b){b.addEventListener('click',function(){var h=b.getAttribute('data-j-hex'),o=b.parentNode.querySelector('code');function done(){if(!o)return;o.textContent='Copied';setTimeout(function(){o.textContent=h;},1200);}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(h).then(done,done);}else{done();}});});})();";
    const HELLO_JS = "(function(){var s=document.currentScript.closest('section');if(!s)return;var h=new Date().getHours(),g=s.querySelector('[data-j-greet]'),d=s.querySelector('[data-j-date]');if(g)g.textContent=h<12?'Good morning':h<18?'Good afternoon':'Good evening';if(d)d.textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});})();";

    return {
      // Nav: a thin utility bar (phone, email, hours), then brand mark, links and a button.
      'j-nav': (c) => `<header id="top-nav" class="sb-jnav">${c.util ? `<div class="sb-jutil"><div class="sb-wrap">${c.util.map((u) => u.href ? `<a href="${esc(u.href)}">${icon(u.icon || 'phone', 'sb-ki sb-ji sb-ji-s')}${esc(u.label)}</a>` : `<span>${icon(u.icon || 'clock', 'sb-ki sb-ji sb-ji-s')}${esc(u.label)}</span>`).join('')}</div></div>` : ''}<div class="sb-wrap"><div class="sb-jbar"><a class="sb-jbrand" data-sb-role="brand" href="#top">${mark(c.brand, c.mark)}<span>${esc(c.brand)}</span></a><nav class="sb-jbar-links">${links(c.links)}</nav>${c.cta ? `<a class="sb-jbar-cta" href="${esc(c.cta.href || '#contact')}">${esc(c.cta.label)}</a>` : ''}<details class="sb-jbar-menu"><summary aria-label="Menu"><span></span></summary><nav class="sb-jbar-panel">${links(c.links)}${btn(c.cta)}</nav></details></div></div></header>`,

      // Firm hero: text left, photo right with a credential card on its corner, a trust row under it.
      'j-hero': (c, P) => `<section id="top" class="sb-section sb-j sb-jhero"><div class="sb-wrap"><div class="sb-jhero-g"><div class="sb-jhero-t">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-jhero-m"><div class="sb-jhero-ph">${img(P[c.photo], c.alt)}</div>${c.card ? `<div class="sb-jcard"><p class="sb-jcard-t">${esc(c.card.title)}</p><ul>${c.card.items.map((i) => `<li>${icon('check', 'sb-ki sb-ji sb-ji-s')}${esc(i)}</li>`).join('')}</ul></div>` : ''}</div></div>${c.trust ? `<ul class="sb-jtrust">${c.trust.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div></section>`,

      // Industrial hero: a wide photo band, the text on a panel that overlaps its lower edge, facts beside it.
      'j-hero-band': (c, P) => `<section id="top" class="sb-j sb-jband"><div class="sb-jband-ph">${img(P[c.photo], c.alt)}</div><div class="sb-wrap"><div class="sb-jband-g"><div class="sb-jband-p">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div>${c.facts ? `<dl class="sb-jband-f">${c.facts.map((f) => `<div>${icon(f.icon || 'check', 'sb-ki sb-ji sb-ji-m')}<dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('')}</dl>` : ''}</div></div></section>`,

      // Software hero: text, then a drawn app window (sidebar, figure cards, chart, a table with status chips).
      'j-hero-app': (c) => { const a = c.app; return `<section id="top" class="sb-section sb-j sb-japp"><div class="sb-wrap"><div class="sb-japp-t">${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.note ? `<p class="sb-japp-note">${esc(c.note)}</p>` : ''}</div><div class="sb-jwin" role="img" aria-label="${esc(a.label || 'A preview of the app')}"><div class="sb-jwin-top"><i></i><i></i><i></i><span>${esc(a.name)}</span></div><div class="sb-jwin-b"><ul class="sb-jwin-nav">${a.nav.map((n, k) => `<li${k === 0 ? ' class="on"' : ''}>${icon(n.icon || 'layout', 'sb-ki sb-ji sb-ji-s')}${esc(n.label)}</li>`).join('')}</ul><div class="sb-jwin-main"><p class="sb-jwin-h">${esc(a.title)}</p><div class="sb-jwin-cards">${a.cards.map((k) => `<div><small>${esc(k.label)}</small><b>${esc(k.value)}</b></div>`).join('')}</div><div class="sb-jwin-chart" aria-hidden="true">${[38, 52, 46, 64, 58, 72, 66, 84, 78, 90].map((v) => `<i style="--v:${v}%"></i>`).join('')}</div><ul class="sb-jwin-rows">${a.rows.map((r) => `<li><span>${esc(r.name)}</span>${state(r.status)}</li>`).join('')}</ul></div></div></div></div></section>`; },

      // Services as rows next to a sticky heading.
      'j-areas': (c) => jsec(c.id || 'services', 'sb-jareas', `<div class="sb-jar">${jh(c)}<ol class="sb-jar-l">${c.items.map((s, k) => `<li><span class="sb-jar-n">${String(k + 1).padStart(2, '0')}</span>${icon(s.icon || 'briefcase')}<div><h3 class="sb-h3">${esc(s.title)}</h3><p>${esc(s.text)}</p>${s.points ? `<ul>${s.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ol></div>${c.cta ? `<div class="sb-row sb-jrow-c">${btn(c.cta, true)}</div>` : ''}`),

      // Who we work with: small tiles with an icon and a name.
      'j-tiles': (c) => jsec(c.id || 'industries', 'sb-jtiles', `${jh(c, true)}<ul class="sb-jti">${c.items.map((t) => `<li>${icon(t.icon || 'building')}<b>${esc(t.label)}</b>${t.text ? `<span>${esc(t.text)}</span>` : ''}</li>`).join('')}</ul>`),

      // Process: numbered nodes on one line, each with a phase label.
      'j-process': (c) => jsec(c.id || 'process', 'sb-jproc', `${jh(c)}<ol class="sb-jpr" style="--n:${c.items.length}">${c.items.map((s, k) => `<li><span class="sb-jpr-dot" aria-hidden="true">${k + 1}</span>${s.label ? `<p class="sb-jpr-k">${esc(s.label)}</p>` : ''}<h3 class="sb-h3">${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

      // Plans: a comparison table (phones get one card per plan).
      'j-plans': (c) => { const n = c.plans.length; const cell = (v) => v === true ? `<span class="sb-jy">${icon('check', 'sb-ki sb-ji sb-ji-s')}<span class="sb-jsr">Included</span></span>` : v === false || v == null ? '<span class="sb-jno" aria-label="Not included">–</span>' : esc(v); return jsec(c.id || 'plans', 'sb-jplans', `${jh(c, true)}<div class="sb-jpl" style="--n:${n}"><div class="sb-jpl-row sb-jpl-head"><div></div>${c.plans.map((p) => `<div class="${p.featured ? 'sb-jpl-f' : ''}">${p.featured ? `<span class="sb-jpl-tag">${esc(p.featured)}</span>` : ''}<p class="sb-jpl-n">${esc(p.name)}</p><p class="sb-jpl-p">${esc(p.price)}${p.per ? `<small>${esc(p.per)}</small>` : ''}</p><p class="sb-jpl-for">${esc(p.for)}</p>${btn(p.cta, !p.featured)}</div>`).join('')}</div>${c.rows.map((r) => `<div class="sb-jpl-row"><div class="sb-jpl-l">${esc(r.label)}</div>${r.vals.map((v, k) => `<div class="${c.plans[k] && c.plans[k].featured ? 'sb-jpl-f' : ''}" data-plan="${esc(c.plans[k] ? c.plans[k].name : '')}">${cell(v)}</div>`).join('')}</div>`).join('')}</div>${c.note ? `<p class="sb-jnote">${esc(c.note)}</p>` : ''}`); },

      // Photo and text with a check list.
      'j-split': (c, P) => jsec(c.id || 'why', `sb-jsplit${c.flip ? ' sb-jsplit-flip' : ''}`, `<div class="sb-jsp"><div class="sb-jsp-ph">${img(P[c.photo], c.alt)}</div><div class="sb-jsp-t">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${(c.paras || []).map((p) => `<p>${esc(p)}</p>`).join('')}${c.points ? `<ul class="sb-jchk">${c.points.map((p) => `<li>${icon('check', 'sb-ki sb-ji sb-ji-s')}<span><b>${esc(p.title || p)}</b>${p.text ? ` ${esc(p.text)}` : ''}</span></li>`).join('')}</ul>` : ''}${c.cta ? `<div class="sb-row">${btn(c.cta, true)}</div>` : ''}</div></div>`),

      // About: story on the left, photo on the right, values in a row of ruled columns below.
      'j-about': (c, P) => jsec(c.id || 'about', 'sb-jabout', `<div class="sb-jab"><div class="sb-jab-t">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}</div>${c.photo ? `<div class="sb-jab-ph">${img(P[c.photo], c.alt)}${c.caption ? `<p>${esc(c.caption)}</p>` : ''}</div>` : ''}</div>${c.values ? `<ul class="sb-jval">${c.values.map((v) => `<li><b>${esc(v.title)}</b><p>${esc(v.text)}</p></li>`).join('')}</ul>` : ''}`),

      // People: drawn initials, role, a line, an email; optional search and team filters that work.
      'j-people': (c) => { const tags = c.filters ? ` ` : ''; return jsec(c.id || 'team', 'sb-jpeople', `${jh(c)}${c.search || c.filters ? `<div class="sb-jfind">${c.search ? `<label class="sb-jq">${icon('compass', 'sb-ki sb-ji sb-ji-s')}<span class="sb-jsr">${esc(c.search)}</span><input type="search" data-j-q placeholder="${esc(c.search)}"></label>` : ''}${c.filters ? `<div class="sb-jchips" role="group" aria-label="Filter">${c.filters.map((f, k) => `<button type="button" data-j-f="${esc(f.key || '')}" aria-pressed="${k === 0}">${esc(f.label)}</button>`).join('')}</div>` : ''}</div>` : ''}<ul class="sb-jpe${c.items.length === 4 ? ' sb-jpe-4' : c.search || c.filters ? '' : ' sb-jpe-fit'}">${c.items.map((p) => `<li data-j-item data-j-tags="${esc(p.team || '')}"><span class="sb-jpe-av" aria-hidden="true">${initials(p.name)}</span><div><h3 class="sb-h3">${esc(p.name)}</h3><p class="sb-jpe-r">${esc(p.role)}</p>${p.text ? `<p class="sb-jpe-t">${esc(p.text)}</p>` : ''}</div>${p.email ? `<a href="mailto:${esc(p.email)}">${icon('mail', 'sb-ki sb-ji sb-ji-s')}<span>${esc(p.email).replace('@', '<wbr>@')}</span></a>` : ''}</li>`).join('')}</ul>${c.search || c.filters ? `<p class="sb-jnone" hidden>${esc(c.empty || 'Nobody matches that search.')}</p><script>${FILTER_JS}</script>` : ''}${tags}`); },

      // Projects or case studies: photo cards with a type line.
      'j-projects': (c, P) => jsec(c.id || 'projects', 'sb-jprojects', `${jh(c)}<div class="sb-jpj sb-jpj-${c.items.length}">${c.items.map((p) => `<article>${p.photo ? `<div class="sb-jpj-ph">${img(P[p.photo], p.alt)}</div>` : `<div class="sb-jpj-ph sb-jpj-draw">${icon(p.icon || 'building')}</div>`}<p class="sb-jpj-k">${esc(p.meta)}</p><h3 class="sb-h3">${esc(p.name)}</h3><p>${esc(p.text)}</p></article>`).join('')}</div>`),

      // Insurance cover: what it covers and what it does not, side by side.
      'j-cover': (c) => jsec(c.id || 'cover', 'sb-jcover', `${jh(c, true)}<div class="sb-jcv">${c.items.map((i) => `<article><div class="sb-jcv-h">${icon(i.icon || 'shield')}<h3 class="sb-h3">${esc(i.name)}</h3></div>${i.text ? `<p>${esc(i.text)}</p>` : ''}<div class="sb-jcv-cols"><div><p class="sb-jcv-k">Covers</p><ul>${i.covers.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>${i.not ? `<div class="sb-jcv-not"><p class="sb-jcv-k">Ask us about</p><ul>${i.not.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div>${i.cta ? btn(i.cta, true) : ''}</article>`).join('')}</div>`),

      // Job openings with working filters and a search.
      'j-jobs': (c) => jsec(c.id || 'jobs', 'sb-jjobs', `${jh(c)}<div class="sb-jfind"><label class="sb-jq">${icon('compass', 'sb-ki sb-ji sb-ji-s')}<span class="sb-jsr">${esc(c.searchLabel || 'Search jobs')}</span><input type="search" data-j-q placeholder="${esc(c.search || 'Search by title or skill')}"></label><div class="sb-jchips" role="group" aria-label="${esc(c.filterLabel || 'Filter jobs')}">${c.filters.map((f, k) => `<button type="button" data-j-f="${esc(f.key || '')}" aria-pressed="${k === 0}">${esc(f.label)}</button>`).join('')}</div></div><ul class="sb-jjb">${c.items.map((j) => `<li data-j-item data-j-tags="${esc(j.tags || '')}"><div class="sb-jjb-m"><h3 class="sb-h3">${esc(j.title)}</h3><p>${esc(j.text)}</p></div><ul class="sb-jjb-meta"><li>${icon('pin', 'sb-ki sb-ji sb-ji-s')}${esc(j.place)}</li><li>${icon('clock', 'sb-ki sb-ji sb-ji-s')}${esc(j.type)}</li>${j.pay ? `<li>${icon('wallet', 'sb-ki sb-ji sb-ji-s')}${esc(j.pay)}</li>` : ''}</ul><a class="sb-jjb-go" href="${esc(j.href || '#contact')}">${esc(c.apply || 'Apply')}<span aria-hidden="true">→</span></a></li>`).join('')}</ul><p class="sb-jnone" hidden>${esc(c.empty || 'No openings match right now. Send us your resume anyway.')}</p><script>${FILTER_JS}</script>`),

      // Capabilities as a spec sheet next to a photo.
      'j-specs': (c, P) => jsec(c.id || 'capabilities', 'sb-jspecs', `<div class="sb-jsx"><div class="sb-jsx-t">${jh(c)}<dl class="sb-jsx-l">${c.rows.map((r) => `<div><dt>${esc(r.k)}</dt><dd>${esc(r.v)}</dd></div>`).join('')}</dl>${c.cta ? `<div class="sb-row">${btn(c.cta, true)}</div>` : ''}</div>${c.photo ? `<div class="sb-jsx-ph">${img(P[c.photo], c.alt)}</div>` : ''}</div>`),

      // Network: a drawn route map (dots and dashed lines) and the regions served.
      'j-routes': (c) => { const pts = [[60, 70], [170, 40], [250, 120], [120, 160], [330, 60], [380, 170], [220, 210]]; const ln = [[0, 1], [1, 2], [0, 3], [3, 2], [1, 4], [2, 5], [4, 5], [3, 6], [6, 5]]; return jsec(c.id || 'network', 'sb-jroutes', `<div class="sb-jro">${jh(c)}<svg class="sb-jro-map" viewBox="0 0 440 240" aria-hidden="true"><path class="sb-jro-land" d="M20 90c30-60 120-80 190-70s140-10 190 30 30 120-30 150-160 40-230 20S-10 150 20 90z"/>${ln.map(([a, b]) => `<path class="sb-jro-ln" d="M${pts[a][0]} ${pts[a][1]}L${pts[b][0]} ${pts[b][1]}"/>`).join('')}${pts.map(([x, y], k) => `<circle class="sb-jro-pt${k === 2 ? ' sb-jro-hub' : ''}" cx="${x}" cy="${y}" r="${k === 2 ? 9 : 6}"/>`).join('')}</svg></div><ul class="sb-jro-l">${c.regions.map((r) => `<li>${icon(r.icon || 'pin', 'sb-ki sb-ji sb-ji-m')}<div><b>${esc(r.name)}</b><p>${esc(r.text)}</p></div></li>`).join('')}</ul>`); },

      // Contact: a request form that opens an email with everything filled in (no server needed).
      'j-quote': (c) => { const id = 'sbjq' + (++fid); return `<section id="${esc(c.id || 'contact')}" class="sb-section sb-j sb-jquote"><div class="sb-wrap"><div class="sb-jqu"><div class="sb-jqu-t">${kick(c.kicker)}<h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}${c.info ? `<dl class="sb-jqu-i">${c.info.map((i) => `<div>${icon(i.icon || 'pin', 'sb-ki sb-ji sb-ji-m')}<div><dt>${esc(i.k)}</dt><dd>${i.href ? `<a href="${esc(i.href)}">${esc(i.v)}</a>` : esc(i.v)}</dd></div></div>`).join('')}</dl>` : ''}</div><form class="sb-jform" data-to="${esc(c.email)}" data-subject="${esc(c.subject || 'Request')}"><p class="sb-jform-h">${esc(c.formTitle || 'Send us a request')}</p><div class="sb-jform-2"><label for="${id}n">Your name<input id="${id}n" name="name" autocomplete="name" required></label><label for="${id}c">${esc(c.companyLabel || 'Company')}<input id="${id}c" name="company" autocomplete="organization"></label></div><div class="sb-jform-2"><label for="${id}e">Email<input id="${id}e" name="email" type="email" autocomplete="email" required></label><label for="${id}p">Phone<input id="${id}p" name="phone" type="tel" autocomplete="tel"></label></div>${c.topics ? `<label for="${id}t">${esc(c.topicLabel || 'What do you need?')}<select id="${id}t" name="topic">${c.topics.map((t) => `<option>${esc(t)}</option>`).join('')}</select></label>` : ''}<label for="${id}m">Message<textarea id="${id}m" name="message" rows="4" placeholder="${esc(c.placeholder || 'A few lines about what you need')}"></textarea></label><button class="sb-btn" type="submit">${esc(c.button || 'Send request')}</button><p class="sb-jform-note">${esc(c.note || 'This opens your email app with the details filled in.')}</p></form></div></div><script>${QUOTE_JS}</script></section>`; },

      // FAQ: heading on the left, questions on the right.
      'j-faq': (c) => jsec(c.id || 'faq', 'sb-jfaq', `<div class="sb-jfq">${jh(c)}<div class="sb-jfq-l">${c.items.map((q, k) => `<details${k === 0 ? ' open' : ''}><summary><span>${esc(q.q)}</span><i aria-hidden="true"></i></summary><p>${esc(q.a)}</p></details>`).join('')}</div></div>`),

      // Closing band on the dark ground.
      'j-cta': (c) => `<section id="${esc(c.id || 'start')}" class="sb-section sb-j sb-jcta"><div class="sb-wrap"><div class="sb-jc"><div><h2 class="sb-h2">${hl(c.title)}</h2>${c.lead ? `<p>${esc(c.lead)}</p>` : ''}</div><div class="sb-jc-go">${btn(c.cta)}${btn(c.cta2, true)}</div></div></div></section>`,

      // Footer: brand with its mark, columns, a legal line.
      'j-footer': (c) => `<footer class="sb-jfoot"><div class="sb-wrap"><div class="sb-jfoot-g"><div class="sb-jfoot-b"><p class="sb-jbrand" data-sb-role="brand">${mark(c.brand, c.mark)}<span>${esc(c.brand)}</span></p><p>${esc(c.text)}</p></div><nav class="sb-jfoot-links" aria-label="Footer">${links(c.links)}</nav>${(c.cols || []).map((col) => `<div class="sb-jfoot-col"><p class="sb-jfoot-h">${esc(col.title)}</p><ul>${col.lines.map((l) => typeof l === 'string' ? `<li>${esc(l)}</li>` : `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul></div>`).join('')}</div><div class="sb-jfoot-bottom"><p>${esc(c.small || '')}</p>${c.legal ? `<ul>${c.legal.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}</div></div></footer>`,

      // ── Internal company pages ──

      // Intranet start: a greeting with today's date, a link finder and quick-link tiles.
      'j-hello': (c) => `<section id="top" class="sb-section sb-j sb-jhello"><div class="sb-wrap"><div class="sb-jhe-t"><p class="sb-jhe-k"><span data-j-greet>${esc(c.greet || 'Hello')}</span>${c.who ? `, ${esc(c.who)}` : ''} · <span data-j-date>${esc(c.date || 'Today')}</span></p><h1 class="sb-h1">${hl(c.title)}</h1>${c.lead ? `<p class="sb-lead">${esc(c.lead)}</p>` : ''}<label class="sb-jq sb-jq-big">${icon('compass', 'sb-ki sb-ji sb-ji-s')}<span class="sb-jsr">Find a link</span><input type="search" data-j-q placeholder="${esc(c.search || 'Find a tool, form or page')}"></label></div><ul class="sb-jql">${c.links.map((l) => `<li data-j-item data-j-tags=""><a href="${esc(l.href || '#')}">${icon(l.icon || 'link')}<b>${esc(l.label)}</b><span>${esc(l.note || '')}</span></a></li>`).join('')}</ul><p class="sb-jnone" hidden>${esc(c.empty || 'No link with that name. Ask the help desk.')}</p></div><script>${HELLO_JS}${FILTER_JS}</script></section>`,

      // Internal hero for single-topic pages (onboarding, HR, team, project, offsite, investors).
      'j-hero-int': (c, P) => `<section id="top" class="sb-section sb-j sb-jint${c.photo ? '' : ' sb-jint-np'}"><div class="sb-wrap"><div class="sb-jint-g"><div class="sb-jint-t">${c.crumbs ? `<p class="sb-jcrumb">${c.crumbs.map(esc).join('<span aria-hidden="true">/</span>')}</p>` : ''}${kick(c.kicker)}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div>${c.meta ? `<dl class="sb-jint-meta">${c.meta.map((m) => `<div><dt>${esc(m.k)}</dt><dd>${esc(m.v)}</dd></div>`).join('')}</dl>` : ''}</div>${c.photo ? `<div class="sb-jint-ph">${img(P[c.photo], c.alt)}</div>` : ''}</div></div></section>`,

      // News: one lead story and a list.
      'j-news': (c) => jsec(c.id || 'news', 'sb-jnews', `${jh(c)}<div class="sb-jnw">${c.items.map((n, k) => `<article class="${k === 0 ? 'sb-jnw-lead' : ''}"><p class="sb-jnw-k">${n.tag ? `<span>${esc(n.tag)}</span>` : ''}${esc(n.date || '')}</p><h3 class="sb-h3"><a href="${esc(n.href || '#')}">${esc(n.title)}</a></h3><p>${esc(n.text)}</p></article>`).join('')}</div>`),

      // Events: date tiles.
      'j-events': (c) => jsec(c.id || 'events', 'sb-jevents', `${jh(c)}<ul class="sb-jev">${c.items.map((e) => `<li><span class="sb-jev-d"><b>${esc(e.day)}</b><small>${esc(e.month)}</small></span><div><h3 class="sb-h3">${esc(e.title)}</h3><p>${icon('clock', 'sb-ki sb-ji sb-ji-s')}${esc(e.time)}${e.place ? ` · ${esc(e.place)}` : ''}</p></div></li>`).join('')}</ul>`),

      // Checklist: groups of tasks, ticks are kept in this browser, a progress bar on top.
      'j-checklist': (c) => { const key = 'sbj-' + (c.key || c.id || 'list'); let n = 0; return `<section id="${esc(c.id || 'checklist')}" class="sb-section sb-j sb-jcheck" data-j-key="${esc(key)}"><div class="sb-wrap">${jh(c)}<div class="sb-jcl-top"><span class="sb-jcl-n">0 done</span><span class="sb-jcl-bar" aria-hidden="true"><i></i></span></div><div class="sb-jcl">${c.groups.map((g) => `<fieldset><legend>${icon(g.icon || 'check', 'sb-ki sb-ji sb-ji-m')}${esc(g.title)}</legend>${g.items.map((i) => { n++; return `<label><input type="checkbox"><span>${esc(i)}</span></label>`; }).join('')}</fieldset>`).join('')}</div>${c.note ? `<p class="sb-jnote">${esc(c.note)}</p>` : ''}</div><script>${CHECK_JS}</script></section>`; },

      // Roadmap: columns for day one, week one, month one…
      'j-roadmap': (c) => jsec(c.id || 'roadmap', 'sb-jroad', `${jh(c)}<ol class="sb-jrd" style="--n:${c.cols.length}">${c.cols.map((s) => `<li><p class="sb-jrd-k">${esc(s.label)}</p><h3 class="sb-h3">${esc(s.title)}</h3><ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></li>`).join('')}</ol>`),

      // Policies or any grouped Q&A as tabs.
      'j-tabs': (c) => { const id = 'sbjt' + (++fid); return jsec(c.id || 'policies', 'sb-jtabs', `${jh(c)}<div class="sb-jtb"><div class="sb-jtb-l" role="tablist" aria-label="${esc(c.label || c.title.replace(/\*/g, ''))}">${c.groups.map((g, k) => `<button type="button" role="tab" id="${id}t${k}" aria-controls="${id}p${k}" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}">${icon(g.icon || 'doc', 'sb-ki sb-ji sb-ji-s')}${esc(g.title)}</button>`).join('')}</div>${c.groups.map((g, k) => `<div class="sb-jtb-p" role="tabpanel" id="${id}p${k}" aria-labelledby="${id}t${k}"${k ? ' hidden' : ''}>${g.intro ? `<p class="sb-jtb-i">${esc(g.intro)}</p>` : ''}${g.items.map((q) => `<details><summary><span>${esc(q.q)}</span><i aria-hidden="true"></i></summary><p>${esc(q.a)}</p></details>`).join('')}</div>`).join('')}</div><script>${TABS_JS}</script>`); },

      // Benefits: icon cards, the first one wide.
      'j-benefits': (c) => jsec(c.id || 'benefits', 'sb-jbenefits', `${jh(c, true)}<ul class="sb-jbn">${c.items.map((b) => `<li>${icon(b.icon || 'heart')}<h3 class="sb-h3">${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`).join('')}</ul>`),

      // Project status: overall state, workstreams with owners and states, open risks.
      'j-status': (c) => jsec(c.id || 'status', 'sb-jstatus', `${jh(c)}<div class="sb-jsb"><div class="sb-jsb-all"><p class="sb-jsb-k">${esc(c.overall.label || 'Overall')}</p>${state(c.overall.state)}<p>${esc(c.overall.text)}</p><p class="sb-jsb-u">${esc(c.overall.updated || '')}</p></div><div class="sb-jsb-tbl" role="table" aria-label="${esc(c.tableLabel || 'Workstreams')}"><div class="sb-jsb-r sb-jsb-hd" role="row">${(c.cols || ['Workstream', 'Owner', 'Due', 'State']).map((h) => `<span role="columnheader">${esc(h)}</span>`).join('')}</div>${c.items.map((i) => `<div class="sb-jsb-r" role="row"><span role="cell"><b>${esc(i.name)}</b></span><span role="cell">${esc(i.owner)}</span><span role="cell">${esc(i.due)}</span><span role="cell">${state(i.state)}</span></div>`).join('')}</div></div>${c.risks ? `<h3 class="sb-h3 sb-jsb-rh">${esc(c.risksTitle || 'Open risks')}</h3><ul class="sb-jrisk">${c.risks.map((r) => `<li><b>${esc(r.risk)}</b><span>${esc(r.plan)}</span><small>${esc(r.owner)}</small></li>`).join('')}</ul>` : ''}`),

      // Milestones on a line, each with a state.
      'j-milestones': (c) => jsec(c.id || 'milestones', 'sb-jmiles', `${jh(c)}<ol class="sb-jms">${c.items.map((m) => `<li class="sb-jms-${String(m.state || '').toLowerCase().replace(/[^a-z]+/g, '-')}"><span class="sb-jms-dot" aria-hidden="true"></span><p class="sb-jms-d">${esc(m.date)}</p><h3 class="sb-h3">${esc(m.name)}</h3>${state(m.state)}</li>`).join('')}</ol>`),

      // Schedule: a tab per day, times on a rail.
      'j-schedule': (c) => { const id = 'sbjs' + (++fid); return jsec(c.id || 'schedule', 'sb-jsched', `${jh(c)}<div class="sb-jsc-tabs" role="tablist" aria-label="Days">${c.days.map((d, k) => `<button type="button" role="tab" id="${id}t${k}" aria-controls="${id}p${k}" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}"><b>${esc(d.label)}</b><small>${esc(d.date || '')}</small></button>`).join('')}</div>${c.days.map((d, k) => `<ol class="sb-jsc" role="tabpanel" id="${id}p${k}" aria-labelledby="${id}t${k}"${k ? ' hidden' : ''}>${d.items.map((i) => `<li><time>${esc(i.time)}</time><div><h3 class="sb-h3">${esc(i.title)}</h3>${i.text ? `<p>${esc(i.text)}</p>` : ''}</div></li>`).join('')}</ol>`).join('')}<script>${TABS_JS}</script>`); },

      // Figures: tiles with a label, a value (or a placeholder) and a note.
      'j-figures': (c) => jsec(c.id || 'figures', 'sb-jfig', `${jh(c)}<ul class="sb-jfg">${c.items.map((f) => `<li><p class="sb-jfg-l">${esc(f.label)}</p><p class="sb-jfg-v">${esc(f.value)}</p>${f.note ? `<p class="sb-jfg-n">${esc(f.note)}</p>` : ''}</li>`).join('')}</ul>${c.note ? `<p class="sb-jnote">${esc(c.note)}</p>` : ''}`),

      // Documents: a list with type badges and a download arrow.
      // Brand colors: click a chip to copy its hex code.
      'j-swatches': (c) => jsec(c.id || 'colors', 'sb-jswatch', `${jh(c)}<ul class="sb-jsw">${c.items.map((w) => `<li><button type="button" class="sb-jsw-c" style="--c:${esc(w.hex)}" data-j-hex="${esc(w.hex)}" aria-label="Copy ${esc(w.name)} ${esc(w.hex)}"></button><b>${esc(w.name)}</b><code>${esc(w.hex)}</code>${w.use ? `<span>${esc(w.use)}</span>` : ''}</li>`).join('')}</ul>${c.note ? `<p class="sb-jnote">${esc(c.note)}</p>` : ''}<script>${SWATCH_JS}</script>`),

      'j-docs': (c) => jsec(c.id || 'documents', 'sb-jdocs', `${jh(c)}<ul class="sb-jdc">${c.items.map((d) => `<li><span class="sb-jdc-t">${esc(d.type || 'PDF')}</span><div><b>${esc(d.name)}</b><small>${esc(d.date || '')}</small></div><a href="${esc(d.href || '#')}" aria-label="${esc((c.action || 'Open') + ' ' + d.name)}">${icon('download', 'sb-ki sb-ji sb-ji-s')}<span>${esc(c.action || 'Open')}</span></a></li>`).join('')}</ul>`),
    };
  }

  const css = `
/* ── Corporate and company family (sb-j) ── */
[data-sb-style="colorblock"] :is(.sb-j,.sb-jnav){--surface:var(--surface-tint,#EFEFEF)}
:where(.sb-j,.sb-jnav,.sb-jfoot) .sb-ki{display:block;overflow:visible}
.sb-ji{width:44px;height:44px;flex:none}
.sb-ji-s{width:18px!important;height:18px!important}
.sb-ji-m{width:28px!important;height:28px!important}
.sb-jsr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.sb-jhl{background:linear-gradient(transparent 68%,color-mix(in srgb,var(--accent) 38%,transparent) 68%,color-mix(in srgb,var(--accent) 38%,transparent) 92%,transparent 92%);padding:0 .06em}
.sb-jk{display:inline-flex;align-items:center;gap:10px;margin:0 0 16px;font-size:.78rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-jk span{width:22px;height:2px;background:currentColor}
.sb-jh{margin-bottom:clamp(28px,4.5cqi,48px);max-width:720px}
.sb-jh-c{text-align:center;margin-left:auto;margin-right:auto}
.sb-jh-c .sb-intro{margin-left:auto;margin-right:auto}
.sb-jrow-c{justify-content:center}
.sb-jnote{margin:22px 0 0;color:var(--muted);font-size:.92rem}
.sb-jnone{margin:20px 0 0;color:var(--muted)}
.sb-jst{display:inline-flex;align-items:center;gap:7px;padding:3px 10px;border-radius:99px;font-size:.78rem;font-weight:700;white-space:nowrap;background:color-mix(in srgb,var(--ink) 8%,transparent);color:var(--ink)}
.sb-jst::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor;opacity:.55}
.sb-jst:is(.sb-jst-on-track,.sb-jst-done,.sb-jst-live,.sb-jst-paid,.sb-jst-resolved){background:color-mix(in srgb,var(--accent) 16%,transparent)}
.sb-jst:is(.sb-jst-on-track,.sb-jst-done,.sb-jst-live,.sb-jst-paid,.sb-jst-resolved)::before{background:var(--accent);opacity:1}
.sb-jst:is(.sb-jst-at-risk,.sb-jst-blocked,.sb-jst-late,.sb-jst-open)::before{background:transparent;border:2px solid currentColor;opacity:1;width:6px;height:6px}
.sb-jmark{display:inline-grid;place-items:center;width:36px;height:36px;flex:none;border-radius:min(var(--rb),10px);background:var(--accent);color:var(--accent-ink);font-family:var(--fb),sans-serif;font-weight:800;font-size:.85rem;letter-spacing:.02em}

/* Nav */
.sb-jnav{position:relative;z-index:5;background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--ink) 11%,transparent)}
.sb-jutil{background:var(--inv-bg);color:var(--inv-ink);font-size:.82rem}
.sb-jutil .sb-wrap{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px 24px;padding-top:7px;padding-bottom:7px}
.sb-jutil :is(a,span){display:inline-flex;align-items:center;gap:7px;text-decoration:none;opacity:.88}
.sb-jutil a:hover{opacity:1;text-decoration:underline}
.sb-jbar{display:flex;align-items:center;gap:28px;min-height:76px}
.sb-jbrand{display:inline-flex;align-items:center;gap:12px;margin:0;text-decoration:none;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.12rem;letter-spacing:var(--ls);text-transform:var(--tt);line-height:1.15}
.sb-jbar-links{display:flex;flex-wrap:wrap;gap:4px 24px;margin-left:auto;font-size:.92rem;font-weight:600}
.sb-jbar-links a{text-decoration:none;padding:8px 0;border-bottom:2px solid transparent;transition:border-color .15s}
.sb-jbar-links a:hover{border-color:var(--accent)}
.sb-jbar-cta{display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:var(--rb);background:var(--accent);color:var(--accent-ink)!important;font-weight:700;font-size:.92rem;text-decoration:none;white-space:nowrap}
.sb-jbar-menu{display:none;margin-left:auto;position:relative}
.sb-jbar-menu summary{list-style:none;cursor:pointer;display:grid;place-items:center;width:46px;height:46px;border-radius:var(--rb);border:1.5px solid currentColor}
.sb-jbar-menu summary::-webkit-details-marker{display:none}
.sb-jbar-menu summary span,.sb-jbar-menu summary span::before,.sb-jbar-menu summary span::after{display:block;width:18px;height:2px;background:currentColor;border-radius:2px;position:relative;transition:transform .2s}
.sb-jbar-menu summary span::before,.sb-jbar-menu summary span::after{content:"";position:absolute;left:0}
.sb-jbar-menu summary span::before{top:-6px}.sb-jbar-menu summary span::after{top:6px}
.sb-jbar-menu[open] summary span{background:transparent}
.sb-jbar-menu[open] summary span::before{transform:translateY(6px) rotate(45deg)}
.sb-jbar-menu[open] summary span::after{transform:translateY(-6px) rotate(-45deg)}
.sb-jbar-panel{position:absolute;right:0;top:calc(100% + 10px);display:grid;gap:4px;min-width:240px;padding:12px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 20px 40px -16px rgba(0,0,0,.4)}
.sb-jbar-panel a:not(.sb-btn){padding:10px 12px;text-decoration:none;font-weight:600;border-radius:8px}
.sb-jbar-panel a:not(.sb-btn):hover{background:color-mix(in srgb,var(--ink) 7%,transparent)}
.sb-jbar-panel .sb-btn{justify-content:center;margin-top:6px}
@container (max-width:980px){.sb-jbar-links,.sb-jbar-cta{display:none}.sb-jbar-menu{display:block}}
@container (max-width:620px){.sb-jutil .sb-wrap{justify-content:flex-start}.sb-jutil span{display:none}}

/* Firm hero */
.sb-jhero-g{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(30px,5cqi,72px);align-items:center}
.sb-jhero-m{position:relative;padding:0 0 56px 0}
.sb-jhero-ph{border-radius:var(--rc);overflow:hidden;aspect-ratio:5/4}
.sb-jhero-ph img{width:100%;height:100%;object-fit:cover;display:block}
.sb-jcard{position:absolute;left:-28px;bottom:0;max-width:300px;padding:20px 22px;background:var(--surface);color:var(--ink);border-radius:var(--rc);box-shadow:0 26px 50px -24px rgba(0,0,0,.45);border-left:4px solid var(--accent)}
.sb-jcard-t{margin:0 0 10px;font-weight:700}
.sb-jcard ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:.92rem}
.sb-jcard li{display:flex;gap:9px;align-items:flex-start}
.sb-jcard li svg{margin-top:3px}
.sb-jtrust{display:flex;flex-wrap:wrap;gap:10px 34px;list-style:none;margin:clamp(36px,5cqi,60px) 0 0;padding:22px 0 0;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent);font-size:.9rem;font-weight:600;color:var(--muted)}
.sb-jtrust li{display:flex;align-items:center;gap:10px}
.sb-jtrust li::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--accent)}
@container (max-width:860px){.sb-jhero-g{grid-template-columns:1fr}.sb-jcard{left:16px;right:16px;max-width:none}}

/* Photo band hero */
.sb-jband{padding-bottom:var(--pad)}
.sb-jband-ph{height:clamp(260px,42cqi,520px);overflow:hidden}
.sb-jband-ph img{width:100%;height:100%;object-fit:cover;display:block}
.sb-jband-g{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(24px,4cqi,56px);align-items:end;margin-top:clamp(-170px,-14cqi,-80px);position:relative}
.sb-jband-p{background:var(--bg);color:var(--ink);padding:clamp(26px,4cqi,48px);border-radius:var(--rc) var(--rc) 0 0;border-top:6px solid var(--accent)}
.sb-jband-f{display:grid;gap:18px;margin:0;padding-bottom:8px}
.sb-jband-f div{display:grid;grid-template-columns:auto 1fr;column-gap:14px;align-items:start}
.sb-jband-f svg{grid-row:span 2}
.sb-jband-f dt{font-weight:700}
.sb-jband-f dd{margin:0;color:var(--muted);font-size:.94rem}
@container (max-width:860px){.sb-jband-g{grid-template-columns:1fr;margin-top:-60px}.sb-jband-p{border-radius:var(--rc)}}

/* App hero */
.sb-japp-t{max-width:760px;margin:0 auto;text-align:center}
.sb-japp-t .sb-lead{margin-left:auto;margin-right:auto}
.sb-japp-t .sb-row{justify-content:center}
.sb-japp-note{margin:14px 0 0;font-size:.88rem;color:var(--muted)}
.sb-jwin{margin:clamp(36px,5cqi,60px) auto 0;max-width:980px;border-radius:calc(var(--rc) + 4px);overflow:hidden;background:var(--surface);color:var(--ink);border:1px solid color-mix(in srgb,var(--ink) 14%,transparent);box-shadow:0 40px 80px -40px rgba(0,0,0,.5);font-size:.86rem}
.sb-jwin-top{display:flex;align-items:center;gap:7px;padding:12px 16px;border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-jwin-top i{width:11px;height:11px;border-radius:50%;background:color-mix(in srgb,var(--ink) 22%,transparent)}
.sb-jwin-top span{margin-left:12px;font-weight:700}
.sb-jwin-b{display:grid;grid-template-columns:190px 1fr;min-height:340px}
.sb-jwin-nav{list-style:none;margin:0;padding:14px 10px;display:grid;align-content:start;gap:2px;border-right:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.sb-jwin-nav li{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:8px;color:var(--muted);font-weight:600}
.sb-jwin-nav li.on{background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--ink)}
.sb-jwin-main{padding:18px 20px;display:grid;gap:16px;align-content:start;text-align:left}
.sb-jwin-h{margin:0;font-weight:800;font-size:1.05rem}
.sb-jwin-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.sb-jwin-cards div{padding:12px 14px;border-radius:10px;background:var(--bg);border:1px solid color-mix(in srgb,var(--ink) 9%,transparent)}
.sb-jwin-cards small{display:block;color:var(--muted)}
.sb-jwin-cards b{font-size:1.15rem}
.sb-jwin-chart{display:flex;align-items:flex-end;gap:8px;height:96px;padding:10px 12px;border-radius:10px;background:var(--bg)}
.sb-jwin-chart i{flex:1;height:var(--v);border-radius:4px 4px 0 0;background:linear-gradient(var(--accent),color-mix(in srgb,var(--accent) 55%,transparent))}
.sb-jwin-rows{list-style:none;margin:0;padding:0;display:grid}
.sb-jwin-rows li{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:9px 2px;border-top:1px solid color-mix(in srgb,var(--ink) 9%,transparent)}
@container (max-width:760px){.sb-jwin-b{grid-template-columns:1fr}.sb-jwin-nav{display:none}.sb-jwin-cards{grid-template-columns:1fr 1fr}.sb-jwin-cards div:nth-child(3){display:none}}

/* Service rows */
.sb-jar{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.4fr);gap:clamp(28px,5cqi,80px);align-items:start}
.sb-jar>.sb-jh{position:sticky;top:30px;margin-bottom:0}
.sb-jar-l{list-style:none;margin:0;padding:0;display:grid}
.sb-jar-l>li{display:grid;grid-template-columns:auto auto 1fr;gap:18px;align-items:start;padding:26px 0;border-top:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jar-l>li:last-child{border-bottom:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jar-n{font-weight:800;font-size:.85rem;color:var(--accent-text,var(--accent));padding-top:4px;min-width:24px}
.sb-jar-l h3{margin:0 0 6px}
.sb-jar-l p{margin:0;color:var(--muted)}
.sb-jar-l ul{display:flex;flex-wrap:wrap;gap:6px;list-style:none;padding:0;margin:12px 0 0}
.sb-jar-l ul li{padding:3px 11px;border-radius:99px;border:1px solid color-mix(in srgb,var(--ink) 16%,transparent);font-size:.82rem;font-weight:600}
@container (max-width:860px){.sb-jar{grid-template-columns:1fr}.sb-jar>.sb-jh{position:static}.sb-jar-l>li{grid-template-columns:auto 1fr}.sb-jar-l>li>svg{display:none}}

/* Tiles */
.sb-jti{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;list-style:none;margin:0;padding:0}
.sb-jti li{display:grid;gap:8px;justify-items:start;padding:20px;background:var(--surface);color:var(--ink);border-radius:var(--rc);transition:transform .15s}
.sb-jti li:hover{transform:translateY(-3px)}
.sb-jti b{font-size:1rem}
.sb-jti span{font-size:.86rem;color:var(--muted)}

/* Process */
.sb-jpr{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:clamp(16px,3cqi,36px);list-style:none;margin:0;padding:0;position:relative}
.sb-jpr::before{content:"";position:absolute;left:22px;right:22px;top:21px;height:2px;background:color-mix(in srgb,var(--ink) 16%,transparent)}
.sb-jpr li{position:relative}
.sb-jpr-dot{position:relative;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-weight:800;box-shadow:0 0 0 6px var(--bg)}
.sb-jpr-k{margin:18px 0 4px;font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-jpr h3{margin:0 0 6px}
.sb-jpr p:last-child{margin:0;color:var(--muted)}
@container (max-width:760px){.sb-jpr{grid-template-columns:1fr;gap:26px}.sb-jpr::before{left:21px;right:auto;top:22px;bottom:22px;width:2px;height:auto}.sb-jpr li{padding-left:64px}.sb-jpr-dot{position:absolute;left:0;top:0}.sb-jpr-k{margin-top:0}}

/* Plans table */
.sb-jpl{border:1px solid color-mix(in srgb,var(--ink) 13%,transparent);border-radius:var(--rc);overflow:hidden;background:var(--bg)}
.sb-jpl-row{display:grid;grid-template-columns:minmax(150px,1.3fr) repeat(var(--n),minmax(0,1fr))}
.sb-jpl-row>div{padding:14px 18px;border-top:1px solid color-mix(in srgb,var(--ink) 9%,transparent);text-align:center;font-size:.94rem}
.sb-jpl-row>.sb-jpl-l{text-align:left;font-weight:600}
.sb-jpl-head>div{border-top:0;padding:26px 18px;display:grid;align-content:start;justify-items:center;gap:4px;position:relative}
.sb-jpl-f{background:color-mix(in srgb,var(--accent) 9%,transparent)}
.sb-jpl-tag{position:absolute;top:0;left:50%;transform:translateX(-50%);padding:3px 12px;border-radius:0 0 10px 10px;background:var(--accent);color:var(--accent-ink);font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.sb-jpl-n{margin:0;font-weight:800;font-size:1.1rem}
.sb-jpl-p{margin:0;font-family:var(--fh),sans-serif;font-size:1.9rem;line-height:1.1}
.sb-jpl-p small{display:block;font-family:var(--fb),sans-serif;font-size:.8rem;color:var(--muted)}
.sb-jpl-for{margin:0;color:var(--muted);font-size:.88rem;max-width:22ch}
.sb-jpl-head .sb-btn{margin-top:10px;min-height:42px}
.sb-jy{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:color-mix(in srgb,var(--accent) 16%,transparent)}
.sb-jno{color:var(--muted)}
@container (max-width:760px){.sb-jpl{border:0;background:none;display:grid;gap:16px}.sb-jpl-row{display:none}.sb-jpl-head{display:grid;grid-template-columns:1fr;gap:16px}.sb-jpl-head>div:first-child{display:none}.sb-jpl-head>div{border:1px solid color-mix(in srgb,var(--ink) 13%,transparent);border-radius:var(--rc);padding-top:34px}}

/* Split */
.sb-jsp{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(30px,5cqi,72px);align-items:center}
.sb-jsplit-flip .sb-jsp-ph{order:2}
.sb-jsp-ph{border-radius:var(--rc);overflow:hidden;aspect-ratio:4/5}
.sb-jsp-ph img{width:100%;height:100%;object-fit:cover;display:block}
.sb-jsp-t>p{color:var(--muted)}
.sb-jchk{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:12px}
.sb-jchk li{display:flex;gap:12px;align-items:flex-start}
.sb-jchk li svg{flex:none;margin-top:4px;padding:3px;box-sizing:content-box;border-radius:50%;background:color-mix(in srgb,var(--accent) 16%,transparent)}
.sb-jchk span{color:var(--muted)}
.sb-jchk b{color:var(--ink)}
@container (max-width:820px){.sb-jsp{grid-template-columns:1fr}.sb-jsplit-flip .sb-jsp-ph{order:0}.sb-jsp-ph{aspect-ratio:4/3}}

/* About */
.sb-jab{display:grid;grid-template-columns:1.15fr 1fr;gap:clamp(30px,5cqi,72px);align-items:start}
.sb-jab-t>p{color:var(--muted)}
.sb-jab-ph{margin:0}
.sb-jab-ph img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--rc);display:block}
.sb-jab-ph p{margin:10px 0 0;font-size:.86rem;color:var(--muted)}
.sb-jval{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0;list-style:none;margin:clamp(34px,5cqi,56px) 0 0;padding:0;border-top:2px solid var(--ink)}
.sb-jval li{padding:20px 22px 0 0}
.sb-jval b{font-size:1.05rem}
.sb-jval p{margin:6px 0 0;color:var(--muted);font-size:.94rem}
@container (max-width:820px){.sb-jab{grid-template-columns:1fr}}

/* Find bar (search + chips) */
.sb-jfind{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:0 0 22px}
.sb-jq{display:flex;align-items:center;gap:10px;flex:1 1 260px;max-width:420px;min-height:46px;padding:0 14px;border-radius:var(--rb);border:1.5px solid color-mix(in srgb,var(--ink) 20%,transparent);background:var(--bg);color:var(--ink)}
.sb-jq:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent)}
.sb-jq input{flex:1;min-width:0;border:0;background:transparent;color:inherit;font:inherit;outline:none}
.sb-jq-big{max-width:560px;min-height:56px;margin-top:26px;font-size:1.05rem}
.sb-jchips{display:flex;flex-wrap:wrap;gap:8px}
.sb-jchips button{font:inherit;font-size:.88rem;font-weight:600;padding:8px 14px;border-radius:99px;border:1.5px solid color-mix(in srgb,var(--ink) 18%,transparent);background:transparent;color:var(--ink);cursor:pointer}
.sb-jchips button[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}

/* People */
.sb-jpe{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;list-style:none;margin:0;padding:0}
.sb-jpe-fit{grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
.sb-jpe-4{grid-template-columns:repeat(4,minmax(0,1fr))}
@container (max-width:1040px){.sb-jpe-4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (max-width:560px){.sb-jpe-4{grid-template-columns:1fr}}
.sb-jpe>li{display:grid;grid-template-columns:52px minmax(0,1fr);grid-template-rows:1fr auto;column-gap:16px;align-items:start;padding:20px;border-radius:var(--rc);background:var(--surface);color:var(--ink)}
.sb-jpe>li[hidden]{display:none}
.sb-jpe-av{display:grid;place-items:center;width:52px;height:52px;flex:none;border-radius:50%;background:var(--accent);color:var(--accent-ink);font-weight:800}
.sb-jpe h3{margin:0}
.sb-jpe-r{margin:2px 0 0;font-size:.88rem;font-weight:700;color:var(--accent-text,var(--accent))}
[data-sb-style="colorblock"] .sb-jpe-r{color:inherit}
.sb-jpe-t{margin:8px 0 0;font-size:.9rem;color:var(--muted)}
.sb-jpe>li>a{grid-column:1/-1;justify-self:start;display:inline-flex;align-items:center;gap:6px;max-width:100%;margin-top:14px;font-size:.86rem;font-weight:600}
.sb-jpe>li>a>span{min-width:0;overflow-wrap:normal;word-break:normal}

/* Projects */
.sb-jpj{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(16px,2.6cqi,28px)}
.sb-jpj-2{grid-template-columns:repeat(2,1fr)}
.sb-jpj-ph{border-radius:var(--rc);overflow:hidden;aspect-ratio:4/3;background:var(--surface)}
.sb-jpj-ph img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}
.sb-jpj article:hover img{transform:scale(1.04)}
.sb-jpj-draw{display:grid;place-items:center}
.sb-jpj-draw svg{width:72px;height:72px}
.sb-jpj-k{margin:14px 0 4px;font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent-text,var(--accent))}
.sb-jpj h3{margin:0 0 6px}
.sb-jpj article>p:last-child{margin:0;color:var(--muted);font-size:.94rem}
@container (max-width:860px){.sb-jpj{grid-template-columns:1fr 1fr}}
@container (max-width:560px){.sb-jpj,.sb-jpj-2{grid-template-columns:1fr}}

/* Coverage */
.sb-jcv{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px}
.sb-jcv:has(>article:nth-child(4):last-child){grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}
.sb-jcv article{padding:clamp(22px,3cqi,30px);border-radius:var(--rc);border:1px solid color-mix(in srgb,var(--ink) 13%,transparent);background:var(--bg);display:grid;align-content:start}
.sb-jcv-h{display:flex;align-items:center;gap:14px}
.sb-jcv-h h3{margin:0}
.sb-jcv article>p{margin:12px 0 0;color:var(--muted)}
.sb-jcv-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:18px;padding-top:16px;border-top:1px dashed color-mix(in srgb,var(--ink) 22%,transparent)}
.sb-jcv-k{margin:0 0 6px;font-size:.76rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.sb-jcv ul{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:.9rem}
.sb-jcv li{padding-left:16px;position:relative}
.sb-jcv li::before{content:"";position:absolute;left:0;top:.6em;width:7px;height:7px;border-radius:50%;background:var(--accent)}
.sb-jcv-not li::before{background:transparent;border:1.5px solid var(--muted)}
.sb-jcv-not{color:var(--muted)}
.sb-jcv .sb-btn{justify-self:start;margin-top:20px}
@container (max-width:420px){.sb-jcv-cols{grid-template-columns:1fr}}

/* Jobs */
.sb-jjb{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.sb-jjb>li{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) auto;gap:18px 26px;align-items:center;padding:20px 22px;border-radius:var(--rc);background:var(--surface);color:var(--ink)}
.sb-jjb>li[hidden]{display:none}
.sb-jjb h3{margin:0}
.sb-jjb-m p{margin:4px 0 0;color:var(--muted);font-size:.92rem}
.sb-jjb-meta{list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:.88rem}
.sb-jjb-meta li{display:flex;align-items:center;gap:8px}
.sb-jjb-go{display:inline-flex;align-items:center;gap:8px;font-weight:700;text-decoration:none;white-space:nowrap;padding:10px 16px;border-radius:var(--rb);border:1.5px solid currentColor}
.sb-jjb-go:hover{background:var(--ink);color:var(--bg)}
@container (max-width:760px){.sb-jjb>li{grid-template-columns:1fr}.sb-jjb-go{justify-self:start}}

/* Spec sheet */
.sb-jsx{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(30px,5cqi,72px);align-items:start}
.sb-jsx-l{margin:0;border-top:2px solid var(--ink)}
.sb-jsx-l div{display:grid;grid-template-columns:minmax(120px,.8fr) 1.4fr;gap:16px;padding:14px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jsx-l dt{font-weight:700}
.sb-jsx-l dd{margin:0;color:var(--muted)}
.sb-jsx-ph{border-radius:var(--rc);overflow:hidden;aspect-ratio:3/4;position:sticky;top:30px}
.sb-jsx-ph img{width:100%;height:100%;object-fit:cover;display:block}
@container (max-width:820px){.sb-jsx{grid-template-columns:1fr}.sb-jsx-ph{position:static;aspect-ratio:16/10}.sb-jsx-l div{grid-template-columns:1fr;gap:2px}}

/* Routes */
.sb-jroutes .sb-wrap{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(30px,5cqi,72px);align-items:center}
.sb-jro-map{width:100%;height:auto;display:block}
.sb-jro-land{fill:var(--surface)}
.sb-jro-ln{fill:none;stroke:var(--accent);stroke-width:2.5;stroke-dasharray:7 7;animation:sbJdash 1.6s linear infinite}
@keyframes sbJdash{to{stroke-dashoffset:-28}}
.sb-jro-pt{fill:var(--bg);stroke:var(--ink);stroke-width:2.5}
.sb-jro-hub{fill:var(--accent);stroke:var(--ink)}
.sb-jro-l{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.sb-jro-l li{display:flex;gap:14px;align-items:flex-start;padding:16px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-jro-l p{margin:2px 0 0;color:var(--muted);font-size:.93rem}
@container (max-width:820px){.sb-jroutes .sb-wrap{grid-template-columns:1fr}}

/* Quote form */
.sb-jqu{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(30px,5cqi,72px);align-items:start}
.sb-jqu-i{display:grid;gap:18px;margin:28px 0 0}
.sb-jqu-i>div{display:flex;gap:14px;align-items:flex-start}
.sb-jqu-i dt{font-weight:700}
.sb-jqu-i dd{margin:0;color:var(--muted);overflow-wrap:anywhere}
.sb-jform{display:grid;gap:14px;padding:clamp(22px,3.4cqi,36px);border-radius:var(--rc);background:var(--surface);color:var(--ink)}
.sb-jform-h{margin:0;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.35rem}
.sb-jform-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sb-jform label{display:grid;gap:6px;font-size:.86rem;font-weight:600}
.sb-jform :is(input,select,textarea){font:inherit;font-size:1rem;font-weight:400;width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border-radius:min(var(--rb),12px);border:1.5px solid color-mix(in srgb,var(--ink) 20%,transparent);background:var(--bg);color:var(--ink)}
.sb-jform textarea{resize:vertical;min-height:110px}
.sb-jform :is(input,select,textarea):focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent)}
.sb-jform .sb-btn{border:0;cursor:pointer;font:inherit;font-weight:700;margin-top:4px}
.sb-jform-note{margin:0;font-size:.82rem;color:var(--muted)}
@container (max-width:820px){.sb-jqu{grid-template-columns:1fr}}
@container (max-width:480px){.sb-jform-2{grid-template-columns:1fr}}

/* FAQ */
.sb-jfq{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);gap:clamp(28px,5cqi,72px);align-items:start}
.sb-jfq>.sb-jh{margin-bottom:0}
.sb-jfq-l details{border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-jfq-l details:first-child{border-top:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
:is(.sb-jfq-l,.sb-jtb-p) summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:18px;align-items:center;padding:18px 0;font-weight:700;font-size:1.04rem}
:is(.sb-jfq-l,.sb-jtb-p) summary::-webkit-details-marker{display:none}
:is(.sb-jfq-l,.sb-jtb-p) summary i{position:relative;width:28px;height:28px;flex:none;border-radius:50%;border:1.5px solid currentColor}
:is(.sb-jfq-l,.sb-jtb-p) summary i::before,:is(.sb-jfq-l,.sb-jtb-p) summary i::after{content:"";position:absolute;left:50%;top:50%;width:11px;height:1.5px;background:currentColor;transform:translate(-50%,-50%);transition:transform .2s}
:is(.sb-jfq-l,.sb-jtb-p) summary i::after{transform:translate(-50%,-50%) rotate(90deg)}
:is(.sb-jfq-l,.sb-jtb-p) details[open] summary i::after{transform:translate(-50%,-50%) rotate(0)}
:is(.sb-jfq-l,.sb-jtb-p) details p{margin:0 0 20px;color:var(--muted);max-width:66ch}
@container (max-width:820px){.sb-jfq{grid-template-columns:1fr}}

/* Closing band */
.sb-jcta{background:var(--inv-bg);color:var(--inv-ink)}
.sb-jc{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:24px 48px}
.sb-jc>div:first-child{max-width:640px}
.sb-jc h2{color:inherit}
.sb-jc p{margin:12px 0 0;opacity:.85}
.sb-jc-go{display:flex;flex-wrap:wrap;gap:12px}
.sb-jc .sb-btn{margin-top:0}
.sb-jc .sb-ghost{color:inherit!important}

/* Footer */
.sb-jfoot{background:var(--inv-bg);color:var(--inv-ink);padding:clamp(48px,7cqi,80px) 0 26px;border-top:1px solid color-mix(in srgb,var(--inv-ink) 14%,transparent)}
.sb-jfoot a{color:inherit}
.sb-jfoot-g{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:30px}
.sb-jfoot-b>p:last-child{margin:14px 0 0;opacity:.78;max-width:36ch;font-size:.94rem}
.sb-jfoot-links{display:grid;align-content:start;gap:8px;font-size:.94rem}
.sb-jfoot-links a,.sb-jfoot-col a{text-decoration:none;opacity:.86}
.sb-jfoot-links a:hover,.sb-jfoot-col a:hover{opacity:1;text-decoration:underline}
.sb-jfoot-h{margin:0 0 10px;font-size:.76rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;opacity:.7}
.sb-jfoot-col ul{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:.94rem}
.sb-jfoot-col li{overflow-wrap:anywhere}
.sb-jfoot-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 24px;margin-top:clamp(30px,5cqi,50px);padding-top:18px;border-top:1px solid color-mix(in srgb,var(--inv-ink) 16%,transparent);font-size:.84rem;opacity:.75}
.sb-jfoot-bottom p{margin:0}
.sb-jfoot-bottom ul{display:flex;flex-wrap:wrap;gap:16px;list-style:none;margin:0;padding:0}
@container (max-width:860px){.sb-jfoot-g{grid-template-columns:1fr 1fr}.sb-jfoot-b{grid-column:1/-1}}
@container (max-width:480px){.sb-jfoot-g{grid-template-columns:1fr}}

/* Intranet start */
.sb-jhe-k{margin:0 0 14px;font-weight:700;color:var(--accent-text,var(--accent))}
.sb-jhe-t{max-width:760px}
.sb-jql{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;list-style:none;margin:clamp(30px,4cqi,44px) 0 0;padding:0}
@container (min-width:900px){.sb-jql{grid-template-columns:repeat(4,1fr)}}
.sb-jql li[hidden]{display:none}
.sb-jql a{display:grid;gap:4px;justify-items:start;height:100%;box-sizing:border-box;padding:18px;border-radius:var(--rc);background:var(--surface);color:var(--ink);text-decoration:none;border:1.5px solid transparent;transition:border-color .15s,transform .15s}
.sb-jql a:hover{border-color:var(--accent);transform:translateY(-2px)}
.sb-jql svg{width:38px;height:38px;margin-bottom:6px}
.sb-jql span{font-size:.86rem;color:var(--muted)}

/* Internal hero */
.sb-jint-g{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(30px,5cqi,64px);align-items:center}
.sb-jint-np .sb-jint-g{grid-template-columns:1fr}
.sb-jint-np .sb-jint-t{max-width:820px}
.sb-jcrumb{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;font-size:.86rem;color:var(--muted)}
.sb-jcrumb span{opacity:.6}
.sb-jint-ph{border-radius:var(--rc);overflow:hidden;aspect-ratio:4/3}
.sb-jint-ph img{width:100%;height:100%;object-fit:cover;display:block}
.sb-jint-meta{display:flex;flex-wrap:wrap;gap:14px 34px;margin:30px 0 0;padding-top:20px;border-top:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jint-meta dt{font-size:.76rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.sb-jint-meta dd{margin:2px 0 0;font-weight:700}
@container (max-width:820px){.sb-jint-g{grid-template-columns:1fr}}

/* News */
.sb-jnw{display:grid;grid-template-columns:1.3fr 1fr;gap:0 clamp(24px,4cqi,56px)}
.sb-jnw article{padding:18px 0;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-jnw-lead{grid-row:span 4;padding:26px!important;border:0!important;border-radius:var(--rc);background:var(--surface);color:var(--ink);align-self:start}
.sb-jnw-lead h3{font-size:1.6rem}
.sb-jnw-k{display:flex;gap:10px;align-items:center;margin:0 0 6px;font-size:.82rem;color:var(--muted)}
.sb-jnw-k span{padding:2px 9px;border-radius:99px;background:var(--accent);color:var(--accent-ink);font-weight:700}
.sb-jnw h3{margin:0 0 6px}
.sb-jnw h3 a{text-decoration:none}
.sb-jnw h3 a:hover{text-decoration:underline}
.sb-jnw article>p:last-child{margin:0;color:var(--muted);font-size:.94rem}
@container (max-width:760px){.sb-jnw{grid-template-columns:1fr}.sb-jnw-lead{grid-row:auto;margin-bottom:8px}}

/* Events */
.sb-jev{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.sb-jev li{display:flex;gap:16px;align-items:center;padding:16px;border-radius:var(--rc);border:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jev-d{display:grid;place-items:center;width:62px;height:66px;flex:none;border-radius:12px;background:var(--accent);color:var(--accent-ink);line-height:1}
.sb-jev-d b{font-size:1.5rem}
.sb-jev-d small{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.sb-jev h3{margin:0;font-size:1.05rem}
.sb-jev p{display:flex;align-items:center;gap:6px;margin:4px 0 0;color:var(--muted);font-size:.88rem}

/* Checklist */
.sb-jcl-top{display:flex;align-items:center;gap:16px;margin:0 0 22px}
.sb-jcl-n{font-weight:700;white-space:nowrap}
.sb-jcl-bar{flex:1;max-width:420px;height:10px;border-radius:99px;background:color-mix(in srgb,var(--ink) 10%,transparent);overflow:hidden}
.sb-jcl-bar i{display:block;height:100%;width:0;background:var(--accent);border-radius:inherit;transition:width .3s}
.sb-jcl{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.sb-jcl fieldset{margin:0;padding:18px 20px 12px;border:0;border-radius:var(--rc);background:var(--surface);color:var(--ink);min-width:0}
.sb-jcl legend{float:left;width:100%;display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:0;font-weight:800;font-size:1.05rem}
.sb-jcl label{clear:both;display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-top:1px solid color-mix(in srgb,currentColor 10%,transparent);cursor:pointer;font-size:.95rem}
.sb-jcl input{appearance:none;-webkit-appearance:none;flex:none;width:20px;height:20px;margin:2px 0 0;border-radius:6px;border:2px solid color-mix(in srgb,currentColor 45%,transparent);background:transparent;display:grid;place-items:center;cursor:pointer}
.sb-jcl input:checked{background:var(--accent);border-color:var(--accent)}
.sb-jcl input:checked::after{content:"";width:5px;height:10px;border:solid var(--accent-ink);border-width:0 2.5px 2.5px 0;transform:translateY(-1px) rotate(45deg)}
.sb-jcl input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.sb-jcl input:checked+span{text-decoration:line-through;opacity:.65}

/* Roadmap */
.sb-jrd{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:0;list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
.sb-jrd>li{padding:20px clamp(14px,2cqi,24px) 0 0;border-left:0}
.sb-jrd>li+li{padding-left:clamp(14px,2cqi,24px);border-left:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jrd-k{margin:0 0 4px;display:inline-block;padding:3px 10px;border-radius:99px;background:var(--accent);color:var(--accent-ink);font-size:.76rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.sb-jrd h3{margin:8px 0 10px}
.sb-jrd ul{margin:0;padding:0 0 0 18px;color:var(--muted);display:grid;gap:6px;font-size:.94rem}
@container (max-width:820px){.sb-jrd{grid-template-columns:1fr 1fr;row-gap:24px}.sb-jrd>li:nth-child(odd){padding-left:0;border-left:0}}
@container (max-width:520px){.sb-jrd{grid-template-columns:1fr}.sb-jrd>li{padding-left:0!important;border-left:0!important}}

/* Tabs */
.sb-jtb{display:grid;grid-template-columns:260px 1fr;gap:clamp(20px,4cqi,48px);align-items:start}
.sb-jtb-l{display:grid;gap:4px;position:sticky;top:24px}
.sb-jtb-l button{display:flex;align-items:center;gap:10px;font:inherit;font-weight:700;text-align:left;padding:12px 14px;border-radius:min(var(--rb),12px);border:0;background:transparent;color:var(--ink);cursor:pointer}
.sb-jtb-l button:hover{background:color-mix(in srgb,var(--ink) 6%,transparent)}
.sb-jtb-l button[aria-selected="true"]{background:var(--surface);box-shadow:inset 3px 0 0 var(--accent)}
.sb-jtb-p details{border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-jtb-i{margin:0 0 8px;color:var(--muted)}
@container (max-width:760px){.sb-jtb{grid-template-columns:1fr}.sb-jtb-l{position:static;display:flex;overflow-x:auto;scrollbar-width:none}.sb-jtb-l button{white-space:nowrap}.sb-jtb-l button[aria-selected="true"]{box-shadow:inset 0 -3px 0 var(--accent)}}

/* Benefits */
.sb-jbn{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;list-style:none;margin:0;padding:0}
.sb-jbn li{padding:22px;border-radius:var(--rc);background:var(--surface);color:var(--ink)}
.sb-jbn li:first-child{grid-column:span 2;background:var(--accent);color:var(--accent-ink)}
.sb-jbn li:first-child p{color:inherit;opacity:.85}
@container (min-width:821px){.sb-jbn:not(:has(>li:last-child:nth-child(3n+2)))>li:first-child{grid-column:auto}}
.sb-jbn h3{margin:12px 0 6px}
.sb-jbn p{margin:0;color:var(--muted);font-size:.94rem}
@container (max-width:820px){.sb-jbn{grid-template-columns:1fr 1fr}}
@container (max-width:520px){.sb-jbn{grid-template-columns:1fr}.sb-jbn li:first-child{grid-column:auto}}

/* Status board */
.sb-jsb{display:grid;grid-template-columns:280px 1fr;gap:18px;align-items:start}
.sb-jsb-all{padding:24px;border-radius:var(--rc);background:var(--surface);color:var(--ink)}
.sb-jsb-k{margin:0 0 10px;font-size:.78rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.sb-jsb-all .sb-jst{font-size:1rem;padding:6px 14px}
.sb-jsb-all p{margin:14px 0 0}
.sb-jsb-u{color:var(--muted);font-size:.85rem}
.sb-jsb-tbl{border:1px solid color-mix(in srgb,var(--ink) 13%,transparent);border-radius:var(--rc);overflow:hidden}
.sb-jsb-r{display:grid;grid-template-columns:1.6fr 1fr .8fr auto;gap:12px;align-items:center;padding:14px 18px;border-top:1px solid color-mix(in srgb,var(--ink) 9%,transparent)}
.sb-jsb-hd{border-top:0;background:color-mix(in srgb,var(--ink) 5%,transparent);font-size:.76rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-jsb-rh{margin:clamp(28px,4cqi,40px) 0 12px}
.sb-jrisk{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.sb-jrisk li{display:grid;grid-template-columns:1fr 1.3fr auto;gap:16px;align-items:baseline;padding:14px 18px;border-left:4px solid var(--accent);background:var(--surface);color:var(--ink);border-radius:0 var(--rc) var(--rc) 0}
.sb-jrisk span{color:var(--muted);font-size:.94rem}
.sb-jrisk small{font-weight:700}
@container (max-width:860px){.sb-jsb{grid-template-columns:1fr}.sb-jsb-hd{display:none!important}.sb-jsb-r{grid-template-columns:1fr auto}.sb-jsb-r span:nth-child(2),.sb-jsb-r span:nth-child(3){grid-column:1;font-size:.88rem;color:var(--muted)}.sb-jsb-r span:nth-child(4){grid-row:1;grid-column:2}.sb-jrisk li{grid-template-columns:1fr}}

/* Milestones */
.sb-jms{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:20px;list-style:none;margin:0;padding:0;position:relative}
.sb-jms::before{content:"";position:absolute;left:0;right:0;top:9px;height:2px;background:color-mix(in srgb,var(--ink) 14%,transparent)}
.sb-jms li{position:relative;padding-top:34px}
.sb-jms-dot{position:absolute;top:0;left:0;width:20px;height:20px;border-radius:50%;background:var(--bg);border:3px solid color-mix(in srgb,var(--ink) 30%,transparent)}
.sb-jms-done .sb-jms-dot{background:var(--accent);border-color:var(--accent)}
.sb-jms-on-track .sb-jms-dot,.sb-jms-in-progress .sb-jms-dot{border-color:var(--accent)}
.sb-jms-d{margin:0;font-size:.85rem;color:var(--muted);font-weight:700}
.sb-jms h3{margin:4px 0 10px;font-size:1.05rem}
@container (max-width:560px){.sb-jms::before{left:9px;right:auto;top:0;bottom:0;width:2px;height:auto}.sb-jms li{padding:0 0 0 40px}}

/* Schedule */
.sb-jsc-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}
.sb-jsc-tabs button{display:grid;font:inherit;text-align:left;padding:10px 18px;border-radius:min(var(--rb),14px);border:1.5px solid color-mix(in srgb,var(--ink) 18%,transparent);background:transparent;color:var(--ink);cursor:pointer}
.sb-jsc-tabs small{color:var(--muted);font-size:.8rem}
.sb-jsc-tabs button[aria-selected="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.sb-jsc-tabs button[aria-selected="true"] small{color:inherit;opacity:.75}
.sb-jsc{list-style:none;margin:0;padding:0;display:grid}
.sb-jsc li{display:grid;grid-template-columns:90px 1fr;gap:20px;padding:16px 0;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.sb-jsc time{font-weight:800;color:var(--accent-text,var(--accent));font-variant-numeric:tabular-nums}
.sb-jsc h3{margin:0;font-size:1.08rem}
.sb-jsc p{margin:4px 0 0;color:var(--muted);font-size:.94rem}

/* Figures */
.sb-jfg{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0;list-style:none;margin:0;padding:0;border:1px solid color-mix(in srgb,var(--ink) 13%,transparent);border-radius:var(--rc);overflow:hidden}
.sb-jfg li{padding:24px;border-right:1px solid color-mix(in srgb,var(--ink) 10%,transparent);border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent);margin:0 -1px -1px 0}
.sb-jfg-l{margin:0;font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.sb-jfg-v{margin:8px 0 0;font-family:var(--fh),sans-serif;font-size:clamp(1.6rem,1rem + 1.8cqi,2.3rem);line-height:1.1}
.sb-jfg-n{margin:6px 0 0;color:var(--muted);font-size:.88rem}

/* Documents */
.sb-jsw{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,170px),1fr));gap:18px}
.sb-jsw li{display:grid;gap:4px}
.sb-jsw-c{display:block;width:100%;aspect-ratio:4/3;border-radius:var(--rc,12px);background:var(--c);border:1px solid color-mix(in srgb,var(--ink) 14%,transparent);cursor:pointer;padding:0;margin-bottom:8px;transition:transform .2s}
.sb-jsw-c:hover{transform:translateY(-2px)}
.sb-jsw-c:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.sb-jsw code{font-size:.85rem;color:var(--muted);font-family:ui-monospace,Menlo,Consolas,monospace}
.sb-jsw span{font-size:.9rem;color:var(--muted)}
.sb-jdc{list-style:none;margin:0;padding:0;display:grid;border-top:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jdc li{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-jdc-t{display:grid;place-items:center;width:48px;height:48px;border-radius:10px;background:var(--surface);color:var(--ink);font-size:.72rem;font-weight:800;letter-spacing:.06em}
.sb-jdc b{display:block}
.sb-jdc small{color:var(--muted)}
.sb-jdc a{display:inline-flex;align-items:center;gap:8px;font-weight:700;text-decoration:none;padding:8px 14px;border-radius:var(--rb);border:1.5px solid currentColor}
.sb-jdc a:hover{background:var(--ink);color:var(--bg)}
@container (max-width:520px){.sb-jdc a span{display:none}.sb-jdc a{padding:10px}}

/* Luxe Minimal draws every button as an outline in the text color: keep the
   buttons readable on the dark and accent panels. */
.sb-page[data-sb-style="luxeserif"] :is(.sb-jcta,.sb-jfoot) .sb-btn{color:var(--inv-ink)!important;border-color:currentColor}
.sb-page[data-sb-style="luxeserif"] .sb-jbar-cta{background:transparent;color:var(--ink)!important;border:1.5px solid currentColor}

@media (prefers-reduced-motion:reduce){.sb-jro-ln{animation:none}.sb-jti li,.sb-jpj img,.sb-jql a,.sb-jcl-bar i{transition:none}}
`;

  const api = { blocks, css, ICONS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SBST_CORP = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
