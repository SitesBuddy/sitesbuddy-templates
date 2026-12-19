// ── Logo tools ───────────────────────────────────────────────────────────
// Finds the business logo spot in a built page (header, mobile menu, footer)
// and puts the user's own logo there. Shared by the side panel (chat: "here is
// my logo") and the editor (click the logo, "Replace with image").
// The logo is stored inside the page as a small data URL: SitesBuddy hosts
// no images. Transparency is kept (WebP with alpha, or a small SVG as is).

const SBAI_LOGO_CLASS_RE = /^(sb-|nav-|navbar-|site-|header-|footer-|brand-)?(brand|logo)(-link|-text|-name|-mark|-wrap|-wrapper|-area|-title)?$/i;
const SBAI_LOGO_HEIGHT = { header: 40, menu: 36, footer: 32, top: 48 };

function sbaiLogoClassMatch(el) {
  if (!el || el.nodeType !== 1) return false;
  if (el.getAttribute('data-sb-role') === 'brand' || el.hasAttribute('data-sbai-logo')) return true;
  const tokens = String(el.getAttribute('class') || '').split(/\s+/).filter(Boolean);
  if (tokens.some((t) => SBAI_LOGO_CLASS_RE.test(t))) return true;
  return /^(site-)?logo$/i.test(el.id || '');
}

function sbaiLogoArea(el) {
  // The spot SitesBuddy added at the top of a page that has no header.
  if (el.closest('[data-sbai-logo-top]')) return 'top';
  if (el.closest('footer, [class~="footer"], [class*="site-footer"]')) return 'footer';
  if (el.closest('[class*="mobile-menu"], [class*="mobile-nav"], [class*="drawer"], [class*="offcanvas"], [id*="mobile-menu"], [id*="mobile-nav"]')) return 'menu';
  if (el.closest('header, nav, [class~="header"], [class*="site-header"], [class*="navbar"], [class~="nav"], [role="banner"]')) return 'header';
  return '';
}

function sbaiLogoTextOk(el) {
  const text = String(el.textContent || '').replace(/\s+/g, ' ').trim();
  return text.length <= 70;
}

const SBAI_FOOTER_SEL = 'footer, [class~="footer"], [class*="site-footer"]';
const SBAI_HEADER_SEL = 'header, nav, [class*="navbar"], [role="banner"]';

// The page's header (or top menu), never a menu inside the footer.
function sbaiPageHeader(doc) {
  return [...(doc?.body?.querySelectorAll(SBAI_HEADER_SEL) || [])].find((el) => !el.closest(SBAI_FOOTER_SEL)) || null;
}

// A page with no header at all (link-in-bio, one-screen pages): the logo can
// still go at the top, in a spot SitesBuddy adds there.
function sbaiCanAddTopLogo(doc) {
  if (!doc?.body || sbaiPageHeader(doc)) return false;
  return !sbaiFindLogoTargets(doc).some((el) => sbaiLogoArea(el) !== 'footer');
}

// A header with nothing to put the logo on (only a menu and a button): the
// logo can still go at its start, in a spot SitesBuddy adds there.
function sbaiCanAddHeaderLogo(doc) {
  if (!sbaiPageHeader(doc)) return false;
  return !sbaiFindLogoTargets(doc).some((el) => sbaiLogoArea(el) !== 'footer');
}

function sbaiAddHeaderLogoSpot(doc) {
  const existing = doc.querySelector('[data-sbai-logo-header-added]');
  if (existing) return existing;
  const header = sbaiPageHeader(doc);
  // The header's inner row (a container holding the menu), else the header itself.
  const kids = [...header.children];
  const row = kids.length === 1 && kids[0].querySelector('nav, ul, ol, a, button') && !/^(NAV|UL|OL|A|BUTTON)$/.test(kids[0].tagName)
    ? kids[0] : header;
  const link = doc.createElement('a');
  link.setAttribute('href', '#top');
  link.setAttribute('data-sb-role', 'brand');
  link.setAttribute('data-sbai-logo', '');
  link.setAttribute('data-sbai-logo-added', '');
  link.setAttribute('data-sbai-logo-header-added', '');
  row.insertBefore(link, row.firstChild);
  return link;
}

