/* ================================================
   SitesBuddyAI — js/prompts/style-deck.js
   The extension (not the AI) picks the look of every new page build.
   Each style is concrete: palettes, font pairs, type, shapes, layout.
   Picking = niche fit + randomness + never one of the last few used.
   ================================================ */

const SBAI_STYLE_DECK = [
  {
    id: 'bento', name: 'Bento Grid',
    feel: 'Modern product-site look: a grid of rounded tiles in mixed sizes, calm light ground, one punchy accent.',
    palettes: [
      { bg: '#F4F4F1', surface: '#FFFFFF', ink: '#111111', muted: '#5E5E5A', accent: '#FF5A1F', accentInk: '#FFFFFF' },
      { bg: '#EEF1F5', surface: '#FFFFFF', ink: '#0F172A', muted: '#55607A', accent: '#2F6BFF', accentInk: '#FFFFFF' },
      { bg: '#F3F0EA', surface: '#FFFFFF', ink: '#1D1D1B', muted: '#62605A', accent: '#2E7D5B', accentInk: '#FFFFFF' },
    ],
    fonts: [['Inter Tight', 'Inter'], ['Geist', 'Geist'], ['Manrope', 'Manrope']],
    type: 'Headings 600 weight, tight letter-spacing (-0.03em), sentence case. Hero headline clamp(2.6rem, 5.5vw, 4.6rem).',
    shape: 'Tiles with 24-28px radius, no borders, no shadows; tile colour = surface on bg, one tile in the accent. Pill buttons.',
    rhythm: 'Section padding 72-96px.',
    photos: 'Photos fill tiles edge to edge with the same radius.',
    fits: ['tech', 'agency', 'coach', 'cafe', 'salon', 'course', 'studio', 'general'],
  },
  {
    id: 'bigtype', name: 'Big Type',
    feel: 'Confident and loud: giant headline type does the design, black on white with one bright accent.',
    palettes: [
      { bg: '#FFFFFF', surface: '#F2F2F2', ink: '#0A0A0A', muted: '#555555', accent: '#D7FF3A', accentInk: '#0A0A0A' },
      { bg: '#FAFAF7', surface: '#EFEFEA', ink: '#111111', muted: '#575757', accent: '#FF4D8D', accentInk: '#111111' },
      { bg: '#FFFFFF', surface: '#F0F1F5', ink: '#0B0B14', muted: '#565663', accent: '#3A5BFF', accentInk: '#FFFFFF' },
    ],
    fonts: [['Archivo Black', 'Archivo'], ['Unbounded', 'Manrope'], ['Bricolage Grotesque', 'DM Sans']],
    type: 'Hero headline huge: clamp(3.4rem, 10vw, 8.5rem), weight 800, line-height 0.92, letter-spacing -0.04em. Section headings clamp(2.2rem, 5vw, 4rem).',
    shape: 'Sharp corners (0-4px). Thick 2-3px ink rules between sections. Buttons are solid blocks in the accent with ink text.',
    rhythm: 'Section padding 96-128px.',
    photos: 'Wide cropped photo bands, no rounded corners.',
    fits: ['creative', 'agency', 'events', 'gym', 'barber', 'music', 'fashion', 'portfolio'],
  },
  {
    id: 'softpastel', name: 'Soft Modern',
    feel: 'Friendly and fresh: soft pastel colour blocks, chunky rounded type, pill buttons.',
    palettes: [
      { bg: '#FFF9F2', surface: '#E9E3FF', ink: '#1E1B2E', muted: '#5D5870', accent: '#6B4EFF', accentInk: '#FFFFFF', extra: '#CFF3E3' },
      { bg: '#FFFCF5', surface: '#FFE7A8', ink: '#2A2118', muted: '#6B5E4E', accent: '#FF7A59', accentInk: '#FFFFFF', extra: '#D8EEFF' },
      { bg: '#F7FBF8', surface: '#CDEFE0', ink: '#13261E', muted: '#50655B', accent: '#127C5A', accentInk: '#FFFFFF', extra: '#FFE1EC' },
    ],
    fonts: [['Bricolage Grotesque', 'Figtree'], ['Outfit', 'Outfit'], ['Plus Jakarta Sans', 'Plus Jakarta Sans']],
    type: 'Headings 700, rounded friendly feel, sentence case, clamp(2.5rem, 5.5vw, 4.4rem).',
    shape: 'Large radius 24-32px on blocks and photos, pill buttons, no shadows. Sections alternate bg / surface / extra colours.',
    rhythm: 'Section padding 80-104px.',
    photos: 'Rounded photos, some in circles or soft blob shapes.',
    fits: ['kids', 'pets', 'bakery', 'ice cream', 'wellness', 'school', 'party', 'cafe'],
  },
  {
    id: 'darkphoto', name: 'Dark Photo-First',
    feel: 'Moody and premium: near-black page, big full-bleed photos, light type, one warm accent.',
    palettes: [
      { bg: '#0E0E0E', surface: '#1A1A1A', ink: '#F4EFE6', muted: '#A9A29A', accent: '#E0A458', accentInk: '#0E0E0E' },
      { bg: '#0B0F0D', surface: '#16201B', ink: '#EEF2EE', muted: '#9AAAA0', accent: '#B9E36C', accentInk: '#0B0F0D' },
      { bg: '#120D0B', surface: '#221915', ink: '#F7EDE5', muted: '#B7A69A', accent: '#E8553D', accentInk: '#FFFFFF' },
    ],
    fonts: [['Sora', 'Inter'], ['Space Grotesk', 'Inter'], ['Syne', 'Manrope']],
    type: 'Headings 600, light on dark, clamp(2.8rem, 6vw, 5.2rem), letter-spacing -0.02em.',
    shape: 'Radius 6-10px, thin 1px rules in rgba(255,255,255,.12), no shadows. Accent only on buttons and small marks.',
    rhythm: 'Section padding 96-120px.',
    photos: 'Large, full-bleed, warm and atmospheric.',
    fits: ['restaurant', 'bar', 'barber', 'tattoo', 'photographer', 'music', 'gym', 'wine', 'nightlife'],
  },
  {
    id: 'swiss', name: 'Swiss Clean',
    feel: 'Precise and trustworthy: white, strict grid, crisp grotesk type, one strong signal colour.',
    palettes: [
      { bg: '#FFFFFF', surface: '#F5F5F5', ink: '#111111', muted: '#5A5A5A', accent: '#E30613', accentInk: '#FFFFFF' },
      { bg: '#FFFFFF', surface: '#F3F5F8', ink: '#0D1B2A', muted: '#526070', accent: '#0057FF', accentInk: '#FFFFFF' },
      { bg: '#FBFBF9', surface: '#F0F0EC', ink: '#141414', muted: '#5C5C58', accent: '#00875A', accentInk: '#FFFFFF' },
    ],
    fonts: [['Hanken Grotesk', 'Hanken Grotesk'], ['Inter', 'Inter'], ['Schibsted Grotesk', 'Inter']],
    type: 'Headings 600, tight tracking, clamp(2.4rem, 5vw, 4.2rem). Small meta text in tabular numbers.',
    shape: 'Zero radius. 1px ink hairlines define the grid. No shadows. Square buttons.',
    rhythm: 'Section padding 88-112px.',
    photos: 'Rectangular, aligned to grid columns.',
    fits: ['architect', 'clinic', 'dentist', 'law', 'consulting', 'accounting', 'engineering', 'trades'],
  },
  {
    id: 'luxeserif', name: 'Luxe Minimal',
    feel: 'Quiet luxury: lots of space, fine serif display, thin lines, restrained colour.',
    palettes: [
      { bg: '#F8F5EF', surface: '#EFE9DF', ink: '#1F1C18', muted: '#6E665C', accent: '#8C6A43', accentInk: '#FFFFFF' },
      { bg: '#0F2420', surface: '#173530', ink: '#F2EDE3', muted: '#B5BDB4', accent: '#C9A86A', accentInk: '#0F2420' },
      { bg: '#FBFAF8', surface: '#F1EEEA', ink: '#1A1A1A', muted: '#6B6B6B', accent: '#1A1A1A', accentInk: '#FFFFFF' },
    ],
    fonts: [['Cormorant Garamond', 'Jost'], ['Instrument Serif', 'Inter'], ['Playfair Display', 'Lato']],
    type: 'Serif display weight 400-500, large and airy, clamp(2.8rem, 6vw, 5.4rem), line-height 1.05. Body light sans.',
    shape: 'Radius 0-2px, 1px fine lines, no shadows. Buttons as thin outlined rectangles or underlined text links.',
    rhythm: 'Section padding 112-140px.',
    photos: 'Tall portrait crops, soft natural light.',
    fits: ['spa', 'hotel', 'villa', 'jewelry', 'wedding', 'interior', 'real estate', 'beauty', 'winery'],
  },
  {
    id: 'colorblock', name: 'Color Block',
    feel: 'Energetic and graphic: full-width saturated colour bands, big sans type, flat shapes.',
    palettes: [
      { bg: '#FFF7EC', surface: '#1F3FFF', ink: '#111111', muted: '#4F4F4F', accent: '#FF4B2B', accentInk: '#FFFFFF', extra: '#FFD23F' },
      { bg: '#F6F2E8', surface: '#0F5C4C', ink: '#151515', muted: '#55524B', accent: '#F26B3A', accentInk: '#FFFFFF', extra: '#F7C8D0' },
      { bg: '#FFFFFF', surface: '#6A2EE8', ink: '#121212', muted: '#545454', accent: '#00B37E', accentInk: '#FFFFFF', extra: '#FFE45C' },
    ],
    fonts: [['Familjen Grotesk', 'Familjen Grotesk'], ['Archivo', 'Archivo'], ['Epilogue', 'Inter']],
    type: 'Headings 700-800, clamp(2.8rem, 7vw, 5.8rem), tight line-height 0.98. White text on the dark bands.',
    shape: 'Radius 0 or 999px only (square blocks, round buttons). No shadows, no borders; colour does the separation.',
    rhythm: 'Every section is its own colour band (bg, surface, extra, accent in turn). Section padding 96-120px.',
    photos: 'Photos as clean rectangles or circles sitting on the colour bands.',
    fits: ['coffee', 'events', 'nonprofit', 'school', 'fitness', 'festival', 'shop', 'food truck'],
  },
  {
    id: 'retro70', name: 'Warm Retro',
    feel: '70s warmth done tastefully: mustard, rust and olive, soft serif display, arches and curves.',
    palettes: [
      { bg: '#F7EEDC', surface: '#EFD9B4', ink: '#3A2416', muted: '#6E5644', accent: '#C2552B', accentInk: '#FFFFFF', extra: '#6B7A3A' },
      { bg: '#FBF3E6', surface: '#F2CF7E', ink: '#2F2219', muted: '#6A5848', accent: '#8C3B2E', accentInk: '#FFFFFF', extra: '#2F5D50' },
      { bg: '#F4EBDD', surface: '#DDBFA0', ink: '#2B1E17', muted: '#6B5A4B', accent: '#D98E04', accentInk: '#2B1E17', extra: '#7A2E3A' },
    ],
    fonts: [['Fraunces', 'DM Sans'], ['Young Serif', 'Work Sans'], ['Gloock', 'Nunito Sans']],
    type: 'Soft serif display 600, slightly playful, clamp(2.6rem, 6vw, 5rem), line-height 1.02.',
    shape: 'Arch-topped photos (radius 999px 999px 0 0), rounded 18px blocks, wavy or curved section dividers in SVG. No shadows.',
    rhythm: 'Section padding 88-112px.',
    photos: 'Warm, sunny photos in arch or round frames.',
    fits: ['bakery', 'cafe', 'record shop', 'florist', 'vintage', 'camping', 'pizza', 'brewery'],
  },
  {
    id: 'magazine', name: 'Magazine',
    feel: 'Editorial and thoughtful: serif headlines with a clean sans, multi-column text, hairline rules.',
    palettes: [
      { bg: '#FAF8F4', surface: '#F1EDE5', ink: '#1A1917', muted: '#66625A', accent: '#B23A2B', accentInk: '#FFFFFF' },
      { bg: '#FFFFFF', surface: '#F3F3F0', ink: '#111111', muted: '#5F5F5B', accent: '#1F4ED8', accentInk: '#FFFFFF' },
      { bg: '#F6F4EF', surface: '#E8E4DA', ink: '#22201C', muted: '#6A655C', accent: '#2F5D3A', accentInk: '#FFFFFF' },
    ],
    fonts: [['Newsreader', 'Inter'], ['Instrument Serif', 'Hanken Grotesk'], ['DM Serif Display', 'DM Sans']],
    type: 'Serif headings 500, clamp(2.6rem, 6vw, 5rem). Body sans 17-18px. Pull quotes large serif.',
    shape: 'Radius 0-4px, 1px rules, no shadows.',
    rhythm: 'Section padding 96-120px.',
    photos: 'Wide editorial crops with short captions.',
    fits: ['writer', 'consultant', 'bookstore', 'therapist', 'museum', 'blog', 'speaker', 'florist'],
  },
  {
    id: 'calmnature', name: 'Calm Nature',
    feel: 'Soft and grounding: sage and linen tones, gentle rounded sans, organic shapes.',
    palettes: [
      { bg: '#F5F3EC', surface: '#E3E8DC', ink: '#1F2A22', muted: '#5D6A60', accent: '#4F7A5A', accentInk: '#FFFFFF' },
      { bg: '#F7F4F0', surface: '#EADFD3', ink: '#2A221D', muted: '#6B5F55', accent: '#A0674B', accentInk: '#FFFFFF' },
      { bg: '#F2F5F4', surface: '#DCE7E5', ink: '#1A2A2A', muted: '#576968', accent: '#2F6F73', accentInk: '#FFFFFF' },
    ],
    fonts: [['Manrope', 'Manrope'], ['Figtree', 'Figtree'], ['Lora', 'Nunito Sans']],
    type: 'Headings 500-600, relaxed, clamp(2.4rem, 5vw, 4.2rem), line-height 1.08.',
    shape: 'Radius 20-28px, organic blob or pebble masks on photos, no shadows, soft surface bands.',
    rhythm: 'Section padding 96-120px.',
    photos: 'Natural light, plants, hands, calm spaces.',
    fits: ['yoga', 'therapy', 'farm', 'skincare', 'garden', 'massage', 'midwife', 'retreat'],
  },
  {
    id: 'product', name: 'Product Clean',
    feel: 'Crisp startup look: white with light grey sections, neat rounded frames, one bright accent.',
    palettes: [
      { bg: '#FFFFFF', surface: '#F6F7F9', ink: '#0B1220', muted: '#5B6475', accent: '#16A34A', accentInk: '#FFFFFF' },
      { bg: '#FFFFFF', surface: '#F5F5F7', ink: '#111114', muted: '#5D5D66', accent: '#FF6B00', accentInk: '#FFFFFF' },
      { bg: '#FCFCFD', surface: '#F2F4F7', ink: '#101828', muted: '#596579', accent: '#0EA5E9', accentInk: '#FFFFFF' },
    ],
    fonts: [['Geist', 'Geist'], ['Onest', 'Onest'], ['Plus Jakarta Sans', 'Inter']],
    type: 'Headings 600, clamp(2.4rem, 5vw, 4.2rem), letter-spacing -0.03em, centered hero text.',
    shape: 'Radius 14-16px on frames, 1px #E5E7EB borders, at most one very soft shadow on the main frame.',
    rhythm: 'Section padding 88-112px.',
    photos: 'Clean, bright, framed like screenshots.',
    fits: ['app', 'saas', 'course', 'startup', 'online shop', 'newsletter', 'tool'],
  },
  {
    id: 'energy', name: 'Energy',
    feel: 'Strong and sporty: dark charcoal, tall condensed headings, a bold yellow or orange accent, diagonal cuts.',
    palettes: [
      { bg: '#141414', surface: '#1F1F1F', ink: '#F5F5F5', muted: '#A3A3A3', accent: '#FFD400', accentInk: '#141414' },
      { bg: '#0F1115', surface: '#1A1D23', ink: '#F3F4F6', muted: '#9CA3AF', accent: '#FF6A13', accentInk: '#0F1115' },
      { bg: '#FFFFFF', surface: '#F1F1F1', ink: '#111111', muted: '#525252', accent: '#E10600', accentInk: '#FFFFFF' },
    ],
    fonts: [['Anton', 'Inter'], ['Bebas Neue', 'Barlow'], ['Oswald', 'Roboto Flex']],
    type: 'Condensed display in capitals, clamp(3.2rem, 9vw, 7.5rem), line-height 0.92, normal letter-spacing (never spaced out). Body sans.',
    shape: 'Radius 0-4px, diagonal section edges via clip-path, no shadows.',
    rhythm: 'Section padding 88-112px.',
    photos: 'High-contrast action shots.',
    fits: ['gym', 'sports club', 'martial arts', 'car service', 'construction', 'crossfit', 'cycling'],
  },
  {
    id: 'craft', name: 'Craft Shop',
    feel: 'Handmade and cheerful: warm cream, 2px dark outlines, hard offset shadows, rounded friendly type.',
    palettes: [
      { bg: '#FFF6E5', surface: '#FFFFFF', ink: '#1E1A16', muted: '#5E554B', accent: '#FF8A3D', accentInk: '#1E1A16', extra: '#9ED8C8' },
      { bg: '#F2F7FF', surface: '#FFFFFF', ink: '#14182B', muted: '#4F5570', accent: '#FFCB2B', accentInk: '#14182B', extra: '#FF9EC4' },
      { bg: '#F4FBEF', surface: '#FFFFFF', ink: '#18230F', muted: '#56614C', accent: '#7CCB4A', accentInk: '#18230F', extra: '#FFB48A' },
    ],
    fonts: [['Fredoka', 'Nunito'], ['Bricolage Grotesque', 'Nunito Sans'], ['Baloo 2', 'Figtree']],
    type: 'Rounded display 700, clamp(2.5rem, 5.5vw, 4.4rem).',
    shape: '2px ink borders, hard offset shadow 4px 4px 0 ink, radius 16-20px, pill buttons with the same border + shadow.',
    rhythm: 'Section padding 80-104px.',
    photos: 'Outlined photos with the same border and hard shadow.',
    fits: ['pets', 'dog grooming', 'toys', 'crafts', 'kids class', 'candy', 'stationery'],
  },
  {
    id: 'gallery', name: 'Gallery',
    feel: 'Let the work speak: black and white, edge-to-edge images, tiny captions, wide white space.',
    palettes: [
      { bg: '#FFFFFF', surface: '#F4F4F4', ink: '#0A0A0A', muted: '#6A6A6A', accent: '#0A0A0A', accentInk: '#FFFFFF' },
      { bg: '#0A0A0A', surface: '#151515', ink: '#F5F5F5', muted: '#9A9A9A', accent: '#F5F5F5', accentInk: '#0A0A0A' },
      { bg: '#F2F0EC', surface: '#E7E4DE', ink: '#151412', muted: '#6B6862', accent: '#151412', accentInk: '#F2F0EC' },
    ],
    fonts: [['Inter Tight', 'Inter Tight'], ['DM Serif Display', 'Inter'], ['Syne', 'Inter']],
    type: 'Headings medium weight, modest size clamp(2rem, 4vw, 3.4rem): images are the heroes. Captions 14px.',
    shape: 'Zero radius, no borders, no shadows.',
    rhythm: 'Section padding 104-140px.',
    photos: 'Large, uncropped feel, mixed portrait and landscape.',
    fits: ['photographer', 'artist', 'architect', 'fashion', 'designer', 'portfolio', 'interior'],
  },
  {
    id: 'scandi', name: 'Scandi Light',
    feel: 'Light, warm and tidy: oat and stone tones, soft blue-grey accent, balanced rounded shapes.',
    palettes: [
      { bg: '#F6F2EC', surface: '#FFFFFF', ink: '#22262B', muted: '#646B73', accent: '#4A6A8A', accentInk: '#FFFFFF' },
      { bg: '#F4F1EB', surface: '#FFFFFF', ink: '#262320', muted: '#6B655E', accent: '#B5764E', accentInk: '#FFFFFF' },
      { bg: '#F3F5F2', surface: '#FFFFFF', ink: '#1F2622', muted: '#5F6963', accent: '#3E7B6B', accentInk: '#FFFFFF' },
    ],
    fonts: [['Albert Sans', 'Albert Sans'], ['Hanken Grotesk', 'Hanken Grotesk'], ['Red Hat Display', 'Red Hat Text']],
    type: 'Headings 600, clamp(2.4rem, 5vw, 4rem), calm and even.',
    shape: 'Radius 12px, white surfaces on the warm ground, hairline borders, no shadows.',
    rhythm: 'Section padding 88-112px.',
    photos: 'Bright interiors and natural materials.',
    fits: ['furniture', 'dentist', 'family clinic', 'home services', 'real estate', 'kindergarten', 'optician'],
  },
  {
    id: 'trust', name: 'Clear Local',
    feel: 'Straightforward local business: clean white, deep navy, a safety orange call button, phone number always visible.',
    palettes: [
      { bg: '#FFFFFF', surface: '#F1F5F9', ink: '#0F2340', muted: '#51627A', accent: '#F97316', accentInk: '#111827' },
      { bg: '#FFFFFF', surface: '#F0F4F1', ink: '#12291B', muted: '#4F6357', accent: '#F2B705', accentInk: '#12291B' },
      { bg: '#FFFFFF', surface: '#EEF3FA', ink: '#0B1F3A', muted: '#4E607A', accent: '#1D9BF0', accentInk: '#FFFFFF' },
    ],
    fonts: [['Barlow', 'Inter'], ['Archivo', 'Archivo'], ['Work Sans', 'Work Sans']],
    type: 'Headings 700, clamp(2.3rem, 5vw, 4rem), plain and readable.',
    shape: 'Radius 8-10px, solid buttons, 1px borders on panels, no shadows.',
    rhythm: 'Service area + hours band before the footer. Section padding 80-104px.',
    photos: 'Real work photos: hands, vans, finished jobs.',
    fits: ['plumber', 'electrician', 'cleaning', 'moving', 'auto repair', 'roofing', 'locksmith', 'trades', 'handyman'],
  },
];

