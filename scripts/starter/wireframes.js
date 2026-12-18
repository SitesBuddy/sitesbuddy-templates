/* SitesBuddy Starter Templates, one per style (Robert 2026-12-18): a complete
   page that is not tied to a business. Placeholder text says what goes where,
   photo slots are soft placeholders, and "Make it mine" fills in the rest.
   Never invented reviews, awards or numbers. */
(function (root) {
  'use strict';

  // Sample hero headline per style (as on the style sheet), hero and section picks.
  const STYLES = {
    bento:      { h: 'Fresh cuts, no waiting.',          hero: 'hero-bento',    badge: true,    order: ['svc-bento', 'about-letter', 'proc-cards', 'gal-grid', 'rev-cards', 'faq-cards', 'cta-boxed'], foot: 'footer-columns', w: { 'gal-grid': 'inset', 'faq-cards': 'narrow' } },
    bigtype:    { h: 'Loud ideas. Clean work.',          hero: 'hero-bigtype',  ghost: 'Why us', order: ['marquee', 'svc-numbered', 'about-band', 'gal-strip', 'faq-split', 'cta-giant'], foot: 'footer-big', w: { 'svc-numbered': 'wide' } },
    softpastel: { h: 'Happy paws start here.',           hero: 'hero-collage',  badge: true,  order: ['svc-cards', 'about-wide', 'proc-cards', 'rev-center', 'faq-accordion', 'contact-cards'], foot: 'footer-center', w: { 'about-wide': 'wide', 'rev-center': 'narrow' } },
    darkphoto:  { h: 'Dinner by candlelight.',           hero: 'hero-fullbleed', order: ['gal-masonry', 'svc-menu', 'about-quote', 'rev-center', 'contact-photo'], foot: 'footer-strip', w: { 'gal-masonry': 'full', 'svc-menu': 'inset' } },
    swiss:      { h: 'Clear plans. Built right.',        hero: 'hero-split',    order: ['trust-strip', 'svc-numbered', 'proc-timeline', 'about-twocol', 'faq-split', 'contact-hours'], foot: 'footer-columns', w: { 'proc-timeline': 'full', 'about-twocol': 'narrow' } },
    luxeserif:  { h: 'Slow mornings, sea views.',        hero: 'hero-sideband', order: ['about-quote', 'svc-altrows', 'gal-duo', 'faq-accordion', 'contact-photo'], foot: 'footer-center', w: { 'about-quote': 'narrow', 'gal-duo': 'wide', 'faq-accordion': 'narrow' } },
    colorblock: { h: 'Coffee that wakes the street.',    hero: 'hero-bigtype',  order: ['svc-bento', 'marquee', 'about-values', 'proc-row', 'rev-cards', 'cta-split'], foot: 'footer-big', w: { 'svc-bento': 'wide', 'rev-cards': 'inset' } },
    retro70:    { h: 'Warm bread since sunrise.',        hero: 'hero-circle',   order: ['svc-menu', 'about-letter', 'gal-strip', 'rev-center', 'faq-accordion', 'contact-cards'], foot: 'footer-center', w: { 'svc-menu': 'inset' } },
    magazine:   { h: 'Stories worth slowing down for.',  hero: 'hero-mosaic',   ghost: 'About',   order: ['about-twocol', 'svc-altrows', 'gal-duo', 'rev-center', 'faq-split', 'contact-hours'], foot: 'footer-columns', w: { 'about-twocol': 'wide', 'gal-duo': 'full', 'rev-center': 'narrow' } },
    calmnature: { h: 'Breathe, then begin.',             hero: 'hero-split',    order: ['svc-checklist', 'about-wide', 'proc-row', 'faq-accordion', 'contact-hours'], foot: 'footer-center', w: { 'svc-checklist': 'narrow', 'about-wide': 'full', 'faq-accordion': 'narrow' } },
    product:    { h: 'Plan your week in minutes.',       hero: 'hero-centered', order: ['trust-strip', 'svc-checklist', 'svc-packages', 'proc-cards', 'about-twocol', 'rev-cards', 'faq-cards', 'cta-boxed'], foot: 'footer-columns', w: { 'svc-packages': 'inset', 'rev-cards': 'wide', 'faq-cards': 'narrow' } },
    energy:     { h: 'Train hard. Feel it.',             hero: 'hero-slides',   ghost: 'Go', order: ['marquee', 'svc-packages', 'gal-auto', 'proc-timeline', 'about-band', 'faq-split', 'cta-giant'], foot: 'footer-big', w: { 'proc-timeline': 'inset' } },
    craft:      { h: 'Clean, fluffy, happy dogs.',       hero: 'hero-collage',  badge: true, order: ['marquee', 'svc-cards', 'gal-masonry', 'about-letter', 'rev-cards', 'contact-cards'], foot: 'footer-center', w: { 'gal-masonry': 'inset', 'about-letter': 'narrow' } },
    gallery:    { h: 'Light, space and people.',         hero: 'hero-mosaic',   order: ['gal-masonry', 'about-quote', 'svc-numbered', 'gal-duo', 'cta-split'], foot: 'footer-strip', w: { 'gal-masonry': 'full', 'gal-duo': 'full', 'svc-numbered': 'narrow' } },
    scandi:     { h: 'Calm care for the whole family.',  hero: 'hero-circle',   order: ['svc-checklist', 'about-values', 'proc-timeline', 'faq-accordion', 'contact-hours'], foot: 'footer-strip', w: { 'about-values': 'inset', 'proc-timeline': 'narrow' } },
    trust:      { h: 'Leaky pipe? We come today.',       hero: 'hero-sideband', order: ['trust-strip', 'svc-cards', 'proc-cards', 'about-band', 'rev-cards', 'faq-split', 'cta-boxed'], foot: 'footer-columns', w: { 'svc-cards': 'wide', 'rev-cards': 'inset' } },
  };

  const PH = 'ph';
  const LEAD = 'One or two short sentences: what you offer, who it is for, and why people pick you.';
  const CTA = { label: 'Book now' };
  const CTA2 = { label: 'See services', href: '#services' };
  const SVC3 = [
    { name: 'Your first service', desc: 'Say what is included and who it suits, in one or two lines.', price: 'From $00' },
    { name: 'Your second service', desc: 'Keep it plain. Visitors scan, so lead with what they get.', price: 'From $00' },
    { name: 'Your third service', desc: 'Add a price or a "from" price, so people can decide faster.', price: 'From $00' },
  ];
  const FAQ = [
    { q: 'A question people ask before they book?', a: 'Answer it in one or two sentences. Real questions from your customers work best.' },
    { q: 'What does it cost?', a: 'Give a price range or say how you quote, so nobody has to call just to ask.' },
    { q: 'Where are you and when are you open?', a: 'Say where to find you, where to park and your opening hours.' },
    { q: 'How do I cancel or change a booking?', a: 'Explain your rules in plain words.' },
  ];
  const STEPS = [
    { when: 'Step 1', name: 'Get in touch', text: 'Say how people reach you: a form, a call or a booking link.' },
    { when: 'Step 2', name: 'We plan it together', text: 'Explain what happens next and how long it takes.' },
    { when: 'Step 3', name: 'The result', text: 'Describe what the customer gets at the end.' },
  ];
  const LINKS = [{ id: 'services', label: 'Services' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }];

  const SECTIONS = {
    'marquee': () => ({ words: ['Your first service', 'Your second service', 'A third service', 'Book today'] }),
    'svc-cards': () => ({ id: 'services', kicker: 'Services', title: 'What you can book', intro: 'Three things you are best at. Each with a photo, a short line and a price.', items: SVC3.map((x) => ({ ...x, photo: PH, alt: 'Photo of this service' })) }),
    'svc-pricelist': () => ({ id: 'services', kicker: 'Services', title: 'What you can book', intro: 'A clear price list. Group it if you offer many things.', groups: [
      { name: 'First group', items: SVC3.map((x) => ({ name: x.name, desc: x.desc, price: '$00' })) },
      { name: 'Second group', items: [{ name: 'Another service', desc: 'One short line about it.', price: '$00' }, { name: 'One more service', desc: 'One short line about it.', price: '$00' }, { name: 'A bigger package', desc: 'Say what makes it worth more.', price: '$00' }] },
    ], foot: 'Add a note about discounts, cards or what is included.' }),
    'svc-packages': () => ({ id: 'services', kicker: 'Plans', title: 'Pick what fits you', intro: 'Two or three clear choices. Mark the one most people pick.', items: [
      { name: 'Basic', price: '$00', per: '/ month', desc: 'For people who want to try it.', points: ['What is included', 'Another thing included', 'One more thing'], cta: 'Choose Basic' },
      { name: 'Popular', price: '$00', per: '/ month', desc: 'The one most people pick.', points: ['Everything in Basic', 'What makes it better', 'Another extra'], cta: 'Choose Popular', main: true },
      { name: 'Full', price: '$00', per: '/ month', desc: 'For people who want it all.', points: ['Everything in Popular', 'The biggest extra', 'Personal help'], cta: 'Choose Full' },
    ], foot: 'Say if there is a trial, a joining fee or a way to cancel.' }),
    'svc-altrows': () => ({ id: 'services', kicker: 'Services', title: 'What you can book', items: [
      { photo: PH, alt: 'Photo of the first service', name: 'Your main service', desc: 'Two or three sentences about it: what happens, how long it takes and who it is for.', price: 'From $00', link: 'Ask about it' },
      { photo: PH, alt: 'Photo of the second service', name: 'Your second service', desc: 'Two or three sentences about it. Real details beat big words.', price: 'From $00', link: 'Ask about it' },
    ] }),
    'about-letter': () => ({ id: 'about', kicker: 'About', title: 'Who is behind it', paras: ['Tell your story in a few sentences: why you started, what you care about and what makes you different.', 'Then say what a visitor can expect when they come to you for the first time.'], sign: 'Your name, owner', photo: PH, alt: 'Photo of the owner or the team' }),
    'about-quote': () => ({ id: 'about', kicker: 'About', quote: 'One sentence that says what you believe in, or why people choose you. Write it the way you would say it out loud.', by: 'Your name, owner' }),
    'about-band': () => ({ id: 'about', title: 'One line that says why you are different.', facts: [{ big: 'Short fact', text: 'Something visitors care about, like opening days or how fast you reply.' }, { big: 'Short fact', text: 'Something true about you, like how long you have been doing this.' }, { big: 'Short fact', text: 'Something that makes it easy, like free parking or no joining fee.' }] }),
    'proc-row': () => ({ id: 'process', kicker: 'How it works', title: 'Three easy steps', steps: STEPS }),
    'proc-timeline': () => ({ id: 'process', kicker: 'How it works', title: 'What happens when you book', intro: 'Short steps so people know what to expect.', steps: STEPS }),
    'gal-grid': () => ({ id: 'gallery', kicker: 'Gallery', title: 'Show your best work', intro: 'Five photos of your place, your work or happy customers.', photos: [1, 2, 3, 4, 5].map((n) => ({ photo: PH, alt: 'Gallery photo ' + n })) }),
    'gal-strip': () => ({ id: 'gallery', kicker: 'Gallery', title: 'Show your best work', photos: ['A short caption', 'A short caption', 'A short caption', 'A short caption'].map((cap, i) => ({ photo: PH, alt: 'Gallery photo ' + (i + 1), cap })) }),
    'rev-single': () => ({ id: 'reviews', kicker: 'What customers say', text: 'Add a short review from a real customer here. One or two honest sentences work best.', by: 'Customer name · what they booked', note: 'Tip: copy a review from your Google profile, with permission.' }),
    'faq-accordion': () => ({ id: 'faq', kicker: 'Questions', title: 'Good to know', items: FAQ }),
    'faq-split': () => ({ id: 'faq', kicker: 'Questions', title: 'Good to know', cta: { label: 'Ask us anything' }, items: FAQ }),
    'contact-hours': () => ({ kicker: 'Contact', title: 'Come and see us', intro: 'One line about where you are and how to get there.', address: 'Street and number, town', phone: '+00 000 000 000', email: 'hello@yourbusiness.com', cta: CTA, hours: [['Monday to Friday', '9:00 – 18:00'], ['Saturday', '9:00 – 13:00'], ['Sunday', 'Closed']] }),
    'contact-band': () => ({ title: 'Ready when you are.', lead: 'One sentence that invites people to book, call or visit.', cta: CTA, cta2: { label: 'Call us' }, address: 'Street and number, town', phone: '+00 000 000 000', hours: 'Mon–Fri 9–18' }),
    'contact-photo': () => ({ kicker: 'Contact', title: 'Come and see us', intro: 'One line about where you are and how to get there.', address: 'Street and number, town', phone: '+00 000 000 000', email: 'hello@yourbusiness.com', hours: [['Monday to Friday', '9:00 – 18:00'], ['Saturday', '9:00 – 13:00']], cta: CTA, photo: PH, alt: 'Photo of your place' }),
    'trust-strip': () => ({ items: ['A short promise', 'Another reason to trust you', 'How fast you reply', 'Where you work'] }),
    'svc-numbered': () => ({ id: 'services', kicker: 'Services', title: 'What you can book', intro: 'A numbered list reads fast. Lead with what people ask for most.', items: [...SVC3, { name: 'Your fourth service', desc: 'Add or remove rows to match what you offer.', price: 'From $00' }] }),
    'svc-bento': () => ({ id: 'services', kicker: 'Services', title: 'What you can book', items: [
      { name: 'Your main service', desc: 'The thing most people come for, with a photo behind it.', price: 'From $00', photo: PH, alt: 'Photo of the main service' },
      { name: 'Your second service', desc: 'One or two lines about it.', price: 'From $00' },
      { name: 'Third service', desc: 'Short and clear.' },
      { name: 'Fourth service', desc: 'Short and clear.' },
    ] }),
    'svc-checklist': () => ({ id: 'services', kicker: 'Services', title: 'What you get', intro: 'Four to six things you do, each with one plain line.', cta: CTA, items: [
      { name: 'Your first service', desc: 'What it is and who it helps.' }, { name: 'Your second service', desc: 'What it is and who it helps.' },
      { name: 'Your third service', desc: 'What it is and who it helps.' }, { name: 'Your fourth service', desc: 'What it is and who it helps.' },
    ] }),
    'svc-menu': () => ({ id: 'services', kicker: 'Menu', title: 'What we make', intro: 'Name, one short line, price. Group it the way people order.', groups: [
      { name: 'First group', items: [{ name: 'Something you make', desc: 'One short line about it.', price: '$0' }, { name: 'Another favourite', desc: 'One short line about it.', price: '$0' }, { name: 'A third thing', price: '$0' }] },
      { name: 'Second group', items: [{ name: 'Something you make', desc: 'One short line about it.', price: '$0' }, { name: 'Another favourite', price: '$0' }, { name: 'A bigger one to share', desc: 'Say how many it serves.', price: '$00' }] },
    ], foot: 'Add a note about allergies, seasons or ordering ahead.' }),
    'about-twocol': () => ({ id: 'about', kicker: 'About', title: 'One sentence that says who you are and why you do this.', paras: ['Tell your story in a few sentences: why you started, what you care about and what makes you different.', 'Then say what a visitor can expect when they come to you for the first time.'], sign: 'Your name, owner' }),
    'about-wide': () => ({ id: 'about', kicker: 'About', title: 'Who is behind it', paras: ['Tell your story in a few sentences: why you started and what you care about.', 'Say what a first visit is like.'], sign: 'Your name, owner', photo: PH, alt: 'Photo of your place or team' }),
    'about-values': () => ({ id: 'about', kicker: 'Why us', title: 'What you can count on', items: [{ name: 'Something you promise', text: 'One line that explains it.' }, { name: 'How you work', text: 'One line that explains it.' }, { name: 'What makes you different', text: 'One line that explains it.' }] }),
    'proc-cards': () => ({ id: 'process', kicker: 'How it works', title: 'Three easy steps', steps: STEPS }),
    'gal-masonry': () => ({ id: 'gallery', kicker: 'Gallery', title: 'Show your best work', intro: 'Six photos: your place, your work, your people.', photos: [1, 2, 3, 4, 5, 6].map((n) => ({ photo: PH, alt: 'Gallery photo ' + n })) }),
    'gal-auto': () => ({ id: 'gallery', kicker: 'Gallery', title: 'Show your best work', photos: [1, 2, 3, 4, 5, 6].map((n) => ({ photo: PH, alt: 'Gallery photo ' + n, cap: 'A short caption' })) }),
    'gal-duo': () => ({ id: 'gallery', kicker: 'Gallery', title: 'Two photos that say it all', photos: [{ photo: PH, alt: 'Large photo', cap: 'A short caption' }, { photo: PH, alt: 'Second photo', cap: 'A short caption' }] }),
    'rev-cards': () => ({ id: 'reviews', kicker: 'What customers say', title: 'Kind words', items: [1, 2, 3].map(() => ({ text: 'Add a short review from a real customer here.', by: 'Customer name · what they booked' })), note: 'Tip: copy reviews from your Google profile, with permission.' }),
    'rev-center': () => ({ id: 'reviews', kicker: 'What customers say', text: 'Add a short review from a real customer here. One or two honest sentences work best.', by: 'Customer name · what they booked', note: 'Tip: copy a review from your Google profile, with permission.' }),
    'faq-cards': () => ({ id: 'faq', kicker: 'Questions', title: 'Good to know', items: FAQ }),
    'cta-boxed': () => ({ title: 'Ready when you are.', lead: 'One sentence that invites people to book, call or visit.', cta: CTA, cta2: { label: 'Call us' }, info: 'Street and number, town · +00 000 000 000 · Mon–Fri 9–18' }),
    'cta-split': () => ({ kicker: 'Contact', title: 'Ready when you are.', lead: 'One sentence that invites people to book, call or visit.', cta: CTA, cta2: { label: 'Call us' }, info: 'Street and number, town · +00 000 000 000', photo: PH, alt: 'Photo of your place' }),
    'cta-giant': () => ({ title: 'Ready when you are.', cta: CTA, cta2: { label: 'Call us' }, info: 'Street and number, town · +00 000 000 000 · Mon–Fri 9–18' }),
    'contact-cards': () => ({ kicker: 'Contact', title: 'Come and see us', phone: '+00 000 000 000', phoneNote: 'When you pick up', email: 'hello@yourbusiness.com', emailNote: 'How fast you reply', address: 'Street and number, town', hours: 'Mon–Fri 9–18 · Sat 9–13', cta: CTA }),
  };

  function hero(block, h, s) {
    const base = { title: h, lead: LEAD, cta: CTA, cta2: CTA2, photo: PH, alt: 'Main photo', ...(s && s.badge ? { badge: { ring: 'your words here · your words here · ', mid: '✦' } } : {}) };
    if (block === 'hero-bento') return { ...base, tiles: [{ name: 'Open today', text: 'Your opening hours or the next free slot.' }, { name: 'Short fact', text: 'Something true that helps people choose you.' }] };
    if (block === 'hero-collage') return { ...base, photos: [PH, PH, PH] };
    if (block === 'hero-mosaic') return { ...base, photos: [PH, PH, PH, PH, PH] };
    if (block === 'hero-slides') return { ...base, photos: [PH, PH, PH] };
    if (block === 'hero-circle') return { ...base, ring: 'your words · go here · your words · go here · ', note: 'A short note, like an offer or what to bring.' };
    if (block === 'hero-sideband') return { ...base, kicker: 'What you do · where you are' };
    if (block === 'hero-centered') return { ...base, kicker: 'What you do, in a few words' };
    return base;
  }

  function build(deck) {
    return deck.map((style) => {
      const s = STYLES[style.id];
      // Menu links only to sections the page has.
      const has = new Set(s.order.map((b) => SECTIONS[b]().id).filter(Boolean));
      const links = LINKS.filter((l) => has.has(l.id));
      const sections = [
        { block: 'nav', c: { brand: 'Brand', links, cta: CTA } },
        { block: s.hero, c: hero(s.hero, s.h, s) },
        ...s.order.map((b) => ({ block: b, w: s.w && s.w[b], c: { ...SECTIONS[b](), ...(s.ghost && /^about-(band|quote)$/.test(b) ? { ghost: s.ghost } : {}) } })),
        { block: s.foot || 'footer', c: { brand: 'Brand', text: 'One line about what you do and where.', links, small: 'Street and number, town · +00 000 000 000', cols: [{ title: 'Visit', lines: ['Street and number', 'Town'] }, { title: 'Contact', lines: ['+00 000 000 000', 'hello@yourbusiness.com'] }] } },
      ];
      return {
        id: 'style-' + style.id, name: style.name, style: style.id, kind: 'style',
        description: style.feel, tags: [...style.fits, 'starter', 'wireframe'], goals: [],
        prompt: 'Starter Template in the "' + style.name + '" style. All text is placeholder text that says what goes where; replace every bit of it with real content for the user\'s business. Replace every placeholder photo (src starts with data:image/svg+xml) by setting data-sbai-image-query with 2 to 5 English search words for that spot.',
        sections,
      };
    });
  }

  // Placeholder photo: a small picture icon; the page CSS paints a soft tint behind it.
  const PH_SVG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><g fill="none" stroke="#000" stroke-opacity=".22" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><rect x="170" y="125" width="60" height="50" rx="6"/><path d="M174 168l17-18 12 11 9-8 14 15"/><circle cx="214" cy="139" r="5"/></g></svg>');
  const PHOTOS = new Proxy({}, { get: () => PH_SVG });

  const api = { STYLES, build, PHOTOS, PH_SVG };
  root.SBST_WIREFRAMES = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
