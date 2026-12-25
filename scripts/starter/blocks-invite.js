/* SitesBuddy Starter Templates: party invitations (Robert 2026-12-25).
   A family of sections for invitation pages: three heroes (a building at night
   with a countdown on the roof, a half clock just before midnight, a net full
   of balloons that really drops), event details with calendar and map links,
   the plan of the evening, a dinner menu, a "what I can bring" list and an
   RSVP that writes the reply email.
   Same rules as blocks.js: plain HTML, every color, font and shape from the
   CSS variables, so the look switch keeps working. Class names start with sb-y,
   block names with y-.
   Everything that depends on the date, time, address or email reads the VISIBLE
   text of the details section ([data-y-date], [data-y-time], [data-y-place],
   [data-y-addr], [data-y-email]), so changing the text on the page is enough. */
(function (root) {
  'use strict';

  const ART = root.SBST_INVITE_ART || require('./invite-art.js');

  function blocks(h) {
    const { esc, img, btn } = h;
    const hl = (t) => esc(t).replace(/\*([^*]+)\*/g, '<em class="sb-yhl">$1</em>');
    const wrap = (id, cls, inner) => `<section id="${id}" class="sb-section sb-y ${cls}"><div class="sb-wrap">${inner}</div></section>`;
    const yh = (c) => `<div class="sb-yh"><h2 class="sb-h2">${hl(c.title)}</h2>${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}</div>`;
    const count = (c, cls = '') => `<div class="sb-ycount ${cls}" role="timer" data-y-count="${esc(c.to)}"><p class="sb-ycount-l">${esc(c.label)}</p><p class="sb-ycount-n"><span><b data-y-d>0</b><i>days</i></span><span><b data-y-h>00</b><i>hours</i></span><span><b data-y-m>00</b><i>min</i></span><span><b data-y-s>00</b><i>sec</i></span></p><p class="sb-ycount-done" data-y-done hidden>${esc(c.done)}</p></div>`;
    const pt = (r, deg) => { const a = (deg - 90) * Math.PI / 180; return [(100 + r * Math.cos(a)).toFixed(1), (100 + r * Math.sin(a)).toFixed(1)]; };
    // Small clock face showing a time such as "10:30".
    const clock = (t) => { const [H, M] = String(t).split(':').map(Number); const a = pt(44, (H % 12) * 30 + M / 2), b = pt(68, M * 6); return `<svg class="sb-yclock" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92"/>${[0, 90, 180, 270].map((d) => { const p = pt(80, d); return `<circle class="d" cx="${p[0]}" cy="${p[1]}" r="5"/>`; }).join('')}<path d="M100 100L${a.join(' ')}M100 100L${b.join(' ')}"/><circle class="d" cx="100" cy="100" r="8"/></svg>`; };

    // Friends dancing behind the big window.
    const DANCERS = `<svg viewBox="0 0 300 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[[34, 1, 'M-8 -34L-20 -56M8 -34L18 -58'], [82, .9, 'M-8 -34L-22 -24M8 -34L20 -54'], [128, 1.08, 'M-8 -34L-16 -58M8 -34L22 -46'], [176, .94, 'M-8 -34L-20 -50M8 -34L16 -60'], [222, 1.04, 'M-8 -34L-22 -40M8 -34L20 -56'], [268, .9, 'M-8 -34L-14 -58M8 -34L22 -26']].map(([x, s, arms], k) => `<g transform="translate(${x} 92) scale(${s})"><g class="sb-ydance" style="--k:${k}"><circle cx="0" cy="-51" r="8.5"/><path class="b" d="M-9 -38Q0 -43 9 -38L12 0H-12Z"/><path class="a" d="${arms}"/></g></g>`).join('')}</svg>`;

    return {
      // House party: an apartment building at night. The windows are switches.
      'y-hero-house': (c) => {
        const lit = c.lit || [0, 3, 6, 9, 13, 14, 17];
        const win = (k) => `<button type="button" class="sb-ywin${lit.includes(k) ? ' on' : ''}" tabindex="-1" data-y-win></button>`;
        const row = (from) => `<div class="sb-yrow">${[0, 1, 2, 3].map((k) => win(from + k)).join('')}</div>`;
        return `<section id="top" class="sb-y sb-yhouse" data-y-house><svg class="sb-ysky" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 420V210h90v-46h70v96h60V120h30V84h14v36h66v170h80V190h110v90h60V150l50-40 50 40v130h90V230h120v50h70V170h100v80h60V110h24V70h12v40h54v150h70V200h110v70h60V150h100v60h50v210z"/></svg><div class="sb-yfire" aria-hidden="true">${[[38, 15], [52, 30], [8, 13]].map(([x, y], k) => `<svg style="left:${x}%;top:${y}%;--k:${k}" viewBox="-60 -60 120 120">${Array.from({ length: 14 }, (_, n) => `<path transform="rotate(${(n * 360 / 14).toFixed(1)})" d="M0 -16V${n % 2 ? -40 : -54}"/>`).join('')}</svg>`).join('')}</div><div class="sb-wrap"><div class="sb-yhouse-t"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div><p class="sb-yhint" data-y-hint data-all="${esc(c.hintDone)}">${esc(c.hint)}</p></div><div class="sb-ybuild"><div class="sb-ysign">${count(c.count)}</div><div class="sb-yposts" aria-hidden="true"><i></i><i></i><i></i></div><div class="sb-ywalls" aria-hidden="true">${row(0)}<div class="sb-yparty">${DANCERS}</div>${row(4)}${row(8)}${row(12)}<div class="sb-yrow sb-yground">${win(16)}<span class="sb-ydoor"></span>${win(17)}</div></div></div></div></section>`;
      },

      // Dinner: centered words above a half clock, five minutes to midnight.
      'y-hero-clock': (c) => {
        const N = { 270: 'IX', 300: 'X', 330: 'XI', 0: 'XII', 30: 'I', 60: 'II', 90: 'III' };
        const ticks = Array.from({ length: 31 }, (_, k) => { const d = 270 + k * 6; const big = k % 5 === 0; const a = pt(97, d), b = pt(big ? 91 : 94, d); return `<path${big ? ' class="big"' : ''} d="M${a.join(' ')}L${b.join(' ')}"/>`; }).join('');
        const nums = Object.keys(N).map((d) => { const p = pt(82, +d); return `<text x="${p[0]}" y="${p[1]}" transform="rotate(${+d > 180 ? +d - 360 : d} ${p[0]} ${p[1]})">${N[d]}</text>`; }).join('');
        return `<section id="top" class="sb-y sb-yhc"><div class="sb-wrap">${c.over ? `<p class="sb-yhc-o">${esc(c.over)}</p>` : ''}<h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}</div></div><div class="sb-yhc-dial"><svg viewBox="0 0 200 108" aria-hidden="true"><circle cx="100" cy="100" r="99"/><circle cx="100" cy="100" r="72"/>${ticks}${nums}<g class="sb-yhand" transform="rotate(357.5 100 100)"><path d="M100 100L98.4 62L100 44L101.6 62Z"/></g><g class="sb-yhand" transform="rotate(330 100 100)"><path d="M100 100L98.9 50L100 20L101.1 50Z"/></g><g class="sb-ysec"><path d="M100 100V14"/></g><circle class="sb-ypin" cx="100" cy="100" r="3.4"/></svg></div>${count(c.count, 'sb-yhc-count')}</section>`;
      },

      // Kids: a net of balloons under the ceiling. The button lets them fall.
      'y-hero-balloons': (c) => {
        const B = [];
        const n = 15;
        for (let r = 0; r < 2; r++) for (let k = 0; k < n - r; k++) {
          const x = (k + .5 + r * .5) / n;
          const swag = Math.pow(Math.sin(Math.PI * ((x * 3) % 1)), .8);
          B.push({ x: x * 100, y: (r ? 0 : 1) * 46 + swag * 34 - 30, t: (k * 2 + r * 3) % 4, k: B.length });
        }
        return `<section id="top" class="sb-y sb-ykids" data-y-balloons><div class="sb-ynet" aria-hidden="true">${B.map((b) => `<span class="sb-yball t${b.t}" style="left:${b.x.toFixed(1)}%;--y:${b.y.toFixed(0)};--k:${b.k % 7}"></span>`).join('')}<svg viewBox="0 0 300 40" preserveAspectRatio="none"><path d="M0 4Q50 66 100 4Q150 66 200 4Q250 66 300 4"/></svg></div><div class="sb-wrap"><h1 class="sb-h1">${hl(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p><div class="sb-row">${btn(c.cta)}<button type="button" class="sb-btn sb-ghost" data-y-drop data-again="${esc(c.again)}">${esc(c.drop)}</button></div>${count(c.count)}</div></section>`;
      },

      // Drawn openings (invite-art.js). layout: split, flip, center, hang, scene.
      // tone: bg, surface, inv, accent. ph turns the accent into the second color.
      'y-hero': (c) => {
        const btns = `<div class="sb-row">${btn(c.cta)}${btn(c.cta2, true)}${c.play ? `<button type="button" class="sb-btn sb-ghost" data-y-${c.play.how} data-again="${esc(c.play.again || c.play.label)}">${esc(c.play.label)}</button>` : ''}</div>`;
        const onArt = c.art === 'tv';
        const E = { slip: (c.slip || []).map(esc), mark: (c.mark || []).map(esc), sign: esc(c.sign || '') };
        const text = `<div class="sb-ypo-t"><h1 class="sb-h1">${esc(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p>${btns}${c.count && !onArt ? count(c.count) : ''}${c.hint ? `<p class="sb-yhint">${esc(c.hint)}</p>` : ''}</div>`;
        const art = `<div class="sb-yart sb-yart-${c.art}">${ART[c.art](E)}${onArt ? count(c.count) : ''}</div>`;
        return `<section id="top" class="sb-y sb-ypo sb-ypo-${c.layout || 'split'} sb-yt-${c.tone || 'bg'}" style="--ph:${c.ph || 160}" data-y-stage${c.art === 'street' ? ' data-y-sky' : ''}>${c.layout === 'scene' ? art : ''}<div class="sb-wrap">${c.layout === 'hang' ? art + text : text + (c.layout === 'scene' ? '' : art)}</div></section>`;
      },

      // Schedule as cards pinned to a string.
      'y-string': (c) => wrap(c.id || 'plan', 'sb-yst', `${yh(c)}<ol style="--n:${c.items.length}">${c.items.map((s) => `<li>${s.time ? `<time>${esc(s.time)}</time>` : ''}<h3 class="sb-h3">${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

      // Printed program with dotted leaders.
      'y-program': (c) => wrap(c.id || 'plan', 'sb-ypr', `<div class="sb-ypr-in">${yh(c)}<ol>${c.items.map((s) => `<li><h3>${esc(s.title)}</h3><i aria-hidden="true"></i><span>${esc(s.by || s.time)}</span></li>`).join('')}</ol>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}</div>`),

      // How it works, in order.
      'y-steps': (c) => wrap(c.id || 'how', 'sb-yss', `${yh(c)}<ol style="--n:${c.items.length}">${c.items.map((s, k) => `<li><b aria-hidden="true">${k + 1}</b><h3 class="sb-h3">${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

      // Short letter from the host, no photo.
      'y-letter': (c) => wrap(c.id || 'about', 'sb-ylt', `<div class="sb-ylt-in">${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="sb-ylt-s">${esc(c.sign)}</p></div>`),

      // Closing band for open events: no RSVP, just save the date.
      'y-call': (c) => wrap(c.id || 'join', 'sb-yca', `<h2 class="sb-h2">${hl(c.title)}</h2><p>${esc(c.text)}</p><div class="sb-row"><a class="sb-btn" data-y-cal target="_blank" rel="noopener" href="https://calendar.google.com/">${esc(c.cta || 'Add to Google Calendar')}</a></div>`),

      // When and where. kind: row (three columns), card (engraved card), bubbles, band (dark strip).
      'y-details': (c) => {
        const links = `<div class="sb-yact"><a data-y-cal target="_blank" rel="noopener" href="https://calendar.google.com/">${esc(c.cal || 'Add to Google Calendar')}</a></div>`;
        const map = `<div class="sb-yact"><a data-y-map target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(c.addr)}">${esc(c.map || 'Open the map')}</a></div>`;
        const third = c.extra ? `<div class="sb-ydt-c"><h3>${esc(c.extra.label)}</h3><p class="sb-ydt-b">${esc(c.extra.big)}</p><p>${esc(c.extra.text)}</p></div>` : '';
        return wrap(c.id || 'details', `sb-ydt sb-ydt-${c.kind || 'row'}`, `<div class="sb-ydt-in" data-y-event="${esc(c.event)}">${c.title ? `<h2 class="sb-h2">${hl(c.title)}</h2>` : ''}${c.intro ? `<p class="sb-intro">${esc(c.intro)}</p>` : ''}<div class="sb-ydt-g"><div class="sb-ydt-c"><h3>${esc(c.whenLabel || 'When')}</h3><p class="sb-ydt-b" data-y-date>${esc(c.date).replace(/ (\d)/, "&nbsp;$1")}</p><p data-y-time>${esc(c.time)}</p>${links}</div><div class="sb-ydt-c"><h3>${esc(c.whereLabel || 'Where')}</h3><p class="sb-ydt-b" data-y-place>${esc(c.place)}</p><p data-y-addr>${esc(c.addr)}</p>${map}</div>${third}</div></div>`);
      },

      // Plan of the night as an elevator panel: one round button per stop.
      'y-floors': (c) => wrap(c.id || 'plan', 'sb-yfl', `${yh(c)}<ol>${c.items.map((s) => `<li${s.on ? ' class="on"' : ''}><time>${esc(s.time)}</time><div><h3 class="sb-h3">${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('')}</ol>`),

      // Schedule as clock faces.
      'y-clocks': (c) => wrap(c.id || 'plan', 'sb-ycl', `${yh(c)}<ol>${c.items.map((s) => `<li${s.on ? ' class="on"' : ''}>${clock(s.time)}<time>${esc(s.time)}</time><h3 class="sb-h3">${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>`),

      // Dinner menu next to a photo.
      'y-menu': (c, P) => wrap(c.id || 'menu', 'sb-ymn', `<div class="sb-ymn-ph">${img(P[c.photo], c.alt, '', c.pos || '')}</div><div class="sb-ymn-t"><h2 class="sb-h2">${hl(c.title)}</h2><ol>${c.items.map((s) => `<li><time>${esc(s.time)}</time><h3 class="sb-h3">${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ol>${c.note ? `<p class="sb-note">${esc(c.note)}</p>` : ''}</div>`),

      // What guests can bring: a tap adds it to the RSVP.
      'y-bring': (c) => wrap(c.id || 'bring', 'sb-ybr', `${yh(c)}<div class="sb-ybr-l" role="group" aria-label="${esc(c.group)}">${c.items.map((t) => `<button type="button" aria-pressed="false" data-y-pick="${esc(t)}">${esc(t)}</button>`).join('')}</div><p class="sb-note" data-y-picked data-some="${esc(c.some)}">${esc(c.none)}</p>`),

      // The host's note with a photo.
      'y-host': (c, P) => wrap(c.id || 'about', `sb-yho${c.flip ? ' sb-yho-flip' : ''}`, `<div class="sb-yho-ph">${img(P[c.photo], c.alt, '', c.pos || '')}</div><div class="sb-yho-t"><h2 class="sb-h2">${hl(c.title)}</h2>${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="sb-yho-s">${esc(c.sign)}</p></div>`),

      // Good to know: short answers in columns.
      'y-notes': (c) => wrap(c.id || 'notes', 'sb-yno', `${yh(c)}<dl style="--n:${c.items.length}">${c.items.map((s) => `<div><dt>${esc(s.k)}</dt><dd>${esc(s.v)}</dd></div>`).join('')}</dl>`),

      // RSVP: fills in an email to the host. Text to copy when no email app opens.
      'y-rsvp': (c) => {
        const f = c.fields;
        return wrap(c.id || 'rsvp', `sb-yrs sb-yrs-${c.kind || 'stub'}`, `<div class="sb-yrs-in"><div class="sb-yrs-t"><h2 class="sb-h2">${hl(c.title)}</h2><p class="sb-intro">${esc(c.intro)}</p><p class="sb-yrs-m">${esc(c.emailLabel || 'Replies go to')} <a data-y-email href="mailto:${esc(c.email)}">${esc(c.email)}</a></p></div><form data-y-rsvp data-subject="${esc(c.subject)}"><label><span>${esc(f.name)}</span><input name="name" autocomplete="name" required></label><fieldset><legend>${esc(f.answer)}</legend><label><input type="radio" name="answer" value="${esc(f.yes)}" checked><span>${esc(f.yes)}</span></label><label><input type="radio" name="answer" value="${esc(f.no)}"><span>${esc(f.no)}</span></label></fieldset><label data-y-yes><span>${esc(f.count)}</span><input name="count" type="number" inputmode="numeric" min="1" max="20" value="${f.start || 1}" required></label><label><span>${esc(f.note)}</span><textarea name="note" rows="3" placeholder="${esc(f.hint)}"></textarea></label><p class="sb-yrs-b" data-y-bringing data-label="${esc(f.bring || 'Bringing')}" hidden></p><button type="submit" class="sb-btn">${esc(c.cta)}</button><div class="sb-yrs-done" data-y-sent hidden role="status"><p>${esc(c.sent)}</p><textarea readonly rows="5" aria-label="Your reply"></textarea><button type="button" class="sb-btn sb-ghost" data-y-copy data-done="Copied">Copy my reply</button></div></form></div>`);
      },

      'y-footer': (c) => `<footer class="sb-y sb-yfoot"><div class="sb-wrap"><p class="sb-yfoot-b" data-sb-role="brand">${esc(c.brand)}</p><p>${esc(c.text)}</p></div></footer>`,
    };
  }

  // Runs once per page (added to the page script, see FAMILIES in blocks.js).
  const js = `(function(){var q=function(s,r){return(r||document).querySelector(s)},all=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},txt=function(s){var e=q(s);return e?e.textContent.replace(/\\s+/g,' ').trim():''},calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function when(){var m=txt('[data-y-date]').match(/([A-Za-z]{3,})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?\\s*$/);if(!m)return null;var now=new Date(),y=m[3]||now.getFullYear(),day=new Date(m[1]+' '+m[2]+', '+y);if(isNaN(day))return null;if(!m[3]&&now-day>1728e5)day.setFullYear(day.getFullYear()+1);var t=[],r=/(\\d{1,2})(?::(\\d{2}))?\\s*([ap])\\.?m/gi,x,s=txt('[data-y-time]');while((x=r.exec(s)))t.push([x[1]%12+(/p/i.test(x[3])?12:0),+(x[2]||0)]);var at=function(p){return new Date(day.getFullYear(),day.getMonth(),day.getDate(),p[0],p[1])},a=at(t[0]||[20,0]),b=t[1]?at(t[1]):new Date(+a+144e5);if(b<=a)b.setDate(b.getDate()+1);return{day:day,start:a,end:b}}
function p2(n){return(n<10?'0':'')+n}function stamp(d){return''+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'T'+p2(d.getHours())+p2(d.getMinutes())+'00'}
function links(){var w=when(),place=txt('[data-y-place]'),addr=txt('[data-y-addr]'),ev=q('[data-y-event]');all('[data-y-cal]').forEach(function(a){a.hidden=!w;if(w)a.href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(ev?ev.getAttribute('data-y-event'):document.title)+'&dates='+stamp(w.start)+'/'+stamp(w.end)+'&location='+encodeURIComponent([place,addr].filter(Boolean).join(', '))});all('[data-y-map]').forEach(function(a){a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addr||place)})}
function tick(){var w=when();all('[data-y-count]').forEach(function(c){if(!w){c.hidden=true;return}c.hidden=false;var k=c.getAttribute('data-y-count'),to=new Date(w.day);if(k==='midnight')to.setHours(w.day.getMonth()===0&&w.day.getDate()===1?0:24,0,0,0);else if(k==='noon')to.setHours(12,0,0,0);else to=w.start;var s=Math.floor((to-new Date())/1000),over=s<=0,n=q('.sb-ycount-n',c),l=q('.sb-ycount-l',c),d=q('[data-y-done]',c);n.hidden=l.hidden=over;d.hidden=!over;if(over)return;q('[data-y-d]',c).textContent=Math.floor(s/86400);q('[data-y-h]',c).textContent=p2(Math.floor(s/3600)%24);q('[data-y-m]',c).textContent=p2(Math.floor(s/60)%60);q('[data-y-s]',c).textContent=p2(s%60)})}
links();tick();setInterval(tick,1000);document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-y-cal],[data-y-map]'))links()},true);
all('[data-y-house]').forEach(function(s){var ws=all('[data-y-win]',s),hint=q('[data-y-hint]',s);s.addEventListener('click',function(e){var b=e.target.closest('[data-y-win]');if(!b)return;b.classList.toggle('on');if(ws.every(function(x){return x.classList.contains('on')})){s.classList.remove('sb-yboom');void s.offsetWidth;s.classList.add('sb-yboom');if(hint)hint.textContent=hint.getAttribute('data-all')}})});
all('[data-y-balloons]').forEach(function(s){var b=q('[data-y-drop]',s),bs=all('.sb-yball',s),down=false,first=b?b.textContent:'';if(!b)return;b.addEventListener('click',function(){down=!down;b.textContent=down?b.getAttribute('data-again'):first;var H=s.clientHeight,W=s.clientWidth;bs.forEach(function(x,i){var z=x.offsetHeight,from=x.style.transform||'none',to='none';if(down){var lift=(i%2)*z*.55+(i*37%11)*2,dx=((i*53%17)-8)*W/420;to='translate('+dx+'px,'+(H-x.offsetTop-z*.8-lift)+'px) rotate('+((i*29%50)-25)+'deg)'}x.style.transform=to;if(!calm&&x.animate)x.animate([{transform:from},{transform:to}],{duration:down?1500+(i*61%9)*130:700,delay:(i*17%10)*45,easing:down?'cubic-bezier(.35,.05,.6,1)':'ease-out',fill:'backwards'})})})});
all('[data-y-stage]').forEach(function(s){var t=q('[data-y-toggle]',s),p=q('[data-y-replay]',s),f=t?t.textContent:'';if(t)t.addEventListener('click',function(){var on=s.classList.toggle('on');t.textContent=on?t.getAttribute('data-again'):f});if(p)p.addEventListener('click',function(){s.classList.remove('play');void s.offsetWidth;s.classList.add('play')});all('[data-y-tap]',s).forEach(function(x){x.addEventListener('click',function(){x.classList.toggle('on')})});var ac;all('[data-y-note]',s).forEach(function(x){x.addEventListener('click',function(){x.classList.remove('ring');void x.getBoundingClientRect();x.classList.add('ring');try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var f0=+x.getAttribute('data-y-note'),t0=ac.currentTime;[[1,.3],[2.76,.1],[5.4,.04]].forEach(function(h){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f0*h[0];g.gain.setValueAtTime(h[1],t0);g.gain.exponentialRampToValueAtTime(.0001,t0+1.6/Math.sqrt(h[0]));o.connect(g);g.connect(ac.destination);o.start(t0);o.stop(t0+1.7)})}catch(z){}})});if(s.hasAttribute('data-y-sky')){var fw=all('.fw',s);var pop=function(X,Y){var v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('viewBox','-130 -130 260 260');v.setAttribute('class','sb-yfw');v.style.left=X+'px';v.style.top=Y+'px';var g=fw[Math.floor(Math.random()*fw.length)].cloneNode(true);g.setAttribute('transform','');v.appendChild(g);q('.sb-yart',s).appendChild(v);setTimeout(function(){v.remove()},calm?900:1500)};s.addEventListener('click',function(e){if(e.target.closest('a,button'))return;var b=s.getBoundingClientRect();pop(e.clientX-b.left,e.clientY-b.top)})}});
var picks=function(){return all('[data-y-pick][aria-pressed="true"]').map(function(b){return b.getAttribute('data-y-pick')})};all('[data-y-pick]').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var p=picks(),n=q('[data-y-picked]'),r=q('[data-y-bringing]');if(n){if(!n._t)n._t=n.textContent;n.textContent=p.length?n.getAttribute('data-some'):n._t}if(r){r.hidden=!p.length;r.textContent=r.getAttribute('data-label')+': '+p.join(', ')}})});
all('[data-y-rsvp]').forEach(function(f){var yes=q('[name=answer]',f),cnt=q('[data-y-yes]',f),sync=function(){var no=!yes.checked;cnt.hidden=no;q('input',cnt).disabled=no};all('[name=answer]',f).forEach(function(r){r.addEventListener('change',sync)});sync();f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),n=q('[name=note]',f),b=[d.get('name')+': '+d.get('answer')];if(d.get('count'))b.push(q('span',cnt).textContent.trim().replace(/\\?$/,'')+': '+d.get('count'));if(yes.checked&&picks().length)b.push(q('[data-y-bringing]',f).textContent);if(d.get('note'))b.push('',d.get('note'));var body=b.join('\\n'),box=q('[data-y-sent]',f);box.hidden=false;q('textarea',box).value=body;window.location.href='mailto:'+(txt('[data-y-email]')||'')+'?subject='+encodeURIComponent(f.getAttribute('data-subject')+' '+d.get('name'))+'&body='+encodeURIComponent(body)});var c=q('[data-y-copy]',f);c.addEventListener('click',function(){var t=q('[data-y-sent] textarea',f);t.focus();t.select();var ok=false;try{ok=document.execCommand('copy')}catch(x){}if(ok)c.textContent=c.getAttribute('data-done')})})})();`;

  const css = `
/* Party invitations (sb-y) */
.sb-y .sb-h1,.sb-y .sb-h2{text-wrap:balance}
.sb-y .sb-intro,.sb-y .sb-lead{text-wrap:pretty}
.sb-yhl{font-style:normal;background:linear-gradient(var(--accent),var(--accent)) 0 96%/100% .09em no-repeat}
.sb-yh{max-width:44rem;margin-bottom:clamp(30px,5cqi,60px)}
.sb-y h3{margin:0}
.sb-y ol{list-style:none;margin:0;padding:0}
.sb-y li p{margin:6px 0 0;color:var(--muted)}
.sb-y button{font:inherit}
.sb-y .sb-ghost{cursor:pointer}
.sb-y :is(a,button,input,textarea):focus-visible{outline:3px solid var(--accent-text);outline-offset:3px}

/* Countdown */
.sb-ycount p{margin:0}
.sb-ycount-l{font-size:.95rem;font-weight:600}
.sb-ycount-n{display:flex;gap:clamp(10px,1.8cqi,22px);margin-top:8px!important}
.sb-ycount-n span{display:grid;justify-items:center}
.sb-ycount-n b{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:clamp(1.7rem,1rem + 2.2cqi,2.7rem);line-height:1;font-variant-numeric:tabular-nums;min-width:2ch;text-align:center}
.sb-ycount-n i{font-style:normal;font-size:.8rem;margin-top:6px}
.sb-ycount-done{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:clamp(1.4rem,1rem + 1.6cqi,2.1rem);line-height:1.15}

/* House party hero */
.sb-yhouse{--night:var(--inv-bg);--lit:color-mix(in oklab,var(--accent) 84%,var(--inv-ink));position:relative;overflow:hidden;background:var(--night);color:var(--inv-ink)}
.sb-yhouse .sb-wrap{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(30px,6cqi,90px);align-items:end}
.sb-yhouse-t{align-self:center;padding:clamp(48px,7cqi,100px) 0}
.sb-yhouse .sb-h1{font-size:clamp(3.1rem,1rem + 8.4cqi,7.4rem);line-height:.95}
.sb-yhouse .sb-lead{color:color-mix(in srgb,var(--inv-ink) 86%,transparent);max-width:44ch;font-size:1.2rem}
.sb-yhouse .sb-ghost{color:var(--inv-ink)!important;background:transparent;border:2px solid color-mix(in srgb,var(--inv-ink) 55%,transparent);box-shadow:none}
.sb-yhint{margin:26px 0 0;font-size:.95rem;color:color-mix(in srgb,var(--inv-ink) 80%,transparent)}
.sb-ysky{position:absolute;left:0;right:0;bottom:0;width:100%;height:min(420px,60%)}
.sb-ysky path{fill:color-mix(in srgb,var(--night) 92%,var(--inv-ink))}
.sb-ybuild{width:100%;max-width:470px;justify-self:end;padding-top:clamp(36px,5cqi,70px)}
.sb-ysign{border:3px solid var(--lit);border-radius:min(var(--rc),18px);padding:16px 18px 18px;background:var(--night);text-align:center;box-shadow:0 0 44px color-mix(in srgb,var(--lit) 26%,transparent)}
.sb-ysign .sb-ycount-n{justify-content:center}
.sb-yposts{display:flex;justify-content:space-between;padding:0 16%}
.sb-yposts i{width:5px;height:30px;background:var(--lit)}
.sb-ywalls{--gap:clamp(10px,1.5cqi,18px);display:grid;gap:var(--gap);padding:calc(var(--gap)*1.5) calc(var(--gap)*1.5) 0;background:color-mix(in srgb,var(--night) 76%,var(--inv-ink));border-radius:min(var(--rc),14px) min(var(--rc),14px) 0 0}
.sb-yrow{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--gap)}
.sb-y .sb-ywin{appearance:none;border:0;padding:0;margin:0;cursor:pointer;aspect-ratio:1/1.08;border-radius:min(var(--rc),6px);background:linear-gradient(90deg,transparent 47%,color-mix(in srgb,var(--night) 76%,var(--inv-ink)) 47% 53%,transparent 53%),var(--night);transition:background-color .25s,box-shadow .25s}
.sb-y .sb-ywin.on{background-color:var(--lit);box-shadow:0 0 26px color-mix(in srgb,var(--lit) 42%,transparent)}
.sb-yparty{height:clamp(96px,11cqi,136px);overflow:hidden;border-radius:min(var(--rc),8px);background:var(--lit);box-shadow:0 0 50px color-mix(in srgb,var(--lit) 50%,transparent)}
.sb-yparty svg{display:block;width:100%;height:100%}
.sb-yparty circle,.sb-yparty .b{fill:var(--night)}
.sb-yparty .a{fill:none;stroke:var(--night);stroke-width:5;stroke-linecap:round}
.sb-ydance{animation:sbydance 1.1s calc(var(--k)*-.37s) ease-in-out infinite alternate}
@keyframes sbydance{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-6px) rotate(3deg)}}
.sb-yground{align-items:end}
.sb-ydoor{grid-column:span 2;height:clamp(84px,9.4cqi,122px);background:var(--night);border-radius:min(var(--rc),60px) min(var(--rc),60px) 0 0;border:4px solid var(--lit);border-bottom:0}
.sb-yground .sb-ywin{margin-bottom:var(--gap)}
.sb-yfire{position:absolute;inset:0;pointer-events:none}
.sb-yfire svg{position:absolute;width:clamp(120px,17cqi,240px);margin:-60px 0 0 -100px;transform:scale(0);opacity:0}
.sb-yfire path{stroke:var(--lit);stroke-width:3;stroke-linecap:round}
.sb-yboom .sb-yfire svg{animation:sbyfire 1.3s calc(var(--k)*.35s) cubic-bezier(.1,.7,.3,1) 3}
@keyframes sbyfire{0%{transform:scale(.1);opacity:1}60%{opacity:1}100%{transform:scale(1.15);opacity:0}}
@container (max-width:860px){.sb-yhouse .sb-wrap{grid-template-columns:1fr;gap:0}.sb-yhouse-t{padding:56px 0 8px}.sb-ybuild{justify-self:center}.sb-yparty{height:110px}.sb-ydoor{height:96px}}

