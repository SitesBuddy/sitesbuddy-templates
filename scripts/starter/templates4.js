/* SitesBuddy example pages, batch 4 (Robert 2026-12-18: "yes to all"):
   ten common small-business niches that were missing. Photos are Pexels,
   baked in as WebP (credits in PHOTO-CREDITS-pexels.txt). Neutral places,
   555 phone numbers, prices in dollars, reviews ask for a real one, and an
   About section on every page. */
(function (root) {
  'use strict';
  const T = [];
  const nav = (brand, links, cta) => ({ block: 'nav', c: { brand, links, cta: { label: cta } } });
  const realReview = (who) => 'Add a short review from a real ' + who + ' here. One or two honest sentences work best.';
  const TIP = 'Tip: copy a review from your Google profile, with permission.';
  const reviews3 = (who, by) => ({ block: 'rev-cards', c: { id: 'reviews', kicker: 'Kind words', title: 'What people say', items: [1, 2, 3].map(() => ({ text: realReview(who), by })), note: TIP } });

  // ── Food, shops and stays ──
  {
    const L = [{ id: 'services', label: 'Menu' }, { id: 'about', label: 'About us' }, { id: 'gallery', label: 'Inside' }, { id: 'contact', label: 'Visit' }];
    T.push({ id: 'corner-bakery', name: 'Crumb & Co Bakery & Café', category: 'Food, shops and stays', niche: 'Café and bakery', style: 'craft', width: 'wide',
      description: 'A warm café and bakery page with a menu and prices, the baker’s story, photos and opening hours.', tags: ['cafe', 'bakery', 'coffee', 'bread', 'pastry', 'breakfast'], goals: ['visits'],
      prompt: 'Primary outcome: get people to drop in or order a cake.',
      sections: [
        nav('Crumb & Co Bakery & Café', L, 'Order a cake'),
        { block: 'hero-collage', c: { title: 'Bread from the oven, coffee from the bar.', lead: 'A neighbourhood café and bakery. Sourdough, pastries and good coffee from early morning.', cta: { label: 'See the menu', href: '#services' }, cta2: { label: 'Order a cake' }, photos: ['cafe--4', 'cafe--6', 'cafe--5'], alt: 'Fresh bread and coffee at the Crumb & Co café and bakery', badge: { ring: 'baked this morning · baked this morning · ', mid: '☕' } } },
        { block: 'marquee', c: { words: ['Sourdough', 'Croissants', 'Flat whites', 'Cakes to order', 'Open from 7'] } },
        { block: 'svc-menu', c: { id: 'services', kicker: 'Menu', title: 'Today at the counter', groups: [
          { name: 'Coffee', items: [{ name: 'Espresso', price: '$2.80' }, { name: 'Flat white', price: '$4.20' }, { name: 'Oat latte', desc: 'Any coffee with oat milk, no extra charge.', price: '$4.50' }] },
          { name: 'Bakery', items: [{ name: 'Butter croissant', price: '$3.50' }, { name: 'Cinnamon bun', price: '$4' }, { name: 'Sourdough loaf', desc: 'Baked every morning, best before noon.', price: '$7' }] },
        ], foot: 'Cakes to order with two days’ notice.' } },
        { block: 'about-letter', c: { id: 'about', kicker: 'About us', title: 'We start baking before the street wakes up', paras: ['Crumb & Co is a small family bakery. Everything on the counter is made in our kitchen behind the shop, the same morning.', 'We keep the menu short so every loaf and pastry gets our full attention.'], sign: 'Lena and Tom, bakers', photo: 'cafe--3', alt: 'Barista making coffee behind the counter' } },
        { block: 'gal-duo', c: { id: 'gallery', kicker: 'Inside', title: 'Pull up a chair', photos: [{ photo: 'cafe--1', alt: 'Bright café counter with plants', cap: 'The front room' }, { photo: 'cafe--2', alt: 'Shelves of fresh bread and pastries', cap: 'The morning shelves' }] } },
        reviews3('guest', 'Name · regular'),
        { block: 'contact-hours', c: { kicker: 'Visit', title: 'Come by for breakfast', intro: 'Seats inside and a small bench outside.', address: '48 Market Street', phone: '555 0140', email: 'hello@crumbandco.com', cta: { label: 'Order a cake' }, hours: [['Monday to Friday', '7:00 – 17:00'], ['Saturday', '8:00 – 15:00'], ['Sunday', 'Closed']] } },
        { block: 'footer-center', c: { brand: 'Crumb & Co Bakery & Café', text: 'Neighbourhood café and bakery.', links: L, small: '48 Market Street · 555 0140' } },
      ] });
  }

  // ── Services ──
  {
    const L = [{ id: 'services', label: 'Services' }, { id: 'process', label: 'How it works' }, { id: 'about', label: 'About us' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Get a quote' }];
    T.push({ id: 'home-cleaning', name: 'Fresh Nest Cleaning', category: 'Services', niche: 'Cleaning service', style: 'scandi', p: 2,
      description: 'A tidy cleaning service page: what is included, clear prices, how booking works and a quote button.', tags: ['cleaning', 'cleaner', 'housekeeping', 'office', 'home', 'maid'], goals: ['leads'],
      prompt: 'Primary outcome: get the visitor to ask for a quote or book a first clean.',
      sections: [
        nav('Fresh Nest Cleaning', L, 'Get a quote'),
        { block: 'hero-split', c: { kicker: 'Home and office cleaning', title: 'Come home to a clean house.', lead: 'Regular and one-off cleaning by the same friendly team. We bring the supplies, you get your weekend back.', cta: { label: 'Get a free quote' }, cta2: { label: 'See prices', href: '#services' }, note: 'Insured · eco-friendly products · same cleaner every visit', photo: 'cleaning--1', alt: 'Two cleaners wiping down a bright kitchen' } },
        { block: 'svc-numbered', c: { id: 'services', kicker: 'Services', title: 'Pick the clean you need', intro: 'Prices are for a two-bedroom home. We confirm the price before the first visit.', items: [
          { name: 'Regular clean', desc: 'Weekly or every two weeks: kitchen, bathrooms, floors and dusting.', price: 'from $85' },
          { name: 'Deep clean', desc: 'Inside cupboards, oven, behind furniture. Good for spring or a fresh start.', price: 'from $190' },
          { name: 'Move-out clean', desc: 'Empty home, ready for the next people or the landlord check.', price: 'from $220' },
          { name: 'Office clean', desc: 'Early morning or evening, so your team never notices us.', price: 'Ask for a quote' },
        ] } },
        { block: 'proc-cards', c: { id: 'process', kicker: 'How it works', title: 'Booked in three steps', steps: [
          { name: 'Tell us about your home', text: 'Rooms, pets and anything we should know. A photo or two helps.' },
          { name: 'Get your price', text: 'We reply the same day with a fixed price and a time slot.' },
          { name: 'We clean, you check', text: 'Not happy with something? Tell us within 24 hours and we come back for free.' },
        ] } },
        { block: 'about-wide', c: { id: 'about', kicker: 'About us', title: 'A small team you can trust with your keys', paras: ['Fresh Nest is a local, family-run cleaning company. Every cleaner is employed by us, trained by us and insured.', 'You get the same cleaner each visit, so they learn how you like things done.'], sign: 'Rachel, founder', photo: 'cleaning--3', alt: 'Cleaner in a red uniform carrying a bucket' } },
        reviews3('customer', 'Name · regular clean'),
        { block: 'faq-cards', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', items: [{ q: 'Do I need to be home?', a: 'No. Many customers leave a key or a code. We lock up and send a message when we are done.' }, { q: 'Do you bring supplies?', a: 'Yes, all products and equipment. Tell us if you prefer your own.' }, { q: 'What about pets?', a: 'We love them. Just tell us when you book so we keep doors closed.' }, { q: 'Can I skip a week?', a: 'Yes, with 48 hours’ notice and no fee.' }] } },
        { block: 'cta-boxed', c: { title: 'Get your free quote today.', lead: 'Tell us about your home and we reply within a few hours.', cta: { label: 'Get a free quote' }, cta2: { label: 'Call 555 0150', href: 'tel:5550150' }, info: 'City and nearby towns · Monday to Saturday · hello@freshnest.com' } },
        { block: 'footer-columns', c: { brand: 'Fresh Nest Cleaning', text: 'Home and office cleaning, same cleaner every visit.', links: L, cols: [{ title: 'Contact', lines: ['555 0150', 'hello@freshnest.com'] }, { title: 'Hours', lines: ['Monday to Saturday', '7:00 – 19:00'] }], small: '© Fresh Nest Cleaning' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Jobs and prices' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Call' }];
    T.push({ id: 'plumber-handyman', name: 'Pipe & Fix Plumbing', category: 'Services', niche: 'Plumber and handyman', style: 'colorblock',
      description: 'A bold trades page for a plumber or handyman: common jobs with prices, emergency call-outs and a big call button.', tags: ['plumber', 'handyman', 'repair', 'heating', 'boiler', 'trades', 'emergency'], goals: ['calls'],
      prompt: 'Primary outcome: get the visitor to call now or send a photo of the job.',
      sections: [
        nav('Pipe & Fix Plumbing', L, 'Call 555 0160'),
        { block: 'hero-sideband', c: { kicker: 'Plumbing, heating and small repairs', title: 'Leaks fixed. Jobs done.', lead: 'A local plumber and handyman for homes and small shops. Fixed prices for common jobs and a real person on the phone.', cta: { label: 'Call 555 0160', href: 'tel:5550160' }, cta2: { label: 'See prices', href: '#services' }, photo: 'plumber--1', alt: 'Plumber fitting steel pipes' } },
        { block: 'trust-strip', c: { items: ['Licensed and insured', 'Fixed prices', 'Same-day emergencies', 'Clean and tidy'] } },
        { block: 'svc-bento', c: { id: 'services', kicker: 'Jobs and prices', title: 'What we fix most often', items: [
          { name: 'Leaks and drips', desc: 'Taps, pipes, toilets and showers.', price: 'from $65', photo: 'plumber--2', alt: 'Hands adjusting a boiler' },
          { name: 'Blocked drains', desc: 'Sinks, showers and toilets cleared.', price: 'from $80' },
          { name: 'Boiler and heating', desc: 'Service, repair and radiator bleeding.', price: 'from $95' },
          { name: 'Handyman hour', desc: 'Shelves, doors, flat-pack and small fixes.', price: '$55 per hour' },
          { name: 'Emergency call-out', desc: 'Nights, weekends and holidays.', price: '$120' },
        ] } },
        { block: 'about-twocol', c: { id: 'about', kicker: 'About', title: 'One plumber, one van, no call centre.', paras: ['I have fixed pipes and boilers for years, first for a big company and now on my own.', 'You always get the price before I start, and I clean up before I leave.'], sign: 'Dan, plumber and handyman', ghost: 'Fix' } },
        { block: 'gal-duo', c: { id: 'gallery', kicker: 'On the job', title: 'Right tools, done properly', photos: [{ photo: 'plumber--4', alt: 'Plumber fitting a radiator pipe', cap: 'Heating work' }, { photo: 'plumber--3', alt: 'Tools hanging on a workshop wall', cap: 'Ready for any job' }] } },
        { block: 'faq-split', c: { id: 'faq', kicker: 'Questions', title: 'Before you call', cta: { label: 'Call 555 0160', href: 'tel:5550160' }, items: [{ q: 'How fast can you come?', a: 'Emergencies the same day. Other jobs usually within a few days.' }, { q: 'Can I send a photo first?', a: 'Yes. Send a photo and I can often give you a price straight away.' }, { q: 'Do you charge for a quote?', a: 'No, quotes are free.' }, { q: 'How can I pay?', a: 'Card, cash or bank transfer, with a proper invoice.' }] } },
        { block: 'cta-giant', c: { title: 'Water where it shouldn’t be? Call now.', cta: { label: 'Call 555 0160', href: 'tel:5550160' }, cta2: { label: 'Send a photo' }, info: 'City and 20 km around · every day 7:00 – 22:00' } },
        { block: 'footer-strip', c: { brand: 'Pipe & Fix Plumbing', links: L, small: '555 0160 · hello@pipeandfix.com' } },
      ] });
  }
  {
    const L = [{ id: 'about', label: 'About' }, { id: 'services', label: 'Practice areas' }, { id: 'faq', label: 'Fees' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'law-office', name: 'Hart Law Office', category: 'Services', niche: 'Lawyer and notary', style: 'luxeserif', p: 1, width: 'narrow',
      description: 'A calm, trustworthy page for a lawyer or notary: practice areas, how a first meeting works and clear fees.', tags: ['lawyer', 'law', 'attorney', 'notary', 'legal', 'solicitor'], goals: ['leads'],
      prompt: 'Primary outcome: get the visitor to book a first meeting.',
      sections: [
        nav('Hart Law Office', L, 'Book a meeting'),
        { block: 'hero-centered', c: { kicker: 'Family, property and business law', title: 'Clear legal advice, in plain words.', lead: 'We help people and small businesses with contracts, property, wills and family matters. You always know the next step and the cost.', cta: { label: 'Book a first meeting' }, cta2: { label: 'Practice areas', href: '#services' }, photo: 'lawyer--1', alt: 'Lawyer working on documents at her desk' } },
        { block: 'about-quote', c: { id: 'about', kicker: 'About the office', quote: 'Most people come to us at a stressful moment. Our job is to make it simpler, not to add more words.', by: 'Claire Hart, lawyer and notary', ghost: 'Hart' } },
        { block: 'svc-altrows', c: { id: 'services', kicker: 'Practice areas', title: 'How we can help', items: [
          { name: 'Property and real estate', desc: 'Buying or selling a home, leases and contracts checked before you sign.', photo: 'lawyer--2', alt: 'Two people reviewing legal documents', link: 'Ask about property' },
          { name: 'Wills and estates', desc: 'Wills, powers of attorney and help for families after a loss.', photo: 'lawyer--3', alt: 'Law book with scales of justice on a desk', link: 'Ask about a will' },
        ] } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'How we work', title: 'From first call to signed papers', steps: [{ when: 'Day 1', name: 'Short call', text: 'Tell us what is happening. We say if we can help and what it may cost.' }, { when: 'Meeting', name: 'First meeting', text: 'One hour, in the office or online. You leave with a written summary.' }, { when: 'After', name: 'We do the work', text: 'You get updates by email and a fixed price wherever we can.' }] } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Fees', title: 'Fees and practical questions', items: [{ q: 'What does a first meeting cost?', a: 'A one-hour first meeting is $150. If you go ahead, we take it off the final bill.' }, { q: 'Do you work with fixed fees?', a: 'Yes, for wills, property sales and standard contracts.' }, { q: 'Can we meet online?', a: 'Yes. Documents can be signed in the office or by secure e-signature where the law allows.' }] } },
        { block: 'contact-cards', c: { kicker: 'Contact', title: 'Book a first meeting', intro: 'Tell us briefly what it is about. Everything you share stays confidential.', phone: '555 0170', phoneNote: 'Weekdays, 9:00 – 17:00', email: 'office@hartlegal.com', emailNote: 'Reply within one working day', address: '12 Elm Avenue, 2nd floor', hours: 'Monday to Friday', cta: { label: 'Book a meeting' } } },
        { block: 'footer-center', c: { brand: 'Hart Law Office', text: 'Family, property and business law.', links: L, small: '12 Elm Avenue · 555 0170 · This page is general information, not legal advice.' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Services' }, { id: 'about', label: 'About us' }, { id: 'process', label: 'Booking' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Find us' }];
    T.push({ id: 'car-garage', name: 'Northside Car Repair', category: 'Services', niche: 'Car repair shop', style: 'energy', width: 'wide',
      description: 'A strong, practical garage page: services with prices, how booking a repair works and a big call button.', tags: ['garage', 'mechanic', 'car repair', 'auto', 'service', 'tyres'], goals: ['calls'],
      prompt: 'Primary outcome: get drivers to book a service or call about a repair.',
      sections: [
        nav('Northside Car Repair', L, 'Book a service'),
        { block: 'hero-fullbleed', c: { title: 'Honest repairs. Fair prices.', lead: 'Service, repairs and inspections for all makes. We call you before any extra work.', cta: { label: 'Book a service' }, cta2: { label: 'See prices', href: '#services' }, photo: 'garage--1', alt: 'Car on a lift in a repair workshop' } },
        { block: 'marquee', c: { words: ['All makes', 'Service and repairs', 'Tyres', 'Brakes', 'Inspections', 'Free estimates'] } },
        { block: 'svc-numbered', c: { id: 'services', kicker: 'Services', title: 'What we do', intro: 'Prices include labour. Parts are extra and always agreed first.', items: [
          { name: 'Yearly service', desc: 'Oil, filters, fluids and a full safety check.', price: 'from $140' },
          { name: 'Brakes', desc: 'Pads and discs checked, replaced and tested.', price: 'from $110' },
          { name: 'Tyres', desc: 'Fitting, balancing and storage for your second set.', price: 'from $25 per tyre' },
          { name: 'Diagnostics', desc: 'Warning light on? We find out why.', price: '$60' },
        ] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'About us', title: 'A family garage that explains things', paras: ['We are a small, independent garage. You talk to the mechanic who works on your car, not to a front desk.', 'If a repair can wait, we tell you. If it can’t, we show you why.'], sign: 'Mike, owner and mechanic', photo: 'garage--2', alt: 'Smiling mechanic leaning over a car engine' } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'Booking', title: 'How a repair works', steps: [{ when: 'Step 1', name: 'Book or call', text: 'Pick a time online or call us. Drop your car off on the way to work.' }, { when: 'Step 2', name: 'We check and call', text: 'We find the problem and call you with the price before we start.' }, { when: 'Step 3', name: 'Pick it up', text: 'Ready the same day for most jobs. We show you the old parts.' }] } },
        { block: 'faq-split', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', cta: { label: 'Call 555 0180', href: 'tel:5550180' }, items: [{ q: 'Do you work on all makes?', a: 'Yes, petrol, diesel and hybrid cars of all makes.' }, { q: 'Can I wait while you work?', a: 'For short jobs, yes. We have coffee and Wi-Fi.' }, { q: 'Do you have a courtesy car?', a: 'One small car, booked in advance and free for longer repairs.' }] } },
        { block: 'cta-split', c: { kicker: 'Find us', title: 'Bring your car in this week.', lead: 'Free estimate before any repair.', cta: { label: 'Book a service' }, cta2: { label: 'Call 555 0180', href: 'tel:5550180' }, info: '7 Mill Road · 555 0180 · Monday to Friday 7:30 – 18:00, Saturday 8:00 – 13:00', photo: 'garage--3', alt: 'Mechanic working in a bright garage' } },
        { block: 'footer-big', c: { brand: 'Northside', text: 'Independent car repair for all makes.', links: L, small: '7 Mill Road · 555 0180' } },
      ] });
  }

  // ── Health and beauty ──
  {
    const L = [{ id: 'services', label: 'Care' }, { id: 'about', label: 'About us' }, { id: 'gallery', label: 'Clinic' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Book' }];
    T.push({ id: 'pet-clinic', name: 'Paws & Whiskers Vet & Grooming', category: 'Health, beauty and fitness', niche: 'Vet and pet groomer', style: 'softpastel',
      description: 'A friendly vet and grooming page: check-ups and grooming prices, the team, and easy booking.', tags: ['vet', 'veterinarian', 'pet', 'dog', 'cat', 'grooming', 'groomer'], goals: ['bookings'],
      prompt: 'Primary outcome: get pet owners to book a check-up or a grooming appointment.',
      sections: [
        nav('Paws & Whiskers Vet & Grooming', L, 'Book a visit'),
        { block: 'hero-collage', c: { title: 'Happy pets, calm visits.', lead: 'Vet check-ups, vaccinations and gentle grooming under one roof, with time for every pet.', cta: { label: 'Book a visit' }, cta2: { label: 'See prices', href: '#services' }, photos: ['vet--6', 'vet--4', 'vet--5'], alt: 'Vets and groomers caring for dogs', badge: { ring: 'treats included · treats included · ', mid: '🐾' } } },
        { block: 'svc-cards', c: { id: 'services', kicker: 'Care', title: 'Vet care and grooming', items: [
          { name: 'Check-up and vaccines', desc: 'Yearly health check, vaccines and advice on food and weight.', price: 'from $55', photo: 'vet--1', alt: 'Vet examining a dog' },
          { name: 'Full groom', desc: 'Bath, cut, nails and ears. Small dogs about 90 minutes.', price: 'from $45', photo: 'vet--2', alt: 'Groomer styling a small dog' },
          { name: 'Puppy and kitten start', desc: 'First visit, vaccines plan and a goodie bag.', price: '$40', photo: 'vet--3', alt: 'Vet talking with a pet owner' },
        ] } },
        { block: 'about-wide', c: { id: 'about', kicker: 'About us', title: 'A small clinic that knows your pet by name', paras: ['We are two vets and one groomer who believe a visit should not be scary, for pets or for people.', 'We take our time, use treats generously and explain every step.'], sign: 'Dr. Kim and the team', photo: 'vet--8', alt: 'Vet and owner with a small dog in the clinic' } },
        { block: 'gal-duo', c: { id: 'gallery', kicker: 'The clinic', title: 'Calm rooms, gentle hands', photos: [{ photo: 'vet--7', alt: 'Dog on an examination table', cap: 'Examination room' }, { photo: 'vet--9', alt: 'Groomer trimming a terrier', cap: 'Grooming corner' }] } },
        { block: 'rev-center', c: { id: 'reviews', kicker: 'Kind words', text: realReview('pet owner'), by: 'Name · and their pet', note: TIP } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Before your visit', items: [{ q: 'Do you see cats too?', a: 'Yes, cats, dogs and small pets like rabbits.' }, { q: 'What if it is an emergency?', a: 'Call us right away. We keep emergency slots every day.' }, { q: 'My dog is nervous. Can you help?', a: 'Tell us when you book. We plan a quiet time and go slowly.' }] } },
        { block: 'contact-cards', c: { kicker: 'Book', title: 'Book a visit', intro: 'Parking right outside the door.', phone: '555 0190', phoneNote: 'Every day 8:00 – 19:00', email: 'hello@pawsandwhiskers.com', emailNote: 'Reply the same day', address: '22 Park Lane', hours: 'Monday to Saturday', cta: { label: 'Book a visit' } } },
        { block: 'footer-center', c: { brand: 'Paws & Whiskers Vet & Grooming', text: 'Vet care and grooming for happy pets.', links: L, small: '22 Park Lane · 555 0190' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Treatments' }, { id: 'process', label: 'First visit' }, { id: 'about', label: 'About me' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Book' }];
    T.push({ id: 'physio-studio', name: 'Move Well Physiotherapy', category: 'Health, beauty and fitness', niche: 'Physio and massage', style: 'calmnature', p: 1, width: 'narrow',
      description: 'A calm page for a physiotherapist or massage therapist: treatments and prices, the first visit and online booking.', tags: ['physio', 'physiotherapy', 'massage', 'therapist', 'rehab', 'sports injury', 'back pain'], goals: ['bookings'],
      prompt: 'Primary outcome: get the visitor to book a first assessment.',
      sections: [
        nav('Move Well Physiotherapy', L, 'Book a session'),
        { block: 'hero-split', c: { kicker: 'Physiotherapy and massage', title: 'Move without pain again.', lead: 'Hands-on treatment and simple exercises for back pain, sports injuries and stiff necks. One-to-one, never rushed.', cta: { label: 'Book an assessment' }, cta2: { label: 'See treatments', href: '#services' }, photo: 'physio--1', alt: 'Physiotherapist helping a patient with a leg exercise' } },
        { block: 'svc-pricelist', c: { id: 'services', kicker: 'Treatments', title: 'Treatments and prices', intro: 'All sessions are one-to-one in a private room.', groups: [
          { name: 'Physiotherapy', items: [{ name: 'First assessment', desc: '60 minutes, with a written plan.', price: '$80' }, { name: 'Follow-up', desc: '45 minutes.', price: '$60' }] },
          { name: 'Massage', items: [{ name: 'Sports massage', desc: '45 minutes, deep and focused.', price: '$55' }, { name: 'Relaxing massage', desc: '60 minutes, full body.', price: '$65' }] },
        ] } },
        { block: 'proc-cards', c: { id: 'process', kicker: 'First visit', title: 'What to expect', steps: [{ name: 'We talk', text: 'Where it hurts, since when, and what you want to get back to.' }, { name: 'We test', text: 'Gentle movement tests to find the cause, not only the sore spot.' }, { name: 'We treat', text: 'Hands-on treatment and two or three exercises to do at home.' }] } },
        { block: 'about-letter', c: { id: 'about', kicker: 'About me', title: 'I want you to need me less', paras: ['I am a qualified physiotherapist and massage therapist. I work with runners, office workers and people recovering from surgery.', 'My goal is simple: fewer visits, more moving. You leave every session knowing what to do next.'], sign: 'Elena, physiotherapist', photo: 'physio--2', alt: 'Physiotherapist treating a client’s shoulder' } },
        { block: 'rev-center', c: { id: 'reviews', kicker: 'Kind words', text: realReview('client'), by: 'Name · what they came in for', note: TIP } },
        { block: 'faq-accordion', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', items: [{ q: 'Do I need a doctor’s referral?', a: 'No. You can book directly.' }, { q: 'What should I wear?', a: 'Comfortable clothes you can move in, like shorts and a T-shirt.' }, { q: 'Can I claim it on insurance?', a: 'Many health insurers cover physiotherapy. You get a receipt to send them.' }] } },
        { block: 'contact-photo', c: { kicker: 'Book', title: 'Book your first session', address: '5 Garden Row, ground floor', phone: '555 0200', email: 'hello@movewellphysio.com', cta: { label: 'Book a session' }, photo: 'physio--3', alt: 'Calm treatment room', hours: [['Monday to Thursday', '8:00 – 20:00'], ['Friday', '8:00 – 16:00']] } },
        { block: 'footer-strip', c: { brand: 'Move Well Physiotherapy', links: L, small: '5 Garden Row · 555 0200' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Price list' }, { id: 'about', label: 'About' }, { id: 'gallery', label: 'Salon' }, { id: 'contact', label: 'Book' }];
    T.push({ id: 'nail-salon', name: 'Polish Room Nail Salon', category: 'Health, beauty and fitness', niche: 'Nail and beauty salon', style: 'bento', p: 2,
      description: 'A pretty nail and beauty salon page: a clear price list, the salon story and online booking.', tags: ['nails', 'manicure', 'pedicure', 'beauty', 'salon', 'facial', 'lashes'], goals: ['bookings'],
      prompt: 'Primary outcome: get visitors to book a manicure or treatment.',
      sections: [
        nav('Polish Room Nail Salon', L, 'Book now'),
        { block: 'hero-bento', c: { title: 'Nails you’ll keep looking at.', lead: 'Manicures, pedicures and facials in a bright, relaxed salon.', cta: { label: 'Book now' }, cta2: { label: 'Price list', href: '#services' }, photo: 'nails--1', alt: 'Manicurist filing a client’s nails', badge: { ring: 'gel · nail art · pedicure · facial · ', mid: '💅' }, tiles: [{ name: 'Gel that lasts', text: 'Up to three weeks of shine.' }, { name: 'Walk-ins', text: 'Ask at the desk, we often have a free chair.' }] } },
        { block: 'svc-menu', c: { id: 'services', kicker: 'Price list', title: 'Hands, feet and face', groups: [
          { name: 'Nails', items: [{ name: 'Classic manicure', price: '$25' }, { name: 'Gel manicure', price: '$38' }, { name: 'Nail art', desc: 'Per nail, simple to detailed.', price: 'from $3' }, { name: 'Pedicure', price: '$40' }] },
          { name: 'Beauty', items: [{ name: 'Express facial', desc: '30 minutes, cleanse and mask.', price: '$45' }, { name: 'Lash lift', price: '$50' }, { name: 'Brow shape and tint', price: '$22' }] },
        ], foot: 'Gift cards available at the desk.' } },
        { block: 'about-twocol', c: { id: 'about', kicker: 'About', title: 'A small salon with time for you.', paras: ['Polish Room is run by two nail technicians who love the details. We use clean tools for every client and gentle, good-quality products.', 'Come for a quick gel refresh or stay for the full treat with a facial and a coffee.'], sign: 'Jess and Amy' } },
        { block: 'gal-duo', c: { id: 'gallery', kicker: 'The salon', title: 'Bright, clean and calm', photos: [{ photo: 'nails--2', alt: 'Manicure in progress with black gloves', cap: 'Nail bar' }, { photo: 'nails--3', alt: 'Beautician applying a facial mask', cap: 'Beauty room' }] } },
        reviews3('client', 'Name · treatment'),
        { block: 'contact-hours', c: { kicker: 'Book', title: 'Find the salon', intro: 'First floor, above the flower shop.', address: '48 Market Street, first floor', phone: '555 0210', email: 'hello@polishroom.com', cta: { label: 'Book now' }, hours: [['Tuesday to Friday', '10:00 – 20:00'], ['Saturday', '9:00 – 16:00']] } },
        { block: 'footer-center', c: { brand: 'Polish Room Nail Salon', text: 'Nails and beauty, done with care.', links: L, small: '48 Market Street · 555 0210' } },
      ] });
  }

  // ── Education and community ──
  {
    const L = [{ id: 'about', label: 'About us' }, { id: 'services', label: 'Gatherings' }, { id: 'gallery', label: 'Life together' }, { id: 'faq', label: 'New here?' }, { id: 'contact', label: 'Visit' }];
    T.push({ id: 'community-church', name: 'Hillside Community Church', category: 'Education and community', niche: 'Church or community group', style: 'magazine', width: 'wide',
      description: 'A welcoming page for a church or community group: weekly gatherings, ways to help, a newcomer FAQ and where to find you.', tags: ['church', 'community', 'charity', 'volunteer', 'parish', 'group', 'faith'], goals: ['visits'],
      prompt: 'Primary outcome: help newcomers feel welcome and come to a gathering or volunteer.',
      sections: [
        nav('Hillside Community Church', L, 'Plan a visit'),
        { block: 'hero-bigtype', c: { title: 'Everyone is welcome here.', lead: 'A friendly community that meets every Sunday, shares meals and helps neighbours in need.', cta: { label: 'Plan your visit' }, cta2: { label: 'This week', href: '#services' }, photo: 'community--2', alt: 'Community gathered in a hall during a Sunday service' } },
        { block: 'about-twocol', c: { id: 'about', kicker: 'About us', title: 'A place to belong, whoever you are.', paras: ['Hillside is a community of families, students and older neighbours. Some have come for decades, some arrived last week.', 'We meet to sing, listen and eat together, and we look after people in our part of town.'], sign: 'The Hillside team', ghost: 'Welcome' } },
        { block: 'svc-checklist', c: { id: 'services', kicker: 'Gatherings', title: 'This week at Hillside', intro: 'Everything is free and open to all.', cta: { label: 'Plan your visit' }, items: [
          { name: 'Sunday gathering · 10:30', desc: 'Music, a short talk and coffee after. Kids’ corner for under-tens.' },
          { name: 'Community meal · Wednesday 18:00', desc: 'A warm dinner for anyone who would like company.' },
          { name: 'Food pantry · Saturday 9:00', desc: 'Groceries for families who need a hand this week.' },
          { name: 'Choir practice · Thursday 19:00', desc: 'No audition, just come and sing.' },
        ] } },
        { block: 'gal-duo', c: { id: 'gallery', kicker: 'Life together', title: 'More than Sundays', photos: [{ photo: 'community--1', alt: 'Volunteers sharing food at an outdoor table', cap: 'Saturday food pantry' }, { photo: 'community--3', alt: 'Volunteers helping a neighbour in a kitchen', cap: 'Helping neighbours' }] } },
        { block: 'faq-cards', c: { id: 'faq', kicker: 'New here?', title: 'Your first visit', items: [{ q: 'What should I wear?', a: 'Whatever you are comfortable in. Jeans are fine.' }, { q: 'What about my kids?', a: 'Children are welcome in the main hall or in the kids’ corner with our trained volunteers.' }, { q: 'Is there parking?', a: 'Yes, free parking behind the building and step-free entry.' }, { q: 'How can I help?', a: 'Join the meal team, the pantry or the choir. Ask anyone in a name badge.' }] } },
        { block: 'contact-hours', c: { kicker: 'Visit', title: 'Come and say hello', intro: 'Look for the green doors next to the park.', address: '3 Church Lane', phone: '555 0220', email: 'hello@hillsidecommunity.org', cta: { label: 'Plan your visit' }, hours: [['Sunday', '10:30 gathering'], ['Wednesday', '18:00 community meal'], ['Saturday', '9:00 food pantry']] } },
        { block: 'footer-columns', c: { brand: 'Hillside Community Church', text: 'A friendly community for everyone in the neighbourhood.', links: L, cols: [{ title: 'Contact', lines: ['555 0220', 'hello@hillsidecommunity.org'] }, { title: 'Find us', lines: ['3 Church Lane', 'Free parking'] }], small: '© Hillside Community' } },
      ] });
  }

  // ── Launches and events ──
  {
    const L = [{ id: 'services', label: 'Activities' }, { id: 'process', label: 'Programme' }, { id: 'about', label: 'About the club' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Sign up' }];
    T.push({ id: 'club-open-day', name: 'Riverside Sports Club Open Day', category: 'Selling and events', niche: 'School or club event', style: 'retro70', width: 'full',
      description: 'A cheerful event page for a school or club open day: what to try, the day’s programme, practical info and sign-up.', tags: ['school', 'club', 'event', 'open day', 'sports day', 'kids', 'summer camp'], goals: ['signups'],
      prompt: 'Primary outcome: get families to sign up for the open day.',
      sections: [
        nav('Riverside Sports Club Open Day', L, 'Sign up free'),
        { block: 'hero-bigtype', c: { title: 'Open Day. Come and play!', lead: 'Saturday 14 June, 10:00 – 15:00. Try football, tennis and golf for free with our coaches. All ages 6 to 14.', cta: { label: 'Sign up free' }, cta2: { label: 'See the programme', href: '#process' }, photo: 'club--2', alt: 'Children at football training with a coach' } },
        { block: 'marquee', c: { words: ['Free entry', 'Ages 6 to 14', 'Football', 'Tennis', 'Golf', 'Snacks and prizes'] } },
        { block: 'svc-cards', c: { id: 'services', kicker: 'Activities', title: 'Try three sports in one day', items: [
          { name: 'Football', desc: 'Fun drills and a short match on the big pitch.', photo: 'club--4', alt: 'Coach talking young players through a football drill' },
          { name: 'Tennis', desc: 'Rackets provided. Learn your first serve.', photo: 'club--3', alt: 'Children holding tennis rackets' },
          { name: 'Golf', desc: 'Putting and short swings on the practice green.', photo: 'club--1', alt: 'Children on a golf course' },
        ] } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'Programme', title: 'The day at a glance', steps: [{ when: '10:00', name: 'Welcome', text: 'Pick up your name badge and a map at the gate.' }, { when: '10:30', name: 'Taster sessions', text: 'Rotate between football, tennis and golf in small groups.' }, { when: '13:00', name: 'Lunch and games', text: 'Snacks on sale, family games on the lawn.' }, { when: '14:30', name: 'Mini tournament', text: 'Short matches and a small prize for every player.' }] } },
        { block: 'about-band', c: { id: 'about', title: 'A club run by parents and coaches, for kids who love to move.', facts: [{ big: 'Volunteer-run', text: 'Open to every child in town.' }, { big: 'Year-round', text: 'Football, tennis and golf in every season.' }, { big: 'All levels', text: 'Beginners welcome, no kit needed to start.' }] } },
        { block: 'faq-split', c: { id: 'faq', kicker: 'FAQ', title: 'Practical info', cta: { label: 'Sign up free' }, items: [{ q: 'What should kids bring?', a: 'Sports clothes, trainers, a water bottle and sun cream.' }, { q: 'Do parents need to stay?', a: 'Yes, for children under 10. Older children can be dropped off.' }, { q: 'What if it rains?', a: 'We move inside to the sports hall. Check this page in the morning.' }, { q: 'Is it really free?', a: 'Yes. Signing up just helps us plan groups.' }] } },
        { block: 'cta-giant', c: { title: 'See you on the field!', cta: { label: 'Sign up free' }, cta2: { label: 'Email the club', href: 'mailto:hello@riversidesc.org' }, info: 'Riverside Park sports ground · Saturday 14 June · 10:00 – 15:00' } },
        { block: 'footer-big', c: { brand: 'Riverside', text: 'Riverside Sports Club, for kids who love to move.', links: L, small: 'hello@riversidesc.org · 555 0230' } },
      ] });
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else root.SB_TEMPLATES4 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
