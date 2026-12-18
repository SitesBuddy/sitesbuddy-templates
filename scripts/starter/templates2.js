/* SitesBuddy example pages, batch 2 (Robert 2026-12-18: new batch first, then
   hide the old templates). Same blocks and look switch as the Starter
   Templates; photos are the ones already baked into the old templates.
   Realistic sample business; reviews ask for a real one, no invented awards. */
(function (root) {
  'use strict';
  const T = [];
  const nav = (brand, links, cta) => ({ block: 'nav', c: { brand, links, cta: { label: cta } } });
  const foot = (brand, text, links, small) => ({ block: 'footer', c: { brand, text, links, small } });
  const review = (who) => ({ block: 'rev-single', c: { id: 'reviews', kicker: 'What people say', text: 'Add a short review from a real ' + who + ' here. One or two honest sentences work best.', by: 'Name · what they came for', note: 'Tip: copy a review from your Google profile, with permission.' } });

  // ── Health and beauty ──
  {
    const L = [{ id: 'services', label: 'Prices' }, { id: 'about', label: 'The studio' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Visit' }];
    T.push({ id: 'hair-studio', name: 'Vale Hair Salon', category: 'Health, beauty and fitness', niche: 'Hair salon', style: 'bento',
      description: 'A friendly salon page with a clear price list, the stylist story and online booking.', tags: ['salon', 'hair', 'barber', 'beauty', 'stylist'], goals: ['bookings'],
      prompt: 'Primary outcome: get visitors to book a cut or colour.',
      sections: [
        nav('Vale Hair Salon', L, 'Book online'),
        { block: 'hero-bento', c: { title: 'Good hair, no rush.', lead: 'Cuts, colour and styling in a small studio with two chairs and good coffee.', cta: { label: 'Book online' }, cta2: { label: 'See prices', href: '#services' }, photo: 'boutique-salon--2', alt: 'Stylist shaping a dark bob haircut', badge: { ring: 'walk-ins welcome · walk-ins welcome · ', mid: '✂' }, tiles: [{ name: 'Open late Thursday', text: 'Last appointment at 20:00.' }, { name: 'New here?', text: 'Free 10-minute consultation before any colour.' }] } },
        { block: 'svc-pricelist', c: { id: 'services', kicker: 'Prices', title: 'Cuts, colour and care', intro: 'Prices include a wash and a blow-dry.', groups: [
          { name: 'Cuts', items: [{ name: 'Short cut', desc: 'Above the shoulders.', price: '$35' }, { name: 'Long cut', desc: 'Below the shoulders.', price: '$45' }, { name: 'Fringe tidy', desc: 'Between cuts, 10 minutes.', price: '$8' }] },
          { name: 'Colour', items: [{ name: 'Root colour', desc: 'Up to 3 cm of regrowth.', price: '$55' }, { name: 'Balayage', desc: 'Hand-painted, soft grow-out.', price: 'from $120' }, { name: 'Gloss', desc: 'Shine and tone refresh.', price: '$30' }] },
        ], foot: 'Children under 12: half price for cuts.' } },
        { block: 'about-letter', c: { id: 'about', kicker: 'The studio', title: 'Two chairs, one long conversation', paras: ['Vale is a small studio, so you are never one of ten clients in the room. We take time to talk about what you want before the scissors come out.', 'We use gentle, low-ammonia colour and we will always tell you honestly if a look will not suit your hair.'], sign: 'Chloe, owner and stylist', photo: 'boutique-salon--1', alt: 'Warm light in the Vale hair studio' } },
        review('client'),
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Before your visit', items: [{ q: 'Do I need to book?', a: 'Booking is best, but we keep a few walk-in slots every day.' }, { q: 'How long does colour take?', a: 'Root colour about 90 minutes, balayage two and a half to three hours.' }, { q: 'Can I cancel?', a: 'Yes, up to 24 hours before at no cost.' }] } },
        { block: 'contact-hours', c: { kicker: 'Visit', title: 'Find the studio', intro: 'Ground floor, next to the bakery.', address: '48 Market Street', phone: '555 0110', email: 'hello@valehair.studio', cta: { label: 'Book online' }, hours: [['Tuesday to Friday', '9:00 – 19:00'], ['Thursday', '9:00 – 21:00'], ['Saturday', '8:00 – 14:00']] } },
        foot('Vale Hair Salon', 'A small hair studio in the city centre.', L, '48 Market Street · 555 0110'),
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Treatments' }, { id: 'process', label: 'First visit' }, { id: 'about', label: 'The team' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'family-dental', name: 'Brightside Dental Clinic', category: 'Health, beauty and fitness', niche: 'Dental clinic', style: 'scandi',
      description: 'A calm clinic page with treatments and prices, a first-visit timeline and clear contact details.', tags: ['dentist', 'dental', 'clinic', 'health', 'family'], goals: ['bookings'],
      prompt: 'Primary outcome: get new patients to book a first check-up.',
      sections: [
        nav('Brightside Dental Clinic', L, 'Book a check-up'),
        { block: 'hero-split', c: { kicker: 'Family dental clinic', title: 'Calm care for the whole family.', lead: 'Check-ups, cleaning and gentle treatment for children and adults, with clear prices before we start.', cta: { label: 'Book a check-up' }, cta2: { label: 'See treatments', href: '#services' }, photo: 'dental-clinic--2', alt: 'Dentist discussing a treatment plan with a patient' } },
        { block: 'svc-pricelist', c: { id: 'services', kicker: 'Treatments', title: 'What we do and what it costs', intro: 'You always get a written plan and price before any treatment.', groups: [
          { name: 'Everyday care', items: [{ name: 'Check-up', desc: 'Exam and advice, 30 minutes.', price: '$40' }, { name: 'Cleaning', desc: 'Scale and polish by our hygienist.', price: '$55' }, { name: 'Children’s check-up', desc: 'Under 14, with a sticker at the end.', price: '$25' }] },
          { name: 'Treatment', items: [{ name: 'Filling', desc: 'Tooth-coloured, one surface.', price: 'from $70' }, { name: 'Whitening', desc: 'At-home kit with custom trays.', price: '$190' }, { name: 'Emergency visit', desc: 'Same day for pain or a broken tooth.', price: '$50' }] },
        ] } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'First visit', title: 'What happens when you come in', intro: 'Nervous? Tell us when you book and we will take it slowly.', steps: [{ when: 'Before', name: 'Book online or call', text: 'Pick a time that suits you. We send a short form to fill in at home.' }, { when: '30 minutes', name: 'Check-up and talk', text: 'We look, explain what we see and answer your questions.' }, { when: 'After', name: 'Your plan in writing', text: 'If you need treatment, you get the steps and prices to take home.' }] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'The team', title: 'Small clinic, same faces', paras: ['Two dentists and one hygienist, so you see the same people every time.', 'We explain everything in plain words and never push treatment you do not need.'], sign: 'Dr. Hannah Lee', photo: 'dental-clinic--1', alt: 'Patient talking with a dentist in a bright clinic' } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', items: [{ q: 'Do you see children?', a: 'Yes, from their first tooth. Children’s check-ups are short and playful.' }, { q: 'Can I pay in instalments?', a: 'For treatment over $300 you can split the price into three payments.' }, { q: 'What if I am in pain?', a: 'Call us in the morning. We keep emergency slots every day.' }] } },
        { block: 'contact-hours', c: { kicker: 'Contact', title: 'Book your check-up', intro: 'Free parking behind the building, step-free entrance.', address: '12 Elm Avenue', phone: '555 0120', email: 'smile@brightside.dental', cta: { label: 'Book a check-up' }, hours: [['Monday to Thursday', '8:00 – 20:00'], ['Friday', '8:00 – 15:00'], ['Saturday', 'Emergencies only']] } },
        foot('Brightside Dental Clinic', 'Family dental care for all ages.', L, '12 Elm Avenue · 555 0120'),
      ] });
  }

  // ── Services ──
  {
    const L = [{ id: 'services', label: 'Jobs' }, { id: 'process', label: 'How it works' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Call us' }];
    T.push({ id: 'local-electrician', name: 'Spark & Wire Electricians', category: 'Services', niche: 'Electrician', style: 'trust',
      description: 'A straight-talking trades page: common jobs with prices, how a call-out works and a big call button.', tags: ['electrician', 'plumber', 'repair', 'trades', 'emergency', 'local'], goals: ['calls'],
      prompt: 'Primary outcome: get the visitor to call or book a visit.',
      sections: [
        nav('Spark & Wire Electricians', L, 'Call now'),
        { block: 'hero-sideband', c: { kicker: 'Licensed electricians · city and nearby towns', title: 'Power out? We come today.', lead: 'Fault finding, repairs and new wiring for homes and small shops. Fixed call-out price, no surprises.', cta: { label: 'Call 555 0130', href: 'tel:5550130' }, cta2: { label: 'See prices', href: '#services' }, photo: 'emergency-electrician--1', alt: 'Electrician inspecting a residential electrical panel' } },
        { block: 'svc-pricelist', c: { id: 'services', kicker: 'Common jobs', title: 'What we fix most often', intro: 'Prices include the first hour of work. Parts extra, always agreed first.', groups: [
          { name: 'Repairs', items: [{ name: 'Call-out and fault finding', desc: 'Breaker keeps tripping, no power in a room.', price: '$60' }, { name: 'Replace a socket or switch', desc: 'Per piece, standard fittings.', price: '$25' }, { name: 'Night and weekend call-out', desc: 'After 20:00 and on Sundays.', price: '$95' }] },
          { name: 'Installations', items: [{ name: 'New light fitting', desc: 'Ceiling or wall, per fitting.', price: '$35' }, { name: 'EV charger', desc: 'Wallbox, up to 10 m of cable.', price: 'from $390' }, { name: 'Fuse board upgrade', desc: 'With safety test certificate.', price: 'from $450' }] },
        ] } },
        { block: 'proc-row', c: { id: 'process', kicker: 'How it works', title: 'From call to fixed', steps: [{ name: 'Call or message', text: 'Tell us what happened. We give you a time slot on the phone.' }, { name: 'We find the fault', text: 'You get the price before we start any repair.' }, { name: 'Fixed and tested', text: 'We test everything and leave the place clean.' }] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'Who we are', title: 'Two electricians, one van, no call centre', paras: ['When you call, you talk to the person who will come to your door.', 'We are licensed, insured and we tidy up after ourselves.'], sign: 'Mike and Sam', photo: 'emergency-electrician--2', alt: 'Two electricians installing wiring in a new home' } },
        { block: 'faq-split', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', cta: { label: 'Call us' }, items: [{ q: 'How fast can you come?', a: 'Usually the same day for faults, within a week for new work.' }, { q: 'Do you give quotes?', a: 'Yes, free quotes for installations, by photo or on site.' }, { q: 'Which areas do you cover?', a: 'The city and towns up to 30 km away.' }, { q: 'How can I pay?', a: 'Card, cash or bank transfer, with a proper invoice.' }] } },
        { block: 'contact-band', c: { title: 'Something not working? Call us.', lead: 'We answer from 7:00 to 22:00, every day.', cta: { label: 'Call 555 0130', href: 'tel:5550130' }, cta2: { label: 'Send a photo' }, address: 'City and 30 km around', phone: '555 0130', hours: 'Every day 7–22' } },
        foot('Spark & Wire Electricians', 'Licensed electricians, city and nearby towns.', L, '555 0130 · info@sparkwire.com'),
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Plans' }, { id: 'process', label: 'Getting started' }, { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'bookkeeper', name: 'Ledger & Co Bookkeeping', category: 'Services', niche: 'Bookkeeping firm', style: 'swiss',
      description: 'A precise, trustworthy page for an accountant: monthly plans, how switching works and a contact form.', tags: ['accountant', 'bookkeeping', 'tax', 'finance', 'consulting', 'law'], goals: ['leads'],
      prompt: 'Primary outcome: get small business owners to book a free first call.',
      sections: [
        nav('Ledger & Co Bookkeeping', L, 'Book a free call'),
        { block: 'hero-split', c: { kicker: 'Bookkeeping for small businesses', title: 'Clear books. Calm tax season.', lead: 'We handle invoices, VAT and payroll every month, so you always know where your business stands.', cta: { label: 'Book a free call' }, cta2: { label: 'See plans', href: '#services' }, photo: 'bookkeeping-firm--2', alt: 'Bookkeeper and café owner reviewing invoices on a tablet' } },
        { block: 'svc-packages', c: { id: 'services', kicker: 'Plans', title: 'One monthly price, no hourly bills', items: [
          { name: 'Starter', price: '$90', per: '/ month', desc: 'Sole traders and freelancers.', points: ['Up to 30 invoices', 'Quarterly VAT', 'Year-end tax return'], cta: 'Choose Starter' },
          { name: 'Business', price: '$190', per: '/ month', desc: 'Small companies with staff.', points: ['Up to 150 invoices', 'Monthly VAT and payroll', 'Monthly report call'], cta: 'Choose Business', main: true },
          { name: 'Growth', price: 'from $350', per: '/ month', desc: 'Several locations or online shops.', points: ['Unlimited invoices', 'Cash-flow forecast', 'Your own accountant'], cta: 'Talk to us' },
        ], foot: 'Switching from another accountant is free.' } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'Getting started', title: 'Switching takes about two weeks', steps: [{ when: 'Day 1', name: 'Free call', text: '20 minutes about your business and what you need.' }, { when: 'Week 1', name: 'We take over', text: 'We contact your old accountant and collect your records.' }, { when: 'Week 2', name: 'First monthly report', text: 'You see income, costs and taxes due, in plain words.' }] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'About', title: 'Numbers you can understand', paras: ['We work with cafés, shops, studios and trades. Most of our clients have never enjoyed bookkeeping, and that is fine.', 'You get one named accountant who answers your emails within a day.'], sign: 'Emma, founder', photo: 'bookkeeping-firm--1', alt: 'Bookkeeper meeting with a small business owner' } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Common questions', items: [{ q: 'Which software do you use?', a: 'We work in your tool or set one up for you. You never have to install anything.' }, { q: 'Can you fix old books?', a: 'Yes. We quote a one-off price to bring old records up to date.' }, { q: 'Do I need to come to your office?', a: 'No. Everything works online, but you are welcome for coffee.' }] } },
        { block: 'contact-hours', c: { kicker: 'Contact', title: 'Book a free first call', intro: 'Tell us a little about your business and we will call you back.', address: '56 Station Road', phone: '555 0140', email: 'hello@ledgerandco.com', cta: { label: 'Book a free call' }, hours: [['Monday to Friday', '8:30 – 17:00']] } },
        foot('Ledger & Co Bookkeeping', 'Bookkeeping for small businesses.', L, '56 Station Road · 555 0140'),
      ] });
  }

  // ── Food, shops and stays ──
  {
    const L = [{ id: 'services', label: 'Menu' }, { id: 'gallery', label: 'The room' }, { id: 'about', label: 'About' }, { id: 'contact', label: 'Book' }];
    T.push({ id: 'dinner-restaurant', name: 'Ember Restaurant', category: 'Food, shops and stays', niche: 'Restaurant', style: 'darkphoto',
      description: 'A moody restaurant page with a short menu, photos of the room and table booking.', tags: ['restaurant', 'bistro', 'bar', 'food', 'wine', 'dinner'], goals: ['bookings'],
      prompt: 'Primary outcome: get visitors to book a table.',
      sections: [
        nav('Ember Restaurant', L, 'Book a table'),
        { block: 'hero-fullbleed', c: { title: 'Dinner by the fire.', lead: 'A seasonal menu cooked over wood, natural wine and a room that stays warm all evening.', cta: { label: 'Book a table' }, cta2: { label: 'See the menu', href: '#services' }, photo: 'modern-restaurant--4', alt: 'Natural wine on a restaurant table' } },
        { block: 'svc-pricelist', c: { id: 'services', kicker: 'Menu', title: 'This week', intro: 'The menu changes with the market. Ask us about allergies.', groups: [
          { name: 'Small plates', items: [{ name: 'Grilled bread', desc: 'With cultured butter and sea salt.', price: '$6' }, { name: 'Charred leeks', desc: 'Hazelnut, brown butter.', price: '$11' }, { name: 'Raw beef', desc: 'Smoked egg yolk, pickles.', price: '$14' }] },
          { name: 'From the fire', items: [{ name: 'Whole trout', desc: 'Lemon, herbs, potatoes.', price: '$24' }, { name: 'Dry-aged pork', desc: 'Apple, mustard greens.', price: '$26' }, { name: 'Celeriac steak', desc: 'Mushroom jus, walnuts.', price: '$19' }] },
        ], foot: 'Five-course chef’s menu $58, wine pairing $35.' } },
        { block: 'gal-strip', c: { id: 'gallery', kicker: 'The room', title: 'Come hungry, stay late', photos: [{ photo: 'modern-restaurant--1', alt: 'Warm restaurant table set for dinner', cap: 'Twenty-eight seats and a counter' }, { photo: 'modern-restaurant--5', alt: 'Chef cooking in the kitchen', cap: 'Everything cooked over wood' }, { photo: 'modern-restaurant--3', alt: 'Seasonal dish in warm restaurant light', cap: 'Small plates to share' }, { photo: 'modern-restaurant--2', alt: 'Chef preparing seasonal vegetables', cap: 'Vegetables from two local farms' }] } },
        { block: 'about-quote', c: { id: 'about', kicker: 'About', quote: 'We cook what the farmers bring on Tuesday, over the same fire, for people who like to stay for one more glass.', by: 'Daniel, chef and owner' } },
        review('guest'),
        { block: 'contact-photo', c: { kicker: 'Book', title: 'Book a table', intro: 'Groups of seven or more, please call.', address: '21 Old Town Lane', phone: '555 0150', email: 'table@ember.com', hours: [['Wednesday to Saturday', '18:00 – 23:00'], ['Sunday lunch', '12:00 – 16:00']], cta: { label: 'Book a table' }, photo: 'modern-restaurant--6', alt: 'Waiter serving plates in the dining room' } },
        foot('Ember Restaurant', 'Wood-fire cooking and natural wine.', L, '21 Old Town Lane · 555 0150'),
      ] });
  }
  {
    const L = [{ id: 'about', label: 'The house' }, { id: 'services', label: 'Rooms' }, { id: 'faq', label: 'Good to know' }, { id: 'contact', label: 'Book' }];
    T.push({ id: 'seaside-villa', name: 'Casa Lumen Holiday Villa', category: 'Food, shops and stays', niche: 'Holiday rental', style: 'luxeserif',
      description: 'A quiet, premium holiday rental page with the house, the rooms, guest questions and direct booking.', tags: ['villa', 'holiday', 'rental', 'apartment', 'hotel', 'stay'], goals: ['bookings'],
      prompt: 'Primary outcome: get guests to check dates and book directly.',
      sections: [
        nav('Casa Lumen Holiday Villa', L, 'Check dates'),
        { block: 'hero-sideband', c: { kicker: 'Holiday house · by the sea', title: 'Slow mornings, sea views.', lead: 'A stone house for up to six guests, a terrace above the bay and a ten-minute walk to the beach.', cta: { label: 'Check dates' }, cta2: { label: 'See the rooms', href: '#services' }, photo: 'holiday-rental--1', alt: 'Casa Lumen at dusk' } },
        { block: 'about-quote', c: { id: 'about', kicker: 'The house', quote: 'We restored my grandmother’s house so that guests could have what she had: shade at noon, the sea at sunset and nowhere to be.', by: 'Laura, your host' } },
        { block: 'svc-altrows', c: { id: 'services', kicker: 'Inside and out', title: 'Room to do nothing', items: [
          { photo: 'holiday-rental--2', alt: 'Terrace with sea view', name: 'The terrace', desc: 'A long table under the vines, a barbecue and loungers facing the bay.', price: 'Sunset at 20:10 in July', link: 'Check dates' },
          { photo: 'holiday-rental--4', alt: 'Bedroom with soft light', name: 'Three bedrooms', desc: 'Linen sheets, blackout shutters and air conditioning in every room. Two bathrooms.', price: 'From $220 a night', link: 'See prices' },
        ] } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Good to know', title: 'Before you book', items: [{ q: 'How long is the minimum stay?', a: 'Three nights, seven in July and August.' }, { q: 'Is there parking?', a: 'Yes, one private space next to the house.' }, { q: 'Can we bring a dog?', a: 'Small dogs are welcome, $15 a night.' }, { q: 'How do we pay?', a: '30% to book, the rest two weeks before arrival.' }] } },
        { block: 'contact-photo', c: { kicker: 'Book', title: 'Check your dates', intro: 'Book directly with us for the best price.', address: '7 Cove Road, Seaview', phone: '555 0116', email: 'stay@casalumen.com', hours: [['Check-in', 'from 15:00'], ['Check-out', 'by 10:00']], cta: { label: 'Check dates' }, photo: 'holiday-rental--3', alt: 'Bright living room' } },
        foot('Casa Lumen Holiday Villa', 'A stone holiday house by the sea.', L, 'Seaview · stay@casalumen.com'),
      ] });
  }

  // ── Portfolio and personal ──
  {
    const L = [{ id: 'services', label: 'Packages' }, { id: 'about', label: 'About' }, { id: 'reviews', label: 'Kind words' }, { id: 'contact', label: 'Enquire' }];
    T.push({ id: 'wedding-photos', name: 'Light & Vow Wedding Photography', category: 'Creators and portfolios', niche: 'Wedding photographer', style: 'gallery',
      description: 'A quiet portfolio for a photographer: big images, simple packages and an enquiry form.', tags: ['photographer', 'wedding', 'portfolio', 'artist', 'creative'], goals: ['leads'],
      prompt: 'Primary outcome: get couples to check if their date is free.',
      sections: [
        nav('Light & Vow Wedding Photography', L, 'Check your date'),
        { block: 'hero-fullbleed', c: { title: 'Your day, as it felt.', lead: 'Natural wedding photography, wherever you marry. No stiff poses, just your people and your light.', cta: { label: 'Check your date' }, cta2: { label: 'See packages', href: '#services' }, photo: 'wedding-photographer--1', alt: 'Newly married couple holding hands outside a ceremony' } },
        { block: 'svc-packages', c: { id: 'services', kicker: 'Packages', title: 'Simple choices', items: [
          { name: 'Ceremony', price: '$900', desc: 'Up to 4 hours.', points: ['Ceremony and portraits', 'About 300 edited photos', 'Online gallery in 4 weeks'], cta: 'Enquire' },
          { name: 'Full day', price: '$1,900', desc: 'Getting ready to first dance.', points: ['Up to 10 hours', 'About 700 edited photos', 'Second photographer'], cta: 'Enquire', main: true },
          { name: 'Elopement', price: '$650', desc: 'Two people, one beautiful place.', points: ['Up to 2 hours', 'Location ideas', 'About 150 photos'], cta: 'Enquire' },
        ] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'About', title: 'I stay in the background', paras: ['I photograph about twenty weddings a year, so every couple gets my full attention.', 'You will hardly notice me on the day, and you will see everything in the photos.'], sign: 'Kate, photographer', photo: 'wedding-photographer--2', alt: 'A joyful newly married couple leaving their ceremony' } },
        review('couple'),
        { block: 'contact-band', c: { title: 'Is your date still free?', lead: 'Send me your date and place. I reply within two days.', cta: { label: 'Check your date' }, cta2: { label: 'Email me' }, address: 'Based by the coast, travelling everywhere', phone: '555 0117', hours: 'Replies within 2 days' } },
        foot('Light & Vow Wedding Photography', 'Natural wedding photography.', L, 'Travelling everywhere · hello@lightandvow.com'),
      ] });
  }
  {
    const L = [{ id: 'about', label: 'Studio' }, { id: 'services', label: 'Services' }, { id: 'process', label: 'Process' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'interior-studio', name: 'Studio Nord Interior Design', category: 'Creators and portfolios', niche: 'Interior designer', style: 'magazine',
      description: 'An editorial page for a designer: big headline, a studio story, services and how a project runs.', tags: ['interior', 'designer', 'architect', 'portfolio', 'studio', 'home'], goals: ['leads'],
      prompt: 'Primary outcome: get visitors to book a first consultation.',
      sections: [
        nav('Studio Nord Interior Design', L, 'Book a consultation'),
        { block: 'hero-bigtype', c: { title: 'Rooms that feel like you.', lead: 'Interior design for homes and small workplaces, from one room to a full renovation.', cta: { label: 'Book a consultation' }, cta2: { label: 'How it works', href: '#process' }, photo: 'interior-designer--1', alt: 'Warm contemporary living room with natural materials' } },
        { block: 'about-letter', c: { id: 'about', kicker: 'Studio', title: 'Natural materials, honest budgets', paras: ['We design with wood, stone, linen and good light, and we keep what you already love.', 'Every project starts with a budget we agree on together and stick to.'], sign: 'Olivia, designer', photo: 'interior-designer--2', alt: 'Interior designer arranging material samples over a floor plan' } },
        { block: 'svc-pricelist', c: { id: 'services', kicker: 'Services', title: 'Ways to work together', groups: [
          { name: 'Advice', items: [{ name: 'Home consultation', desc: 'Two hours at your place, notes the next day.', price: '$150' }, { name: 'Colour and materials plan', desc: 'One room, samples included.', price: '$350' }] },
          { name: 'Design', items: [{ name: 'One room', desc: 'Layout, shopping list and 3D views.', price: 'from $900' }, { name: 'Full home', desc: 'Design and site visits during the works.', price: 'on request' }] },
        ] } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'Process', title: 'How a project runs', steps: [{ when: 'Week 1', name: 'Consultation', text: 'We visit, listen and measure.' }, { when: 'Weeks 2–4', name: 'Design', text: 'Two layout options, materials and a full price list.' }, { when: 'After', name: 'Making it real', text: 'We order, check deliveries and visit the site.' }] } },
        { block: 'faq-split', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', cta: { label: 'Ask us' }, items: [{ q: 'Do you work outside the city?', a: 'Yes, anywhere within a day’s drive, and online for single rooms.' }, { q: 'Can I use my own builder?', a: 'Of course. We send them drawings they can work from.' }, { q: 'How far ahead do you book?', a: 'Usually four to six weeks.' }] } },
        { block: 'contact-hours', c: { kicker: 'Contact', title: 'Tell us about your space', intro: 'Photos and a rough budget help us reply faster.', address: '9 Garden Row', phone: '555 0180', email: 'studio@studionord.com', cta: { label: 'Book a consultation' }, hours: [['Monday to Friday', '9:00 – 17:00']] } },
        foot('Studio Nord Interior Design', 'Interior design for homes and workplaces.', L, '9 Garden Row · 555 0180'),
      ] });
  }

  // ── Education and community ──
  {
    const L = [{ id: 'services', label: 'Lessons' }, { id: 'process', label: 'How it works' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'maths-tutor', name: 'Maths Tutoring with Emily', category: 'Education and community', niche: 'Private tutor', style: 'product',
      description: 'A clear tutor page with lesson plans, how lessons work, parent questions and a booking button.', tags: ['tutor', 'teacher', 'lessons', 'school', 'course', 'coaching'], goals: ['bookings'],
      prompt: 'Primary outcome: get parents to book a free trial lesson.',
      sections: [
        nav('Maths Tutoring with Emily', L, 'Book a trial'),
        { block: 'hero-centered', c: { kicker: 'Maths tutoring for ages 10 to 18', title: 'Maths that finally makes sense.', lead: 'One-to-one lessons online or at home, planned around your child’s school and exams.', cta: { label: 'Book a free trial' }, cta2: { label: 'See lessons', href: '#services' }, photo: 'independent-tutor--1', alt: 'A tutor helping a teenager work through a maths problem' } },
        { block: 'svc-packages', c: { id: 'services', kicker: 'Lessons', title: 'Pick a plan', items: [
          { name: 'Single lesson', price: '$25', per: '/ 60 min', desc: 'Before a test or for one topic.', points: ['Online or in person', 'Notes after each lesson'], cta: 'Book a lesson' },
          { name: 'Weekly', price: '$90', per: '/ month', desc: 'One lesson every week.', points: ['Same day and time', 'Homework help by message', 'Short report for parents'], cta: 'Start weekly', main: true },
          { name: 'Exam prep', price: '$160', per: '/ 8 lessons', desc: 'For the state graduation exam.', points: ['Past papers', 'Mock exam', 'Final review'], cta: 'Start exam prep' },
        ] } },
        { block: 'proc-row', c: { id: 'process', kicker: 'How it works', title: 'Three steps to calmer maths', steps: [{ name: 'Free trial lesson', text: '30 minutes to see where your child is and what feels hard.' }, { name: 'A plan', text: 'Topics in the right order, linked to the school year.' }, { name: 'Steady progress', text: 'Short notes after each lesson so parents know what we covered.' }] } },
        review('parent'),
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Parents often ask', items: [{ q: 'Do online lessons work?', a: 'Yes. We use a shared whiteboard, and most students like not having to travel.' }, { q: 'Can we pause in the summer?', a: 'Of course. Weekly plans pause any month you like.' }, { q: 'What if we miss a lesson?', a: 'Cancel 24 hours before and we move it to another day.' }] } },
        { block: 'contact-band', c: { title: 'Book a free trial lesson', lead: 'Pick a time that suits you. No payment until after the trial.', cta: { label: 'Book a free trial' }, cta2: { label: 'Message Emily' }, address: 'Online or in the city', phone: '555 0190', hours: 'Lessons Mon–Sat' } },
        foot('Maths Tutoring with Emily', 'One-to-one maths tutoring.', L, 'Online and in person · emily@mathswithemily.com'),
      ] });
  }
  {
    const L = [{ id: 'about', label: 'About' }, { id: 'process', label: 'Help out' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'food-bank', name: 'Common Table Food Bank', category: 'Education and community', niche: 'Community nonprofit', style: 'colorblock',
      description: 'A warm, bold page for a community group: what you do, how to help, and how to get food or give it.', tags: ['nonprofit', 'charity', 'community', 'volunteer', 'association', 'club'], goals: ['donations', 'volunteers'],
      prompt: 'Primary outcome: get visitors to volunteer or donate.',
      sections: [
        nav('Common Table Food Bank', L, 'Volunteer'),
        { block: 'hero-bigtype', c: { title: 'Good food should not go to waste.', lead: 'We collect fresh food from shops and markets and share it with families in our neighbourhood, every week.', cta: { label: 'Volunteer with us' }, cta2: { label: 'Get food', href: '#faq' }, photo: 'community-nonprofit--1', alt: 'Volunteers sorting fresh food at a community table' } },
        { block: 'marquee', c: { words: ['Collect', 'Sort', 'Share', 'Every Saturday', 'Everyone welcome'] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'About', title: 'Neighbours helping neighbours', paras: ['Common Table started with three friends and one car. Today local shops give us their extra food, and volunteers sort it into boxes every Saturday.', 'Anyone who needs food can come. No forms, no questions.'], sign: 'The Common Table team', photo: 'community-nonprofit--2', alt: 'Volunteers sharing a crate of fresh food' } },
        { block: 'proc-row', c: { id: 'process', kicker: 'Help out', title: 'Three ways to help', steps: [{ name: 'Give two hours', text: 'Sort and pack food on a Saturday morning.' }, { name: 'Drive for us', text: 'Pick up from shops on weekday evenings.' }, { name: 'Donate', text: 'Every $10 pays for fuel and boxes for one week.' }] } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Getting food, giving food', items: [{ q: 'How do I get food?', a: 'Come on Saturday between 11:00 and 13:00. Bring a bag.' }, { q: 'My shop has extra food. Can you take it?', a: 'Yes, please call us. We pick up the same day.' }, { q: 'Can children volunteer?', a: 'From 14 with a parent, from 16 on their own.' }] } },
        { block: 'contact-band', c: { title: 'Come by on Saturday.', lead: 'Volunteers, donors and hungry neighbours are all welcome.', cta: { label: 'Volunteer with us' }, cta2: { label: 'Donate' }, address: 'Community hall, 3 Church Square', phone: '555 0200', hours: 'Sat 9–13' } },
        foot('Common Table Food Bank', 'Sharing good food in our neighbourhood.', L, '3 Church Square · 555 0200'),
      ] });
  }

  // ── Launches and events ──
  {
    const L = [{ id: 'process', label: 'Programme' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Tickets' }];
    T.push({ id: 'workshop-day', name: 'Small Business Workshop Day', category: 'Selling and events', niche: 'Workshop event', style: 'bigtype',
      description: 'A loud event page with the programme, what to expect and a ticket button.', tags: ['event', 'workshop', 'conference', 'meetup', 'festival', 'class'], goals: ['tickets'],
      prompt: 'Primary outcome: get visitors to buy a ticket.',
      sections: [
        nav('Small Business Workshop Day', L, 'Get a ticket'),
        { block: 'hero-bigtype', c: { title: 'One day. Build something real.', lead: 'A hands-on workshop day for small business owners: website, photos and social posts, done by 5 pm.', cta: { label: 'Get a ticket · $49' }, cta2: { label: 'See the programme', href: '#process' }, photo: 'event-workshop--3', alt: 'Small business owners at a hands-on workshop' } },
        { block: 'marquee', c: { words: ['Saturday 14 March', 'One day', 'Hands-on', 'Lunch included', '40 seats'] } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'Programme', title: 'How the day runs', steps: [{ when: '9:30', name: 'Coffee and your goal', text: 'Pick one thing you want finished by the end of the day.' }, { when: '10:00', name: 'Build', text: 'Short demos, then you work with a coach at your table.' }, { when: '13:00', name: 'Lunch', text: 'Local food, and time to meet the others.' }, { when: '14:00', name: 'Finish and share', text: 'Polish your work and show it to the room.' }] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'About', title: 'Small groups, real help', paras: ['Forty seats, five coaches. You spend the day doing, not listening.', 'Bring your laptop and your logo. We bring the rest.'], sign: 'The workshop team', photo: 'event-workshop--1', alt: 'A small team reviewing work together' } },
        { block: 'faq-split', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', cta: { label: 'Ask us' }, items: [{ q: 'Do I need experience?', a: 'No. The coaches help every level.' }, { q: 'What is included?', a: 'The workshop, coaching, lunch and coffee all day.' }, { q: 'Can I get a refund?', a: 'Yes, up to 7 days before the event.' }, { q: 'Is there an invoice?', a: 'Yes, every ticket comes with an invoice for your business.' }] } },
        { block: 'contact-band', c: { title: 'Grab a seat before they go.', lead: 'Forty seats, first come first served.', cta: { label: 'Get a ticket · $49' }, cta2: { label: 'Email us' }, address: 'The Hub, 5 Mill Street', phone: '555 0210', hours: 'Sat 14 March, 9:30–17:00' } },
        foot('Small Business Workshop Day', 'Hands-on workshop days for small businesses.', L, 'The Hub, 5 Mill Street · hello@workshopday.com'),
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Pricing' }, { id: 'process', label: 'How it works' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Start' }];
    T.push({ id: 'app-launch', name: 'Planwell Planner App', category: 'Selling and events', niche: 'App launch', style: 'bento',
      description: 'A modern launch page for an app or online product: what it does, pricing and a sign-up button.', tags: ['app', 'saas', 'startup', 'launch', 'product', 'software'], goals: ['signups'],
      prompt: 'Primary outcome: get visitors to start a free trial.',
      sections: [
        nav('Planwell Planner App', L, 'Start free'),
        { block: 'hero-bento', c: { title: 'Plan your team’s week in minutes.', lead: 'Shifts, tasks and time off in one simple board. Made for small teams who hate spreadsheets.', cta: { label: 'Start free' }, cta2: { label: 'See pricing', href: '#services' }, photo: 'event-workshop--1', alt: 'Small team planning around a laptop', badge: { ring: 'new · just launched · new · just launched · ', mid: '★' }, tiles: [{ name: '14 days free', text: 'No card needed to start.' }, { name: 'Works on phones', text: 'Your team sees the plan wherever they are.' }] } },
        { block: 'svc-packages', c: { id: 'services', kicker: 'Pricing', title: 'Simple plans', items: [
          { name: 'Small', price: '$0', per: '/ month', desc: 'Up to 5 people.', points: ['Weekly board', 'Time-off requests', 'Phone app'], cta: 'Start free' },
          { name: 'Team', price: '$4', per: '/ person / month', desc: 'For growing teams.', points: ['Everything in Small', 'Shift swaps', 'Reports'], cta: 'Start 14-day trial', main: true },
          { name: 'Business', price: 'Talk to us', desc: 'Several locations.', points: ['Everything in Team', 'Locations', 'Priority help'], cta: 'Contact us' },
        ] } },
        { block: 'proc-row', c: { id: 'process', kicker: 'How it works', title: 'Up and running before lunch', steps: [{ name: 'Add your team', text: 'Invite people by email or phone number.' }, { name: 'Plan the week', text: 'Drag shifts and tasks onto the board.' }, { name: 'Everyone knows', text: 'Your team gets the plan on their phones.' }] } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Before you start', items: [{ q: 'Do I need a card for the trial?', a: 'No. You only add a card if you decide to stay.' }, { q: 'Can I import from a spreadsheet?', a: 'Yes, paste your list and Planwell sets up the team.' }, { q: 'Where is my data stored?', a: 'On servers in the EU.' }] } },
        { block: 'contact-band', c: { title: 'Try Planwell with your team.', lead: 'Free for up to 5 people, forever.', cta: { label: 'Start free' }, cta2: { label: 'Book a demo' }, address: 'Made by a small team', phone: 'hello@planwell.app', hours: 'Help Mon–Fri' } },
        foot('Planwell Planner App', 'Simple weekly planning for small teams.', L, 'hello@planwell.app'),
      ] });
  }

  root.SBST_TEMPLATES2 = T;
  if (typeof module !== 'undefined') module.exports = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