/* Dinner hero */
.sb-yhc{position:relative;overflow:hidden;text-align:center;padding-top:clamp(56px,7cqi,104px)}
.sb-yhc .sb-wrap{position:relative;display:flex;flex-direction:column;align-items:center}
.sb-yhc-o{margin:0 0 18px;font-size:1.05rem;color:var(--muted)}
.sb-yhc .sb-h1{font-size:clamp(3rem,1rem + 7.4cqi,7rem);max-width:12ch;line-height:1}
.sb-yhc .sb-lead{max-width:46ch;margin-top:22px}
.sb-yhc .sb-row{justify-content:center}
.sb-yhc-dial{width:min(92cqi,860px);margin:clamp(36px,5cqi,64px) auto 0}
.sb-yhc-dial svg{display:block;width:100%}
.sb-yhc-dial circle{fill:none;stroke:color-mix(in srgb,var(--accent-text) 70%,transparent);stroke-width:.35}
.sb-yhc-dial path{stroke:var(--accent-text);stroke-width:.3;fill:none}
.sb-yhc-dial .big{stroke-width:.9}
.sb-yhc-dial text{font-family:var(--fh),serif;font-size:9px;fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.sb-yhc-dial .sb-yhand path{fill:var(--accent-text);stroke:none}
.sb-yhc-dial .sb-ypin{fill:var(--accent-text);stroke:none}
.sb-ysec{transform-origin:100px 100px;animation:sbysec 60s steps(60) infinite}
@keyframes sbysec{from{transform:rotate(-60deg)}to{transform:rotate(300deg)}}
.sb-yhc-count{position:relative;border-top:1px solid color-mix(in srgb,var(--accent-text) 50%,transparent);background:var(--bg);padding:26px 20px 0;display:grid;justify-items:center}
.sb-yhc-count .sb-ycount-l{color:var(--muted);font-weight:400}

/* Kids hero */
.sb-ykids{position:relative;overflow:hidden;background:var(--surface);color:var(--ink);text-align:center}
.sb-ykids .sb-wrap{position:relative;z-index:1;padding-top:clamp(190px,21cqi,290px);padding-bottom:clamp(140px,18cqi,250px);pointer-events:none}
.sb-ykids .sb-wrap :is(a,button){pointer-events:auto}
.sb-ykids .sb-h1{font-size:clamp(3rem,1rem + 8cqi,7.2rem);line-height:.96;max-width:13ch;margin:0 auto}
.sb-ykids .sb-lead{margin:22px auto 0;color:inherit;max-width:46ch;font-size:1.2rem}
.sb-ykids .sb-row{justify-content:center}
.sb-ykids .sb-ghost{color:inherit!important;background:var(--bg);color:var(--ink)!important}
.sb-ykids .sb-ycount{margin-top:34px;display:grid;justify-items:center}
.sb-ynet{--z:clamp(50px,8.4cqi,118px);position:absolute;inset:0}
.sb-ynet svg{position:absolute;left:0;top:0;width:100%;height:calc(var(--z)*1.75);overflow:visible}
.sb-ynet path{fill:none;stroke:color-mix(in srgb,var(--ink) 34%,transparent);stroke-width:2;stroke-dasharray:7 6;vector-effect:non-scaling-stroke}
.sb-yball{position:absolute;top:calc(var(--z)*var(--y)/100);width:var(--z);height:calc(var(--z)*1.14);margin-left:calc(var(--z)/-2);border-radius:50% 50% 50% 50%/46% 46% 54% 54%;background:var(--c)}
.sb-yball::before{content:"";position:absolute;left:22%;top:16%;width:17%;height:24%;border-radius:50%;background:rgba(255,255,255,.55);transform:rotate(28deg)}
.sb-yball::after{content:"";position:absolute;left:50%;bottom:-6%;margin-left:-5px;border:5px solid transparent;border-top:0;border-bottom:8px solid var(--c)}
.sb-yball.t0{--c:var(--accent)}
.sb-yball.t1{--c:var(--bg)}
.sb-yball.t2{--c:color-mix(in oklab,var(--accent) 48%,var(--bg))}
.sb-yball.t3{--c:color-mix(in oklab,var(--accent) 88%,var(--ink))}

/* Drawn openings */
.sb-ypo{--g:var(--bg);--c:var(--ink);--a:var(--accent);position:relative;overflow:hidden;background:var(--g);color:var(--c)}
.sb-yt-surface{--g:var(--surface)}
.sb-yt-inv{--g:var(--inv-bg);--c:var(--inv-ink);--a:color-mix(in oklab,var(--accent) 88%,var(--inv-ink))}
.sb-yt-accent{--g:var(--accent);--c:var(--accent-ink);--a:color-mix(in oklab,var(--accent-ink) 74%,var(--accent))}
.sb-ypo{--p:color-mix(in oklab,var(--a) 60%,var(--c));--sn:color-mix(in oklab,var(--surface) 70%,white);--sn2:white}
@supports (color:oklch(from red l c h)){.sb-ypo{--p:oklch(from var(--accent) .62 min(calc(c*2),.19) calc(h + var(--ph)))}}
.sb-ypo .sb-wrap{position:relative;width:100%}
.sb-ypo .sb-h1{font-size:clamp(2.9rem,1rem + 7.2cqi,6.4rem);line-height:.98}
.sb-ypo .sb-lead{color:inherit;font-size:1.2rem;max-width:44ch}
.sb-ypo .sb-ghost{color:inherit!important;background:transparent;border:2px solid currentColor;box-shadow:none}
.sb-ypo .sb-ycount{margin-top:36px}
.sb-ypo .sb-yhint{color:inherit}
:is(.sb-yt-accent) .sb-btn:not(.sb-ghost){background:var(--c);color:var(--g)!important}
.sb-ypo-split .sb-wrap,.sb-ypo-flip .sb-wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(30px,6cqi,90px);align-items:center;padding-top:clamp(48px,6cqi,88px);padding-bottom:clamp(48px,6cqi,88px)}
:is(.sb-ypo-split,.sb-ypo-flip) .sb-h1{font-size:clamp(2.8rem,1rem + 5.7cqi,5.3rem)}
.sb-ypo-flip .sb-yart{order:-1}
.sb-ypo :is(.sb-ypo-t){position:relative;z-index:1}
.sb-ypo-center .sb-wrap,.sb-ypo-hang .sb-wrap,.sb-ypo-scene .sb-wrap{text-align:center;padding-top:clamp(52px,6.4cqi,96px)}
:is(.sb-ypo-center,.sb-ypo-hang,.sb-ypo-scene) :is(.sb-h1,.sb-lead){margin-left:auto;margin-right:auto}
:is(.sb-ypo-center,.sb-ypo-hang,.sb-ypo-scene) .sb-h1{max-width:15ch}
:is(.sb-ypo-center,.sb-ypo-hang,.sb-ypo-scene) .sb-row{justify-content:center}
:is(.sb-ypo-center,.sb-ypo-hang,.sb-ypo-scene) .sb-ycount{display:grid;justify-items:center}
.sb-ypo-center .sb-yart{width:min(100%,720px);margin:clamp(28px,4cqi,54px) auto clamp(40px,5cqi,72px)}
.sb-ypo-hang .sb-wrap{padding-top:0;padding-bottom:clamp(52px,6cqi,92px)}
.sb-ypo-hang .sb-yart{width:min(78cqi,420px);margin:0 auto 26px}
.sb-ypo-scene .sb-wrap{padding-bottom:calc(clamp(210px,31cqi,470px))}
.sb-ypo-scene .sb-yart{position:absolute;left:0;right:0;bottom:0;height:clamp(300px,40cqi,620px)}
.sb-ypo-scene .sb-yart>svg:first-child{width:100%;height:100%}
.sb-yart svg{display:block;width:100%;height:auto;overflow:visible}
.sb-ypo-scene .sb-yart svg{overflow:hidden}
.sb-yart :is(.a){fill:var(--a)}
.sb-yart .a2{fill:color-mix(in oklab,var(--a) 62%,var(--g))}
.sb-yart .a3{fill:color-mix(in oklab,var(--a) 78%,var(--c))}
.sb-yart .a5{fill:color-mix(in oklab,var(--a) 24%,var(--g))}
.sb-yart .a6{fill:color-mix(in oklab,var(--a) 42%,var(--g))}
.sb-yart .c{fill:var(--c)}
.sb-yart .c2{fill:color-mix(in oklab,var(--c) 13%,var(--g))}
.sb-yart .c25{fill:color-mix(in oklab,var(--c) 24%,var(--g))}
.sb-yart .c3{fill:color-mix(in oklab,var(--c) 38%,var(--g))}
.sb-yart .c4{fill:color-mix(in oklab,var(--c) 52%,var(--g))}
.sb-yart .c5{fill:color-mix(in oklab,var(--c) 72%,var(--g))}
.sb-yart .g{fill:var(--g)}
.sb-yart .g2{fill:color-mix(in oklab,var(--c) 8%,var(--g))}
.sb-yart .p{fill:var(--p)}
.sb-yart .sn{fill:var(--sn)}
.sb-yart .sn2{fill:var(--sn2)}
.sb-yart :is(.ln,.la,.lg,.lc,.lp,.lt,.ls){fill:none;stroke:var(--c);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.sb-yart .la{stroke:var(--a)}
.sb-yart .lg{stroke:var(--g)}
.sb-yart .lp{stroke:var(--p)}
.sb-yart .lt{stroke-width:2;opacity:.4}
.sb-yart .ls{stroke:var(--sn2)}
.sb-yart text{font-family:var(--fh),sans-serif;font-weight:var(--hw);text-anchor:middle;fill:var(--c)}
.sb-yart .hit{fill:transparent}
.sb-yart :is([data-y-tap],[data-y-note]){cursor:pointer}
.sb-yart .facets path{stroke:var(--g);stroke-width:2.5}
.sb-yart .beam path{opacity:.16}
.sb-yart .beam{transform-origin:260px 262px;animation:sbybeam 9s ease-in-out infinite alternate}
@keyframes sbybeam{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.sb-yart .tw{animation:sbytw 1.8s calc(var(--k)*-.31s) ease-in-out infinite alternate}
@keyframes sbytw{from{opacity:1}to{opacity:.35}}
.sb-yart .fw path{stroke-width:3}
.sb-yfw{position:absolute;width:260px!important;height:260px!important;margin:-130px 0 0 -130px;pointer-events:none;overflow:visible!important}
.sb-yart .sb-yfw{animation:sbyfire 1.4s cubic-bezier(.1,.7,.3,1) both}
.sb-ypo-scene .sb-yart-street{height:clamp(300px,37cqi,560px)}
.sb-yt-inv:has(.sb-yart-street){cursor:crosshair}
.sb-ypo-scene:has(.sb-yart-street) .sb-wrap{pointer-events:none;padding-bottom:clamp(170px,21cqi,320px)}
.sb-ypo-scene .sb-wrap :is(a,button){pointer-events:auto}
.sb-yart .arm{fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round}
.sb-yart .g .arm{stroke:var(--g)}
.sb-yart .g2 .arm{stroke:color-mix(in oklab,var(--c) 8%,var(--g))}
.sb-yart .bob .arm{stroke:var(--c);stroke-width:13}
.sb-yart-tv{position:relative}
.sb-yart-tv .sb-ycount{position:absolute;margin:0;left:11%;top:24%;width:60.5%;height:52%;background:var(--c);color:var(--g);display:grid;align-content:center;justify-items:center}
.sb-yart-tv .sb-ycount-n{gap:clamp(8px,1.5cqi,18px)}
.sb-yart-tv .sb-ycount-n b{font-size:clamp(1.4rem,1rem + 1.7cqi,2.4rem)}
.sb-yart .pop{animation:sbypop 2.6s calc(var(--k)*.31s) ease-in-out infinite}
@keyframes sbypop{0%,70%,100%{transform:none}82%{transform:translateY(-22px)}}
.sb-ypo-split:has(.sb-yart-mask) .sb-wrap,.sb-ypo-center .sb-yart-mask{overflow:visible}
.sb-yart .glass path{stroke:var(--g);stroke-width:5}
.sb-yart .frame{fill:none;stroke:var(--c);stroke-width:9}
.sb-yart-window,.sb-yart-globe,.sb-yart-calendar{max-width:430px;width:100%;margin-inline:auto}
.sb-yart .fl{opacity:0;transform-box:fill-box;transform-origin:50% 100%;transition:opacity .25s}
.sb-yart .on .fl{opacity:1;animation:sbyfl 1.2s ease-in-out infinite alternate}
@keyframes sbyfl{from{transform:scale(1,1)}to{transform:scale(.9,1.12)}}
.sb-yart .wv{animation:sbywv calc(9s + var(--k)*2s) linear infinite}
.sb-yart .wv:nth-of-type(odd){animation-direction:reverse}
@keyframes sbywv{to{transform:translateX(calc(var(--len)*-1))}}
.sb-yart .bob{animation:sbybob 2.6s calc(var(--k)*-.7s) ease-in-out infinite alternate}
@keyframes sbybob{from{transform:translateY(-5px)}to{transform:translateY(13px)}}
.sb-ypo-scene:has(.sb-yart-sea) .sb-wrap{padding-bottom:clamp(270px,29cqi,440px)}
.sb-ypo-scene .sb-yart-sea{height:clamp(290px,32cqi,500px)}
.sb-yart .rays{opacity:.5;transform-origin:800px 330px;animation:sbyrays 60s linear infinite}
@keyframes sbyrays{to{transform:rotate(360deg)}}
.sb-yart .trl{fill:none;stroke:var(--g);stroke-width:6;stroke-dasharray:14 14}
.sb-ypo-scene:has(.sb-yart-trail) .sb-wrap{padding-bottom:clamp(270px,34cqi,540px)}
.sb-ypo-scene .sb-yart-trail{height:clamp(290px,35cqi,560px)}
.sb-yart .edge{stroke:var(--c);stroke-width:4;stroke-linejoin:round}
.sb-yart .ring{fill:none;stroke:var(--c);stroke-width:12;stroke-linecap:round}
.sb-yart-calendar .hd{font-size:44px;fill:var(--accent-ink)}
.sb-yart-calendar .dy{font-size:220px;fill:var(--ink);letter-spacing:-.04em}
.sb-yart-calendar .wk{font-size:30px;fill:var(--ink)}
.sb-yart .tear{transform-origin:230px 80px;transition:transform .9s cubic-bezier(.5,0,.8,.6),opacity .5s .45s}
.on .sb-yart .tear{transform:translate(90px,560px) rotate(34deg);opacity:0}
.sb-yart .tray{fill:color-mix(in oklab,var(--c) 16%,var(--g))}
.sb-yart :is(.lim,.cane){fill:none;stroke:var(--a);stroke-width:32;stroke-linecap:round}
.sb-yart .cane{stroke:var(--sn2);stroke-width:26}
.sb-yart .cstr{fill:none;stroke:var(--p);stroke-width:26;stroke-dasharray:14 16}
.sb-yart-cookies .ls{stroke-width:5}
.sb-yart .cook{transition:transform .15s}
.sb-yart .cook:hover{transform:rotate(-5deg) scale(1.05)}
.sb-yart .bite{opacity:0}
.sb-yart .on .bite{opacity:1}
.sb-yart .rib{fill:none;stroke:var(--g);stroke-width:13;stroke-dasharray:5 7}
.sb-yart .blink{animation:sbytw .7s calc(var(--k)*-.23s) steps(2,jump-none) infinite alternate}
.sb-yart .lid{transform-origin:436px 270px;transition:transform .6s cubic-bezier(.3,1.3,.5,1)}
.on .sb-yart .lid{transform:translate(26px,-96px) rotate(17deg)}
.sb-yart .slip{transition:transform .7s .12s cubic-bezier(.3,1.2,.5,1)}
.on .sb-yart .slip{transform:translateY(-88px)}
.sb-yart .gs{fill:color-mix(in oklab,var(--c) 70%,var(--g))}
.sb-yart-gift text{fill:var(--ink)}
.sb-yart-gift .t1{font-size:22px}
.sb-yart-gift .t2{font-size:31px}
.sb-yart-wreath .w1{font-size:32px}
.sb-yart-wreath .w2{font-size:104px}
.sb-yart .flk{animation:sbyflk 9s calc(var(--k)*-1s) linear infinite}
@keyframes sbyflk{from{transform:translate(0,-10px)}to{transform:translate(var(--x),430px)}}
.play .sb-yart .flk{animation-duration:1.7s;animation-iteration-count:3}
.play .sb-yart .glb{animation:sbyshk .9s ease-in-out}
.sb-yart .glb{transform-origin:240px 520px}
@keyframes sbyshk{0%,100%{transform:none}15%,55%{transform:rotate(-7deg)}35%,75%{transform:rotate(7deg)}}
.sb-yart .shine{fill:none;stroke:var(--sn2);stroke-width:10;stroke-linecap:round;opacity:.7}
.sb-yart .tre{fill:color-mix(in oklab,var(--c) 30%,var(--g))}
.sb-yart .blb{filter:drop-shadow(0 0 7px color-mix(in srgb,var(--a) 75%,transparent))}
.play .sb-yart .blb{animation:sbyon .3s calc(.9s + var(--k)*.055s) both}
@keyframes sbyon{from{opacity:.08}to{opacity:1}}
.sb-ypo-scene:has(.sb-yart-tree) .sb-wrap{padding-bottom:clamp(372px,41cqi,660px)}
.sb-ypo-scene .sb-yart-tree{height:clamp(340px,38.6cqi,620px)}
.sb-yart .ring-none{display:none}
.sb-yart-bells{width:min(100%,860px)!important}
.sb-yart .nt{font-size:34px;fill:var(--accent-ink)}
.sb-yart .bell{transition:filter .15s}
.sb-yart .bell:hover{filter:brightness(1.07)}
.sb-yart .bell.ring{fill:initial;stroke:none;animation:sbybell 1.3s ease-out}
@keyframes sbybell{0%{transform:rotate(0)}15%{transform:rotate(9deg)}40%{transform:rotate(-7deg)}65%{transform:rotate(4deg)}85%{transform:rotate(-2deg)}100%{transform:none}}
.sb-yart .lit{fill:color-mix(in oklab,var(--a) 34%,var(--sn))}
.sb-yart .wrt{fill:none;stroke:var(--p);stroke-width:15}
.sb-yart-shop .sg{font-size:32px;fill:var(--g)}
@container (max-width:820px){.sb-ypo-split .sb-wrap,.sb-ypo-flip .sb-wrap{grid-template-columns:1fr;gap:38px}.sb-ypo-flip .sb-yart{order:0}.sb-ypo-split .sb-yart,.sb-ypo-flip .sb-yart{max-width:440px;width:100%;margin-inline:auto}.sb-ypo-split .sb-yart:is(.sb-yart-window,.sb-yart-globe,.sb-yart-calendar){max-width:330px}}

/* Cards on a string */
.sb-yst ol{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:18px;padding-top:26px}
.sb-yst ol::before{content:"";position:absolute;left:calc(50% - 50cqi);width:100cqi;top:12px;border-top:3px solid var(--ink)}
.sb-yst li{position:relative;background:var(--surface-tint);border:1px solid color-mix(in srgb,var(--ink) 26%,transparent);border-radius:min(var(--rc),14px);padding:34px 20px 24px;transform:rotate(-1.4deg);transform-origin:50% 0}
.sb-yst li:nth-child(even){transform:rotate(1.2deg)}
.sb-yst li::before{content:"";position:absolute;left:50%;top:-26px;width:14px;height:42px;margin-left:-7px;border-radius:4px;background:var(--accent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 30%,transparent)}
.sb-yst time{display:block;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:clamp(1.5rem,1rem + 1.4cqi,2rem);line-height:1;margin-bottom:14px}
@container (max-width:900px){.sb-yst ol{grid-template-columns:1fr;gap:34px;max-width:420px}.sb-yst ol::before{left:50%;top:0;bottom:20px;width:0;border-top:0;border-left:3px solid var(--ink)}.sb-yst li::before{top:-20px;height:32px}}

/* Program */
.sb-ypr-in{max-width:820px;margin:0 auto}
.sb-ypr .sb-yh{text-align:center;margin-left:auto;margin-right:auto}
.sb-ypr .sb-intro{margin-left:auto;margin-right:auto}
.sb-ypr li{display:flex;align-items:baseline;gap:12px;padding:13px 0}
.sb-ypr li h3{font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(1.15rem,1rem + .8cqi,1.5rem);line-height:1.25}
.sb-ypr li i{flex:1;min-width:24px;border-bottom:3px dotted color-mix(in srgb,var(--ink) 40%,transparent)}
.sb-ypr li span{color:var(--muted);text-align:right;max-width:45%}
.sb-ypr .sb-note{text-align:center;margin-top:30px}

/* Steps */
.sb-yss ol{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:clamp(24px,4cqi,56px)}
.sb-yss b{display:block;font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(3.4rem,2rem + 5cqi,6rem);line-height:.9;color:var(--accent-text);margin-bottom:18px}
@container (max-width:760px){.sb-yss ol{grid-template-columns:1fr}.sb-yss li{display:grid;grid-template-columns:70px 1fr}.sb-yss b{grid-row:span 2}.sb-yss li p{grid-column:2}}

/* Letter */
.sb-ylt{background:var(--surface-tint)}
.sb-ylt-in{max-width:760px;margin:0 auto;text-align:center}
.sb-ylt p{margin:0 0 .8em;font-family:var(--fh),serif;font-weight:var(--hw);letter-spacing:var(--ls);font-size:clamp(1.35rem,1rem + 1.7cqi,2.1rem);line-height:1.32;text-wrap:pretty}
.sb-ylt .sb-ylt-s{margin:1.4em 0 0;font-family:var(--fb),sans-serif;font-weight:600;letter-spacing:0;font-size:1rem}

/* Closing band */
.sb-yca{background:var(--accent);color:var(--accent-ink);text-align:center}
.sb-yca p{margin:16px auto 0;max-width:50ch}
.sb-yca .sb-row{justify-content:center}
.sb-yca .sb-btn{background:var(--accent-ink);color:var(--accent)!important}

/* When and where */
.sb-ydt-band{background:var(--inv-bg);color:var(--inv-ink);padding:clamp(44px,5.6cqi,76px) 0}
.sb-ydt-band .sb-ydt-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:34px clamp(30px,5cqi,70px)}
.sb-ydt h3{font-size:1rem;font-weight:600;color:var(--accent-text)}
.sb-ydt.sb-ydt-band h3{color:inherit}
.sb-ydt p{margin:0}
.sb-ydt p.sb-intro{margin-top:16px}
.sb-ydt .sb-ydt-b{font-family:var(--fh),serif;font-weight:var(--hw);letter-spacing:var(--ls);font-size:clamp(1.5rem,1rem + 1.7cqi,2.3rem);line-height:1.12;margin:10px 0 8px;text-wrap:balance}
.sb-yact{margin-top:18px}
.sb-yact a{display:inline-block;padding:8px 0;font-weight:600;text-decoration-line:underline;text-decoration-color:var(--accent);text-decoration-thickness:2px;text-underline-offset:5px}
.sb-yact a:hover{text-decoration-thickness:4px}
.sb-ydt-row .sb-ydt-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:36px clamp(30px,5cqi,70px)}
.sb-ydt-card .sb-ydt-in{position:relative;max-width:820px;margin:0 auto;text-align:center;border:1px solid var(--accent-text);padding:clamp(44px,7cqi,88px) clamp(24px,6cqi,80px);border-radius:var(--rc)}
.sb-ydt-card .sb-ydt-in::before{content:"";position:absolute;inset:8px;border:1px solid color-mix(in srgb,var(--accent-text) 45%,transparent);border-radius:inherit;pointer-events:none}
.sb-ydt-card .sb-intro{margin-left:auto;margin-right:auto}
.sb-ydt-card .sb-ydt-g{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:44px 40px;margin-top:clamp(34px,5cqi,56px)}
.sb-ydt-card .sb-ydt-c:nth-child(3){grid-column:1 / -1}
.sb-ydt-bubbles .sb-ydt-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:18px}
.sb-ydt-bubbles .sb-ydt-c{background:var(--surface-tint);border:3px solid var(--accent);border-radius:var(--rc);padding:clamp(24px,3cqi,38px)}
@container (max-width:620px){.sb-ydt-card .sb-ydt-g{grid-template-columns:1fr}}

