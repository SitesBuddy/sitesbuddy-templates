/* ================================================
   SitesBuddyAI — js/starter-looks.js
   Wireframes (were Starter Templates): switch a template's look, colours and fonts without AI.
   A Starter Template is <main class="sb-page" data-sb-template="..."> whose
   whole design runs on CSS variables in its style attribute. Changing the
   look only rewrites those variables and the Google Fonts link.
   Needs SBAI_STYLE_DECK (js/prompts/style-deck.js) loaded first.
   The templates repo (scripts/starter/looks.js) keeps a copy: keep in sync.
   ================================================ */
(function (root) {
  'use strict';

  // Shape tokens per style (colours + fonts come from the style deck).
  const SBAI_LOOK_SHAPES = {
    bento:      { hw: 600, ls: '-0.03em', tt: 'none', hs: 66, rc: '24px', rb: '999px', ri: '24px', bd: 'none', sh: 'none', pad: 96 },
    bigtype:    { hw: 800, ls: '-0.04em', tt: 'none', hs: 96, rc: '0', rb: '0', ri: '0', bd: 'none', sh: 'none', pad: 104 },
    softpastel: { hw: 700, ls: '-0.02em', tt: 'none', hs: 64, rc: '28px', rb: '999px', ri: '28px', bd: 'none', sh: 'none', pad: 96 },
    darkphoto:  { hw: 600, ls: '-0.02em', tt: 'none', hs: 68, rc: '8px', rb: '8px', ri: '8px', bd: '1px solid color-mix(in srgb, var(--ink) 16%, transparent)', sh: 'none', pad: 104 },
    swiss:      { hw: 600, ls: '-0.03em', tt: 'none', hs: 64, rc: '0', rb: '0', ri: '0', bd: '1px solid color-mix(in srgb, var(--ink) 22%, transparent)', sh: 'none', pad: 96 },
    luxeserif:  { hw: 400, ls: '0', tt: 'none', hs: 80, rc: '2px', rb: '0', ri: '2px', bd: '1px solid color-mix(in srgb, var(--ink) 20%, transparent)', sh: 'none', pad: 128 },
    colorblock: { hw: 800, ls: '-0.03em', tt: 'none', hs: 72, rc: '0', rb: '999px', ri: '0', bd: 'none', sh: 'none', pad: 104 },
    retro70:    { hw: 600, ls: '-0.01em', tt: 'none', hs: 66, rc: '18px', rb: '999px', ri: '999px 999px 0 0', bd: 'none', sh: 'none', pad: 96 },
    magazine:   { hw: 500, ls: '-0.01em', tt: 'none', hs: 70, rc: '0', rb: '2px', ri: '0', bd: '1px solid color-mix(in srgb, var(--ink) 22%, transparent)', sh: 'none', pad: 104 },
    calmnature: { hw: 500, ls: '-0.02em', tt: 'none', hs: 64, rc: '24px', rb: '999px', ri: '48% 52% 44% 56% / 55% 45% 55% 45%', bd: 'none', sh: 'none', pad: 108 },
    product:    { hw: 600, ls: '-0.03em', tt: 'none', hs: 62, rc: '14px', rb: '10px', ri: '14px', bd: '1px solid color-mix(in srgb, var(--ink) 10%, transparent)', sh: '0 8px 24px rgba(16,24,40,.08)', pad: 96 },
    energy:     { hw: 400, ls: '0', tt: 'uppercase', hs: 112, rc: '0', rb: '0', ri: '0', bd: 'none', sh: 'none', pad: 100 },
    craft:      { hw: 700, ls: '-0.01em', tt: 'none', hs: 60, rc: '18px', rb: '999px', ri: '18px', bd: '2px solid var(--ink)', sh: '4px 4px 0 var(--ink)', pad: 96 },
    gallery:    { hw: 500, ls: '-0.02em', tt: 'none', hs: 54, rc: '0', rb: '0', ri: '0', bd: 'none', sh: 'none', pad: 112 },
    scandi:     { hw: 600, ls: '-0.02em', tt: 'none', hs: 58, rc: '12px', rb: '12px', ri: '12px', bd: '1px solid color-mix(in srgb, var(--ink) 9%, transparent)', sh: 'none', pad: 96 },
    trust:      { hw: 700, ls: '-0.02em', tt: 'none', hs: 60, rc: '10px', rb: '10px', ri: '10px', bd: '1px solid color-mix(in srgb, var(--ink) 11%, transparent)', sh: 'none', pad: 88 },
  };

  // Black, white and grey (Robert 2026-12-18, like Elementor wireframe kits):
  // colour set 0 of every style, so a Wireframe opens in greys first and the
  // style's own colour sets follow as 1, 2, 3. Only the look switch uses it;
  // the AI style deck keeps its own palettes.
  const SBAI_GREYS = { name: 'Greys', bg: '#FFFFFF', surface: '#EFEFEF', ink: '#1C1C1C', muted: '#666666', accent: '#2A2A2A', accentInk: '#FFFFFF' };
  // Color Block paints its tiles in the surface colour with light text, so its
  // greys use a dark surface and a light grey accent.
  const SBAI_GREYS_BLOCK = { name: 'Greys', bg: '#FFFFFF', surface: '#2B2B2B', ink: '#1C1C1C', muted: '#666666', accent: '#D6D6D6', accentInk: '#1C1C1C' };
  const sbaiPalettes = (style) => [style && style.id === 'colorblock' ? SBAI_GREYS_BLOCK : SBAI_GREYS, ...((style && style.palettes) || [])];

  const deck = () => (typeof SBAI_STYLE_DECK !== 'undefined' ? SBAI_STYLE_DECK : (root.SBAI_STYLE_DECK || []));

  function lum(hex) {
    const h = String(hex || '').replace('#', '');
    const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6);
    const [r, g, b] = [0, 2, 4].map((i) => { const v = (parseInt(n.slice(i, i + 2), 16) || 0) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  const ratio = (x, y) => { const [a, b] = [lum(x), lum(y)]; return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
  const hex = (n) => n.toString(16).padStart(2, '0');
  const rgb = (c) => { const h = String(c).replace('#', ''); const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h.slice(0, 6); return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) || 0); };
  const mix = (a, b, t) => { const [x, y] = [rgb(a), rgb(b)]; return '#' + x.map((v, i) => hex(Math.round(v + (y[i] - v) * t))).join(''); };
  // Small accent-coloured text (labels, numbers, prices): the accent itself
  // when it reads well on the page ground and on tiles, else the accent mixed
  // toward the text colour until it does (AA, 4.5:1). Never fully grey.
  function readableAccent(p) {
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const c = t ? mix(p.accent, p.ink, t) : p.accent;
      if (ratio(c, p.bg) >= 4.5 && ratio(c, p.surface) >= 4.5) return c;
    }
    return p.ink;
  }

  // Text on an accent fill (buttons, bands): the palette's choice when it
  // reads (4.5:1), else the best of the page colours.
  // RULE (Robert 2026-12-18): every text colour must reach 4.5:1 on its ground.
  function readableOn(fill, options) {
    const ok = options.find((c) => c && ratio(c, fill) >= 4.5);
    return ok || options.reduce((best, c) => (ratio(c, fill) > ratio(best, fill) ? c : best), options[0]);
  }

  // Secondary text: the palette's muted colour, pulled toward the ink until it
  // reads on both the page ground and the surface (4.5:1).
  function readableMuted(p) {
    for (let t = 0; t <= 1.0001; t += 0.05) {
      const c = t ? mix(p.muted, p.ink, t) : p.muted;
      if (ratio(c, p.bg) >= 4.5 && ratio(c, p.surface) >= 4.5) return c;
    }
    return p.ink;
  }

  function sbaiLookVars(style, palette, fonts) {
    const s = SBAI_LOOK_SHAPES[style.id] || SBAI_LOOK_SHAPES.scandi;
    const p = palette;
    const dark = lum(p.bg) < 0.2; // dark page: inverted bands use the surface, not the light ink
    const accentText = readableAccent(p);
    return [
      `--inv-bg:${dark ? p.surface : p.ink}`, `--inv-ink:${dark ? p.ink : p.bg}`,
      `--bg:${p.bg}`, `--surface:${p.surface}`, `--ink:${p.ink}`, `--muted:${readableMuted(p)}`, `--accent:${p.accent}`, `--accent-ink:${readableOn(p.accent, [p.accentInk, p.ink, p.bg, '#ffffff', '#111111'])}`, `--accent-text:${accentText}`, `--surface-tint:${mix(p.surface, p.bg, 0.88)}`,
      `--fh:'${fonts[0]}'`, `--fb:'${fonts[1]}'`, `--hw:${s.hw}`, `--ls:${s.ls}`, `--tt:${s.tt}`, `--hs:${s.hs}px`, `--lh1:${s.hs >= 90 ? 0.92 : 1.04}`,
      `--rc:${s.rc}`, `--rb:${s.rb}`, `--ri:${s.ri}`, `--bd:${s.bd}`, `--sh:${s.sh}`, `--pad:clamp(64px,8cqi,${s.pad}px)`,
      `--bbd:${style.id === 'craft' ? '2px solid var(--ink)' : '0'}`, `--bsh:${style.id === 'craft' ? '4px 4px 0 var(--ink)' : 'none'}`,
    ].join(';');
  }

  function sbaiLookFontsUrl(fonts) {
    const fam = [...new Set(fonts)].map((f) => 'family=' + f.replace(/ /g, '+') + ':wght@300;400;500;600;700;800').join('&');
    return `https://fonts.googleapis.com/css2?${fam}&display=swap`;
  }

  function starterMain(doc) {
    return doc?.querySelector?.('main.sb-page[data-sb-template]') || null;
  }

  function sbaiIsStarterHtml(html) {
    return /<main\b[^>]*\bdata-sb-template=/i.test(String(html || ''));
  }

  // { styleId, p, f } of the page, or null when it is not a Starter Template.
  function sbaiReadLook(doc) {
    const main = starterMain(doc);
    if (!main) return null;
    return {
      styleId: main.getAttribute('data-sb-style') || '',
      p: Math.max(0, parseInt(main.getAttribute('data-sb-palette') || '0', 10) || 0),
      f: Math.max(0, parseInt(main.getAttribute('data-sb-fonts') || '0', 10) || 0),
    };
  }

  // The next look for a chat chip: 'look' moves to another style, 'colours'
  // and 'fonts' step through the choices of the current style (colour set 0 =
  // greys). A new style keeps greys or colours, whichever the page had.
  function sbaiNextLook(cur, what, rand = Math.random) {
    const all = deck();
    const idx = Math.max(0, all.findIndex((s) => s.id === cur?.styleId));
    if (what === 'colours') return { styleId: all[idx].id, p: ((cur?.p || 0) + 1) % sbaiPalettes(all[idx]).length, f: cur?.f || 0 };
    if (what === 'fonts') return { styleId: all[idx].id, p: cur?.p || 0, f: ((cur?.f || 0) + 1) % 3 };
    const others = all.filter((s) => s.id !== all[idx].id);
    const pick = others[Math.floor(rand() * others.length) % others.length];
    return { styleId: pick.id, p: Math.min(cur?.p || 0, sbaiPalettes(pick).length - 1), f: 0 };
  }

  // Apply a look to a document that holds a Starter Template. Returns the
  // style's display name, or '' when nothing changed.
  function sbaiApplyLook(doc, look) {
    const main = starterMain(doc);
    const style = deck().find((s) => s.id === look?.styleId);
    if (!main || !style) return '';
    const pals = sbaiPalettes(style);
    const p = Math.min(pals.length - 1, Math.max(0, look.p | 0));
    const f = Math.min(style.fonts.length - 1, Math.max(0, look.f | 0));
    const fonts = style.fonts[f];
    main.setAttribute('style', sbaiLookVars(style, pals[p], fonts));
    main.setAttribute('data-sb-style', style.id);
    main.setAttribute('data-sb-palette', String(p));
    main.setAttribute('data-sb-fonts', String(f));
    let link = doc.getElementById('sb-fonts');
    if (!link && doc.head) {
      link = doc.createElement('link');
      link.id = 'sb-fonts';
      link.rel = 'stylesheet';
      doc.head.appendChild(link);
    }
    if (link) link.setAttribute('href', sbaiLookFontsUrl(fonts));
    return style.name;
  }

  function sbaiLookLabel(look) {
    const style = deck().find((s) => s.id === look?.styleId);
    if (!style) return '';
    const fonts = style.fonts[look.f | 0] || style.fonts[0];
    return `${style.name} · ${(look.p | 0) ? 'colours ' + (look.p | 0) : 'greys'} · ${fonts[0]}`;
  }

  const api = { SBAI_LOOK_SHAPES, SBAI_GREYS, sbaiPalettes, sbaiLookVars, sbaiLookFontsUrl, sbaiIsStarterHtml, sbaiReadLook, sbaiNextLook, sbaiApplyLook, sbaiLookLabel };
  Object.assign(root, api);
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