// How many recent picks are kept out of the next pick.
const SBAI_STYLE_RECENT_KEY = 'sbai_recent_styles_v1';
const SBAI_STYLE_RECENT_COUNT = 4;

function sbaiStyleFitScore(style, text) {
  const t = String(text || '').toLowerCase();
  let score = 0;
  for (const tag of style.fits) {
    if (tag !== 'general' && t.includes(tag)) score += 3;
  }
  return score;
}

// Pure picker (testable): fit first, then random, never a recent one.
function sbaiChooseStyle(promptText, recentIds = [], rand = Math.random, excludeId = '') {
  const recent = new Set([...recentIds.slice(0, SBAI_STYLE_RECENT_COUNT), excludeId].filter(Boolean));
  let pool = SBAI_STYLE_DECK.filter((s) => !recent.has(s.id));
  if (!pool.length) pool = SBAI_STYLE_DECK.filter((s) => s.id !== excludeId);
  // Weight: every style can win; a good niche fit is about 3x as likely.
  const weights = pool.map((s) => 1 + sbaiStyleFitScore(s, promptText) * 0.7);
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rand() * total;
  let style = pool[pool.length - 1];
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) { style = pool[i]; break; }
  }
  const palette = style.palettes[Math.floor(rand() * style.palettes.length) % style.palettes.length];
  const fontPair = style.fonts[Math.floor(rand() * style.fonts.length) % style.fonts.length];
  return { style, palette, fontPair };
}