/* Plan of the night: elevator buttons */
.sb-yfl .sb-wrap{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:20px clamp(30px,7cqi,100px);align-items:start}
.sb-yfl li{position:relative;display:grid;grid-template-columns:88px minmax(0,1fr);gap:clamp(18px,3cqi,34px);align-items:center;padding:0 0 34px}
.sb-yfl li:last-child{padding-bottom:0}
.sb-yfl li:not(:last-child)::before{content:"";position:absolute;left:43px;top:50%;height:100%;width:3px;background:color-mix(in srgb,var(--ink) 22%,transparent)}
.sb-yfl time{position:relative;display:grid;place-items:center;width:88px;height:88px;border-radius:50%;background:var(--bg);border:3px solid var(--ink);font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.25rem}
.sb-yfl .on time{background:var(--accent);color:var(--accent-ink);box-shadow:0 0 0 6px color-mix(in srgb,var(--accent) 34%,transparent)}
@container (max-width:760px){.sb-yfl .sb-wrap{grid-template-columns:1fr}.sb-yfl .sb-yh{margin-bottom:16px}.sb-yfl li{grid-template-columns:72px minmax(0,1fr)}.sb-yfl time{width:72px;height:72px;font-size:1.05rem}.sb-yfl li:not(:last-child)::before{left:35px}}

