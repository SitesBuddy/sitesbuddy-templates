#!/usr/bin/env node
/* Builds the Wireframes and example pages (were Starter Templates): starter/<id>/index.html + prompt.md and starter.json.
   Run from the repo root:  node scripts/starter/build.js
   Then make previews (see README in this folder) and run scripts/check_templates.py.
   looks.js is a copy of the extension's js/starter-looks.js: keep them in sync. */
const fs = require('fs');
const path = require('path');
const here = __dirname;
const { SBAI_STYLE_DECK } = require('./style-deck.js');
globalThis.SBAI_STYLE_DECK = SBAI_STYLE_DECK;
require('./looks.js');
const SBST = require('./blocks.js');
const W = require('./wireframes.js');
const V = require('./variety.js');
const T = [...W.build(SBAI_STYLE_DECK), ...[...require('./templates.js'), ...require('./templates2.js'), ...require('./templates3.js'), ...require('./templates4.js'), ...require('./templates5.js'), ...require('./templates6.js'), ...require('./templates7.js'), ...require('./templates8.js'), ...require('./templates9.js'), ...require('./templates10.js'), ...require('./templates11.js'), ...require('./templates12.js')].map(V.apply).map(addFaq)];

/* FAQ on every example page (faqs.js): an existing FAQ block keeps its layout and gets
   the new questions; a page without one gets the named block before its contact section. */
function addFaq(t) {
  const f = require('./faqs.js')[t.id];
  if (!f) return t;
  const isFaq = (s) => s && /(^|-)faq/.test(s.block);
  const has = t.sections.some(isFaq);
  const merge = (c) => ({ ...c, ...(f.kicker ? { kicker: f.kicker } : {}), ...(f.title ? { title: f.title } : {}), items: f.items });
  if (has) return { ...t, sections: t.sections.map((s) => (isFaq(s) ? { ...s, c: merge(s.c) } : s)) };
  if (!f.block) throw new Error('FAQ: ' + t.id + ' has no FAQ block, name one in faqs.js');
  const { block, items, ...rest } = f;
  const sec = { block, c: { id: 'faq', ...rest, items } };
  const at = t.sections.findIndex((s) => /^(contact|cta-|k-join)/.test(s.block));
  const i = at >= 0 ? at : t.sections.findIndex((s) => /footer/.test(s.block));
  const sections = [...t.sections];
  sections.splice(i, 0, sec);
  return { ...t, sections };
}

// Learning at home pages sit next to the other school pages in the Library.
T.splice(T.findIndex((t) => t.id === 'class-page'), 0, ...require('./templates13.js').map(V.apply).map(addFaq));

const photos = {};
for (const f of fs.readdirSync(path.join(here, 'photos'))) {
  if (f.endsWith('.webp')) photos[f.slice(0, -5)] = 'data:image/webp;base64,' + fs.readFileSync(path.join(here, 'photos', f)).toString('base64');
}

const index = [];
for (const t of T) {
  const style = SBAI_STYLE_DECK.find((s) => s.id === t.style);
  // Let long emails in text break before the @ on phones instead of mid-word.
  const html = SBST.renderDocument(t, { style, palette: sbaiPalettes(style)[t.wire ? 0 : (t.p || 0) + 1], fonts: style.fonts[t.f || 0] }, t.kind === 'style' ? W.PHOTOS : photos)
    .replace(/(>[^<]*?[\w.+-])@([\w-]+\.[\w.]+)(?=[^<]*<)/g, '$1<wbr>@$2');
  const dir = path.join('starter', t.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  fs.writeFileSync(path.join(dir, 'prompt.md'), `# ${t.name}\n\n${t.kind === 'style' ? '' : `Example page for a ${t.niche.toLowerCase()}. `}${t.prompt || ''}\nThe page is a SitesBuddy template: its design runs on the CSS variables in the style attribute of <main class="sb-page">. Keep that element, its data-sb-* attributes and the variables as they are unless the user asks for a different look. Write plain, warm, specific copy. Never invent reviews, awards or numbers.\n`);
  const version = require('crypto').createHash('sha1').update(html).digest('hex').slice(0, 10);
  index.push({
    id: t.id, name: t.name, category: t.kind === 'style' ? 'Wireframes' : t.category, starter: true, ...(t.kind ? { kind: t.kind } : {}), ...(t.layout ? { layout: true, fits: t.fits || [] } : {}), style: t.style,
    description: t.description || `${t.niche}. Change the look, colors and fonts in one click.`,
    version,
    tags: t.tags || [], goals: t.goals || [],
    thumbnail: `starter/${t.id}/preview.webp`, html: `starter/${t.id}/index.html`, prompt: `starter/${t.id}/prompt.md`,
  });
  console.log(t.id, Math.round(html.length / 1024) + ' KB');
}
fs.writeFileSync('starter.json', JSON.stringify(index, null, 2) + '\n');
console.log('starter.json:', index.length, 'templates');
