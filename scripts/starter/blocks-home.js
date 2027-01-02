/* SitesBuddy Starter Templates: learning at home (Robert 2026-12-25).
   Sections for pages a teacher sends to parents, for children who cannot read
   yet: a coloring page, a find-the-pairs game, a counting game with spoken
   numbers and a note from the teacher.
   Same rules as blocks.js: plain HTML, page colors, fonts and shapes from the
   CSS variables. The drawings sit on white paper and keep their own colors, so
   they look the same in every style. Class names start with sb-e, block names
   with e-.
   Everything a teacher changes is in the HTML: the spoken words are the
   data-e-say attributes, the language is lang on <html> (or data-e-lang on a
   section), the pairs are the cards, the pictures are the [data-e-pic] groups.
   A child's coloring and stars stay in that browser; nothing is sent. */
(function (root) {
  'use strict';

  // Card drawings, 120x120.
  const ART = {
    cow: '<path class="l" d="M22 42C6 40 4 56 24 60M98 42C114 40 116 56 96 60" fill="#f3b6a5"/><path class="l" d="M38 26C28 24 26 12 32 8M82 26C92 24 94 12 88 8" fill="none"/><path class="l" d="M60 18C88 18 94 40 90 66C88 82 80 88 60 88S32 82 30 66C26 40 32 18 60 18Z" fill="#fff"/><path d="M68 20C88 22 92 38 89 56C78 60 68 50 67 38Z" fill="#4a3b34"/><ellipse class="l" cx="60" cy="86" rx="34" ry="22" fill="#f3b6a5"/><circle class="k" cx="48" cy="85" r="4"/><circle class="k" cx="72" cy="85" r="4"/><path class="l" d="M50 97Q60 103 70 97" fill="none"/><circle class="k" cx="46" cy="50" r="5"/><circle cx="76" cy="50" r="7" fill="#fff"/><circle class="k" cx="76" cy="50" r="5"/>',
    pig: '<path class="l" d="M28 40L22 12L52 24ZM92 40L98 12L68 24Z" fill="#f08a9b"/><circle class="l" cx="60" cy="64" r="44" fill="#f9b4be"/><ellipse class="l" cx="60" cy="74" rx="21" ry="15" fill="#f08a9b"/><ellipse class="k" cx="52" cy="74" rx="3.6" ry="5.5"/><ellipse class="k" cx="68" cy="74" rx="3.6" ry="5.5"/><circle class="k" cx="42" cy="52" r="5"/><circle class="k" cx="78" cy="52" r="5"/><path class="l" d="M50 95Q60 101 70 95" fill="none"/>',
    sheep: '<path class="l" d="M60 10C70 4 82 10 84 18C96 16 104 28 100 38C112 44 112 60 102 66C106 78 96 90 84 88C80 100 66 102 60 96C54 102 40 100 36 88C24 90 14 78 18 66C8 60 8 44 20 38C16 28 24 16 36 18C38 10 50 4 60 10Z" fill="#fffaf0"/><path class="l" d="M36 50C18 46 14 60 30 64M84 50C102 46 106 60 90 64" fill="#6b574c"/><path class="l" d="M60 36C80 36 84 48 82 64C80 82 72 90 60 90S40 82 38 64C36 48 40 36 60 36Z" fill="#6b574c"/><circle cx="50" cy="60" r="7" fill="#fff"/><circle cx="70" cy="60" r="7" fill="#fff"/><circle class="k" cx="51" cy="61" r="4"/><circle class="k" cx="69" cy="61" r="4"/><path d="M54 76L60 80L66 76" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    horse: '<path class="l" d="M40 32L34 6L56 22ZM80 32L86 6L64 22Z" fill="#c98548"/><path class="l" d="M60 18C82 18 88 32 85 52L79 88C78 104 70 112 60 112S42 104 41 88L35 52C32 32 38 18 60 18Z" fill="#c98548"/><path class="l" d="M42 88C44 78 76 78 78 88C80 104 70 112 60 112S40 104 42 88Z" fill="#f0d2ac"/><path class="l" d="M48 12C60 4 76 10 74 26C74 38 66 46 60 50C58 40 46 36 48 12Z" fill="#5b3a28"/><circle class="k" cx="45" cy="54" r="5"/><circle class="k" cx="75" cy="54" r="5"/><circle class="k" cx="53" cy="94" r="3.4"/><circle class="k" cx="67" cy="94" r="3.4"/>',
    chick: '<path class="l" d="M50 20C48 8 56 6 58 16C60 4 70 6 67 19" fill="#ffd34d"/><path class="l" d="M46 104V114M38 114H54M74 104V114M66 114H82" fill="none" style="stroke:#d9731a"/><ellipse class="l" cx="60" cy="62" rx="44" ry="45" fill="#ffd34d"/><path class="l" d="M18 58C4 66 8 82 24 82M102 58C116 66 112 82 96 82" fill="#f7bd2b"/><circle class="k" cx="44" cy="50" r="5.5"/><circle class="k" cx="76" cy="50" r="5.5"/><path class="l" d="M46 64Q60 54 74 64Q60 80 46 64Z" fill="#f28a2e"/><path class="l" d="M50 64.500H70" fill="none"/>',
    duck: '<path class="l" d="M60 12C86 12 96 32 94 52C93 78 80 102 60 102S27 78 26 52C24 32 34 12 60 12Z" fill="#3f9a63"/><path class="l" d="M30 82Q60 98 90 82L94 108Q60 120 26 108Z" fill="#fff"/><circle cx="43" cy="42" r="8" fill="#fff"/><circle cx="77" cy="42" r="8" fill="#fff"/><circle class="k" cx="44" cy="43" r="4.800"/><circle class="k" cx="76" cy="43" r="4.800"/><path class="l" d="M60 48C70 48 72 56 86 60C94 64 88 76 60 76S26 64 34 60C48 56 50 48 60 48Z" fill="#ffb62e"/><path class="l" d="M36 65Q60 72 84 65" fill="none"/>',
  };
  // Small signs for the menu and buttons, 40x40.
  const ICON = {
    color: '<path class="l" d="M6 34L10 23L27 6L34 13L17 30Z" fill="#ff7d66"/><path class="l" d="M10 23L17 30M22 11L29 18" fill="none"/>',
    pairs: '<rect class="l" x="4" y="8" width="17" height="24" rx="4" fill="#7ec8f2" transform="rotate(-9 12 20)"/><rect class="l" x="19" y="8" width="17" height="24" rx="4" fill="#7ec8f2" transform="rotate(9 28 20)"/>',
    count: '<path class="l" d="M20 12C28 7 36 13 34 23C32 32 26 37 20 34C14 37 8 32 6 23C4 13 12 7 20 12Z" fill="#ec4b43"/><path class="l" d="M20 12Q20 6 24 3" fill="none"/>',
    note: '<rect class="l" x="4" y="9" width="32" height="23" rx="3" fill="#fff"/><path class="l" d="M5 11L20 23L35 11" fill="none"/>',
    star: '<path class="l" d="M20 3L25 14L37 15.500L28 23.500L30.500 35.500L20 29.500L9.500 35.500L12 23.500L3 15.500L15 14Z" fill="#ffd23f"/>',
    sound: '<path class="l" d="M5 15H12L21 7V33L12 25H5Z" fill="#fff"/><path class="l w" d="M26 14Q30 20 26 26M31 10Q38 20 31 30" fill="none"/><path class="l m" d="M27 15L36 25M36 15L27 25" fill="none"/>',
    again: '<path class="l" d="M32 12A14 14 0 1 0 34 22M33 4V13H24" fill="none"/>',
    clear: '<path class="l" d="M10 4H26L32 10V36H10Z" fill="#fff"/><path class="l" d="M26 4V10H32" fill="none"/>',
  };
  const ico = (k) => `<svg class="sb-eico" viewBox="0 0 40 40" aria-hidden="true">${ICON[k]}</svg>`;
  const APPLE = '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="l" d="M20 11C29 5 38 12 36 23C34 33 27 39 20 36C13 39 6 33 4 23C2 12 11 5 20 11Z" fill="#ec4b43"/><path class="l" d="M20 11Q20 5 23 2" fill="none"/><path class="l" d="M23 6Q30 0 34 5Q29 10 23 6Z" fill="#6bb84f"/></svg>';

  // Coloring pictures, 800x600. [name, shape] = one area to color; a plain string = lines only.
  const PICS = {
    farm: { label: 'The farm', parts: [
      ['sky', '<path d="M0 0H800V420H0Z"/>'],
      ['sun', '<circle cx="672" cy="108" r="58"/>'],
      '<path d="M672 30V12M727 53L740 40M750 108H768M727 163L740 176M617 53L604 40M594 108H576M617 163L604 176M672 186V204"/>',
      ['cloud', '<path d="M196 128C160 128 156 84 192 82C196 46 252 40 266 70C296 50 330 78 318 102C346 108 340 128 316 128Z"/>'],
      ['hill', '<path d="M0 330C120 250 260 250 400 312C540 236 700 240 800 306V480H0Z"/>'],
      ['silo', '<path d="M404 456V226H484V456Z"/>'],
      ['silo roof', '<path d="M398 228C398 158 490 158 490 228Z"/>'],
      '<path d="M404 290H484M404 350H484"/>',
      ['barn', '<path d="M112 456V290L156 208L252 160L348 208L392 290V456Z"/>'],
      ['barn roof', '<path d="M88 302L138 194L252 134L366 194L416 302L386 316L340 220L252 176L164 220L118 316Z"/>'],
      ['barn window', '<circle cx="252" cy="250" r="30"/>'],
      '<path d="M252 220V280M222 250H282"/>',
      ['barn door', '<path d="M184 456V322H320V456Z"/>'],
      '<path d="M252 322V456M184 322L252 456M252 322L184 456M320 322L252 456M252 322L320 456"/>',
      ['tree trunk', '<path d="M636 440L644 350H684L692 440Z"/>'],
      ['tree', '<path d="M664 366C602 384 566 336 592 300C574 252 626 218 660 238C704 212 756 252 738 300C764 340 724 384 664 366Z"/>'],
      ['field', '<path d="M0 446C160 408 300 452 420 446C560 420 700 416 800 446V600H0Z"/>'],
      ['pig', '<path d="M476 556V586H506V562H596V586H626V548C650 520 640 462 588 454C560 446 520 446 492 456L486 434L464 452C426 452 408 488 420 520C430 546 456 556 476 556Z"/>'],
      ['pig nose', '<ellipse cx="428" cy="504" rx="25" ry="20"/>'],
      '<path d="M420 498V509M435 498V509M636 486C664 484 660 456 646 464C634 472 656 486 672 472"/><circle class="k" cx="462" cy="486" r="6"/>',
      ['hen', '<path d="M118 566C70 560 62 512 88 486C92 470 92 456 104 448C128 434 150 450 150 474C168 492 192 490 214 466C228 520 200 566 160 566Z"/>'],
      ['hen comb', '<path d="M98 452C88 434 102 424 112 434C114 418 132 420 130 434C144 430 150 444 140 454C128 442 112 442 98 452Z"/>'],
      ['hen beak', '<path d="M92 458L40 478L92 498Z"/>'],
      '<circle class="k" cx="110" cy="470" r="6"/><path d="M118 512C132 544 172 540 180 508M126 566V588M114 588H138M154 566V588M142 588H166"/>',
    ] },
    tractor: { label: 'The tractor', parts: [
      ['sky', '<path d="M0 0H800V440H0Z"/>'],
      ['big cloud', '<path d="M96 160C52 160 50 106 92 104C96 60 164 52 180 90C218 66 256 100 240 128C274 134 268 160 238 160Z"/>'],
      ['smoke', '<path d="M590 118C560 118 558 82 588 80C594 48 646 50 650 78C682 74 686 116 652 118Z"/>'],
      ['hill', '<path d="M0 372C160 300 300 330 420 360C560 316 700 316 800 356V480H0Z"/>'],
      ['ground', '<path d="M0 470C200 452 600 452 800 470V600H0Z"/>'],
      ['pipe', '<path d="M596 268V146H626V268Z"/>'],
      ['roof', '<path d="M232 128C232 112 240 108 252 108H480C492 108 500 112 500 128V146H232Z"/>'],
      ['window', '<path d="M268 146H454L476 300H268Z"/>'],
      ['hood', '<path d="M462 262H664C700 262 716 282 716 314V420H462Z"/>'],
      ['body', '<path d="M206 300H476V432H206Z"/>'],
      '<path d="M560 296H672M560 322H672M560 348H672"/>',
      ['light', '<circle cx="716" cy="330" r="22"/>'],
      ['big tire', '<circle cx="262" cy="428" r="126"/>'],
      ['big wheel', '<circle cx="262" cy="428" r="70"/>'],
      ['wheel middle', '<circle cx="262" cy="428" r="26"/>'],
      ['small tire', '<circle cx="622" cy="470" r="82"/>'],
      ['small wheel', '<circle cx="622" cy="470" r="40"/>'],
      ['bale of hay', '<path d="M22 420H112V540H22Z"/>'],
      '<path d="M22 460H112M22 500H112"/>',
    ] },
    hen: { label: 'The hen and her chicks', parts: [
      ['sky', '<path d="M0 0H800V470H0Z"/>'],
      ['sun', '<path d="M0 0H150C150 90 90 150 0 150Z"/>'],
      '<path d="M176 40L206 48M156 96L184 112M112 142L130 168M50 164L56 194"/>',
      ['grass', '<path d="M0 452C200 430 600 430 800 452V600H0Z"/>'],
      ['tail', '<path d="M508 300C520 210 590 160 640 190C690 180 720 240 690 280C716 320 680 370 640 368C590 400 520 380 508 300Z"/>'],
      ['hen', '<path d="M272 196C272 130 380 110 404 190C420 250 470 280 560 270C620 300 610 430 520 470C440 500 300 490 256 410C230 350 268 290 272 196Z"/>'],
      ['wing', '<path d="M380 340C430 310 520 320 550 350C540 420 440 450 390 410C370 390 366 360 380 340Z"/>'],
      '<path d="M420 366C450 376 480 376 506 364M430 394C450 400 470 400 490 392"/>',
      ['comb', '<path d="M284 160C262 124 290 104 312 124C316 88 356 90 356 122C386 108 402 140 384 160C350 134 312 136 284 160Z"/>'],
      ['beak', '<path d="M270 194L206 222L268 248Z"/>'],
      ['wattle', '<path d="M268 250C246 262 246 298 268 302C290 298 290 262 268 250Z"/>'],
      '<circle class="k" cx="316" cy="200" r="10"/>',
      ['nest', '<path d="M216 430C300 470 520 470 610 430C626 500 590 552 520 556H304C236 552 200 500 216 430Z"/>'],
      '<path d="M250 480L300 520M320 480L360 530M400 484L390 536M480 480L450 530M560 474L510 520"/>',
      ['first chick', '<path d="M60 512C50 460 90 430 124 440C166 446 184 490 172 528C160 570 76 570 60 512Z"/>'],
      '<circle class="k" cx="104" cy="482" r="6"/><circle class="k" cx="136" cy="482" r="6"/><path d="M110 498L120 510L130 498ZM100 560V580M136 560V580"/>',
      ['second chick', '<path d="M642 512C632 460 672 430 706 440C748 446 766 490 754 528C742 570 658 570 642 512Z"/>'],
      '<circle class="k" cx="682" cy="482" r="6"/><circle class="k" cx="714" cy="482" r="6"/><path d="M688 498L698 510L708 498ZM682 560V580M718 560V580"/>',
    ] },
  };
  const PAINT = [['red', '#ec4b43'], ['orange', '#ff9838'], ['yellow', '#ffd23f'], ['green', '#5fb548'], ['blue', '#4aa8ea'], ['purple', '#9b6bdc'], ['pink', '#ff9dbb'], ['brown', '#a56b3f'], ['black', '#4b4542'], ['white', '#ffffff']];
  // Where the apples hang, in % of the tree picture.
  const HANG = [[28, 27], [47, 15], [66, 26], [37, 43], [57, 41], [18, 44], [78, 44], [47, 29], [33, 13], [63, 11]];

  function blocks(h) {
    const { esc } = h;
    const pic = (id, p, on) => `<svg class="sb-epic" data-e-pic="${id}" viewBox="0 0 800 600" role="group" aria-label="${esc(p.label)}"${on ? '' : ' hidden'}>${p.parts.map((x) => (typeof x === 'string' ? `<g class="sb-eline" aria-hidden="true">${x}</g>` : `<g class="sb-earea" data-e-area="${x[0]}" role="button" tabindex="0" aria-label="${x[0]}">${x[1]}</g>`)).join('')}</svg>`;
    const round = (attr, icon, label) => `<button type="button" class="sb-eround" ${attr}>${ico(icon)}<span>${esc(label)}</span></button>`;

    return {
      // Picture menu: the same three signs mark each activity. A star appears when it is finished.
      'e-nav': (c) => `<header class="sb-ebar"><div class="sb-wrap"><a class="sb-ebrand" data-sb-role="brand" href="#top">${esc(c.brand)}</a><nav class="sb-ebar-n" aria-label="Activities">${c.links.map((l) => `<a href="#${l.id}"${l.star ? ` data-e-star="${l.star}"` : ''}>${ico(l.icon)}<span>${esc(l.label)}</span>${l.star ? `<svg class="sb-estar" viewBox="0 0 40 40" role="img" aria-label="${esc(c.done || 'Finished')}" hidden>${ICON.star}</svg>` : ''}</a>`).join('')}</nav><button type="button" class="sb-esound" data-e-sound aria-pressed="true" aria-label="${esc(c.sound || 'Sound')}">${ico('sound')}</button></div></header>`,

      // The hero is the first activity: a picture to color.
      'e-color': (c) => `<section id="top" class="sb-e sb-ecolor" data-e-color data-e-stars="color"><div class="sb-wrap"><div class="sb-ecolor-t"><h1 class="sb-h1">${esc(c.title)}</h1><p class="sb-lead">${esc(c.lead)}</p></div><div class="sb-epaper" id="color">${c.pics.map((id, k) => pic(id, PICS[id], k === 0)).join('')}</div><div class="sb-ecolor-b"><p class="sb-etip">${esc(c.tip)}</p><div class="sb-epaints" role="group" aria-label="${esc(c.paints || 'Colors')}">${PAINT.map(([n, v], k) => `<button type="button" data-e-paint="${v}" data-e-say="${n}" aria-label="${n}" aria-pressed="${k === 0}" style="--c:${v}"></button>`).join('')}</div><div class="sb-epick"><div class="sb-ethumbs" role="group" aria-label="${esc(c.more || 'Pictures')}">${c.pics.map((id, k) => `<button type="button" data-e-show="${id}" aria-label="${esc(PICS[id].label)}" aria-pressed="${k === 0}"><svg viewBox="0 0 800 600" aria-hidden="true">${PICS[id].parts.map((x) => `<g>${typeof x === 'string' ? x : x[1]}</g>`).join('')}</svg></button>`).join('')}</div>${round('data-e-clear', 'clear', c.clear)}</div></div></div></section>`,

      // Find the pairs. The page script lays out two of each card.
      'e-pairs': (c) => `<section id="${c.id || 'pairs'}" class="sb-e sb-epairs" data-e-pairs data-e-stars="pairs"><div class="sb-wrap"><div class="sb-eh"><h2 class="sb-h2">${esc(c.title)}</h2><p>${esc(c.text)}</p><div class="sb-esize" role="group" aria-label="${esc(c.size || 'How many cards')}">${[3, 4, 6].map((n, k) => `<button type="button" data-e-n="${n}" aria-pressed="${k === 0}" aria-label="${n * 2} cards">${'<i></i>'.repeat(n * 2)}</button>`).join('')}</div></div><div class="sb-eboard" data-e-board>${c.cards.map(([k, say]) => `<button type="button" class="sb-ecard" data-e-say="${esc(say)}"><span class="sb-ecard-in"><span class="sb-ecard-b"></span><span class="sb-ecard-f"><svg viewBox="0 0 120 120" aria-hidden="true">${ART[k]}</svg></span></span></button>`).join('')}</div><div class="sb-edone" data-e-done data-e-say="${esc(c.say)}" hidden><svg viewBox="0 0 40 40" aria-hidden="true">${ICON.star}</svg>${round('data-e-again', 'again', c.again)}</div><p class="sb-esr" aria-live="polite" data-e-live></p></div></section>`,

      // Count the apples: tap each one, hear the number, then pick the number.
      'e-count': (c) => `<section id="${c.id || 'count'}" class="sb-e sb-ecount" data-e-count data-e-stars="count" data-e-ask="${esc(c.ask)}" data-e-yes="${esc(c.yes)}"><div class="sb-wrap"><div class="sb-ecount-t"><h2 class="sb-h2">${esc(c.title)}</h2><p>${esc(c.text)}</p><div class="sb-elevel" role="group" aria-label="${esc(c.level || 'How far')}"><button type="button" data-e-max="5" aria-pressed="true">1 – 5</button><button type="button" data-e-max="10" aria-pressed="false">1 – 10</button></div></div><div class="sb-etree"><svg class="sb-etree-bg" viewBox="0 0 800 640" aria-hidden="true"><path d="M0 560C200 530 600 530 800 560V640H0Z" fill="#a9d98a"/><path class="l" d="M352 566C372 500 370 440 356 380H446C432 440 430 500 450 566Z" fill="#b98253"/><path class="l" d="M400 400C330 440 240 420 220 372C130 392 60 320 104 252C54 180 120 96 206 116C240 40 340 14 404 52C470 10 572 40 596 116C690 96 750 180 698 252C742 322 670 392 580 372C560 420 470 440 400 400Z" fill="#7cc35c"/><path class="l" d="M170 230Q190 250 214 238M300 110Q320 130 344 116M560 200Q584 220 606 204M430 330Q452 350 476 336" fill="none" style="stroke:#4e9a3a"/></svg><div class="sb-eapples" data-e-apples>${HANG.map(([x, y]) => `<button type="button" class="sb-eapple" style="left:${x}%;top:${y}%">${APPLE}<b></b></button>`).join('')}</div><svg class="sb-ebasket" viewBox="0 0 300 130" aria-hidden="true"><path class="l" d="M14 20H286L262 112Q258 124 244 124H56Q42 124 38 112Z" fill="#e2ab63"/><path class="l" d="M26 52H274M32 84H268M92 20L100 124M150 20V124M208 20L200 124" fill="none"/><rect class="l" x="4" y="6" width="292" height="24" rx="12" fill="#efc384"/></svg></div><div class="sb-equiz" data-e-quiz><p class="sb-equiz-q" data-e-q>${esc(c.start)}</p><div class="sb-enums" data-e-nums></div>${round('data-e-next', 'count', c.next)}</div></div></section>`,

      // Note from the teacher, folded letter with things to do away from the screen.
      'e-note': (c) => `<section id="${c.id || 'about'}" class="sb-e sb-enote"><div class="sb-wrap"><div class="sb-eletter"><h2 class="sb-h2">${esc(c.title)}</h2>${c.paras.map((p) => `<p>${esc(p)}</p>`).join('')}<p class="sb-esign">${esc(c.sign)}</p><p class="sb-email">${esc(c.mailText)} <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p></div><div class="sb-eaway"><h3 class="sb-h3">${esc(c.awayTitle)}</h3><ul>${c.away.map((a) => `<li><strong>${esc(a.name)}</strong> ${esc(a.text)}</li>`).join('')}</ul><h3 class="sb-h3">${esc(c.wordsTitle)}</h3><p class="sb-ewords">${c.words.map((w) => `<button type="button" data-e-word="${esc(w)}">${esc(w)}</button>`).join('')}</p></div></div></section>`,

      'e-footer': (c) => `<footer class="sb-e sb-efoot"><div class="sb-wrap"><p class="sb-efoot-b" data-sb-role="brand">${esc(c.brand)}</p><p>${esc(c.text)}</p></div></footer><script data-e-script>${js}</script>`,
    };
  }

  // Runs once per page, from the footer. It rebuilds every game from the HTML,
  // so a page saved in the middle of a game still starts clean.
  const js = `(function(){var D=document,q=function(s,r){return(r||D).querySelector(s)},all=function(s,r){return[].slice.call((r||D).querySelectorAll(s))},calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var page=q('.sb-page'),KEY='sbhome:'+(page?page.getAttribute('data-sb-template'):'')+':',mem={};
function get(k,d){try{var v=localStorage.getItem(KEY+k);return v?JSON.parse(v):d}catch(e){return k in mem?mem[k]:d}}
function set(k,v){mem[k]=v;try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}}
function press(list,on){list.forEach(function(b){b.setAttribute('aria-pressed',b===on)})}
var hit,hitAt=0;
function twice(el){var t=Date.now();if(el===hit&&t-hitAt<400)return true;hit=el;hitAt=t;return false}
function click(el,fn){if(el)el.addEventListener('click',function(){if(!twice(el))fn()})}
D.addEventListener('mousedown',function(e){if(e.detail>1&&e.target.closest('[data-e-pic],[data-e-paint],[data-e-show],[data-e-board],.sb-etree'))e.preventDefault()});
var ac,sound=get('sound',true),sb=q('[data-e-sound]');
function tone(f,at,len){if(!sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(at||0);o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+(len||.3));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(len||.3)+.05)}catch(e){}}
function tune(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.13,.35)})}
function say(w,el){if(!sound||!w||!window.speechSynthesis)return;try{var u=new SpeechSynthesisUtterance(String(w)),l=el&&el.closest('[data-e-lang]');u.lang=l?l.getAttribute('data-e-lang'):D.documentElement.lang==='en'?'en-US':D.documentElement.lang||'en-US';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function showSound(){if(sb)sb.setAttribute('aria-pressed',sound)}showSound();
click(sb,function(){sound=!sound;set('sound',sound);showSound();if(sound)tone(660);else if(window.speechSynthesis)speechSynthesis.cancel()});
var today=new Date().toDateString(),stars=get('stars',{});if(stars.day!==today)stars={day:today};
function drawStars(){all('[data-e-star]').forEach(function(a){var s=q('.sb-estar',a);if(s){if(stars[a.getAttribute('data-e-star')])s.removeAttribute('hidden');else s.setAttribute('hidden','')}})}drawStars();
function star(sec){var k=sec.getAttribute('data-e-stars');if(stars[k])return;stars[k]=1;set('stars',stars);drawStars()}
all('[data-e-color]').forEach(function(s){var paints=all('[data-e-paint]',s),shows=all('[data-e-show]',s),pics=all('[data-e-pic]',s),paint=paints[0];
function draw(p){var c=get('pic-'+p.getAttribute('data-e-pic'),{});all('[data-e-area]',p).forEach(function(a){var v=c[a.getAttribute('data-e-area')];a.style.fill=v||''})}
press(paints,paint);pics.forEach(draw);
paints.forEach(function(b){click(b,function(){paint=b;press(paints,b);say(b.getAttribute('data-e-say'),b)})});
function fill(a){var p=a.closest('[data-e-pic]'),k='pic-'+p.getAttribute('data-e-pic'),c=get(k,{}),areas=all('[data-e-area]',p);c[a.getAttribute('data-e-area')]=paint.getAttribute('data-e-paint');set(k,c);draw(p);tone(330+areas.indexOf(a)*28,0,.18);if(!calm&&a.animate)a.animate([{opacity:.35},{opacity:1}],{duration:220,easing:'ease-out'});if(areas.every(function(x){return c[x.getAttribute('data-e-area')]})&&!p._full){p._full=1;tune();star(s)}}
pics.forEach(function(p){p.addEventListener('click',function(e){var a=e.target.closest('[data-e-area]');if(a&&!twice(a))fill(a)});p.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var a=e.target.closest('[data-e-area]');if(a){e.preventDefault();fill(a)}})});
function show(id){pics.forEach(function(p){if(p.getAttribute('data-e-pic')===id)p.removeAttribute('hidden');else p.setAttribute('hidden','')});shows.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-e-show')===id)})}
if(shows[0])show(shows[0].getAttribute('data-e-show'));shows.forEach(function(b){click(b,function(){show(b.getAttribute('data-e-show'));tone(520,0,.15)})});
click(q('[data-e-clear]',s),function(){var p=pics.filter(function(x){return!x.hasAttribute('hidden')})[0];if(!p)return;set('pic-'+p.getAttribute('data-e-pic'),{});p._full=0;draw(p);tone(300,0,.2)})});
all('[data-e-pairs]').forEach(function(s){var board=q('[data-e-board]',s),done=q('[data-e-done]',s),live=q('[data-e-live]',s),sizes=all('[data-e-n]',s),n=3,open=[],left=0,wait,kinds=[],seen={};
all('.sb-ecard',board).forEach(function(c){var k=c.getAttribute('data-e-say');if(!seen[k]){seen[k]=1;kinds.push(c)}});
function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function name(c){c.setAttribute('aria-label',c.matches('.up,.got')?c.getAttribute('data-e-say'):'Card '+(all('.sb-ecard:not([hidden])',board).indexOf(c)+1))}
function shut(){clearTimeout(wait);open.forEach(function(c){c.classList.remove('up');name(c)});open=[]}
function deal(){clearTimeout(wait);open=[];var deck=mix(kinds.slice()),use=deck.slice(0,n);left=use.length;board.textContent='';function put(k,off){var c=k.cloneNode(true);c.classList.remove('up','got');c.removeAttribute('aria-disabled');c.hidden=!!off;board.appendChild(c)}mix(use.concat(use)).forEach(function(k){put(k)});deck.slice(n).forEach(function(k){put(k,1)});all('.sb-ecard:not([hidden])',board).forEach(name);board.setAttribute('data-n',left*2);done.hidden=true;live.textContent=''}
board.addEventListener('click',function(e){var c=e.target.closest('.sb-ecard');if(!c||c.matches('.up,.got'))return;if(open.length===2)shut();c.classList.add('up');open.push(c);name(c);tone(440,0,.15);say(c.getAttribute('data-e-say'),c);if(open.length<2)return;if(open[0].getAttribute('data-e-say')===open[1].getAttribute('data-e-say')){open.forEach(function(x){x.classList.remove('up');x.classList.add('got');x.setAttribute('aria-disabled','true')});open=[];left--;tone(784,.12,.25);tone(1047,.24,.35);live.textContent=c.getAttribute('data-e-say');if(!left){done.hidden=false;star(s);setTimeout(function(){tune();say(done.getAttribute('data-e-say'),done)},900)}}else wait=setTimeout(shut,1600)});
sizes.forEach(function(b){click(b,function(){n=+b.getAttribute('data-e-n');press(sizes,b);deal()})});press(sizes,sizes[0]);click(q('[data-e-again]',s),deal);deal()});
all('[data-e-count]').forEach(function(s){var apples=all('.sb-eapple',s),quiz=q('[data-e-q]',s),nums=q('[data-e-nums]',s),next=q('[data-e-next]',s),levels=all('[data-e-max]',s),tree=q('.sb-etree',s),max=5,n=0,got=0,won=false,first=quiz.getAttribute('data-first')||quiz.textContent;quiz.setAttribute('data-first',first);
function round(){var m;do{m=max===5?3+Math.floor(Math.random()*3):4+Math.floor(Math.random()*7)}while(m===n);n=m;got=0;won=false;quiz.textContent=first;nums.textContent='';next.hidden=true;apples.forEach(function(a,i){a.hidden=i>=n;a.classList.remove('in');a.style.transform='';a.removeAttribute('aria-disabled');a.setAttribute('aria-label','Apple');q('b',a).textContent=''})}
function ask(){quiz.textContent=s.getAttribute('data-e-ask');say(s.getAttribute('data-e-ask'),s);var from=Math.max(1,n-Math.floor(Math.random()*3));[from,from+1,from+2].forEach(function(v){var b=D.createElement('button');b.type='button';b.textContent=v;nums.appendChild(b);click(b,function(){if(won)return;if(v===n){won=true;b.className='yes';quiz.textContent=s.getAttribute('data-e-yes').replace('#',n);say(s.getAttribute('data-e-yes').replace('#',n),s);tune();star(s);next.hidden=false}else{b.className='no';say(v,s);tone(220,0,.25)}})})}
apples.forEach(function(a){click(a,function(){if(a.classList.contains('in'))return;got++;var k=got,W=tree.clientWidth,H=tree.clientHeight,row=k>5?1:0,col=(k-1)%5,x=W*(.3+col*.08),y=H*(row?.69:.795);a.classList.add('in');a.style.transform='translate('+(x-a.offsetLeft)+'px,'+(y-a.offsetTop)+'px)';a.setAttribute('aria-disabled','true');a.setAttribute('aria-label',k);q('b',a).textContent=k;tone(392*Math.pow(2,(k-1)*2/12),0,.3);say(k,a);if(got===n)setTimeout(function(){if(got===n&&!nums.childNodes.length)ask()},calm?700:1300)})});
window.addEventListener('resize',function(){if(got&&!won&&got<n)round()});
levels.forEach(function(b){click(b,function(){max=+b.getAttribute('data-e-max');press(levels,b);round()})});press(levels,levels[0]);click(next,round);round()});
all('[data-e-word]').forEach(function(b){click(b,function(){tone(520,0,.12);say(b.getAttribute('data-e-word'),b)})});
})();`;

  const css = `
/* Learning at home (sb-e) */
.sb-page:has(.sb-e){--line:#2b2320;--paper:#fffefa}
.sb-e .l,.sb-ebar .l{stroke:var(--line);stroke-width:4;stroke-linejoin:round;stroke-linecap:round}
.sb-e .k{fill:var(--line);stroke:none}
.sb-e button,.sb-ebar button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.sb-e :is(button,a):focus-visible,.sb-ebar :is(button,a):focus-visible{outline:4px solid var(--accent-text);outline-offset:3px}
.sb-e .sb-h1,.sb-e .sb-h2{text-wrap:balance}
.sb-e p{text-wrap:pretty}
.sb-eico{width:34px;height:34px;flex:none;overflow:visible}
.sb-eico .l{stroke-width:3}
.sb-esr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.sb-eround{display:inline-flex;align-items:center;gap:10px;min-height:56px;padding:6px 20px 6px 14px;border-radius:var(--rb);border:2.5px solid var(--line);background:var(--paper);color:var(--line)!important;font-weight:700!important;transition:transform .15s}
.sb-eround:active{transform:scale(.95)}

/* Picture menu */
.sb-ebar{padding:16px 0 0}
.sb-ebar .sb-wrap{display:flex;align-items:center;gap:14px 26px}
.sb-ebrand{margin-right:auto;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:1.35rem;line-height:1.15;text-decoration:none}
.sb-ebar-n{display:flex;gap:6px}
.sb-ebar-n a{position:relative;display:flex;align-items:center;gap:9px;min-height:52px;padding:6px 14px;text-decoration:none;font-weight:700;border-radius:var(--rb)}
.sb-ebar-n a:hover{background:color-mix(in srgb,var(--ink) 8%,transparent)}
.sb-estar{position:absolute;left:32px;top:-4px;width:25px;height:25px;overflow:visible}
.sb-esound{width:56px;height:56px;flex:none;display:grid;place-items:center;border-radius:50%;border:2.5px solid var(--line);background:var(--paper)}
.sb-esound[aria-pressed="true"] .m,.sb-esound[aria-pressed="false"] .w{display:none}
.sb-esound[aria-pressed="false"] path:first-child{fill:#d9d4cf}
@container (max-width:860px){.sb-ebar .sb-wrap{flex-wrap:wrap}.sb-ebar-n{order:3;width:100%;justify-content:space-between}.sb-ebar-n a{flex:1;flex-direction:column;gap:3px;padding:6px 2px;font-size:.86rem}.sb-estar{left:calc(50% + 6px)}}

/* Coloring page */
.sb-ecolor{padding:clamp(26px,4cqi,56px) 0 var(--pad)}
.sb-ecolor .sb-wrap{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);grid-template-rows:auto 1fr;gap:clamp(18px,2.6cqi,34px) clamp(28px,4.6cqi,72px)}
.sb-ecolor .sb-h1{font-size:clamp(2.7rem,1.2rem + 5cqi,5.4rem);line-height:.98}
.sb-ecolor-t{align-self:end}
.sb-epaper{grid-column:2;grid-row:1/3;align-self:center;background:var(--paper);border:3px solid var(--line);border-radius:22px;overflow:hidden;box-shadow:10px 12px 0 color-mix(in srgb,var(--ink) 13%,transparent)}
.sb-epic{display:block;width:100%;aspect-ratio:4/3;fill:#fff;stroke:var(--line);stroke-width:6;stroke-linejoin:round;stroke-linecap:round;touch-action:manipulation}
.sb-earea{cursor:pointer;outline:none}
.sb-earea:focus-visible{outline:none;stroke:#1668d6;stroke-width:12}
.sb-eline{fill:none;pointer-events:none}
.sb-etip{margin:0 0 16px;font-weight:700}
.sb-epaints{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;max-width:380px}
.sb-epaints button{aspect-ratio:1;padding:0;border-radius:46% 54% 52% 48%/54% 46% 54% 46%;border:3px solid var(--line);background:var(--c);transition:transform .18s cubic-bezier(.3,1.5,.6,1)}
.sb-epaints button:nth-child(3n){border-radius:54% 46% 47% 53%/46% 54% 46% 54%}
.sb-epaints button[aria-pressed="true"]{transform:scale(1.14);box-shadow:0 0 0 4px var(--bg),0 0 0 8px var(--ink)}
.sb-epick{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:28px}
.sb-ethumbs{display:flex;gap:8px}
.sb-ethumbs button{width:76px;padding:0;border-radius:10px;overflow:hidden;border:3px solid color-mix(in srgb,var(--ink) 35%,transparent);background:var(--paper)}
.sb-ethumbs button[aria-pressed="true"]{border-color:var(--ink);box-shadow:0 0 0 3px var(--accent)}
.sb-ethumbs svg{display:block;width:100%;fill:#fff;stroke:var(--line);stroke-width:11;stroke-linejoin:round}
@container (max-width:860px){.sb-ecolor .sb-wrap{grid-template-columns:minmax(0,1fr);grid-template-rows:none}.sb-epaper{grid-column:1;grid-row:auto}.sb-epaints{max-width:520px;gap:clamp(8px,2.4cqi,18px)}.sb-ecolor .sb-lead{font-size:1.05rem;margin-top:12px}}

/* Find the pairs */
.sb-epairs{padding:var(--pad) 0;background:var(--accent);color:var(--accent-ink)}
.sb-epairs .sb-wrap{position:relative}
.sb-eh{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:6px 30px;margin-bottom:clamp(24px,3.4cqi,42px)}
.sb-eh p{margin:0;font-size:1.12rem;grid-row:2;max-width:52ch}
.sb-esize{grid-row:1/3;grid-column:2;display:flex;gap:10px}
.sb-esize button{width:72px;height:72px;padding:0 13px;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;align-content:center;border-radius:16px;border:3px solid var(--line);background:var(--paper)}
.sb-esize button:nth-child(2){grid-template-columns:repeat(4,1fr)}.sb-esize button:nth-child(3){grid-template-columns:repeat(4,1fr)}
.sb-esize i{aspect-ratio:3/4;border-radius:2px;background:#b8b0a8}
.sb-esize [aria-pressed="true"] i{background:var(--line)}
.sb-esize [aria-pressed="true"]{box-shadow:0 0 0 4px var(--accent),0 0 0 8px var(--accent-ink)}
.sb-eboard{display:grid;gap:clamp(10px,1.7cqi,22px);grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));max-width:calc(var(--cols,3)*272px);margin:0 auto}
.sb-eboard[data-n="8"]{--cols:4}.sb-eboard[data-n="12"]{--cols:6}
.sb-ecard{aspect-ratio:1;padding:0;border:0;background:none;perspective:900px}
.sb-ecard[hidden]{display:none}
.sb-ecard-in{position:relative;display:block;width:100%;height:100%;transform-style:preserve-3d;transition:transform .42s cubic-bezier(.3,1.25,.5,1)}
.sb-ecard:is(.up,.got) .sb-ecard-in{transform:rotateY(180deg)}
.sb-ecard:active .sb-ecard-in{scale:.96}
.sb-ecard-b,.sb-ecard-f{position:absolute;inset:0;border-radius:clamp(14px,2cqi,26px);border:3px solid var(--line);backface-visibility:hidden;-webkit-backface-visibility:hidden}
.sb-ecard-b{background:#e4574b radial-gradient(circle,#fffefa 0 17%,#0000 18%) 0 0/25% 25%;box-shadow:inset 0 0 0 clamp(6px,.9cqi,12px) #fffefa}
.sb-ecard-f{transform:rotateY(180deg);background:var(--paper);display:grid;place-items:center}
.sb-ecard-f svg{width:78%;overflow:visible}
.sb-ecard.got .sb-ecard-f{background:#ffe58a}
.sb-edone{display:flex;align-items:center;justify-content:center;gap:18px;margin-top:28px}
.sb-edone>svg path{fill:var(--paper)}
.sb-edone>svg{width:74px;height:74px;overflow:visible;animation:sbepop .6s cubic-bezier(.3,1.6,.5,1)}
@keyframes sbepop{from{transform:scale(0) rotate(-90deg)}}
@container (max-width:700px){.sb-eh{grid-template-columns:minmax(0,1fr)}.sb-eh p,.sb-esize{grid-row:auto;grid-column:1}.sb-esize{margin-top:14px}.sb-eboard,.sb-eboard[data-n="12"]{--cols:3}.sb-eboard[data-n="8"]{--cols:2;max-width:330px}.sb-eboard[data-n="6"]{--cols:2;max-width:330px}}

/* Count the apples */
.sb-ecount{padding:var(--pad) 0}
.sb-ecount .sb-wrap{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);grid-template-rows:auto 1fr;gap:20px clamp(28px,4.6cqi,72px)}
.sb-etree{grid-column:1;grid-row:1/3;position:relative;aspect-ratio:800/640;background:#d6eefc;border:3px solid var(--line);border-radius:22px;overflow:hidden}
.sb-etree-bg{position:absolute;inset:0;width:100%;height:100%}
.sb-ebasket{position:absolute;left:29%;bottom:3%;width:44%}
.sb-eapple{position:absolute;z-index:1;width:12.5%;aspect-ratio:1;margin:-3% 0 0 -3%;padding:0;border:0;background:none;transition:transform .6s cubic-bezier(.45,.05,.7,1)}
.sb-eapple::before{content:"";position:absolute;inset:-12%}
.sb-eapple.in{margin:0;width:10%}
.sb-eapple svg{display:block;width:100%;overflow:visible}
.sb-eapple .l{stroke-width:2.4}
.sb-eapple b{position:absolute;inset:16% 0 0;display:grid;place-items:center;color:#fff;font:800 clamp(1rem,2.6cqi,2rem)/1 var(--fh),sans-serif}
.sb-ecount-t p{margin:14px 0 0;font-size:1.12rem;color:var(--muted)}
.sb-elevel{display:flex;gap:10px;margin-top:20px}
.sb-elevel button{min-height:56px;padding:0 20px;white-space:nowrap;border-radius:var(--rb);border:2.5px solid var(--line);background:var(--paper);color:var(--line)!important;font-weight:800!important;font-size:1.1rem!important}
.sb-elevel [aria-pressed="true"]{box-shadow:0 0 0 4px var(--bg),0 0 0 8px var(--ink)}
.sb-equiz{min-height:200px}
.sb-equiz-q{margin:0 0 16px;font-family:var(--fh),sans-serif;font-weight:var(--hw);font-size:clamp(1.5rem,1.1rem + 1.2cqi,2.1rem);line-height:1.15}
.sb-enums{display:flex;gap:12px}
.sb-enums button{flex:1;max-width:116px;aspect-ratio:1;padding:0;border-radius:20px;border:3px solid var(--line);background:var(--paper);color:var(--line)!important;font:800 clamp(2.2rem,5cqi,3.6rem)/1 var(--fh),sans-serif!important}
.sb-enums .no{opacity:.35}
.sb-enums .yes{background:#ffd23f}
.sb-equiz .sb-eround{margin-top:20px}
@container (max-width:860px){.sb-ecount .sb-wrap{grid-template-columns:minmax(0,1fr);grid-template-rows:none}.sb-etree{grid-row:auto}.sb-etree{order:1}.sb-equiz{order:2}}

/* Note for parents */
.sb-enote{padding:0 0 var(--pad)}
.sb-enote .sb-wrap{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,4fr);gap:clamp(30px,4.6cqi,72px);align-items:start}
.sb-eletter{background:var(--paper);color:var(--line);border:3px solid var(--line);border-radius:6px 6px 60px 6px;padding:clamp(26px,4cqi,60px)}
.sb-eletter p{max-width:58ch;margin:16px 0 0;font-size:1.1rem}
.sb-eletter .sb-esign{font-family:var(--fh),sans-serif;font-size:1.5rem;margin-top:22px}
.sb-eletter .sb-email{font-size:1rem}
.sb-eaway ul{list-style:none;margin:14px 0 34px;padding:0}
.sb-eaway li{padding:14px 0;border-top:2px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.sb-eaway li strong{display:block}
.sb-ewords{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}
.sb-ewords button{min-height:46px;padding:0 16px;border-radius:var(--rb);border:2.5px solid var(--line);background:var(--paper);color:var(--line)!important;font-weight:700!important}
@container (max-width:860px){.sb-enote .sb-wrap{grid-template-columns:minmax(0,1fr)}}
.sb-efoot{padding:26px 0 38px;border-top:2px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.sb-efoot .sb-wrap{display:flex;flex-wrap:wrap;gap:6px 24px;justify-content:space-between}
.sb-efoot p{margin:0}
.sb-efoot-b{font-weight:700}
@media (prefers-reduced-motion:reduce){.sb-ecard-in,.sb-eapple,.sb-epaints button,.sb-eround{transition:none}.sb-edone>svg path{fill:var(--paper)}
.sb-edone>svg{animation:none}}
`;

  root.SBST_HOME = { blocks, css };
  if (typeof module !== 'undefined') module.exports = root.SBST_HOME;
})(typeof globalThis !== 'undefined' ? globalThis : this);