/* Clock schedule */
.sb-ycl ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(34px,4.6cqi,60px) clamp(20px,4cqi,56px)}
.sb-ycl li{display:grid;grid-template-columns:auto 1fr;column-gap:16px;align-items:center}
.sb-ycl li>:is(h3,p){grid-column:1 / -1}
.sb-ycl li h3{margin-top:16px}
.sb-ycl time{font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:clamp(1.6rem,1rem + 1.5cqi,2.2rem);line-height:1}
.sb-yclock{width:clamp(74px,8.6cqi,108px)}
.sb-yclock circle{fill:var(--bg);stroke:var(--accent);stroke-width:12}
.sb-yclock .d{fill:var(--ink);stroke:none}
.sb-yclock path{stroke:var(--ink);stroke-width:11;stroke-linecap:round;fill:none}
.sb-ycl .on .sb-yclock circle:not(.d){fill:var(--accent)}
.sb-ycl .on .sb-yclock .d{fill:var(--accent-ink)}
.sb-ycl .on .sb-yclock path{stroke:var(--accent-ink)}
@container (max-width:820px){.sb-ycl ol{grid-template-columns:1fr 1fr}}
@container (max-width:520px){.sb-ycl ol{grid-template-columns:1fr}}

/* Dinner menu */
.sb-ymn .sb-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(34px,7cqi,100px);align-items:center}
.sb-ymn-ph{aspect-ratio:4/5;overflow:hidden;border-radius:var(--rc)}
.sb-ymn ol{margin-top:clamp(24px,4cqi,44px)}
.sb-ymn li{display:grid;grid-template-columns:5.2rem minmax(0,1fr);gap:0 20px;padding:20px 0;border-top:1px solid color-mix(in srgb,var(--ink) 18%,transparent)}
.sb-ymn time{color:var(--accent-text);padding-top:.25em}
.sb-ymn li h3{font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(1.4rem,1rem + 1cqi,1.8rem);line-height:1.2}
.sb-ymn li p{grid-column:2}
@container (max-width:760px){.sb-ymn .sb-wrap{grid-template-columns:1fr}.sb-ymn-ph{aspect-ratio:4/3}}

