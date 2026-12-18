/* SitesBuddy example pages: more variety (Robert 2026-12-18: pages shared the
   same section pattern, footers, bottom calls to action and widths). Each page
   gets its own recipe: some sections switch to another design with the same
   content, a few get added, widths change, and each page gets its own footer. */
(function (root) {
  'use strict';

  const flat = (c) => (c.groups ? c.groups.flatMap((g) => g.items) : c.items || []);
  const hoursLine = (c) => Array.isArray(c.hours) ? c.hours.map((h) => h[0] + ' ' + h[1]).join(' · ') : (c.hours || '');

  // Same content, another design. Returns the new content object.
  const CONVERT = {
    'hero-circle': (c, x) => ({ ...c, ring: x.ring, note: x.note }),
    'svc-menu': (c) => ({ ...c, groups: c.groups || [{ name: c.title, items: flat(c) }] }),
    'svc-numbered': (c) => ({ id: c.id, kicker: c.kicker, title: c.title, intro: c.intro, items: flat(c).map(({ name, desc, price }) => ({ name, desc, price })) }),
    'svc-checklist': (c, x) => ({ id: c.id, kicker: c.kicker, title: c.title, intro: c.intro, cta: x.cta, items: flat(c).map(({ name, desc }) => ({ name, desc })) }),
    'svc-bento': (c) => ({ id: c.id, kicker: c.kicker, title: c.title, items: flat(c).map((i, k) => ({ name: i.name, desc: i.desc, price: i.price, ...(k === 0 && i.photo ? { photo: i.photo, alt: i.alt } : {}) })) }),
    'about-wide': (c) => c,
    'about-twocol': (c, x) => ({ id: c.id, kicker: c.kicker, title: c.title, paras: c.paras, sign: c.sign, ghost: x.ghost }),
    'about-values': (c) => ({ id: c.id, kicker: c.kicker || 'Why us', title: c.title, items: (c.facts || []).map((f) => ({ name: f.big, text: f.text })) }),
    'proc-cards': (c) => ({ id: c.id, kicker: c.kicker, title: c.title, intro: c.intro, steps: c.steps }),
    'rev-center': (c) => c,
    'rev-cards': (c, x) => ({ id: c.id, kicker: c.kicker, title: x.title || 'Kind words', items: [1, 2, 3].map(() => ({ text: x.text || 'Add a short review from a real customer here.', by: c.by })), note: 'Tip: copy reviews from your Google profile, with permission.' }),
    'faq-cards': (c) => ({ id: c.id, kicker: c.kicker, title: c.title, items: c.items }),
    'faq-split': (c, x) => ({ ...c, cta: x.cta || { label: 'Ask a question' } }),
    'gal-masonry': (c) => c,
    'gal-auto': (c) => c,
    'contact-cards': (c, x) => ({ kicker: c.kicker || 'Contact', title: c.title, intro: c.intro, phone: c.phone, email: c.email || x.email, address: c.address, hours: x.hours || hoursLine(c), cta: c.cta, phoneNote: x.phoneNote, emailNote: x.emailNote }),
    'cta-boxed': (c, x) => ({ title: x.title || c.title, lead: c.lead || c.intro, cta: c.cta, cta2: c.cta2 || { label: 'Call ' + c.phone, href: 'tel:' + String(c.phone).replace(/[^\d+]/g, '') }, info: [c.address, c.phone, x.hours || hoursLine(c)].filter(Boolean).join(' · ') }),
    'cta-giant': (c, x) => ({ title: x.title || c.title, cta: c.cta, cta2: c.cta2, info: [c.address, c.phone, x.hours || hoursLine(c)].filter(Boolean).join(' · ') }),
    'cta-split': (c, x) => ({ kicker: c.kicker, title: x.title || c.title, lead: c.lead || c.intro, cta: c.cta, cta2: c.cta2, info: [c.address, c.phone, c.email].filter(Boolean).join(' · '), photo: x.photo || c.photo, alt: x.alt || c.alt }),
  };

  const FOOT = (f, x) => ({ ...f, cols: x.cols });

  // Recipes. swap: block -> [new block, extra]; w: block -> width; add: [{ after, block, c }]; foot: footer design.
  const R = {
    'studio-calm': { swap: { 'svc-pricelist': ['svc-numbered'], 'about-letter': ['about-wide'], 'rev-single': ['rev-center'] }, w: { 'about-wide': 'full', 'rev-center': 'narrow', 'faq-accordion': 'narrow' }, foot: 'footer-center' },
    'outdoor-gym': { swap: { 'contact-band': ['cta-giant', { title: 'First class is on us.' }] }, w: { 'svc-packages': 'inset' }, add: [{ after: 'hero-fullbleed', block: 'marquee', c: { words: ['Outdoor classes', 'All levels', 'Rain or shine', 'Bring a friend'] } }], foot: 'footer-big' },
    'golf-club': { w: { 'about-quote': 'narrow', 'faq-accordion': 'narrow' }, foot: 'footer-center' },
    'hair-studio': { swap: { 'svc-pricelist': ['svc-menu'], 'about-letter': ['about-wide'], 'rev-single': ['rev-cards', { title: 'Kind words', text: 'Add a short review from a real client here.' }], 'faq-accordion': ['faq-cards'], 'contact-hours': ['contact-cards', { hours: 'Tue–Fri 9–19 · Thu to 21 · Sat 8–14', phoneNote: 'Call or text', emailNote: 'We reply the same day' }] }, w: { 'svc-menu': 'inset', 'about-wide': 'wide', 'faq-cards': 'narrow' }, foot: 'footer-columns', cols: [{ title: 'Visit', lines: ['48 Market Street', 'City centre'] }, { title: 'Open', lines: ['Tue–Fri 9–19', 'Sat 8–14'] }] },
    'family-dental': { swap: { 'hero-split': ['hero-circle', { ring: 'gentle care · family dentist · gentle care · family dentist · ', note: 'New patients: first check-up $40.' }] }, w: { 'proc-timeline': 'inset', 'faq-accordion': 'narrow' }, add: [{ after: 'hero-circle', block: 'trust-strip', c: { items: ['Children welcome', 'Written price before treatment', 'Evening appointments', 'Step-free entrance'] } }], foot: 'footer-strip' },
    'local-electrician': { swap: { 'svc-pricelist': ['svc-numbered'], 'proc-row': ['proc-cards'], 'contact-band': ['cta-boxed'] }, w: { 'svc-numbered': 'wide' }, add: [{ after: 'hero-sideband', block: 'trust-strip', c: { items: ['Licensed and insured', 'Fixed call-out price', 'Same-day visits', 'Safety test certificate'] } }], foot: 'footer-columns', cols: [{ title: 'Call', lines: ['555 0130', '7:00 – 22:00 every day'] }, { title: 'Area', lines: ['The city', 'and 30 km around'] }] },
    'bookkeeper': { swap: { 'about-letter': ['about-wide'], 'faq-accordion': ['faq-split', { cta: { label: 'Ask a question' } }] }, w: { 'proc-timeline': 'full', 'svc-packages': 'wide' }, foot: 'footer-strip' },
    'dinner-restaurant': { swap: { 'svc-pricelist': ['svc-menu'], 'gal-strip': ['gal-masonry'], 'rev-single': ['rev-center'] }, w: { 'svc-menu': 'inset', 'gal-masonry': 'full', 'rev-center': 'narrow' }, foot: 'footer-strip' },
    'seaside-villa': { swap: { 'hero-sideband': ['hero-fullbleed'], 'about-quote': ['about-quote'], 'faq-accordion': ['faq-cards'], 'contact-photo': ['cta-split', { title: 'Check your dates' }] }, w: { 'about-quote': 'narrow', 'svc-altrows': 'wide' }, foot: 'footer-strip' },
    'wedding-photos': { swap: { 'about-letter': ['about-wide'], 'rev-single': ['rev-center'], 'contact-band': ['cta-giant'] }, w: { 'about-wide': 'full', 'rev-center': 'narrow', 'svc-packages': 'narrow' }, foot: 'footer-center' },
    'interior-studio': { swap: { 'svc-pricelist': ['svc-numbered'], 'proc-timeline': ['proc-cards'], 'contact-hours': ['contact-cards', { hours: 'Mon–Fri 9–17', phoneNote: 'Mon–Fri, office hours', emailNote: 'Send photos and a rough budget' }] }, w: { 'svc-numbered': 'wide', 'about-letter': 'inset' }, foot: 'footer-columns', cols: [{ title: 'Studio', lines: ['9 Garden Row', 'City centre'] }, { title: 'Contact', lines: ['555 0180', 'studio@studionord.com'] }] },
    'maths-tutor': { swap: { 'proc-row': ['proc-cards'], 'rev-single': ['rev-cards', { title: 'What parents say', text: 'Add a short review from a real parent here.' }], 'faq-accordion': ['faq-cards'], 'contact-band': ['cta-boxed'] }, w: { 'svc-packages': 'inset', 'faq-cards': 'narrow' }, add: [{ after: 'hero-centered', block: 'trust-strip', c: { items: ['Ages 10 to 18', 'Online or in person', 'Free trial lesson', 'Notes after every lesson'] } }], foot: 'footer-columns', cols: [{ title: 'Lessons', lines: ['Online and in person', 'Mon–Sat'] }, { title: 'Contact', lines: ['555 0190', 'emily@mathswithemily.com'] }] },
    'food-bank': { swap: { 'proc-row': ['proc-cards'], 'faq-accordion': ['faq-split', { cta: { label: 'Ask us' } }] }, w: { 'about-letter': 'wide' }, foot: 'footer-big' },
    'workshop-day': { swap: { 'about-letter': ['about-twocol'], 'faq-split': ['faq-cards'], 'contact-band': ['cta-giant'] }, w: { 'proc-timeline': 'inset', 'about-twocol': 'narrow' }, foot: 'footer-big' },
    'app-launch': { swap: { 'faq-accordion': ['faq-split', { cta: { label: 'Ask a question' } }], 'contact-band': ['cta-boxed'] }, w: { 'svc-packages': 'wide' }, add: [{ after: 'hero-bento', block: 'svc-checklist', c: { id: 'features', kicker: 'What it does', title: 'Everything your week needs', intro: 'One board for the whole team, on any phone.', items: [{ name: 'Shifts', desc: 'Drag people onto the week. Everyone sees it at once.' }, { name: 'Time off', desc: 'Requests and approvals in two taps.' }, { name: 'Tasks', desc: 'Give each shift its to-do list.' }, { name: 'Swaps', desc: 'People trade shifts, you just approve.' }] } }], foot: 'footer-strip' },
  };

  // Page width per template, by niche (Robert 2026-12-18): photo-led pages go
  // full width, busy menus and shops wide, one-person and text pages narrow.
  const WIDTH = {
    'wedding-photos': 'full', 'interior-studio': 'full', 'event-venue': 'full', 'seaside-villa': 'full', 'outdoor-gym': 'full', 'group-fitness': 'full',
    'dinner-restaurant': 'wide', 'app-launch': 'wide', 'home-renovation': 'wide', 'property-advisor': 'wide', 'skincare-shop': 'wide', 'aquarium-shop': 'wide', 'workshop-day': 'wide', 'teacher-portfolio': 'wide',
    'resume': 'narrow', 'maths-tutor': 'narrow', 'bookkeeper': 'narrow', 'strategy-consultant': 'narrow', 'cooking-course': 'narrow', 'food-bank': 'narrow', 'class-page': 'narrow', 'studio-calm': 'narrow', 'personal-coach': 'narrow',
  };

  // An About section on every page (Robert 2026-12-18: "basically mandatory").
  // after = the block it follows; nav = the menu label added for it.
  const ABOUT = {
    'maths-tutor': { after: 'svc-packages', nav: 'About Emily', block: 'about-twocol', c: { id: 'about', kicker: 'About me', title: 'I teach maths the way I wish I had been taught.', paras: ['I studied maths and taught in secondary schools before I started tutoring on my own.', 'Lessons are calm and patient. We start from what your child already knows, close the gaps, and build up to exam questions one step at a time.'], sign: 'Emily, maths tutor' } },
    'app-launch': { after: 'svc-packages', nav: 'About', block: 'about-twocol', c: { id: 'about', kicker: 'About us', title: 'A small team that plans its own week this way.', paras: ['We built Planwell because our calendars were full of meetings and empty of real work.', 'We are a small, independent team. We answer support emails ourselves and ship small improvements every week.'], sign: 'The Planwell team' } },
    'group-fitness': { after: 'svc-checklist', nav: 'About', block: 'about-twocol', c: { id: 'about', kicker: 'About the studio', title: 'Hard work, good music, nobody watching you.', paras: ['Pulse Room is an independent studio. The coaches who started it still teach the classes.', 'Every move has an easier and a harder version, so beginners and regulars train side by side.'], sign: 'The Pulse Room coaches' } },
    'resume': { after: 'trust-strip', nav: 'About', block: 'about-twocol', c: { id: 'about', kicker: 'About me', title: 'I make busy operations feel calm.', paras: ['I like turning messy processes into simple routines that teams actually follow.', 'Outside work I coach a youth football team and run long distances, slowly.'], sign: 'Sam Taylor' } },
    'class-page': { after: 'svc-bento', nav: 'About', block: 'about-twocol', c: { id: 'about', kicker: 'About me', title: 'Hello, I am Ms. Carter, your child’s class teacher.', paras: ['I love the moment a new idea clicks for a child, and our classroom is built around making that happen often.', 'My door is open. If something is worrying your child, tell me early and we will sort it out together.'], sign: 'Ms. Carter, Room 4B' } },
    'home-renovation': { after: 'svc-numbered', nav: 'About', block: 'about-twocol', c: { id: 'team', kicker: 'About us', title: 'A small crew that answers the phone.', paras: ['North & Beam is a family-run building company. The person who visits your home is the person who runs your job.', 'We take on a few projects at a time, so each one gets a site lead, a clear plan and a weekly update.'], sign: 'The North & Beam team' } },
    'skincare-shop': { after: 'svc-bento', nav: 'Our story', block: 'about-twocol', c: { id: 'story', kicker: 'Our story', title: 'Started at a kitchen table, for skin that reacts to everything.', paras: ['Wildwell began when our founder could not find a cream that did not sting. So she learned to make one.', 'We still mix every batch by hand, test it on ourselves first, and keep the range small on purpose.'], sign: 'The Wildwell makers' } },
    'personal-coach': { after: 'proc-cards', nav: 'About Jordan', block: 'about-letter', c: { id: 'me', photo: 'personal-trainer--3', alt: 'Jordan coaching a client through a stretch', kicker: 'About me', title: 'I help busy people get strong without living in the gym.', paras: ['I started coaching after years of starting over myself. What finally worked was small, steady habits, not big plans.', 'That is how we will work together: a plan that fits your week, honest check-ins, and changes when life gets in the way.'], sign: 'Jordan Reed, coach' } },
  };

  function addAbout(t) {
    const a = ABOUT[t.id];
    if (!a) return t;
    const sections = [];
    let placed = false;
    for (const s of t.sections) {
      if (s.block === 'nav') {
        const links = s.c.links.some((l) => l.id === a.c.id) ? s.c.links : [{ id: a.c.id, label: a.nav }, ...s.c.links];
        sections.push({ ...s, c: { ...s.c, links } });
        continue;
      }
      sections.push(s);
      if (!placed && s.block === a.after) { sections.push({ block: a.block, c: a.c }); placed = true; }
    }
    if (!placed) throw new Error('About: no ' + a.after + ' in ' + t.id);
    return { ...t, sections };
  }

  function apply(t) {
    t = addAbout(applyRecipe(t));
    if (WIDTH[t.id]) t = { ...t, width: WIDTH[t.id] };
    return t;
  }

  function applyRecipe(t) {
    const r = R[t.id];
    if (!r) return t;
    const sections = [];
    for (const s of t.sections) {
      if (s.block === 'footer' && r.foot) { sections.push({ block: r.foot, c: FOOT(s.c, r) }); continue; }
      const sw = r.swap && r.swap[s.block];
      let out = s;
      if (sw) {
        const [to, x = {}] = sw;
        const conv = CONVERT[to];
        out = { block: to, c: conv ? conv(s.c, x) : s.c };
      }
      if (r.w && r.w[out.block]) out = { ...out, w: r.w[out.block] };
      sections.push(out);
      for (const a of r.add || []) if (a.after === out.block) sections.push({ block: a.block, c: a.c, ...(r.w && r.w[a.block] ? { w: r.w[a.block] } : {}) });
    }
    return { ...t, sections };
  }

  const api = { apply, RECIPES: R, CONVERT };
  root.SBST_VARIETY = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