function sbaiAddTopLogoSpot(doc) {
  const existing = doc.querySelector('[data-sbai-logo-top] [data-sbai-logo-added]');
  if (existing) return existing;
  const box = doc.body.querySelector('main, .sb-page') || doc.body;
  const wrap = doc.createElement('div');
  wrap.setAttribute('data-sbai-logo-top', '');
  wrap.setAttribute('style', 'display:flex;justify-content:center;padding:20px 16px 0');
  const link = doc.createElement('a');
  link.setAttribute('href', '#top');
  link.setAttribute('data-sb-role', 'brand');
  link.setAttribute('data-sbai-logo', '');
  link.setAttribute('data-sbai-logo-added', '');
  wrap.appendChild(link);
  box.insertBefore(wrap, box.firstChild);
  return link;
}

// Take the logo out again: names come back, the added top spot goes away.
function sbaiRemoveLogo(doc) {
  if (!doc?.body) return 0;
  let count = 0;
  doc.querySelectorAll('[data-sbai-logo-top], [data-sbai-logo-header-added]').forEach((n) => { n.remove(); count++; });
  doc.querySelectorAll('[data-sbai-logo]').forEach((el) => {
    const saved = el.getAttribute('data-sbai-logo-original');
    if (saved != null) el.innerHTML = saved;
    else el.querySelectorAll(':scope > img[data-sbai-logo-img]').forEach((i) => i.remove());
    ['data-sbai-logo', 'data-sbai-logo-original', 'data-sbai-logo-only', 'data-sbai-logo-name', 'aria-label'].forEach((a) => el.removeAttribute(a));
    ['display', 'flex-direction', 'align-items', 'gap'].forEach((prop) => el.style.removeProperty(prop));
    if (!el.getAttribute('style')) el.removeAttribute('style');
    count++;
  });
  doc.querySelectorAll('[data-sbai-logo-hidden]').forEach((el) => {
    const style = el.getAttribute('data-sbai-logo-hidden');
    if (style) el.setAttribute('style', style); else el.removeAttribute('style');
    el.removeAttribute('data-sbai-logo-hidden');
  });
  doc.querySelectorAll('style[data-sbai-logo-style]').forEach((n) => n.remove());
  return count;
}