/* What to bring */
.sb-ybr{background:var(--accent);color:var(--accent-ink)}
.sb-ybr :is(.sb-intro,.sb-note){color:inherit}
.sb-ybr .sb-yhl{background-image:linear-gradient(currentColor,currentColor)}
.sb-ybr-l{display:flex;flex-wrap:wrap;gap:12px}
.sb-y .sb-ybr-l button{min-height:54px;padding:0 22px;border:2px solid currentColor;border-radius:var(--rb);background:transparent;color:inherit;font-weight:600;cursor:pointer;transition:background-color .15s,color .15s}
.sb-y .sb-ybr-l button::before{content:"+";display:inline-block;width:1.3em;text-align:left}
.sb-y .sb-ybr-l button[aria-pressed="true"]{background:var(--accent-ink);color:var(--accent);border-color:var(--accent-ink)}
.sb-y .sb-ybr-l button[aria-pressed="true"]::before{content:"✓"}
.sb-ybr :focus-visible{outline-color:currentColor!important}
.sb-ybr .sb-note{margin:22px 0 0}

/* Host note */
.sb-yho .sb-wrap{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(32px,6cqi,90px);align-items:center}
.sb-yho-ph{aspect-ratio:4/3;overflow:hidden;border-radius:var(--rc);border:var(--bd);box-shadow:var(--sh)}
.sb-yho-t p{margin:16px 0 0;color:var(--muted);max-width:52ch}
.sb-yho-t .sb-yho-s{color:var(--ink);font-family:var(--fh),serif;font-weight:var(--hw);font-size:1.35rem;margin-top:24px}
.sb-yho-flip .sb-yho-ph{order:2}
@container (max-width:760px){.sb-yho .sb-wrap{grid-template-columns:1fr}.sb-yho-flip .sb-yho-ph{order:0}}

