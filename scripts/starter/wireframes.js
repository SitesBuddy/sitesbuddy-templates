/* SitesBuddy Wireframes (were Starter Templates), one per style (Robert 2026-12-18): a complete
   page that is not tied to a business. Placeholder text says what goes where,
   photo slots are soft placeholders, and "Make it mine" fills in the rest.
   Never invented reviews, awards or numbers. */
(function (root) {
  'use strict';

  // Sample hero headline per style (as on the style sheet), hero and section picks.
  const STYLES = {
    bento:      { h: 'Your headline with one *key* word.', hero: 'hero-bento',    badge: true,    order: ['svc-bento', 'about-letter', 'proc-cards', 'gal-grid', 'rev-cards', 'faq-cards', 'cta-boxed'], foot: 'footer-columns', w: { 'gal-grid': 'inset', 'faq-cards': 'narrow' } },
    bigtype:    { h: 'Your headline with one *key* word.', hero: 'hero-bigtype',  ghost: 'Why us', order: ['marquee', 'svc-numbered', 'about-band', 'gal-strip', 'faq-split', 'cta-giant'], foot: 'footer-big', w: { 'svc-numbered': 'wide' } },
    softpastel: { h: 'Your headline with one *key* word.', hero: 'hero-collage',  badge: true,  order: ['svc-cards', 'about-wide', 'proc-cards', 'rev-center', 'faq-accordion', 'contact-cards'], foot: 'footer-center', w: { 'about-wide': 'wide', 'rev-center': 'narrow' } },
    darkphoto:  { h: 'Your headline with one *key* word.', hero: 'hero-fullbleed', order: ['gal-masonry', 'svc-menu', 'about-quote', 'rev-center', 'contact-photo'], foot: 'footer-strip', w: { 'gal-masonry': 'full', 'svc-menu': 'inset' } },
    swiss:      { h: 'Your headline with one *key* word.', hero: 'hero-split',    order: ['trust-strip', 'svc-numbered', 'proc-timeline', 'about-twocol', 'faq-split', 'contact-hours'], foot: 'footer-columns', w: { 'proc-timeline': 'full', 'about-twocol': 'narrow' } },
    luxeserif:  { h: 'Your headline with one *key* word.', hero: 'hero-sideband', order: ['about-quote', 'svc-altrows', 'gal-duo', 'faq-accordion', 'contact-photo'], foot: 'footer-center', w: { 'about-quote': 'narrow', 'gal-duo': 'wide', 'faq-accordion': 'narrow' } },
    colorblock: { h: 'Your headline with one *key* word.', hero: 'hero-bigtype',  order: ['svc-bento', 'marquee', 'about-values', 'proc-row', 'rev-cards', 'cta-split'], foot: 'footer-big', w: { 'svc-bento': 'wide', 'rev-cards': 'inset' } },
    retro70:    { h: 'Your headline with one *key* word.', hero: 'hero-circle',   order: ['svc-menu', 'about-letter', 'gal-strip', 'rev-center', 'faq-accordion', 'contact-cards'], foot: 'footer-center', w: { 'svc-menu': 'inset' } },
    magazine:   { h: 'Your headline with one *key* word.', hero: 'hero-split',    ghost: 'About',   order: ['about-twocol', 'svc-altrows', 'rev-center', 'faq-split', 'contact-hours'], foot: 'footer-columns', w: { 'about-twocol': 'wide', 'faq-split': 'wide' } },
    calmnature: { h: 'Your headline with one *key* word.', hero: 'hero-split',    order: ['svc-checklist', 'about-wide', 'proc-row', 'faq-accordion', 'contact-hours'], foot: 'footer-center', w: { 'svc-checklist': 'narrow', 'about-wide': 'full', 'faq-accordion': 'narrow' } },
    product:    { h: 'Your headline with one *key* word.', hero: 'hero-centered', order: ['trust-strip', 'svc-checklist', 'svc-packages', 'proc-cards', 'about-twocol', 'rev-cards', 'faq-cards', 'cta-boxed'], foot: 'footer-columns', w: { 'svc-packages': 'inset', 'rev-cards': 'wide', 'faq-cards': 'narrow' } },
    energy:     { h: 'Your headline with one *key* word.', hero: 'hero-slides',   ghost: 'Go', order: ['marquee', 'svc-packages', 'gal-auto', 'proc-timeline', 'about-band', 'faq-split', 'cta-giant'], foot: 'footer-big', w: { 'proc-timeline': 'inset' } },
    craft:      { h: 'Your headline with one *key* word.', hero: 'hero-collage',  badge: true, order: ['marquee', 'svc-cards', 'gal-masonry', 'about-letter', 'rev-cards', 'contact-cards'], foot: 'footer-center', w: { 'gal-masonry': 'inset', 'about-letter': 'narrow' } },
    gallery:    { h: 'Your headline with one *key* word.', hero: 'hero-fullbleed', order: ['about-quote', 'gal-duo', 'svc-numbered', 'rev-center', 'faq-split', 'cta-boxed'], foot: 'footer-strip', w: { 'gal-duo': 'full', 'svc-numbered': 'narrow' } },
    scandi:     { h: 'Your headline with one *key* word.', hero: 'hero-circle',   order: ['svc-checklist', 'about-values', 'proc-timeline', 'faq-accordion', 'contact-hours'], foot: 'footer-strip', w: { 'about-values': 'inset', 'proc-timeline': 'narrow' } },
    trust:      { h: 'Your headline with one *key* word.', hero: 'hero-sideband', order: ['trust-strip', 'svc-cards', 'proc-cards', 'about-band', 'rev-cards', 'faq-split', 'cta-boxed'], foot: 'footer-columns', w: { 'svc-cards': 'wide', 'rev-cards': 'inset' } },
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
      { name: 'First group', items: [{ name: 'Something you make', desc: 'One short line about it.', price: '$0' }, { name: 'Another favorite', desc: 'One short line about it.', price: '$0' }, { name: 'A third thing', price: '$0' }] },
      { name: 'Second group', items: [{ name: 'Something you make', desc: 'One short line about it.', price: '$0' }, { name: 'Another favorite', price: '$0' }, { name: 'A bigger one to share', desc: 'Say how many it serves.', price: '$00' }] },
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


  // ── Page-type wireframes (Robert 2026-12-18): built from the section patterns
  // of the newer example pages (class and studio family, event page), with
  // placeholder text. Shown on the Wireframes shelf next to the style ones.
  const KREAL = 'Add a short review from a real customer here. One or two honest sentences work best.';
  const KL = (ids) => ids.map(([id, label]) => ({ id, label }));
  const kvoices = { block: 'k-voices', c: { id: 'reviews', kicker: 'Kind words', title: 'What people *say*', items: [1, 2, 3].map(() => ({ text: KREAL, by: 'Name · what they joined' })), note: 'Tip: copy reviews from your Google profile, with permission.' } };
  const kfaq = (icon) => ({ block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', icon, aside: 'One line that invites people to ask anything else.', cta: { label: 'Ask a question', href: 'mailto:hello@yourbusiness.com' }, items: [
    { q: 'I am a complete beginner. Can I join?', a: 'Say who it is for and how you help someone on their first day.' },
    { q: 'What should I bring or wear?', a: 'List the few things people need, and what you provide.' },
    { q: 'How much does it cost?', a: 'Give the price or a range, and what is included.' },
    { q: 'Where are you and how do I get there?', a: 'Address, parking and the nearest bus or train stop.' },
    { q: 'What if I need to cancel?', a: 'Explain your cancel and refund rules in plain words.' },
  ] } });
  const kjoin = (icon, big) => ({ block: 'k-join', c: { kicker: 'Book', title: 'Your first *visit* starts here.', lead: 'One sentence that makes booking feel easy.', stub: { big, small: 'A short offer line' }, icon, info: [{ k: 'Where', v: 'Street and number, town' }, { k: 'Email', v: 'hello@yourbusiness.com', href: 'mailto:hello@yourbusiness.com' }, { k: 'When', v: 'Your days and times' }], cta: { label: 'Book now' }, phone: '+00 000 000 000' } });
  const kfoot = (links) => ({ block: 'k-footer', c: { brand: 'Brand', text: 'One line about what you do and where.', links, small: 'Street and number, town · +00 000 000 000', word: 'Brand' } });
  const kpasses = (title) => ({ block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title, items: [
    { name: 'Single visit', price: '$00', per: 'per class', lines: ['What is included', 'How to pay'], cta: { label: 'Book one' } },
    { name: 'Pass or course', price: '$00', per: 'how long it lasts', lines: ['The main benefit', 'Another benefit', 'One more'], cta: { label: 'Choose this' }, featured: 'Most popular' },
    { name: 'Gift or group', price: '$00', per: 'per person', lines: ['Who it is for', 'What makes it special'], cta: { label: 'Ask about it' } },
  ], note: 'Say if the first visit is free or if there is a trial.' } });
  const ktimetable = (title) => ({ block: 'k-timetable', c: { id: 'timetable', kicker: 'Timetable', title, intro: 'Days, times and level, so people can find their slot fast.', legend: ['Beginners', 'Everyone', 'Special'], days: [
    { day: 'Mon', classes: [{ time: '18:00', name: 'Class name', level: 1 }, { time: '19:15', name: 'Class name', level: 2 }] },
    { day: 'Wed', classes: [{ time: '18:30', name: 'Class name', level: 2 }] },
    { day: 'Thu', classes: [{ time: '18:00', name: 'Class name', level: 1 }] },
    { day: 'Sat', classes: [{ time: '10:00', name: 'Special session', level: 3 }] },
  ] } });
  const kteacher = (icon) => ({ block: 'k-teacher', c: { id: 'about', kicker: 'About', title: 'Hi, I am *your name*.', paras: ['Two or three sentences: who you are, how you started and why you love teaching this.', 'Then say what a first class with you feels like.'], photo: PH, alt: 'Photo of you teaching', tag: 'Your name', facts: [{ k: 'Teaches', v: 'What you teach' }, { k: 'Group size', v: 'How many people' }], sign: 'Your name' } });
  const kwall = { block: 'k-wall', c: { id: 'gallery', kicker: 'Gallery', title: 'Moments from *class*', photos: [1, 2, 3].map((n) => ({ photo: PH, alt: 'Class photo ' + n, cap: 'A short caption' })) } };

  const LAYOUTS = [
    { id: 'wire-classes', name: 'Classes and courses', style: 'softpastel', description: 'For dance, fitness, music or school classes: class types, a weekly timetable, the teacher, what to bring and passes.', tags: ['classes', 'courses', 'dance', 'fitness', 'lessons', 'school'], sections: (L) => [
      { block: 'k-nav', c: { brand: 'Brand', mark: 'star', links: L, cta: { label: 'Book a class' } } },
      { block: 'k-hero-arch', c: { kicker: 'What you teach, in a few words', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Book a class' }, cta2: { label: 'See the timetable', href: '#timetable' }, chips: ['Who it is for', 'A short promise', 'Another fact'], photo: PH, alt: 'Main photo', seal: { big: 'Free', small: 'first class' }, float: { icon: 'clock', k: 'Next class', v: 'Day and time' } } },
      { block: 'k-ribbons', c: { words: ['Your first class', 'Your second class', 'A third class', 'Book today'], words2: ['A short promise', 'Who it is for', 'Where you are', 'When you meet'] } },
      { block: 'k-styles', c: { id: 'classes', kicker: 'Classes', title: 'Pick your *class*', intro: 'Three or four classes, each with a level and how long it takes.', items: [
        { icon: 'star', name: 'First class type', text: 'What happens and who it suits, in one line.', level: 1, meta: '60 min' },
        { icon: 'heart', name: 'Second class type', text: 'What happens and who it suits, in one line.', level: 2, meta: '45 min' },
        { icon: 'sun', name: 'Third class type', text: 'What happens and who it suits, in one line.', level: 2, meta: '75 min' },
        { icon: 'spark', name: 'Special session', text: 'A workshop, a party or a longer weekend class.', level: 3, meta: '90 min' },
      ] } },
      ktimetable('Find your *slot*'),
      kteacher(),
      { block: 'k-bring', c: { id: 'bring', kicker: 'First class?', title: 'What to *bring*', items: [
        { icon: 'sneaker', name: 'Shoes or clothes', text: 'What to wear so people feel ready.' },
        { icon: 'bottle', name: 'Water', text: 'Say if there are refills.' },
        { icon: 'towel', name: 'Something else', text: 'One more thing people often forget.' },
        { icon: 'heart', name: 'Good mood', text: 'A friendly line that takes the nerves away.' },
      ] } },
      kpasses('Pick your *pass*'),
      kvoices, kfaq('star'), kjoin('ticket', 'Admit one'),
    ], links: [['classes', 'Classes'], ['timetable', 'Timetable'], ['about', 'About'], ['prices', 'Prices'], ['contact', 'Book']] },

    { id: 'wire-workshops', name: 'Workshops', style: 'calmnature', description: 'For hands-on workshops (crafts, cooking, art): what people make, dates, the host, a photo wall and prices.', tags: ['workshop', 'crafts', 'art', 'pottery', 'cooking', 'making'], sections: (L) => [
      { block: 'k-nav', c: { brand: 'Brand', mark: 'hands', links: L, cta: { label: 'Book a workshop' } } },
      { block: 'k-hero-frame', c: { kicker: 'What you teach, in a few words', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Book a workshop' }, cta2: { label: 'What you will make', href: '#make' }, photos: [PH, PH], alt: 'Workshop photo', alt2: 'Second workshop photo', note: 'A short handwritten note', icon: 'hands' } },
      { block: 'k-make', c: { id: 'make', kicker: 'Workshops', title: 'What you will *make*', intro: 'Say what is included and when people can take their work home.', items: [
        { icon: 'cup', name: 'First workshop', text: 'What people make and how it goes.', time: '2 hours', take: 'Take home: what they made', price: '$00' },
        { icon: 'brush', name: 'Second workshop', text: 'What people make and how it goes.', time: '3 hours', take: 'Take home: what they made', price: '$00' },
        { icon: 'heart', name: 'For two or a group', text: 'A date night, a party or a team event.', time: '2.5 hours', take: 'Take home: what they made', price: '$00' },
      ] } },
      ktimetable('Upcoming *dates*'),
      kteacher(),
      kwall,
      kpasses('Pick your *session*'),
      kfaq('hands'), kjoin('hands', 'Make day'),
    ], links: [['make', 'Workshops'], ['timetable', 'Dates'], ['about', 'About'], ['prices', 'Prices'], ['contact', 'Book']] },

    { id: 'wire-studio', name: 'Studio and levels', style: 'energy', description: 'For a studio with levels and a next-class card: a stage hero, levels from beginner up, a weekly timetable, the crew and passes.', tags: ['studio', 'dance', 'music', 'martial arts', 'levels', 'club'], sections: (L) => [
      { block: 'k-nav', c: { brand: 'Brand', mark: 'note', links: L, cta: { label: 'Book a class' } } },
      { block: 'k-hero-stage', c: { kicker: 'What you teach, in a few words', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Book your first class' }, cta2: { label: 'See classes', href: '#timetable' }, photo: PH, alt: 'Main photo', next: { label: 'Beginners class', day: 'Day', time: 'Time · length', place: 'Where you meet' } } },
      { block: 'k-path', c: { id: 'path', kicker: 'Levels', title: 'From first step to *confident*', steps: [
        { icon: 'sneaker', when: 'Level 1', name: 'Basics', text: 'What beginners learn first.' },
        { icon: 'note', when: 'Level 2', name: 'Next step', text: 'What comes once the basics feel easy.' },
        { icon: 'spark', when: 'Level 3', name: 'Advanced', text: 'For people who want more.' },
        { icon: 'moon', when: 'Anytime', name: 'Practice or social', text: 'Where people practice together.' },
      ] } },
      ktimetable('Pick your *slot*'),
      kwall,
      kteacher(),
      kpasses('Get your *pass*'),
      kvoices, kfaq('note'), kjoin('note', 'Step in'),
    ], links: [['path', 'Levels'], ['timetable', 'Timetable'], ['about', 'About'], ['prices', 'Prices'], ['contact', 'Join']] },

    { id: 'wire-event', name: 'Event day', style: 'bigtype', description: 'For a one-day event, open day or workshop day: big date headline, the program hour by hour, who runs it and a ticket button.', tags: ['event', 'open day', 'conference', 'meetup', 'festival', 'tickets'], sections: (L) => [
      { block: 'nav', c: { brand: 'Brand', links: L, cta: { label: 'Get a ticket' } } },
      { block: 'hero-bigtype', c: { title: 'One day. Your *big* promise.', lead: 'Say what happens, who it is for and when, in one or two sentences.', cta: { label: 'Get a ticket · $00' }, cta2: { label: 'See the program', href: '#process' }, photo: PH, alt: 'Event photo' } },
      { block: 'marquee', c: { words: ['Date of the event', 'One day', 'What is included', 'How many seats'] } },
      { block: 'proc-timeline', c: { id: 'process', kicker: 'Program', title: 'How the day runs', steps: [
        { when: '9:30', name: 'Arrive and welcome', text: 'What happens first.' },
        { when: '10:00', name: 'Main part', text: 'The heart of the day.' },
        { when: '13:00', name: 'Lunch', text: 'Say if food is included.' },
        { when: '14:00', name: 'Afternoon', text: 'How the day ends.' },
      ] } },
      { block: 'about-letter', c: { id: 'about', kicker: 'About', title: 'Who runs it', paras: ['Say who is behind the event and why you do it.', 'Then say what people take home at the end of the day.'], sign: 'Your name or team', photo: PH, alt: 'Photo of the team' } },
      { block: 'faq-split', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', cta: { label: 'Ask us' }, items: FAQ } },
      { block: 'contact-band', c: { title: 'Grab a seat before they go.', lead: 'One line about how many seats are left or when booking closes.', cta: { label: 'Get a ticket · $00' }, cta2: { label: 'Email us' }, address: 'Venue, street and town', phone: '+00 000 000 000', hours: 'Date, start and end time' } },
      { block: 'footer', c: { brand: 'Brand', text: 'One line about the event.', links: L, small: 'Venue, street and town · hello@yourbusiness.com' } },
    ], links: [['process', 'Program'], ['about', 'About'], ['faq', 'FAQ'], ['contact', 'Tickets']] },

    // Music and creator wireframes (batch 6, blocks-stage.js).
    { id: 'wire-music', name: 'Band or music artist', style: 'darkphoto', description: 'For bands and artists: a gig-poster hero with the next show, where to listen, releases as record sleeves, tour dates, a video, the members and booking with a press kit.', tags: ['band', 'musician', 'artist', 'tour', 'concert', 'album', 'singer'], sections: (L) => [
      { block: 'm-nav', c: { brand: 'Brand', links: L, cta: { label: 'Get tickets', href: '#tour' } } },
      { block: 'm-hero-poster', c: { kicker: 'New release or news', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Get tickets', href: '#tour' }, cta2: { label: 'Listen now', href: '#music' }, photo: PH, alt: 'Main photo', next: { label: 'Next show', date: 'Day and date', place: 'Venue, town', href: '#tour' } } },
      { block: 'm-listen', c: { title: 'Where people can listen', items: [{ label: 'Platform one' }, { label: 'Platform two' }, { label: 'Platform three' }] } },
      { block: 'm-releases', c: { id: 'music', kicker: 'Music', title: 'Your latest *music*', intro: 'Three or four releases, newest first.', items: [
        { type: 'Album', year: 'Year', name: 'Release name', cover: 'Release', art: 'rings', text: 'One line about it.' },
        { type: 'Single', year: 'Year', name: 'Release name', cover: 'Release', art: 'stripes', text: 'One line about it.' },
        { type: 'EP', year: 'Year', name: 'Release name', cover: 'Release', art: 'sun', text: 'One line about it.' },
      ] } },
      { block: 'm-tour', c: { id: 'tour', kicker: 'Shows', title: 'Come see us *live*', items: [
        { day: '00', month: 'Mon', wd: 'Day', city: 'Town', venue: 'Venue name', status: 'Few left' },
        { day: '00', month: 'Mon', wd: 'Day', city: 'Town', venue: 'Venue name' },
        { day: '00', month: 'Mon', wd: 'Day', city: 'Town', venue: 'Venue name', status: 'Sold out' },
      ], note: 'One line about more dates coming.' } },
      { block: 'm-video', c: { id: 'video', kicker: 'Watch', title: 'Your best *video*', photo: PH, alt: 'Video still', caption: 'Watch on YouTube: video title', href: 'https://www.youtube.com/' } },
      { block: 'm-about', c: { id: 'about', kicker: 'About', title: 'Who you *are*.', paras: ['Two or three sentences: how you started and what your music sounds like.', 'Then one line that makes people want to come to a show.'], photo: PH, alt: 'Band photo', sticker: 'Short note', credits: [{ k: 'Based in', v: 'Town' }, { k: 'Sounds like', v: 'Your genre' }, { k: 'Line-up', v: 'Who plays what' }] } },
      { block: 'm-booking', c: { id: 'booking', kicker: 'Booking', title: 'Book *us*', lead: 'Say what kind of shows you play and how fast you reply.', items: [
        { name: 'Shows', text: 'Clubs, festivals, support slots.' }, { name: 'Private events', text: 'Weddings, parties, launches.' },
        { name: 'Press', text: 'Interviews and live sessions.' }, { name: 'Anything else', text: 'One more thing people ask for.' },
      ], kit: { title: 'Press kit', text: 'Photos, bio, logo and tech rider in one download.', cta: { label: 'Download press kit', href: '#' }, rows: [{ k: 'Booking', v: 'booking@yourband.com' }, { k: 'Press', v: 'press@yourband.com' }] } } },
      { block: 'm-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', items: FAQ } },
      { block: 'm-contact', c: { kicker: 'Say hello', title: 'Your closing *line*.', lead: 'One sentence that invites people to get in touch.', cta: { label: 'Get tickets', href: '#tour' }, cta2: { label: 'Email us' }, info: [{ k: 'Email', v: 'hello@yourband.com' }, { k: 'Based in', v: 'Town' }] } },
      { block: 'm-footer', c: { brand: 'Brand', text: 'One line about your music.', links: L, small: '© Brand · hello@yourband.com', socials: [{ label: 'Instagram' }, { label: 'YouTube' }, { label: 'Spotify' }] } },
    ], links: [['music', 'Music'], ['tour', 'Shows'], ['about', 'About'], ['booking', 'Booking'], ['contact', 'Contact']] },

    { id: 'wire-performer', name: 'Performer for events', style: 'energy', description: 'For DJs, wedding singers and event performers: a record-sleeve hero, the night hour by hour, packages as cassette tapes, sample mixes or songs and a date check.', tags: ['dj', 'wedding singer', 'performer', 'entertainment', 'party', 'events', 'band for hire'], sections: (L) => [
      { block: 'm-nav', c: { brand: 'Brand', links: L, cta: { label: 'Check my date' } } },
      { block: 'm-hero-cover', c: { kicker: 'What you do, in a few words', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Check my date' }, cta2: { label: 'Hear a sample', href: '#mixes' }, photo: PH, alt: 'Main photo', sticker: 'Three short words', playing: { label: 'Now playing', title: 'Your best mix or song', time: '00:00' } } },
      { block: 'm-night', c: { id: 'night', kicker: 'The night', title: 'Planned from the first *song*', intro: 'How the event runs, from start to finish.', items: [
        { time: '18:00', name: 'Arrival', text: 'What plays first.', level: 1 }, { time: '20:00', name: 'Dinner', text: 'Background music.', level: 2 },
        { time: '21:30', name: 'Main moment', text: 'The highlight.', level: 4 }, { time: '23:00', name: 'Peak', text: 'The busiest part.', level: 6 }, { time: '00:30', name: 'Last song', text: 'How it ends.', level: 2 },
      ] } },
      { block: 'm-rates', c: { id: 'prices', kicker: 'Prices', title: 'Pick your *package*', intro: 'Say what is always included.', items: [
        { name: 'Small package', price: '$00', per: 'how long', lines: ['What is included', 'Another thing'], cta: { label: 'Check my date' } },
        { name: 'Main package', price: '$00', per: 'how long', lines: ['What is included', 'Another thing', 'One more'], cta: { label: 'Check my date' }, featured: 'Most booked' },
        { name: 'Custom', price: 'from $00', per: 'for other events', lines: ['Who it is for', 'What changes'], cta: { label: 'Ask for a quote' } },
      ], note: 'One line about travel or extras.' } },
      { block: 'm-tracks', c: { id: 'mixes', kicker: 'Listen', title: 'Hear how I *play*', intro: 'A few samples, so people know what to expect.', cta: { label: 'More on your platform', href: 'https://soundcloud.com/' }, items: [1, 2, 3, 4].map((n) => ({ name: 'Sample ' + n, sub: 'Style or mood', length: '00:00' })) } },
      { block: 'm-about', c: { id: 'about', kicker: 'About me', title: 'Hi, I am *your name*.', paras: ['Two or three sentences about you and the events you play.', 'Then what you bring and how you work on the night.'], photo: PH, alt: 'Photo of you performing', sticker: 'Your name', credits: [{ k: 'Plays', v: 'Styles or songs' }, { k: 'Brings', v: 'Equipment' }, { k: 'Travels', v: 'Area' }] } },
      { block: 'm-faq', c: { id: 'faq', kicker: 'Questions', title: 'Before you *book*', items: FAQ } },
      { block: 'm-contact', c: { kicker: 'Is your date free?', title: 'Your closing *line*.', lead: 'Ask for the date and the venue.', cta: { label: 'Check my date' }, phone: '+00 000 000 000', info: [{ k: 'Email', v: 'hello@yourbusiness.com' }, { k: 'Area', v: 'Where you travel' }] } },
      { block: 'm-footer', c: { brand: 'Brand', text: 'One line about what you do.', links: L, small: '© Brand · +00 000 000 000' } },
    ], links: [['night', 'The night'], ['prices', 'Prices'], ['mixes', 'Listen'], ['about', 'About'], ['faq', 'FAQ']] },

    { id: 'wire-podcast', name: 'Podcast', style: 'bento', description: 'For a podcast or show: an on-air hero with a player card, episodes, the hosts, a guest and sponsor panel and a newsletter.', tags: ['podcast', 'show', 'episodes', 'audio', 'interviews', 'radio', 'creator'], sections: (L) => [
      { block: 'm-nav', c: { brand: 'Brand', links: L, cta: { label: 'Listen now', href: '#episodes' } } },
      { block: 'm-hero-onair', c: { lamp: 'When new episodes come out', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Play the latest episode', href: '#episodes' }, cta2: { label: 'Be a guest', href: '#guest' }, platforms: [{ label: 'Platform one' }, { label: 'Platform two' }, { label: 'RSS' }], photo: PH, alt: 'Hosts recording', episode: { no: 'Ep. 0', title: 'Latest episode title', guest: 'With your guest', at: '0:00', length: '00:00' } } },
      { block: 'm-episodes', c: { id: 'episodes', kicker: 'Episodes', title: 'Start *here*', intro: 'Say how often episodes come out and how long they are.', cta: { label: 'All episodes', href: 'https://open.spotify.com/' }, items: [
        { no: '03', meta: 'Latest · length', title: 'Episode title', text: 'Two lines about what listeners learn or hear.' },
        { no: '02', meta: 'Length', title: 'Episode title', text: 'One line about it.' },
        { no: '01', meta: 'Length', title: 'Episode title', text: 'One line about it.' },
      ] } },
      { block: 'm-about', c: { id: 'about', kicker: 'About the show', title: 'Why the show *exists*.', paras: ['Two or three sentences: who the show is for and why you started it.', 'Then what a typical episode sounds like.'], photo: PH, alt: 'Studio photo', sticker: 'On air', credits: [{ k: 'New episodes', v: 'Day' }, { k: 'Length', v: 'Minutes' }, { k: 'Made in', v: 'Town' }] } },
      { block: 'm-members', c: { id: 'hosts', kicker: 'Hosts', title: 'Who is *talking*', items: [{ icon: 'mic', name: 'Host name', role: 'Host', text: 'One line about them.' }, { icon: 'headphones', name: 'Host name', role: 'Co-host', text: 'One line about them.' }] } },
      { block: 'm-booking', c: { id: 'guest', kicker: 'Be a guest', title: 'Be a guest or *sponsor*', lead: 'Say who you are looking for.', icon: 'mic', items: [
        { name: 'Be a guest', text: 'Who fits the show.' }, { name: 'How recording works', text: 'Online or in person, how long.' },
        { name: 'Sponsor', text: 'What a sponsor gets.' }, { name: 'Questions', text: 'How listeners send them.' },
      ], kit: { title: 'Guest and sponsor guide', text: 'One line about what is in it.', cta: { label: 'Get the guide', href: '#' }, rows: [{ k: 'Email', v: 'hello@yourshow.com' }] } } },
      { block: 'm-subscribe', c: { id: 'list', title: 'Each episode in your *inbox*.', lead: 'One line about the newsletter.', cta: { label: 'Subscribe' }, note: 'A short promise about email.' } },
      { block: 'm-faq', c: { id: 'faq', kicker: 'Questions', title: 'Listeners *ask*', items: FAQ } },
      { block: 'm-contact', c: { kicker: 'Get in touch', title: 'Your closing *line*.', lead: 'One sentence that invites guests and listeners to write.', cta: { label: 'Email the show' }, cta2: { label: 'Play the latest episode', href: '#episodes' }, info: [{ k: 'Email', v: 'hello@yourshow.com' }, { k: 'New episodes', v: 'Day' }] } },
      { block: 'm-footer', c: { brand: 'Brand', text: 'One line about the show.', links: L, small: '© Brand · hello@yourshow.com' } },
    ], links: [['episodes', 'Episodes'], ['about', 'About'], ['guest', 'Be a guest'], ['faq', 'FAQ'], ['contact', 'Contact']] },

    { id: 'wire-biolink', name: 'Link in bio', style: 'softpastel', description: 'One short page to link from social media: photo, name, short bio, social links and big link buttons, then the newest work, a few products and a newsletter.', tags: ['link in bio', 'bio link', 'linktree', 'creator', 'instagram', 'influencer', 'artist'], sections: (L) => [
      { block: 'm-links', c: { name: 'Your *name*', role: 'What you do', bio: 'One or two sentences about you and what people find here.', photo: PH, alt: 'Your photo', socials: [{ label: 'Instagram' }, { label: 'TikTok' }, { label: 'YouTube' }], items: [
        { icon: 'bag', label: 'Your most important link', sub: 'Why people should click', featured: true, href: '#shop' },
        { icon: 'calendar', label: 'Second link', sub: 'A short note' },
        { icon: 'play', label: 'Third link', sub: 'A short note' },
        { icon: 'mail', label: 'Email me', sub: 'hello@yourname.com' },
      ] } },
      { block: 'm-feature', c: { id: 'latest', kicker: 'New', title: 'Your newest *thing*.', photo: PH, alt: 'Photo of your newest work', tag: 'New', paras: ['Two sentences about what is new.', 'Then why people should look now.'], cta: { label: 'See it', href: '#shop' } } },
      { block: 'm-picks', c: { id: 'shop', kicker: 'Shop', title: 'A few *favorites*', items: [1, 2, 3].map((n) => ({ photo: PH, alt: 'Product photo ' + n, name: 'Product name', meta: 'Short detail', price: '$00' })), note: 'One line about shipping or how to order.' } },
      { block: 'm-subscribe', c: { id: 'list', title: 'Your newsletter *name*.', lead: 'One line about what people get and how often.', cta: { label: 'Sign up', href: 'mailto:hello@yourbusiness.com?subject=Sign me up' }, note: 'A short promise about email.' } },
      { block: 'm-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', items: FAQ } },
      { block: 'm-footer', c: { brand: 'Brand', text: 'What you do, in one line.', links: L, small: '© Brand · hello@yourname.com', edge: 'plain' } },
    ], links: [['latest', 'New'], ['shop', 'Shop'], ['faq', 'Questions']] },
    { id: 'wire-sales', name: 'Sales page', style: 'magazine', description: 'A long page that sells one product, book or offer: price next to the button, before and after, what is inside, who it is for, a letter from the maker, a ticket-style offer with a promise and a closing call.', tags: ['sales page', 'landing page', 'product', 'ebook', 'book', 'offer', 'launch', 'one product'], sections: (L) => [
      { block: 'x-nav', c: { brand: 'Brand', links: L, cta: { label: 'Buy now', href: '#buy' } } },
      { block: 'x-hero-sales', c: { kicker: 'What it is, in a few words', title: 'Your headline with one *key* word.', lead: LEAD, checks: ['First big benefit', 'Second benefit', 'Third benefit'], cta: { label: 'Buy now', href: '#buy' }, price: { now: '$00', note: 'One line about format or shipping' }, photo: PH, alt: 'Product photo', sticker: 'Short sticker', note: 'A small extra, like a second format' } },
      { block: 'x-problem', c: { id: 'why', kicker: 'Sound familiar?', title: 'From the *problem* to the result.', intro: 'One sentence about the moment your buyer struggles.', before: { title: 'Before', items: ['A problem they have', 'Another problem', 'A third one'] }, after: { title: 'After', items: ['What changes', 'Another result', 'A third result'] } } },
      { block: 'x-includes', c: { id: 'inside', kicker: 'What is inside', title: 'What you *get*', intro: 'One line about the whole product.', items: [
        { icon: 'book', name: 'Part one', tag: 'Detail', text: 'One line about this part.' }, { icon: 'star', name: 'Part two', tag: 'Detail', text: 'One line about this part.' },
        { icon: 'gift', name: 'Bonus', tag: 'Detail', text: 'One line about the bonus.' },
      ] } },
      { block: 'x-for', c: { id: 'for', kicker: 'Who it is for', title: 'Made for *you* if', yes: ['First sign it fits', 'Second sign', 'Third sign'], no: ['Who it is not for'] } },
      { block: 'x-letter', c: { id: 'about', kicker: 'From the maker', title: 'Hi, I am *your name*.', photo: PH, alt: 'Your photo', paras: ['Two or three sentences: why you made this and for whom.', 'Then one line that builds trust, without invented numbers.'], sign: 'Your name', role: 'What you do', facts: [{ k: 'Fact', v: 'Short detail' }, { k: 'Fact', v: 'Short detail' }] } },
      { block: 'x-offer', c: { id: 'buy', kicker: 'Get it', title: 'Your *offer* line.', name: 'Product name', items: ['What is included', 'Another thing', 'A bonus'], price: '$00', per: 'one-time', cta: { label: 'Buy now', href: 'mailto:hello@yourbusiness.com?subject=Order' }, small: 'A short note', seal: { big: '30', small: 'day refund' }, promise: { title: 'Your promise.', text: 'One line about refunds or support.' } } },
      { block: 'x-faq', c: { id: 'faq', kicker: 'Questions', title: 'Before you *buy*', items: FAQ, help: { text: 'One line inviting other questions.', cta: { label: 'Email us', href: 'mailto:hello@yourbusiness.com?subject=Question' } } } },
      { block: 'x-close', c: { title: 'Your closing *line*.', lead: 'One sentence that makes buying feel easy.', cta: { label: 'Buy now for $00', href: '#buy' }, small: 'Short reassurance' } },
      { block: 'x-footer', c: { brand: 'Brand', text: 'One line about the product.', links: L, small: '© Brand · hello@yourbrand.com' } },
    ], links: [['inside', 'Inside'], ['about', 'About'], ['buy', 'Buy'], ['faq', 'FAQ']] },

    { id: 'wire-coach', name: 'Coach or therapist', style: 'calmnature', description: 'For coaches, therapists and counsellors: an arched portrait, topics you help with, who it is for, the first session step by step, a personal letter, packages and a booking card with free times.', tags: ['coach', 'life coach', 'therapist', 'counsellor', 'psychologist', 'mentor', 'consultant', 'wellbeing'], sections: (L) => [
      { block: 'x-nav', c: { brand: 'Brand', links: L, cta: { label: 'Book a free call' } } },
      { block: 'x-hero-calm', c: { kicker: 'What you do, in a few words', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Book a free call' }, cta2: { label: 'How it works', href: '#first' }, pills: ['Topic one', 'Topic two', 'Topic three'], photo: PH, alt: 'Your portrait', note: { icon: 'leaf', title: 'Where you work', text: 'Online, in person or both' } } },
      { block: 'x-topics', c: { id: 'help', kicker: 'How I help', title: 'What people come to me *with*', intro: 'One or two sentences that make starting feel easy.', items: ['Topic one', 'Topic two', 'Topic three', 'Topic four', 'Topic five', 'Topic six', 'Topic seven', 'Topic eight'], note: { icon: 'heart', title: 'A short note', text: 'Something important, like where to go in an emergency.' } } },
      { block: 'x-session', c: { id: 'first', kicker: 'Your first session', title: 'What the first session is *like*', intro: 'Say what happens, so there are no surprises.', items: [
        { time: 'Before', name: 'Step one', text: 'One line about it.' }, { time: 'At the start', name: 'Step two', text: 'One line about it.' },
        { time: 'The main part', name: 'Step three', text: 'One line about it.' }, { time: 'At the end', name: 'Step four', text: 'One line about it.' },
      ], aside: { title: 'You decide.', text: 'One line about commitment.' } } },
      { block: 'x-letter', c: { id: 'about', kicker: 'About me', title: 'Hello, I am *your name*.', photo: PH, alt: 'Photo of your room or you at work', paras: ['Two or three sentences about your training and the people you work with.', 'Then how you work and what people can expect.'], sign: 'Your name', role: 'Your title', facts: [{ k: 'Works with', v: 'Who' }, { k: 'Approach', v: 'How' }, { k: 'Sessions', v: 'How long' }] } },
      { block: 'x-plans', c: { id: 'prices', kicker: 'Prices', title: 'Sessions and *prices*', intro: 'Say how and when people pay.', items: [
        { name: 'Intro call', tab: 'Start here', price: 'Free', per: 'how long', lines: ['What it is for'], cta: { label: 'Book a free call' } },
        { name: 'Main session', featured: 'Most people', price: '$00', per: 'how long', lines: ['What is included', 'Another thing'], cta: { label: 'Book a session' } },
        { name: 'Package', tab: 'Longer', price: '$00', per: 'how long', lines: ['What is included'], cta: { label: 'Ask about it' } },
      ] } },
      { block: 'x-faq', c: { id: 'faq', kicker: 'Questions', title: 'Common *questions*', items: FAQ, help: { text: 'One line inviting private questions.', cta: { label: 'Email me' } } } },
      { block: 'x-book', c: { kicker: 'Get in touch', title: 'Your closing *line*.', lead: 'One sentence about the free call and how it works.', cta: { label: 'Book a free call' }, phone: '+00 000 000 000', info: [{ k: 'Email', v: 'hello@yourbusiness.com' }, { k: 'Address', v: 'Street and number' }], cal: { title: 'Free intro call', sub: 'How long, phone or video', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, k) => ({ d, n: String(12 + k), on: [0, 2, 3].includes(k), pick: k === 2 })), times: ['9:00', '11:00', '13:00', '15:00', '17:00', '18:30'] } } },
      { block: 'x-footer', c: { brand: 'Brand', text: 'One line about what you do.', links: L, small: '© Brand · +00 000 000 000' } },
    ], links: [['help', 'How I help'], ['first', 'First session'], ['about', 'About'], ['prices', 'Prices'], ['faq', 'FAQ']] },

    { id: 'wire-listings', name: 'Listings', style: 'trust', description: 'For real estate agents, rentals and anything with listings: a big photo with a search bar, cards with price, place and specs, areas on a drawn map, services, the team and a booking card.', tags: ['real estate', 'realtor', 'property', 'rentals', 'listings', 'vacation homes', 'car dealer', 'directory'], sections: (L) => [
      { block: 'x-nav', c: { brand: 'Brand', links: L, cta: { label: 'Book a visit' } } },
      { block: 'x-hero-search', c: { kicker: 'Where you work', title: 'Your headline with one *key* word.', lead: LEAD, photo: PH, alt: 'Main photo', tabs: ['Buy', 'Rent', 'Sell'], fields: [{ k: 'Area', v: 'All areas' }, { k: 'Type', v: 'Any type' }, { k: 'Price', v: 'Any price', options: [{ label: 'Up to $250,000', max: 250000, deal: 'buy' }, { label: 'Up to $500,000', max: 500000, deal: 'buy' }, { label: 'Up to $2,000 a month', max: 2000, deal: 'rent' }] }], cta: { label: 'Search' } } },
      { block: 'x-listings', c: { id: 'listings', kicker: 'Listings', title: 'New *listings*', filters: ['All', { label: 'Type one', type: 'Type one' }, { label: 'Type two', type: 'Type two' }, { label: 'To rent', deal: 'rent' }], items: [1, 2, 3, 4, 5, 6].map((n) => ({ photo: PH, alt: 'Listing photo ' + n, status: n === 6 ? 'To rent' : n === 1 ? 'New' : 'For sale', type: n % 2 ? 'Type one' : 'Type two', price: n === 6 ? '$0,000 / month' : '$000,000', name: 'Listing name', place: n < 4 ? 'Area one' : 'Area two', beds: '0 beds', baths: '0 baths', size: '000 sq ft' })), cta: { label: 'See all listings', href: '#contact' } } },
      { block: 'x-area', c: { id: 'area', kicker: 'Areas', title: 'Know the *area*', intro: 'One line about the places you cover.', items: [1, 2, 3, 4].map((n) => ({ name: 'Area ' + n, tag: 'Known for', text: 'One line about this area.' })) } },
      { block: 'x-includes', c: { id: 'services', kicker: 'Services', title: 'How we *help*', intro: 'One line about how you work.', items: [
        { icon: 'house', name: 'Service one', tag: 'Detail', text: 'One line about it.' }, { icon: 'camera', name: 'Service two', tag: 'Detail', text: 'One line about it.' }, { icon: 'key', name: 'Service three', tag: 'Detail', text: 'One line about it.' },
      ] } },
      { block: 'x-letter', c: { id: 'about', kicker: 'About us', title: 'Who you *are*.', photo: PH, alt: 'Team photo', paras: ['Two or three sentences about your team and the area you know.', 'Then why people trust you.'], sign: 'Your name', role: 'Your role', facts: [{ k: 'Office', v: 'Street and number' }, { k: 'Open', v: 'Days and hours' }] } },
      { block: 'x-faq', c: { id: 'faq', kicker: 'Questions', title: 'People *ask*', items: FAQ, help: { text: 'One line inviting other questions.', cta: { label: 'Ask us' } } } },
      { block: 'x-book', c: { kicker: 'Book a visit', title: 'Your closing *line*.', lead: 'One sentence about visits or valuations.', cta: { label: 'Book a visit' }, phone: '+00 000 000 000', info: [{ k: 'Office', v: 'Street and number, town' }, { k: 'Email', v: 'hello@yourbusiness.com' }], cal: { title: 'Visit', sub: 'How long', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, k) => ({ d, n: String(12 + k), on: [1, 3, 4].includes(k), pick: k === 3 })), times: ['9:00', '10:30', '12:00', '14:00', '16:00', '17:30'] } } },
      { block: 'x-footer', c: { brand: 'Brand', text: 'One line about what you do and where.', links: L, small: '© Brand · +00 000 000 000' } },
    ], links: [['listings', 'Listings'], ['area', 'Areas'], ['services', 'Services'], ['about', 'About'], ['faq', 'FAQ']] },
    { id: 'wire-conference', name: 'Conference', style: 'bigtype', description: 'For conferences, summits, meetups and festivals: a hanging name badge with the dates, the agenda day by day, speakers with their talks, ticket passes, venue and travel notes and a closing call.', tags: ['conference', 'event', 'summit', 'meetup', 'festival', 'workshop', 'tickets', 'agenda'], sections: (L) => [
      { block: 'z-nav', c: { brand: 'Brand', links: L, cta: { label: 'Get tickets', href: '#tickets' } } },
      { block: 'z-hero-event', c: { kicker: 'Dates and city', title: 'Your headline with one *key* word.', lead: LEAD, cta: { label: 'Get tickets', href: '#tickets' }, cta2: { label: 'See the agenda', href: '#agenda' }, badge: { event: 'Event name', date: 'Dates · City', name: 'Your name', role: 'Attendee' }, photo: PH, alt: 'Main photo', facts: [{ k: 'When', v: 'Dates' }, { k: 'Where', v: 'Venue, city' }, { k: 'Format', v: 'Talks and workshops' }] } },
      { block: 'z-agenda', c: { id: 'agenda', kicker: 'Agenda', title: 'The *agenda*', intro: 'One line about how the days run.', days: [1, 2].map((n) => ({ label: 'Day ' + n, date: 'Weekday and date', items: [{ time: '9:00', title: 'Doors open', tag: 'Break' }, { time: '10:00', title: 'Talk title', who: 'Speaker name', tag: 'Talk' }, { time: '11:00', title: 'Talk title', who: 'Speaker name', tag: 'Talk' }, { time: '12:30', title: 'Lunch', tag: 'Break' }, { time: '14:00', title: 'Workshop title', who: 'Speaker name', tag: 'Workshop' }] })) } },
      { block: 'z-speakers', c: { id: 'speakers', kicker: 'Speakers', title: 'Who is *speaking*', items: [1, 2, 3, 4].map((n) => ({ name: 'Speaker Name', role: 'Role or company', talk: 'Talk title' })) } },
      { block: 'z-passes', c: { id: 'tickets', kicker: 'Tickets', title: 'Pick your *ticket*', intro: 'Say what every ticket includes.', items: [
        { label: 'One day', name: 'Day ticket', price: '$00', per: 'one day', lines: ['What is included', 'Another thing'], cta: { label: 'Buy a day ticket', href: 'mailto:hello@yourbusiness.com?subject=Day ticket' } },
        { featured: 'Most popular', name: 'Full ticket', price: '$00', per: 'all days', lines: ['What is included', 'Another thing', 'One more'], cta: { label: 'Buy a full ticket', href: 'mailto:hello@yourbusiness.com?subject=Full ticket' } },
        { label: 'Reduced', name: 'Student ticket', price: '$00', per: 'all days', lines: ['Who it is for'], cta: { label: 'Buy a student ticket', href: 'mailto:hello@yourbusiness.com?subject=Student ticket' } },
      ], note: 'One line about group prices or refunds.' } },
      { block: 'z-notes', c: { id: 'info', kicker: 'Venue', title: 'Good to *know*', items: [{ icon: 'pin', title: 'Venue', text: 'Address and how to get there.' }, { icon: 'cup', title: 'Food', text: 'What is included.' }, { icon: 'people', title: 'Access', text: 'Step-free entry, quiet room, captions.' }] } },
      { block: 'z-faq', c: { id: 'faq', kicker: 'Questions', title: 'Before you *come*', items: FAQ } },
      { block: 'z-cta', c: { title: 'Your closing *line*.', lead: 'One sentence that makes people buy now.', cta: { label: 'Get tickets', href: '#tickets' }, cta2: { label: 'Email us', href: 'mailto:hello@yourbusiness.com?subject=Question' }, stamp: 'Dates and city' } },
      { block: 'z-footer', c: { brand: 'Brand', text: 'One line about the event.', links: L, small: '© Brand · hello@yourevent.com' } },
    ], links: [['agenda', 'Agenda'], ['speakers', 'Speakers'], ['tickets', 'Tickets'], ['info', 'Venue'], ['faq', 'FAQ']] },
  ];


  function buildLayouts(deck) {
    return LAYOUTS.map((l) => {
      const style = deck.find((s) => s.id === l.style);
      const links = KL(l.links);
      const sections = l.sections(links);
      const last = sections[sections.length - 1];
      if (!/footer/.test(last.block)) sections.push(kfoot(links));
      return {
        id: l.id, name: l.name, style: l.style, kind: 'style', layout: true, wire: true, fits: l.tags,
        description: l.description, tags: [...l.tags, 'wireframe'], goals: [],
        prompt: 'Wireframe "' + l.name + '" (shown in the ' + style.name + ' style). All text is placeholder text that says what goes where; replace every bit of it with real content for the user\'s business. Replace every placeholder photo (src starts with data:image/svg+xml) by setting data-sbai-image-query with a short photo search for that slot. Keep the section layout, the CSS variables and the data-sb-* attributes. Never invent reviews, awards or numbers.',
        sections,
      };
    });
  }

  function build(deck) {
    return [...deck.map((style) => {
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
        id: 'style-' + style.id, name: style.name, style: style.id, kind: 'style', wire: true,
        description: style.feel, tags: [...style.fits, 'starter', 'wireframe'], goals: [],
        prompt: 'Wireframe in the "' + style.name + '" style. All text is placeholder text that says what goes where; replace every bit of it with real content for the user\'s business. Replace every placeholder photo (src starts with data:image/svg+xml) by setting data-sbai-image-query with 2 to 5 English search words for that spot.',
        sections,
      };
    }), ...buildLayouts(deck)];
  }

  // Placeholder photo: a small picture icon; the page CSS paints a soft tint behind it.
  const PH_SVG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><g fill="none" stroke="#000" stroke-opacity=".22" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><rect x="170" y="125" width="60" height="50" rx="6"/><path d="M174 168l17-18 12 11 9-8 14 15"/><circle cx="214" cy="139" r="5"/></g></svg>');
  const PHOTOS = new Proxy({}, { get: () => PH_SVG });

  const api = { STYLES, build, PHOTOS, PH_SVG };
  root.SBST_WIREFRAMES = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