// All logo spots in the page, outermost element of each, in page order.
function sbaiFindLogoTargets(doc) {
  if (!doc?.body) return [];
  const found = [];
  for (const el of doc.body.querySelectorAll('a, div, span, p, h1, h2, h3, strong, figure, picture, img')) {
    if (!sbaiLogoClassMatch(el)) continue;
    if (!sbaiLogoArea(el) || !sbaiLogoTextOk(el)) continue;
    if (found.some((f) => f.contains(el))) continue;
    if (el.closest('ul, ol') && !el.closest('[class*="mobile"], [class*="drawer"]')) continue;
    found.push(el);
  }
  if (found.some((el) => sbaiLogoArea(el) !== 'footer')) return found;
  // No marked brand in the header: the first short link or name there, before the menu links.
  // A menu inside the footer is not a header: its first link is no logo spot.
  const inFooter = (el) => !!el.closest(SBAI_FOOTER_SEL);
  const header = sbaiPageHeader(doc);
  if (!header) return found;
  for (const el of header.querySelectorAll('a, div, span, strong, h1, h2, p')) {
    if (inFooter(el)) continue;
    if (el.closest('ul, ol, button')) continue;
    // A menu inside the header whose links are not in a list: they are all menu links.
    const menu = el.closest('nav');
    if (menu && menu !== header && header.contains(menu) && !menu.querySelector('ul, ol')) continue;
    if (el.querySelector('a, ul, ol, button, nav')) continue;
    const text = String(el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text || text.length > 40) continue;
    if (el.tagName === 'A' && !/^(#|\/|$)/.test(el.getAttribute('href') || '')) continue;
    if (/btn|button|cta/i.test(el.getAttribute('class') || '')) continue;
    return [el, ...found];
  }
  return found;
}

// The logo element an editor click landed on, if any.
function sbaiLogoTargetFor(el) {
  if (!el?.ownerDocument) return null;
  const targets = sbaiFindLogoTargets(el.ownerDocument);
  return targets.find((t) => t === el || t.contains(el)) || null;
}

function sbaiHasTextLogoSpot(doc) {
  const targets = sbaiFindLogoTargets(doc);
  if (targets.some((t) => t.querySelector('img[data-sbai-logo-img]'))) return false;
  return targets.length > 0 || sbaiCanAddTopLogo(doc) || sbaiCanAddHeaderLogo(doc);
}

function sbaiLogoName(el) {
  const own = el.getAttribute('data-sbai-logo-name');
  if (own) return own;
  // The name without a tagline under it (small, sub-lines).
  const clone = el.cloneNode(true);
  clone.querySelectorAll('small, [class*="tagline"], [class*="sub"]').forEach((n) => n.remove());
  const text = String(clone.textContent || '').replace(/\s+/g, ' ').trim();
  return text.replace(/^[^\p{L}\p{N}]+/u, '').slice(0, 60) || 'Logo';
}

// A small icon next to the name (emoji span, svg, icon font, old picture).
function sbaiIsLogoIcon(node) {
  if (!node || node.nodeType !== 1) return false;
  const tag = node.tagName.toLowerCase();
  if (tag === 'svg' || tag === 'img' || tag === 'picture') return true;
  if (tag === 'i' && /\b(fa|fas|far|fab|bi|icon|material)/i.test(node.getAttribute('class') || '')) return true;
  const text = String(node.textContent || '').trim();
  // An empty i / span / b drawn by CSS (a colored square or dot).
  if (!text && !node.querySelector('*') && /^(i|span|b|em)$/.test(tag)) return true;
  if (!node.querySelector('*') && text && text.length <= 3 && !/[\p{L}\p{N}]/u.test(text)) return true;
  return /\b(icon|mark|emblem|symbol)\b/i.test(node.getAttribute('class') || '') && !/[\p{L}]{3,}/u.test(text);
}

function sbaiEnsureLogoStyle(doc) {
  // Decorations drawn with ::before/::after on the brand (a dot, a square)
  // make no sense next to a real logo.
  const css = '[data-sbai-logo-only]::before,[data-sbai-logo-only]::after,'
    + ':has(> img[data-sbai-logo-img])::before,:has(> img[data-sbai-logo-img])::after'
    + '{content:none!important;display:none!important}';
  let style = doc.querySelector('style[data-sbai-logo-style]');
  if (!style) {
    style = doc.createElement('style');
    style.setAttribute('data-sbai-logo-style', '');
    (doc.head || doc.documentElement).appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

// Put the logo into every logo spot. keepName keeps the business name next to it.
// The logo and the name are two separate elements inside the brand link:
//   <a class="brand"><img data-sbai-logo-img> <sbai-name>Mara <span>Ellis</span></sbai-name></a>
// so each can be selected, edited, replaced or deleted on its own in the
// editor. <sbai-name> is a tag no template styles, so the name looks exactly
// as before (a plain <span> would pick up rules like ".brand span").
function sbaiApplyLogo(doc, src, options = {}) {
  if (sbaiCanAddTopLogo(doc)) sbaiAddTopLogoSpot(doc);
  else if (sbaiCanAddHeaderLogo(doc)) sbaiAddHeaderLogoSpot(doc);
  const targets = sbaiFindLogoTargets(doc);
  for (const el of targets) {
    const area = sbaiLogoArea(el) || 'header';
    const height = SBAI_LOGO_HEIGHT[area] || 40;
    // The added top spot shows the logo only: the name is in the big heading below it.
    const added = el.hasAttribute('data-sbai-logo-added');
    if (el.tagName === 'IMG') {
      el.setAttribute('src', src);
      el.removeAttribute('srcset');
      continue;
    }
    sbaiUndoOldLogoMarkup(el);
    let img = [...el.children].find((c) => c.hasAttribute('data-sbai-logo-img'));
    let nameEl = [...el.children].find((c) => c.tagName === 'SBAI-NAME');
    // Keep the current choice (name shown or hidden) unless told otherwise.
    const keepName = added ? false : options.keepName != null ? options.keepName !== false
      : !(nameEl && nameEl.style.display === 'none');
    const name = added ? sbaiTopLogoName(doc) : sbaiLogoName(nameEl || el);
    el.setAttribute('data-sbai-logo', '');

    if (!img) {
      if (added) {
        img = doc.createElement('img');
        img.setAttribute('data-sbai-logo-img', '');
        el.appendChild(img);
        el.style.display = 'inline-flex';
        el.style.alignItems = 'center';
      }
    }
    if (!img) {
      // A separate badge right before the name (crest, monogram, icon) would
      // sit next to the new logo as a second mark: hide it.
      const prev = el.previousElementSibling;
      if (prev && !prev.hasAttribute('data-sbai-logo-hidden') && (sbaiIsLogoIcon(prev)
        || (/\b(crest|emblem|monogram|badge|mark|logo-icon|brand-icon)\b/i.test(prev.getAttribute('class') || '')
          && String(prev.textContent || '').trim().length <= 4))) {
        prev.setAttribute('data-sbai-logo-hidden', prev.getAttribute('style') || '');
        prev.style.display = 'none';
      }
      el.setAttribute('data-sbai-logo-original', el.innerHTML);
      // An icon inside the name (emoji, svg, CSS dot) is replaced by the logo.
      [...el.childNodes].forEach((n) => { if (sbaiIsLogoIcon(n)) n.remove(); });
      if (!nameEl) {
        nameEl = doc.createElement('sbai-name');
        // A name stacked over a tagline keeps stacking inside its own box.
        let stacked = false;
        try {
          const cs = doc.defaultView?.getComputedStyle(el);
          if (cs && /flex|grid/.test(cs.display)) stacked = cs.display.includes('grid') || /column/.test(cs.flexDirection);
          else if (!cs) stacked = !!el.querySelector(':scope > small, :scope > [class*="tagline"], :scope > [class*="sub"], :scope > br');
        } catch (_) {}
        while (el.firstChild) nameEl.appendChild(el.firstChild);
        if (stacked) { nameEl.setAttribute('data-sbai-stack', ''); nameEl.style.cssText = 'display:flex;flex-direction:column;align-items:flex-start'; }
        if (nameEl.firstChild?.nodeType === 3) nameEl.firstChild.textContent = nameEl.firstChild.textContent.replace(/^[\s\p{Extended_Pictographic}\uFE0F\u200D]+/u, '');
      }
      img = doc.createElement('img');
      img.setAttribute('data-sbai-logo-img', '');
      el.appendChild(img);
      if (String(nameEl.textContent || '').trim()) el.appendChild(nameEl);
      el.style.display = 'inline-flex';
      el.style.flexDirection = 'row';
      el.style.alignItems = 'center';
      el.style.gap = '10px';
    }
    img.setAttribute('src', src);
    img.setAttribute('alt', name);
    img.setAttribute('style', [
      `height:${keepName ? Math.round(height * 0.9) : height}px`, 'width:auto',
      `max-width:${keepName ? 'min(160px, 22vw)' : `min(${area === 'footer' ? 160 : area === 'top' ? 240 : 200}px, ${area === 'top' ? 70 : 45}vw)`}`,
      'object-fit:contain', `object-position:${area === 'top' ? 'center' : 'left'} center`, 'display:block', 'flex:0 0 auto', 'margin:0',
    ].join(';'));
    if (nameEl?.isConnected) nameEl.style.display = keepName ? (nameEl.hasAttribute('data-sbai-stack') ? 'flex' : '') : 'none';
    if (nameEl && !nameEl.getAttribute('style')) nameEl.removeAttribute('style');
    // Decorations drawn by CSS around the name (::before / ::after) go with it.
    if (keepName) el.removeAttribute('data-sbai-logo-only');
    else el.setAttribute('data-sbai-logo-only', '');
    sbaiEnsureLogoStyle(doc);
    if (!keepName) el.setAttribute('aria-label', name); else el.removeAttribute('aria-label');
  }
  return targets.length;
}

// Business name for the alt text of the added top logo.
function sbaiTopLogoName(doc) {
  const brand = [...doc.querySelectorAll('[data-sb-role="brand"]')].find((b) => !b.hasAttribute('data-sbai-logo-added'));
  const text = brand ? sbaiLogoName(brand) : String(doc.querySelector('h1')?.textContent || '').replace(/\s+/g, ' ').trim();
  return (text || 'Logo').slice(0, 60);
}

// Pages changed by the first logo version wrapped the name in a <span>
// (which picked up template styles). Put the original markup back first.
function sbaiUndoOldLogoMarkup(el) {
  if (!el.querySelector(':scope > [data-sbai-logo-text], :scope > img[data-sbai-logo-img]')) return;
  if (el.querySelector(':scope > sbai-name')) return;
  const saved = el.getAttribute('data-sbai-logo-original');
  if (saved == null) return;
  el.innerHTML = saved;
  ['data-sbai-logo-original', 'data-sbai-logo-only', 'data-sbai-logo-name', 'aria-label'].forEach((a) => el.removeAttribute(a));
  ['display', 'align-items', 'gap', 'line-height'].forEach((prop) => el.style.removeProperty(prop));
  if (!el.getAttribute('style')) el.removeAttribute('style');
}

// Logo HTML in, logo HTML out (side panel works on the page as a string).
function sbaiApplyLogoToHtml(html, src, options = {}) {
  const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
  const count = sbaiApplyLogo(doc, src, options);
  const areas = [...new Set(sbaiFindLogoTargets(doc).map((el) => sbaiLogoArea(el) || 'header'))];
  if (!count) return { html, count: 0, areas: [] };
  const doctype = /^\s*<!doctype[^>]*>/i.exec(html)?.[0] || '<!DOCTYPE html>';
  return { html: doctype + '\n' + doc.documentElement.outerHTML, count, areas };
}

function sbaiHtmlHasTextLogoSpot(html) {
  try {
    return sbaiHasTextLogoSpot(new DOMParser().parseFromString(String(html || ''), 'text/html'));
  } catch (_) { return false; }
}

// A logo file → small data URL that keeps transparency.
// A small SVG stays an SVG; anything else becomes WebP (PNG if WebP fails),
// at most 160 px tall and 640 px wide (sharp at 2x, light in the page).
function sbaiPrepareLogo(fileOrDataUrl, decodedImage) {
  return new Promise((resolve) => {
    const fromDataUrl = (dataUrl, type) => {
      if (/svg/i.test(type) && dataUrl.length < 60000) { resolve(dataUrl); return; }
      const encode = (img) => {
        const w = img.naturalWidth || 400;
        const h = img.naturalHeight || 160;
        const scale = Math.min(1, 160 / h, 640 / w);
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * scale));
        c.height = Math.max(1, Math.round(h * scale));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        let out = c.toDataURL('image/webp', 0.9);
        if (!out.startsWith('data:image/webp')) out = c.toDataURL('image/png');
        resolve(out.length < dataUrl.length || !/^data:image\/(png|webp|svg)/i.test(dataUrl) ? out : dataUrl);
      };
      if (decodedImage) { encode(decodedImage); return; }
      const img = new Image();
      img.onload = () => encode(img);
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    if (typeof fileOrDataUrl === 'string') {
      fromDataUrl(fileOrDataUrl, /^data:([^;,]+)/.exec(fileOrDataUrl)?.[1] || '');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => fromDataUrl(String(reader.result || ''), fileOrDataUrl.type || '');
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(fileOrDataUrl);
  });
}

// Chat: does this message say the attached picture is the user's logo?
function sbaiIsLogoMessage(text) {
  const t = String(text || '').toLowerCase();
  if (!/\blogo(s|tip|type)?\b/.test(t)) return false;
  // "make a logo like this" / "design a logo" asks for a new logo, not this one.
  const wantsNew = /\b(like this|similar|inspired|in this style|design|create|generate|draw|make me|make a|make an)\b/.test(t);
  if (wantsNew && !/\b(my|our)\s+logo\b/.test(t)) return false;
  return true;
}