/* Good to know */
.sb-yno dl{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:clamp(26px,3.6cqi,44px) clamp(30px,6cqi,90px)}
.sb-yno dt{font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(1.25rem,1rem + .8cqi,1.6rem);line-height:1.2}
.sb-yno dd{margin:8px 0 0;color:var(--muted);max-width:52ch}
@container (max-width:680px){.sb-yno dl{grid-template-columns:1fr}}

/* RSVP */
.sb-yrs-in{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}
.sb-yrs-t,.sb-yrs form{padding:clamp(28px,5cqi,64px)}
.sb-yrs form{display:grid;gap:22px;align-content:start}
.sb-yrs form p{margin:0}
.sb-yrs label>span,.sb-yrs legend{display:block;font-weight:600;margin-bottom:8px;padding:0}
.sb-yrs :is(input:not([type=radio]),textarea){width:100%;font:inherit;font-size:1rem;color:var(--ink);background:var(--bg);border:1px solid color-mix(in srgb,var(--ink) 55%,transparent);border-radius:min(var(--rc),12px);padding:12px 14px;min-height:50px;resize:vertical}
.sb-yrs input[type=number]{max-width:120px}
.sb-yrs ::placeholder{color:var(--muted);opacity:1}
.sb-yrs fieldset{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px 24px}
.sb-yrs fieldset label{display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer}
.sb-yrs fieldset label span{margin:0;font-weight:400}
.sb-yrs input[type=radio]{width:20px;height:20px;margin:0;accent-color:var(--accent-text)}
.sb-yrs form>.sb-btn{justify-self:start;cursor:pointer}
.sb-yrs-m{margin:22px 0 0;overflow-wrap:anywhere}
.sb-yrs-b{font-weight:600}
.sb-yrs-done{display:grid;gap:12px;justify-items:start}
.sb-yrs form .sb-ghost{color:var(--ink)!important}
.sb-yrs-stub .sb-yrs-in{border-radius:var(--rc);overflow:hidden}
.sb-yrs-stub .sb-yrs-t{position:relative;background:var(--inv-bg);color:var(--inv-ink)}
.sb-yrs-stub .sb-yrs-t .sb-intro{color:color-mix(in srgb,var(--inv-ink) 86%,transparent)}
.sb-yrs-stub form{background:var(--surface-tint);border:2px solid var(--inv-bg);border-left:0;border-radius:0 var(--rc) var(--rc) 0}
.sb-yrs-stub .sb-yrs-t::after{content:"";position:absolute;z-index:1;top:14px;bottom:14px;right:-4px;width:8px;background:radial-gradient(circle,var(--bg) 3.4px,transparent 4px) 0 0/8px 18px}
.sb-yrs-card .sb-yrs-in{max-width:820px;margin:0 auto;grid-template-columns:1fr;border:1px solid var(--accent-text);border-radius:var(--rc)}
.sb-yrs-card .sb-yrs-t{text-align:center;padding-bottom:0}
.sb-yrs-card .sb-yrs-t .sb-intro{margin-left:auto;margin-right:auto}
.sb-yrs-card :is(input:not([type=radio]),textarea){border-width:0 0 1px;border-radius:0;background:transparent;padding-left:0;padding-right:0}
.sb-yrs-card form>.sb-btn{justify-self:center}
.sb-yrs-soft{background:var(--surface)}
.sb-yrs-soft .sb-yrs-t{padding-left:0}
.sb-yrs-soft .sb-yrs-t .sb-intro{color:inherit}
.sb-yrs-soft form{background:var(--bg);color:var(--ink);border-radius:var(--rc)}
@container (max-width:760px){.sb-yrs-in{grid-template-columns:1fr}.sb-yrs-soft .sb-yrs-t{padding:0 0 28px}.sb-yrs-stub form{border:2px solid var(--inv-bg);border-top:0;border-radius:0 0 var(--rc) var(--rc)}.sb-yrs-stub .sb-yrs-t::after{top:auto;left:14px;right:14px;bottom:-4px;width:auto;height:8px;background:radial-gradient(circle,var(--bg) 3.4px,transparent 4px) 0 0/18px 8px}}