async function sbaiPickStyle(promptText, { excludeId = '' } = {}) {
  let recent = [];
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const data = await chrome.storage.local.get(SBAI_STYLE_RECENT_KEY);
      recent = Array.isArray(data?.[SBAI_STYLE_RECENT_KEY]) ? data[SBAI_STYLE_RECENT_KEY] : [];
    }
  } catch (_) {}
  const pick = sbaiChooseStyle(promptText, recent, Math.random, excludeId);
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const next = [pick.style.id, ...recent.filter((id) => id !== pick.style.id)].slice(0, 8);
      await chrome.storage.local.set({ [SBAI_STYLE_RECENT_KEY]: next });
    }
  } catch (_) {}
  return pick;
}

function sbaiFormatStyleBlock(pick) {
  if (!pick?.style) return '';
  const { style, palette, fontPair } = pick;
  const colours = Object.entries(palette).map(([k, v]) => `${k} ${v}`).join(', ');
  return `\n\n## Style direction for this build (chosen by SitesBuddy — follow it exactly)
- Style: ${style.name} (data-sb-style="${style.id}" on <main>). ${style.feel}
- Colours (put them in :root as CSS variables and use only these, plus tints of them): ${colours}
- Fonts (Google Fonts): headings "${fontPair[0]}", body "${fontPair[1]}".
- Type: ${style.type}
- Shapes and surfaces: ${style.shape}
- Rhythm: ${style.rhythm}
- Photos: ${style.photos}
- This style overrides any other look, colour, font or spacing hint in these instructions (the user's own explicit wishes still win). Keep it modern and clean.`;
}

if (typeof module !== 'undefined') module.exports = { SBAI_STYLE_DECK, sbaiChooseStyle, sbaiFormatStyleBlock, sbaiStyleFitScore };