/* Footer */
.sb-yfoot{padding:clamp(34px,5cqi,60px) 0;text-align:center}
.sb-yfoot p{margin:8px 0 0;color:var(--muted)}
.sb-yfoot .sb-yfoot-b{margin:0;color:var(--ink);font-family:var(--fh),serif;font-weight:var(--hw);font-size:clamp(1.3rem,1rem + 1cqi,1.8rem);line-height:1.2}

/* Looks that need a hand */
.sb-page[data-sb-style="colorblock"] .sb-yt-surface{--c:var(--bg)}
.sb-page[data-sb-style="colorblock"] .sb-ypo{--sn:color-mix(in oklab,var(--bg) 70%,white)}
.sb-page:is([data-sb-style="gallery"],[data-sb-palette="0"],[data-sb-style="luxeserif"][data-sb-palette="3"]) .sb-yt-inv{--a:color-mix(in oklab,var(--inv-ink) 74%,var(--inv-bg))}
.sb-page:is([data-sb-style="gallery"],[data-sb-palette="0"]):not([data-sb-style="luxeserif"]) .sb-yt-inv .sb-btn:not(.sb-ghost){background:var(--inv-ink);color:var(--inv-bg)!important}
.sb-page[data-sb-style="luxeserif"] :is(.sb-ypo,.sb-yca) .sb-btn{background:transparent;color:inherit!important;border-color:currentColor}
.sb-page[data-sb-style="colorblock"] :is(.sb-ykids,.sb-yrs-soft){color:var(--bg)}
.sb-page[data-sb-style="colorblock"] .sb-yrs-soft form{color:var(--ink)}
.sb-page[data-sb-style="luxeserif"] :is(.sb-yhouse,.sb-ybr) .sb-btn{color:var(--inv-ink)!important}
.sb-page[data-sb-style="energy"] .sb-y li h3{text-wrap:balance}
.sb-page:is([data-sb-style="gallery"],[data-sb-palette="0"],[data-sb-style="luxeserif"][data-sb-palette="3"]) .sb-yhouse{--lit:color-mix(in oklab,var(--inv-ink) 86%,var(--inv-bg))}
.sb-page:is([data-sb-style="gallery"],[data-sb-palette="0"]):not([data-sb-style="luxeserif"]) .sb-yhouse .sb-btn:not(.sb-ghost){background:var(--inv-ink);color:var(--inv-bg)!important}
@media (prefers-reduced-motion:reduce){.sb-ydance,.sb-ysec,.sb-yart *,.play .sb-yart *{animation:none!important;transition:none!important}.sb-yboom .sb-yfire svg{animation:none;transform:none;opacity:1}}
`;

  const api = { blocks, css, js };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SBST_INVITE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
