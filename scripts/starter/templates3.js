/* SitesBuddy example pages, batch 3 (Robert 2026-12-18: "redesign all, remove
   the ones you think can be removed"). The old Library templates rebuilt on the
   Starter Template blocks, keeping their business, text and baked photos.
   Old invented numbers, ratings and customer quotes are left out: reviews ask
   for a real one. Each page has its own section pattern, widths and footer. */
(function (root) {
  'use strict';
  const T = [];
  const nav = (brand, links, cta) => ({ block: 'nav', c: { brand, links, cta: { label: cta } } });
  const realReview = (who) => 'Add a short review from a real ' + who + ' here. One or two honest sentences work best.';
  const TIP = 'Tip: copy a review from your Google profile, with permission.';

  // ── Services ──
  {
    const L = [{ id: 'services', label: 'What we build' }, { id: 'process', label: 'How it works' }, { id: 'about', label: 'A recent project' }, { id: 'contact', label: 'Get a quote' }];
    T.push({ id: 'home-renovation', name: 'North & Beam Renovations', category: 'Services', niche: 'Home renovation contractor', style: 'trust', p: 1, f: 1,
      description: 'A renovation company page: kitchens, bathrooms and whole homes, a four-step process and a site-visit request.', tags: ['renovation', 'builder', 'contractor', 'kitchen', 'bathroom', 'home'], goals: ['calls'],
      prompt: 'Primary outcome: get homeowners to request a site visit.',
      sections: [
        nav('North & Beam Renovations', L, 'Start your project'),
        { block: 'hero-fullbleed', c: { title: 'A clearer way to build the room you need.', lead: 'We manage home renovations from the first site visit to the final clean-up. One team, one plan, and straight answers along the way.', cta: { label: 'Talk through your project' }, cta2: { label: 'See what we build', href: '#services' }, photo: 'home-renovation-contractor--1', alt: 'Bright renovated kitchen with oak cabinets' } },
        { block: 'trust-strip', c: { items: ['Kitchens', 'Bathrooms', 'Whole-home renovations', 'Amsterdam area'] } },
        { block: 'svc-numbered', w: 'wide', c: { id: 'services', kicker: 'What we build', title: 'Start with the room that is holding you back.', intro: 'Bring us a problem, a rough plan, or a place you love but cannot quite use. We help you work out the sensible next step.', items: [
          { name: 'Kitchens', desc: 'Layouts that make cooking, storage and everyday family life easier.', price: 'Plan a kitchen' },
          { name: 'Bathrooms', desc: 'Quiet, durable spaces with the right details sorted before work begins.', price: 'Talk about a bathroom' },
          { name: 'Whole-home work', desc: 'Joined-up renovation for homes that need more than a cosmetic refresh.', price: 'Discuss your home' },
        ] } },
        { block: 'about-wide', w: 'full', c: { id: 'about', kicker: 'A recent project', title: 'A kitchen with room for the whole day.', paras: ['This family needed a kitchen that could handle school mornings, long lunches and more storage without losing the light.', 'Scope: kitchen, utility room and lighting. One site lead and trusted local trades.'], photo: 'home-renovation-contractor--2', alt: 'Two builders checking plans in a house under renovation' } },
        { block: 'proc-timeline', w: 'inset', c: { id: 'process', kicker: 'How it works', title: 'No vague promises. Just a well-run project.', steps: [
          { when: '01 · Visit', name: 'See the house', text: 'We meet at your home, listen to what is not working, and take a proper look.' },
          { when: '02 · Scope', name: 'Make the plan', text: 'You get a clear scope, likely timeline and budget conversation before work is booked.' },
          { when: '03 · Build', name: 'Keep you informed', text: 'Your site lead manages the work and tells you what is happening each week.' },
          { when: '04 · Handover', name: 'Finish properly', text: 'We walk the room together, finish the details and leave it ready to use.' },
        ] } },
        { block: 'rev-center', w: 'narrow', c: { id: 'reviews', kicker: 'A client perspective', text: realReview('client'), by: 'Client name · type of renovation', note: TIP } },
        { block: 'contact-cards', c: { kicker: 'Start with a site visit', title: 'Tell us what you want the house to do better.', intro: 'Share the room, the rough timing and a few photos if you have them.', phone: '+31 20 555 0118', phoneNote: 'Weekdays, 8:00 – 17:00', email: 'hello@northandbeam.nl', emailNote: 'Reply within two working days', address: 'Amsterdam and nearby towns', hours: 'Site visits Monday to Friday', cta: { label: 'Request a site visit' } } },
        { block: 'footer-columns', c: { brand: 'North & Beam Renovations', text: 'Home renovation across Amsterdam and nearby towns.', links: L, cols: [{ title: 'Contact', lines: ['+31 20 555 0118', 'hello@northandbeam.nl'] }, { title: 'We build', lines: ['Kitchens', 'Bathrooms', 'Whole homes'] }], small: '© North & Beam' } },
      ] });
  }
  {
    const L = [{ id: 'about', label: 'About' }, { id: 'services', label: 'Services' }, { id: 'process', label: 'Approach' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'strategy-consultant', name: 'Mara Ellis Strategy Consulting', category: 'Services', niche: 'Independent consultant', style: 'scandi', p: 1, f: 1,
      description: 'A one-person consultancy page: who it helps, three ways to work together and a calm way to get in touch.', tags: ['consultant', 'coach', 'strategy', 'advisor', 'freelance'], goals: ['calls'],
      prompt: 'Primary outcome: get founders to send a short note about their situation.',
      sections: [
        nav('Mara Ellis Strategy Consulting', L, 'See if we are a fit'),
        { block: 'hero-split', c: { kicker: 'For founders at a turning point', title: 'Get the next decision on solid ground.', lead: 'When the path ahead feels crowded, I help you choose where to focus, what to leave alone, and how to bring your team with you.', cta: { label: 'Tell me what is changing' }, cta2: { label: 'How I can help', href: '#services' }, note: 'Amsterdam based · working with teams across Europe', photo: 'independent-consultant--1', alt: 'Mara Ellis at a table with a notebook' } },
        { block: 'about-twocol', w: 'wide', c: { id: 'about', kicker: 'An outside view when it counts', title: 'Make the call you have been circling.', paras: ['I work with leadership teams during the messy middle: a new offer, a growing team, a stalled decision.', 'We name the problem, test the options, and leave with a plan people can use on Monday.'], sign: 'Mara Ellis' } },
        { block: 'svc-checklist', c: { id: 'services', kicker: 'Ways to work together', title: 'Work that earns its place on the calendar.', intro: 'Most work starts with one focused session. We keep going when the work needs a steady hand.', cta: { label: 'Book an intro call' }, items: [
          { name: 'Strategy intensive', desc: 'A day on the decision you keep pushing to the next meeting. Leave with priorities for the next ninety days.' },
          { name: 'Positioning and offers', desc: 'Clear words for what you sell, who it helps, and why someone should choose it.' },
          { name: 'Leadership advisory', desc: 'A trusted sounding board for the decisions you cannot hand off.' },
        ] } },
        { block: 'proc-cards', c: { id: 'process', kicker: 'How we work', title: 'Start with the real problem.', steps: [
          { name: 'Listen', text: 'We look at the context, the pressure points and the stakes before choosing a direction.' },
          { name: 'Decide', text: 'We sort the useful signal from the noise and put the important choice on the table.' },
          { name: 'Act', text: 'You get a direction, words your team can use, and next steps with owners.' },
        ] } },
        { block: 'rev-center', w: 'narrow', c: { id: 'reviews', kicker: 'A client perspective', text: realReview('client'), by: 'Name · role, company', note: TIP } },
        { block: 'cta-boxed', c: { title: 'Talk it through.', lead: 'Tell me what is stuck, shifting or coming up. I reply within two working days.', cta: { label: 'Email Mara' }, cta2: { label: 'Book an intro call' }, info: 'hello@maraellis.com · online worldwide · selected in-person work in Europe' } },
        { block: 'footer-strip', c: { brand: 'Mara Ellis Strategy Consulting', links: L, small: 'Independent strategy consultant · Amsterdam' } },
      ] });
  }
  {
    const L = [{ id: 'gallery', label: 'Homes' }, { id: 'services', label: 'Services' }, { id: 'about', label: 'About' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'property-advisor', name: 'Avery Cole Real Estate', category: 'Services', niche: 'Real estate agent', style: 'luxeserif', p: 1, f: 1,
      description: 'A property advisor page with homes for sale, buying and selling help and a private first conversation.', tags: ['realtor', 'real estate', 'property', 'homes', 'agent'], goals: ['calls'],
      prompt: 'Primary outcome: get buyers and sellers to ask for a private conversation.',
      sections: [
        nav('Avery Cole Real Estate', L, 'Talk through your move'),
        { block: 'hero-fullbleed', c: { title: 'Move when the home feels right.', lead: 'Buying or selling a home changes a lot at once. Avery keeps the search, the negotiations and the details moving.', cta: { label: 'Talk through your move' }, cta2: { label: 'See current homes', href: '#gallery' }, photo: 'luxury-realtor--1', alt: 'Modern house by a pool at dusk' } },
        { block: 'about-quote', w: 'narrow', c: { id: 'about', kicker: 'A steady point of view', quote: 'A home should fit the life around it. I know the streets, the agents and the small details that never make it into a listing.', by: 'Avery Cole, property advisor' } },
        { block: 'svc-altrows', w: 'wide', c: { id: 'gallery', kicker: 'Selected homes', title: 'A few homes worth seeing.', items: [
          { photo: 'luxury-realtor--2', alt: 'Bright living room with tall windows', name: 'Canal House, Jordaan', desc: '4 bedrooms · 286 m². A canal house with original ceilings, a garden room and space to work from home.', price: '$3,950,000', link: 'Ask for a viewing' },
          { photo: 'luxury-realtor--4', alt: 'Modern house in the dunes', name: 'Dune House, Bloemendaal', desc: '5 bedrooms · 318 m². Quiet, light and a short walk from the beach.', price: 'Price on request', link: 'Ask for details' },
        ] } },
        { block: 'about-values', c: { id: 'services', kicker: 'Support for the decision ahead', title: 'Help when the stakes are personal.', items: [
          { name: 'Buying well', text: 'A search built around the life you want, then negotiation with a clear view of the trade-offs.' },
          { name: 'Selling well', text: 'Price, prepare and present your home so the right buyers come through the door.' },
          { name: 'Investing with context', text: 'Local research and a long view when a property decision needs more than a portal alert.' },
        ] } },
        { block: 'about-letter', w: 'inset', c: { id: 'meet', kicker: 'Meet Avery', title: 'A calm guide in a busy market.', paras: ['Avery works with a small client list. You get quick answers, proper preparation, and someone who keeps track of the details.', 'From the first viewing to the final signature, the decisions stay clear.'], sign: 'Avery Cole', photo: 'luxury-realtor--5', alt: 'Avery Cole, property advisor' } },
        { block: 'contact-photo', c: { kicker: 'Begin quietly', title: 'Start with a private conversation.', intro: 'Tell Avery what you are looking for. She replies within one working day.', address: 'Keizersgracht 241, Amsterdam', phone: '+31 20 555 0146', email: 'hello@averycole.nl', hours: [['Monday to Friday', '9:00 – 18:00'], ['Saturday', 'Viewings by appointment']], cta: { label: 'Email Avery' }, photo: 'luxury-realtor--3', alt: 'Roof terrace over the city at dusk' } },
        { block: 'footer-center', c: { brand: 'Avery Cole Real Estate', text: 'Property advice in Amsterdam and along the coast.', links: L, small: 'Keizersgracht 241, Amsterdam · +31 20 555 0146' } },
      ] });
  }

  // ── Health and beauty ──
  {
    const L = [{ id: 'services', label: 'Find your routine' }, { id: 'shop', label: 'Shop' }, { id: 'about', label: 'Ingredients' }, { id: 'contact', label: 'Ask us' }];
    T.push({ id: 'skincare-shop', name: 'Wildwell Natural Skincare', category: 'Health, beauty and fitness', niche: 'Handmade skincare shop', style: 'softpastel', p: 1, f: 0,
      description: 'A small-batch skincare shop: routines by skin need, three products with prices, ingredients in plain words.', tags: ['skincare', 'shop', 'cosmetics', 'handmade', 'beauty'], goals: ['sell'],
      prompt: 'Primary outcome: sell the 3-step routine or a single product.',
      sections: [
        nav('Wildwell Natural Skincare', L, 'Shop the ritual'),
        { block: 'hero-split', c: { kicker: 'Mixed by hand · made for everyday skin', title: 'Three good products. One calmer routine.', lead: 'Gentle skin care in small batches, with ingredients you can pronounce and a routine you can keep.', cta: { label: 'Shop the 3-step ritual', href: '#shop' }, cta2: { label: 'Help me choose', href: '#services' }, note: 'Free delivery over $45 · 30-day returns · made in Utrecht', photo: 'handmade-skincare-shop--1', alt: 'Face oil bottle and cream jar on stone' } },
        { block: 'marquee', c: { words: ['Small batches', 'Fragrance free', 'Full ingredient lists', 'Made in Utrecht'] } },
        { block: 'svc-checklist', w: 'narrow', c: { id: 'services', kicker: 'Start with what your skin is asking for', title: 'Choose by need, not by a ten-step list.', items: [
          { name: 'Dry and tight', desc: 'Comfort skin after cleansing and hold on to moisture through the day.' },
          { name: 'Reactive and tender', desc: 'Keep the formula list quiet when your skin wants fewer surprises.' },
          { name: 'Dull and uneven', desc: 'Bring back softness and glow without a bathroom full of bottles.' },
        ] } },
        { block: 'svc-bento', c: { id: 'shop', kicker: 'The everyday shelf', title: 'Buy the ritual or start with one bottle.', items: [
          { name: 'The full ritual', desc: 'Balm, oil and cream, made in batches of 60.', price: '$76', photo: 'handmade-skincare-shop--2', alt: 'Three Wildwell products on linen' },
          { name: 'Soft Start Cleansing Balm', desc: 'Oat oil and calendula · 80 ml', price: '$24' },
          { name: 'Still Water Face Oil', desc: 'Jojoba, squalane and bisabolol · 30 ml', price: '$32' },
          { name: 'Cloud Rest Cream', desc: 'Oat, ceramides and glycerin · 50 ml', price: '$29' },
        ] } },
        { block: 'about-values', w: 'inset', c: { id: 'about', kicker: 'Inside each jar', title: 'Full formulas, plain language.', intro: 'We print every ingredient and explain why it is there. Fragrance stays out.', items: [
          { name: 'Colloidal oat', text: 'Helps ease the dry, itchy feeling.' }, { name: 'Jojoba', text: 'A light oil for softness without a heavy finish.' },
          { name: 'Ceramides', text: 'Support the skin barrier so moisture stays.' }, { name: 'Bisabolol', text: 'Chosen for skin that tends to react first.' },
        ] } },
        { block: 'rev-cards', c: { id: 'reviews', kicker: 'Notes from bathroom shelves', title: 'The routine people finish.', items: [1, 2, 3].map(() => ({ text: 'Add a short review from a real customer here.', by: 'Customer name' })), note: TIP } },
        { block: 'cta-boxed', c: { title: 'Tell us how your skin feels at 3 p.m.', lead: 'Send one sentence about your skin and what you use now. We reply with a short routine and tell you which product you can skip.', cta: { label: 'Ask for my routine' }, info: 'Free routine note · reply within two working days · no purchase needed' } },
        { block: 'footer-center', c: { brand: 'Wildwell Natural Skincare', text: 'Small-batch skin care, made in Utrecht.', links: L, small: 'hello@wildwell.nl' } },
      ] });
  }

  // ── Fitness and sport ──
  {
    const L = [{ id: 'services', label: 'Coaching' }, { id: 'process', label: 'Approach' }, { id: 'about', label: 'Who it is for' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'personal-coach', name: 'Jordan Reed Personal Training', category: 'Health, beauty and fitness', niche: 'Personal trainer', style: 'energy', p: 2, f: 2,
      description: 'A personal trainer page: who it is for, three ways to train, a simple process and a free intro call.', tags: ['personal trainer', 'coach', 'fitness', 'strength', 'gym'], goals: ['bookings'],
      prompt: 'Primary outcome: get people to book a free 20-minute call.',
      sections: [
        nav('Jordan Reed Personal Training', L, 'Book a call'),
        { block: 'hero-bigtype', c: { title: 'You do not need another restart.', lead: 'Build strength, energy and a routine that still works when the week goes sideways.', cta: { label: 'Book a 20-minute call' }, cta2: { label: 'See coaching options', href: '#services' }, photo: 'personal-trainer--1', alt: 'Coach helping a client with a kettlebell lift' } },
        { block: 'about-twocol', c: { id: 'about', kicker: 'Who this is for', title: 'You want to feel capable again.', ghost: 'Strong', paras: ['This is not a six-week challenge. It is steady coaching for people who are ready to stop guessing.', 'Maybe plans fell apart after a few weeks before. Maybe you want strength for work, family or sport. You need a coach who adapts the plan instead of blaming you for a missed session.'] } },
        { block: 'svc-numbered', c: { id: 'services', kicker: 'Ways to train', title: 'Start where you are.', intro: 'We pick the format that gives you the right amount of support.', items: [
          { name: '1:1 coaching', desc: 'Two focused sessions each week, plus a plan that changes with your schedule.', price: 'Most personal' },
          { name: 'Partner training', desc: 'Train with a friend and still get proper coaching, form checks and a plan.', price: 'Small and steady' },
          { name: 'Online coaching', desc: 'Weekly check-ins, simple programming and feedback, wherever you train.', price: 'Train anywhere' },
        ] } },
        { block: 'proc-cards', w: 'inset', c: { id: 'process', kicker: 'How it works', title: 'A plan you can follow.', steps: [
          { name: 'Start with your week', text: 'Your goal, injuries, schedule, and what made training hard to keep up.' },
          { name: 'Learn the basics well', text: 'Clear sessions and enough repetition to feel confident.' },
          { name: 'Keep it moving', text: 'The plan changes when life changes, so a missed week stays a missed week.' },
        ] } },
        { block: 'rev-center', c: { id: 'reviews', kicker: 'What clients say', text: realReview('client'), by: 'Client name · how long they have trained', note: TIP } },
        { block: 'cta-split', c: { kicker: 'Your first step', title: 'Tell me what you want to feel stronger for.', lead: 'A short call is enough to see if this is the right fit. No hard sell, no workout required.', cta: { label: 'Book your call' }, info: 'Amsterdam or online · weekday mornings, evenings and some Saturdays · +31 20 555 0172', photo: 'personal-trainer--2', alt: 'Small group laughing after a training session' } },
        { block: 'footer-big', c: { brand: 'Jordan Reed Personal Training', text: 'Strength and habit coaching in Amsterdam and online.', links: L, small: 'hello@jordanreed.nl · +31 20 555 0172' } },
      ] });
  }
  {
    const L = [{ id: 'schedule', label: 'Schedule' }, { id: 'services', label: 'Classes' }, { id: 'first', label: 'First visit' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'group-fitness', name: 'Pulse Room Fitness Studio', category: 'Health, beauty and fitness', niche: 'Group fitness studio', style: 'bigtype', p: 1, f: 1,
      description: 'A loud, friendly group fitness studio: this week’s classes, three kinds of class, first-visit help and a 7-day offer.', tags: ['fitness', 'studio', 'classes', 'dance', 'hiit', 'gym'], goals: ['bookings'],
      prompt: 'Primary outcome: get newcomers to start the 7-day trial.',
      sections: [
        nav('Pulse Room Fitness Studio', L, 'Book your first class'),
        { block: 'hero-bigtype', c: { title: 'Move loud. Feel good.', lead: 'Dance, strength and conditioning classes for people who want more energy, not another intimidating gym.', cta: { label: 'Try 7 days for $19' }, cta2: { label: 'See this week', href: '#schedule' }, photo: 'group-fitness-studio--1', alt: 'Group dance class in a wooden studio' } },
        { block: 'marquee', c: { words: ['First class friendly', 'Clear intensity levels', 'No long contracts', 'Five minutes from Central Station'] } },
        { block: 'svc-menu', w: 'inset', c: { id: 'schedule', kicker: 'This week', title: 'Pick a time that works.', intro: 'Every class shows the pace before you book. New here? Start with Feel-Good Dance or Strength Basics.', groups: [
          { name: 'Weekdays', items: [{ name: '07:15 Wake-Up Strength', desc: '45 min · Maya · medium', price: 'Book' }, { name: '12:10 Lunch Break HIIT', desc: '35 min · Leo · high', price: 'Book' }] },
          { name: 'Evenings', items: [{ name: '18:00 Feel-Good Dance', desc: '55 min · Amara · open level', price: 'Book' }, { name: '19:15 Strength Basics', desc: '50 min · Noor · beginner', price: 'Book' }] },
        ] } },
        { block: 'about-values', c: { id: 'services', kicker: 'Find your kind of movement', title: 'Three moods. Zero judgement.', items: [
          { name: 'Dance and sweat', text: 'Simple combinations, big playlists and enough repetition to stop thinking.' },
          { name: 'Strength together', text: 'Small-group lifting with clear coaching and equipment ready for you.' },
          { name: 'Mobility and core', text: 'Slower sessions for posture, recovery and balance.' },
        ] } },
        { block: 'svc-checklist', c: { id: 'first', kicker: 'Your first visit', title: 'Come as you are.', intro: 'Arrive ten minutes early. We show you the room and introduce you to the instructor.', items: [
          { name: 'Wear anything comfortable', desc: 'No special kit needed.' }, { name: 'Lockers and showers', desc: 'Plus a water station.' },
          { name: 'Lower-impact options', desc: 'For every exercise.' }, { name: 'No sales talk', desc: 'Membership only if you ask.' },
        ] } },
        { block: 'faq-split', c: { id: 'faq', kicker: 'Good to know', title: 'First-class questions.', cta: { label: 'Ask us' }, items: [
          { q: 'Do I need to be fit to start?', a: 'No. Tell the instructor it is your first class and they will help you find a useful pace.' },
          { q: 'What does it cost?', a: 'Drop-in $14, 5-class pack $59, monthly from $54.' },
          { q: 'What if I need to cancel?', a: 'Cancel up to four hours before class and the credit returns.' },
          { q: 'Is the studio accessible?', a: 'The entrance, main studio and an accessible changing room are step-free.' },
        ] } },
        { block: 'cta-giant', c: { title: 'Seven days to find your favourites.', cta: { label: 'Start my week · $19' }, info: 'As many classes as you like for one week. No automatic renewal.' } },
        { block: 'footer-columns', c: { brand: 'Pulse Room Fitness Studio', text: 'Group fitness without the pressure.', links: L, cols: [{ title: 'Find us', lines: ['Wibautstraat 84', 'Amsterdam'] }, { title: 'Open', lines: ['Weekdays 6:45 – 21:30', 'Weekends 8:30 – 15:00'] }], small: '© Pulse Room' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Classes' }, { id: 'schedule', label: 'Schedule' }, { id: 'about', label: 'Our school' }, { id: 'faq', label: 'Parent FAQ' }];
    T.push({ id: 'dance-school', name: 'Common Ground Dance School', category: 'Health, beauty and fitness', niche: 'Dance school', style: 'retro70', p: 1, f: 1,
      description: 'An independent dance school for children, teens and adults: classes by age, a readable schedule, fees and parent questions.', tags: ['dance', 'ballet', 'school', 'children', 'classes'], goals: ['bookings'],
      prompt: 'Primary outcome: get families to book a free trial class.',
      sections: [
        nav('Common Ground Dance School', L, 'Book a trial class'),
        { block: 'hero-circle', c: { title: 'Dance grows here.', lead: 'Thoughtful training for children, teens and adults, from a first curious step to focused study.', cta: { label: 'Find the right class', href: '#services' }, cta2: { label: 'Book a trial' }, note: 'Trial before you enrol · autumn term begins 7 September', photo: 'independent-dance-school--3', alt: 'Young ballet pupils at the barre', ring: 'begin · belong · become · begin · belong · become · ' } },
        { block: 'svc-bento', c: { id: 'services', kicker: 'Start with the dancer', title: 'Find a class that fits now.', items: [
          { name: 'Teen Pathways · 11–17', desc: 'Recreational and focused training with clear levels and performance options.', photo: 'independent-dance-school--1', alt: 'Teen dancers rehearsing' },
          { name: 'First Steps · 3–5', desc: 'Creative movement, rhythm and imagination.' },
          { name: 'Discover Dance · 6–10', desc: 'Ballet, jazz, hip-hop and contemporary foundations.' },
          { name: 'Adults', desc: 'Open-level ballet and contemporary for beginners and returners.' },
        ] } },
        { block: 'svc-menu', c: { id: 'schedule', kicker: 'Sample weekday', title: 'A schedule families can read.', intro: 'Every class shows the age, level, teacher and length.', groups: [
          { name: 'Afternoon', items: [{ name: '15:45 Creative Movement', desc: 'Ages 4–5 · Mara · 40 min', price: 'Trial' }, { name: '16:35 Ballet Foundations', desc: 'Ages 7–9 · Elise · 55 min', price: 'Trial' }] },
          { name: 'Evening', items: [{ name: '17:40 Teen Contemporary', desc: 'Ages 12–15 · Noor · 70 min', price: 'Trial' }, { name: '19:15 Adult Beginner Ballet', desc: '16+ · Elise · 75 min', price: 'Trial' }] },
        ], foot: 'Monthly fees: 40-minute class $49, 55-minute $59, 70–75 minute $69. Registration $25. First trial class free.' } },
        { block: 'about-twocol', w: 'wide', c: { id: 'about', kicker: 'Our school', title: 'Serious teaching. Human-sized rooms.', paras: ['Common Ground is an independent school where technique matters and every dancer is known.', 'Classes stay small enough for useful feedback, without turning childhood into a competition.'], sign: 'The Common Ground teachers' } },
        { block: 'proc-timeline', w: 'narrow', c: { id: 'season', kicker: 'The season', title: 'Know the year before you commit.', steps: [
          { when: '7 September', name: 'Autumn term begins', text: 'Trial classes run all week.' }, { when: '19 October', name: 'Half-term break', text: 'No classes for one week.' },
          { when: '5 December', name: 'Open studio sharing', text: 'Families watch a short class. Optional.' }, { when: '19 December', name: 'Autumn term ends', text: 'Spring placements are confirmed.' },
        ] } },
        { block: 'faq-accordion', w: 'narrow', c: { id: 'faq', kicker: 'Before the first class', title: 'Parent questions, answered.', items: [
          { q: 'What should my child wear to the trial?', a: 'Comfortable clothes, tied-back hair, and bare feet or clean socks. Please wait before buying dancewear.' },
          { q: 'Can parents watch?', a: 'Parents may watch the first trial for younger dancers, plus observation weeks each term.' },
          { q: 'How do you choose the level?', a: 'Age is the starting point. The teacher suggests a placement after the trial.' },
          { q: 'Is performing compulsory?', a: 'No. The studio sharing is optional.' },
        ] } },
        { block: 'contact-band', c: { title: 'A first class is enough to begin.', lead: 'Tell us the dancer’s age and what they want to try. We suggest one or two classes with space this week.', cta: { label: 'Find a trial class' }, cta2: { label: 'Call the school' }, address: '18 Station Road', phone: '555 0175', hours: 'Office Mon–Fri 14:00–19:00' } },
        { block: 'footer-center', c: { brand: 'Common Ground Dance School', text: 'Independent dance school for all ages.', links: L, small: '© Common Ground Dance School' } },
      ] });
  }

  // ── Food, shops and stays ──
  {
    const L = [{ id: 'services', label: 'The spaces' }, { id: 'packages', label: 'Packages' }, { id: 'process', label: 'The day' }, { id: 'contact', label: 'Visit' }];
    T.push({ id: 'event-venue', name: 'Stillhouse Wedding & Event Venue', category: 'Food, shops and stays', niche: 'Wedding and event venue', style: 'magazine', p: 2, f: 2,
      description: 'A private estate for weddings: the spaces, clear packages, how the day runs and a date check.', tags: ['wedding', 'venue', 'events', 'estate', 'celebration'], goals: ['bookings'],
      prompt: 'Primary outcome: get couples to check their date and book a walk-through.',
      sections: [
        nav('Stillhouse Wedding & Event Venue', L, 'Check your date'),
        { block: 'hero-centered', c: { kicker: 'A private estate outside Siena', title: 'A whole weekend, held in one place.', lead: 'A garden ceremony, dinner in the old hall, and a slow morning after.', cta: { label: 'Check your date' }, cta2: { label: 'See the spaces', href: '#services' }, photo: 'wedding-event-venue--1', alt: 'Stone estate house with garden at sunset' } },
        { block: 'trust-strip', c: { items: ['Exclusive weekend use', '18 guest rooms', 'Garden ceremony', 'April to October'] } },
        { block: 'about-twocol', w: 'wide', c: { id: 'about', kicker: 'A place with its own pace', title: 'Your guests arrive once. Then the weekend unfolds.', paras: ['The garden, dining hall, courtyard and guest rooms are a short walk apart. No buses between moments.', 'You have the estate from Friday afternoon until Sunday breakfast, with a venue host who knows which doors to open when the weather changes.'] } },
        { block: 'svc-numbered', c: { id: 'services', kicker: 'See where the day happens', title: 'One estate. Three ways to gather.', items: [
          { name: 'Plane Tree Lawn', desc: 'A shaded ceremony aisle with the house behind you and the valley in front.', price: '160 seated' },
          { name: 'Old Press Hall', desc: 'Long tables, stone floors, high beams and room for a full dance floor.', price: '140 seated' },
          { name: 'Lantern Court', desc: 'Drinks, late-night pizza, or a wet-weather ceremony.', price: '180 standing' },
        ] } },
        { block: 'svc-packages', w: 'inset', c: { id: 'packages', kicker: 'Clear starting points', title: 'Know what is included before the tour.', intro: 'Every package includes exclusive use, tables and chairs, a venue host, ceremony setup and the morning-after breakfast.', items: [
          { name: 'Small wedding', price: 'from $6,400', desc: 'Up to 48 guests.', points: ['Garden and courtyard', 'Dinner in the library room', 'Six guest rooms'], cta: 'Ask about it' },
          { name: 'Full weekend', price: 'from $14,800', desc: 'Friday welcome to Sunday breakfast.', points: ['All ceremony and reception spaces', '18 guest rooms for two nights', 'Three planning meetings'], cta: 'Check your date', main: true },
          { name: 'One day', price: 'from $8,900', desc: 'Estate access 11:00 – 01:00.', points: ['One ceremony space', 'Reception furniture for 100', 'Planning call'], cta: 'Ask about it' },
        ] } },
        { block: 'proc-timeline', c: { id: 'process', kicker: 'A day at Stillhouse', title: 'Room to stay in the moment.', steps: [
          { when: '15:30', name: 'Garden ceremony', text: 'Guests walk from their rooms and sit under the plane trees.' }, { when: '17:00', name: 'Courtyard drinks', text: 'Local wine, small plates and time for portraits.' },
          { when: '19:00', name: 'Dinner in the hall', text: 'Long tables, candlelight and a kitchen for your caterer.' }, { when: '23:30', name: 'One more song', text: 'The bar moves to Lantern Court while the rooms stay quiet.' },
        ] } },
        { block: 'cta-split', c: { kicker: 'Book a private walk-through', title: 'Start with your date and guest count.', lead: 'We confirm availability, send the full pricing guide and suggest a tour time.', cta: { label: 'Check this date' }, info: 'We reply within two working days · events@stillhouse.it', photo: 'wedding-event-venue--2', alt: 'Long tables set for dinner in the old hall' } },
        { block: 'footer-strip', c: { brand: 'Stillhouse Wedding & Event Venue', links: L, small: 'Weddings and gatherings near Siena' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'This week' }, { id: 'process', label: 'How it works' }, { id: 'about', label: 'Our story' }, { id: 'contact', label: 'Order' }];
    T.push({ id: 'farm-box', name: 'Greenfield Farm Shop', category: 'Food, shops and stays', niche: 'Farm shop', style: 'colorblock', p: 2, f: 2,
      description: 'A farm selling direct: what is ready this week, how ordering and Saturday pickup work, and the farm story.', tags: ['farm', 'vegetables', 'eggs', 'local food', 'shop'], goals: ['sell'],
      prompt: 'Primary outcome: get people to order this week’s box by Thursday.',
      sections: [
        nav('Greenfield Farm Shop', L, 'Order now'),
        { block: 'hero-bigtype', c: { title: 'Farm-fresh food, straight to your table.', lead: 'Order direct from our farm and pick up your seasonal box every Saturday morning.', cta: { label: 'Order this week’s box' }, cta2: { label: 'See what is growing', href: '#services' } } },
        { block: 'marquee', c: { words: ['Picked the day before', 'Saturday pickup', 'No subscription', 'Cash or card at the gate'] } },
        { block: 'svc-menu', c: { id: 'services', kicker: 'This week', title: 'What is ready in the fields', intro: 'Picked yesterday or on the morning of pickup.', groups: [
          { name: 'Vegetables', items: [{ name: 'Mixed salad greens', desc: 'Butterhead, rocket, red leaf · 200 g', price: '$3.50' }, { name: 'Baby carrots', desc: 'Young and sweet · 500 g bunch', price: '$2.80' }, { name: 'Spring onions', desc: 'Per bunch', price: '$1.80' }] },
          { name: 'From the farm', items: [{ name: 'Free-range eggs', desc: 'Half-dozen, six per customer', price: '$4.20' }, { name: 'Fresh herbs bundle', desc: 'Basil, parsley and chives', price: '$2.50' }, { name: 'New season garlic', desc: '3 heads', price: '$3.00' }] },
        ] } },
        { block: 'proc-cards', w: 'wide', c: { id: 'process', kicker: 'Simple process', title: 'How to get your order', steps: [
          { name: 'Order by Thursday night', text: 'Send your order before midnight Thursday. Later orders go to the next week.' },
          { name: 'We harvest on Friday', text: 'Your order is picked on Friday morning and packed into labelled bags.' },
          { name: 'Collect on Saturday', text: 'Farm gate, 8:00 to 12:00. Bring your own bags if you can.' },
        ] } },
        { block: 'about-quote', w: 'narrow', c: { id: 'about', kicker: 'Our story', quote: 'We got tired of food that had been on a truck for three days. So we started growing our own, and then our neighbours wanted some too.', by: 'Tom and Aoife, Greenfield Farm' } },
        { block: 'rev-cards', c: { id: 'reviews', kicker: 'What customers say', title: 'From the farm gate', items: [1, 2, 3].map(() => ({ text: 'Add a short review from a real customer here.', by: 'Customer name · village' })), note: TIP } },
        { block: 'contact-cards', c: { kicker: 'Order', title: 'Order this week’s harvest.', intro: 'Orders close Thursday midnight. Pay at the gate.', phone: '+353 87 555 0182', phoneNote: 'Call or WhatsApp', email: 'farm@greenfield.ie', emailNote: 'Email your order', address: '123 Farm Lane, Millbrook', hours: 'Pickup Saturday 8:00 – 12:00', cta: { label: 'Email your order' } } },
        { block: 'footer-big', c: { brand: 'Greenfield', text: 'Vegetables and eggs from our farm, every Saturday.', links: L, small: '123 Farm Lane, Millbrook · farm@greenfield.ie' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'Start a tank' }, { id: 'packages', label: 'Services' }, { id: 'about', label: 'Our way' }, { id: 'contact', label: 'Visit' }];
    T.push({ id: 'aquarium-shop', name: 'Blue Current Aquarium Shop', category: 'Food, shops and stays', niche: 'Aquarium shop', style: 'product', p: 2, f: 2,
      description: 'A neighbourhood aquarium shop: first tanks, aquascaping and tank care, example packages and opening hours.', tags: ['aquarium', 'fish', 'pet shop', 'aquascaping', 'shop'], goals: ['sell'],
      prompt: 'Primary outcome: get people to visit the shop with a question or a water sample.',
      sections: [
        nav('Blue Current Aquarium Shop', L, 'Plan a visit'),
        { block: 'hero-centered', c: { kicker: 'Healthy fish · thoughtful aquascapes · honest advice', title: 'Bring a little underwater calm home.', lead: 'A neighbourhood aquarium shop for first tanks, planted worlds and the small details that keep everything thriving.', cta: { label: 'Find your first tank', href: '#services' }, cta2: { label: 'Plan a visit' }, photo: 'aquarium-store--1', alt: 'Planted aquarium with driftwood' } },
        { block: 'trust-strip', c: { items: ['Responsibly sourced fish', 'Free water testing', 'Local setup and care'] } },
        { block: 'svc-checklist', c: { id: 'services', kicker: 'Start where you are', title: 'The right aquarium should fit your life.', intro: 'Tell us your space, time and experience. We help you build a tank that stays healthy.', cta: { label: 'Build a starter plan' }, items: [
          { name: 'Your first aquarium', desc: 'Tank size, hardy plants, fish that get along and clear care notes.' },
          { name: 'Aquascape refresh', desc: 'Bring a photo. Layout, planting, lighting and algae help.' },
          { name: 'Healthy tank care', desc: 'Water testing, maintenance visits and holiday feeding.' },
        ] } },
        { block: 'about-letter', w: 'wide', c: { id: 'about', kicker: 'A better way to begin', title: 'We do not just sell fish. We build healthy little worlds.', paras: ['Every tank is a living system. We help you slow down, cycle it properly, and choose species that can thrive together.', 'Bring your idea, leave with a clear plan, then add life slowly.'], sign: 'The Blue Current team', photo: 'aquarium-store--2', alt: 'Aquarium shop wall with planted tanks' } },
        { block: 'svc-packages', c: { id: 'packages', kicker: 'Popular ways to start', title: 'A simple path into the hobby.', items: [
          { name: 'Planted starter', price: 'from $149', desc: 'Most popular.', points: ['Tank, quiet filter and light', 'Substrate and easy plants', 'One-to-one setup lesson'], cta: 'Ask in store', main: true },
          { name: 'Weekly fish list', price: 'Thursdays', desc: 'In store.', points: ['Community fish', 'Shrimp and snails', 'Locally grown plants'], cta: 'See this week' },
          { name: 'Tank care visit', price: 'from $45', desc: 'Local service.', points: ['Water change', 'Glass, filter and plant trim', 'Testing and care note'], cta: 'Book a visit' },
        ] } },
        { block: 'contact-hours', c: { kicker: 'Visit Blue Current', title: 'Come in curious. Leave with a plan.', intro: 'Bring a water sample or a photo of your tank. Questions are welcome, even if you are not buying today.', address: '24 River Lane', phone: '555 0146', email: 'hello@bluecurrent.shop', cta: { label: 'Ask about your tank' }, hours: [['Tuesday to Friday', '10:00 – 18:30'], ['Saturday', '9:00 – 17:00'], ['Sunday', '11:00 – 15:00']] } },
        { block: 'footer-columns', c: { brand: 'Blue Current Aquarium Shop', text: 'Independent aquarium shop.', links: L, cols: [{ title: 'Find us', lines: ['24 River Lane', 'Your town'] }, { title: 'Open', lines: ['Tue–Fri 10 – 18:30', 'Sat 9 – 17 · Sun 11 – 15'] }], small: '© Blue Current Aquarium' } },
      ] });
  }

  // ── Portfolio and personal ──
  {
    const L = [{ id: 'experience', label: 'Experience' }, { id: 'skills', label: 'Skills' }, { id: 'work', label: 'Work' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'resume', name: 'Sam Taylor, Operations Manager', category: 'Creators and portfolios', niche: 'Resume / CV', style: 'swiss', p: 1, f: 1,
      description: 'A clean one-page CV: role and location, experience timeline, skills, selected work and a contact call.', tags: ['resume', 'cv', 'portfolio', 'job', 'personal'], goals: ['showcase'],
      prompt: 'Primary outcome: get recruiters and hiring managers to get in touch.',
      sections: [
        nav('Sam Taylor', L, 'Get in touch'),
        { block: 'hero-bigtype', c: { title: 'Sam Taylor', lead: 'Operations manager in logistics and supply chain. I make warehouses and delivery teams run calmly: clear processes, honest numbers, teams that go home on time.', cta: { label: 'Get in touch' }, cta2: { label: 'See experience', href: '#experience' } } },
        { block: 'trust-strip', c: { items: ['Open to new roles', 'Hybrid or on site', 'English, German, Spanish'] } },
        { block: 'proc-timeline', w: 'wide', c: { id: 'experience', kicker: 'Experience', title: 'Where I have worked', steps: [
          { when: '2022 – now', name: 'Operations Manager · Alpe Logistics', text: 'Run the warehouse team, shift planning and delivery performance. Introduced a new scheduling system.' },
          { when: '2019 – 2022', name: 'Shift Lead · Alpe Logistics', text: 'Led picking and packing. Wrote the onboarding guide for new starters.' },
          { when: '2016 – 2019', name: 'Logistics Coordinator · Riverline Freight', text: 'Planned van routes across three countries. Built the team’s reporting sheet.' },
          { when: '2012 – 2016', name: 'BSc Logistics and Transport', text: 'State university.' },
        ] } },
        { block: 'svc-checklist', c: { id: 'skills', kicker: 'Skills', title: 'What I bring', items: [
          { name: 'Team leadership', desc: 'Hiring, training and calm shift planning.' }, { name: 'Warehouse operations', desc: 'Picking zones, layout and lean processes.' },
          { name: 'Route planning', desc: 'Van routes and delivery windows.' }, { name: 'Numbers', desc: 'Excel, Google Sheets, SAP and budgeting.' },
        ] } },
        { block: 'svc-numbered', w: 'narrow', c: { id: 'work', kicker: 'Selected work', title: 'Projects I can tell you about', items: [
          { name: 'Same-day delivery pilot', desc: 'Launched same-day delivery in two cities.', price: 'Ask me' },
          { name: 'Warehouse layout', desc: 'Redesigned picking zones to cut walking time.', price: 'Ask me' },
          { name: 'Training programme', desc: 'A two-week onboarding plan now used at other sites.', price: 'Ask me' },
        ] } },
        { block: 'cta-giant', c: { title: 'Let’s talk about your team.', cta: { label: 'Email me' }, cta2: { label: 'LinkedIn' }, info: 'hello@samtaylor.com · I reply to every message within a day.' } },
        { block: 'footer-strip', c: { brand: 'Sam Taylor', links: L, small: 'Operations manager' } },
      ] });
  }

  // ── Education and community ──
  {
    const L = [{ id: 'services', label: 'What you’ll learn' }, { id: 'modules', label: 'Modules' }, { id: 'about', label: 'Your teacher' }, { id: 'contact', label: 'Enrol' }];
    T.push({ id: 'cooking-course', name: 'Plant Based Cooking Course', category: 'Education and community', niche: 'Online course', style: 'softpastel', p: 2, f: 2,
      description: 'An online course page: what you will learn, six modules, the teacher, the price and questions.', tags: ['online course', 'cooking', 'class', 'learning', 'workshop'], goals: ['sell'],
      prompt: 'Primary outcome: get people to enrol in the next group.',
      sections: [
        nav('Plant Based Cooking Course', L, 'Enrol now'),
        { block: 'hero-centered', c: { kicker: '6-week online course', title: 'Cook plant-based meals you actually crave.', lead: 'Short video lessons, weekly recipes and a friendly group. Learn the techniques once and cook without a recipe.', cta: { label: 'Enrol now' }, cta2: { label: 'See the modules', href: '#modules' } } },
        { block: 'trust-strip', c: { items: ['Starts Monday 1 February', '6 weeks, 2–3 hours a week', 'Video lessons and live Q&A', 'Lifetime access'] } },
        { block: 'about-values', c: { id: 'services', kicker: 'What you’ll learn', title: 'By week six you will be able to…', items: [
          { name: 'Plan a week in 20 minutes', text: 'A simple system for shopping and batch cooking.' },
          { name: 'Build flavour without meat', text: 'Umami, acid, crunch and heat: what every dish needs.' },
          { name: 'Cook without a recipe', text: 'Base formulas that turn the fridge into dinner.' },
        ] } },
        { block: 'svc-numbered', w: 'inset', c: { id: 'modules', kicker: 'Modules', title: 'Six weeks, step by step.', items: [
          { name: 'The plant-based pantry', desc: 'What to stock, what to skip, how to store it.', price: '5 lessons' },
          { name: 'Grains, beans and the base formula', desc: 'Big batches that turn into five meals.', price: '6 lessons' },
          { name: 'Flavour building', desc: 'Sauces, dressings and spice blends.', price: '7 lessons' },
          { name: 'Protein that satisfies', desc: 'Tofu, tempeh, lentils and seitan, cooked properly.', price: '6 lessons' },
          { name: 'Quick weeknight dinners', desc: 'Meals in thirty minutes or less.', price: '8 lessons' },
          { name: 'Cooking for others', desc: 'Hosting, swaps for family favourites, leftovers.', price: '5 lessons' },
        ] } },
        { block: 'about-twocol', c: { id: 'about', kicker: 'Your teacher', title: 'Hi, I’m Maya Lindqvist.', paras: ['I cooked in restaurant kitchens for years before switching to plants. I teach the techniques chefs use, without the fuss.', 'The biggest change for most students is not the recipes. It is the confidence to cook without one.'], sign: 'Maya' } },
        { block: 'rev-cards', c: { id: 'reviews', kicker: 'Students say', title: 'From the last group', items: [1, 2].map(() => ({ text: 'Add a short review from a real student here.', by: 'Student name · city' })), note: TIP } },
        { block: 'faq-cards', w: 'narrow', c: { id: 'faq', kicker: 'Questions', title: 'Before you enrol', items: [
          { q: 'Do I need to be vegan?', a: 'No. Most students just want to eat more plants.' },
          { q: 'What if I miss a live session?', a: 'Every Q&A is recorded and added the same day.' },
          { q: 'Can I get a refund?', a: 'Yes, email within 30 days for a full refund.' },
          { q: 'What do I need?', a: 'A normal kitchen. Shopping lists come with each week.' },
        ] } },
        { block: 'cta-boxed', c: { title: 'Join the February group · $149', lead: 'Video lessons, recipes and shopping lists, weekly live Q&A, lifetime access.', cta: { label: 'Enrol now' }, cta2: { label: 'Ask a question' }, info: '30-day money-back guarantee · hello@plantbasedkitchen.com' } },
        { block: 'footer-columns', c: { brand: 'Plant Based Cooking Course', text: 'A six-week online cooking course.', links: L, cols: [{ title: 'Next group', lines: ['Starts 1 February', '6 weeks'] }, { title: 'Contact', lines: ['hello@plantbasedkitchen.com'] }], small: '© Plant Based Kitchen' } },
      ] });
  }
  {
    const L = [{ id: 'services', label: 'This week' }, { id: 'process', label: 'Dates' }, { id: 'faq', label: 'For families' }, { id: 'resources', label: 'Resources' }];
    T.push({ id: 'class-page', name: 'Bluebird Primary Class', category: 'Education and community', niche: 'Primary school class page', style: 'craft', p: 0, f: 0,
      description: 'A primary class page for families: this week’s learning, dates, routines, resources and how to ask a question.', tags: ['school', 'class', 'teacher', 'primary', 'parents'], goals: ['showcase'],
      prompt: 'Primary outcome: give families one calm place for this week’s class information.',
      sections: [
        nav('Bluebird Primary Class', L, 'Family form'),
        { block: 'hero-split', c: { kicker: 'Ms. Carter · Room 4B', title: 'Know what we’re learning now.', lead: 'One calm place for this week’s learning, important dates, classroom routines and the resources families ask for most.', cta: { label: 'See this week', href: '#services' }, cta2: { label: 'Check dates', href: '#process' }, note: 'Week of 14 September: stories, habitats and making tens.', photo: 'primary-classroom-hq--1', alt: 'Bright primary classroom' } },
        { block: 'marquee', c: { words: ['Library books due Thursday', 'Family reading morning Friday', 'PE kit on Tuesday', 'New maths help in Resources'] } },
        { block: 'svc-bento', c: { id: 'services', kicker: 'This week, at a glance', title: 'How does a living thing find what it needs?', items: [
          { name: 'Our big question', desc: 'This week we explore how animals and plants find food, water and shelter.' },
          { name: 'Reading', desc: 'Find evidence in an information text.' },
          { name: 'Maths', desc: 'Build and split numbers to 100.' },
          { name: 'Science', desc: 'Compare three local habitats.' },
        ] } },
        { block: 'proc-timeline', w: 'narrow', c: { id: 'process', kicker: 'Dates', title: 'Dates without the digging.', steps: [
          { when: 'Tue 15', name: 'PE day', text: 'Children arrive in PE kit and bring a water bottle.' },
          { when: 'Thu 17', name: 'Library return', text: 'Return last week’s book before choosing a new one.' },
          { when: 'Fri 18', name: 'Family reading morning', text: 'Families are welcome from 08:30 to 08:55.' },
        ] } },
        { block: 'faq-cards', c: { id: 'faq', kicker: 'For families', title: 'The questions worth answering once.', items: [
          { q: 'Drop-off and attendance', a: 'Doors open at 08:35. Report absence to the school office before 09:00.' },
          { q: 'Homework and extra practice', a: 'Reading and maths habits are short. Extra practice is optional and in Resources.' },
          { q: 'When you need Ms. Carter', a: 'Use the family form for non-urgent questions. Answers within two school days.' },
        ] } },
        { block: 'svc-numbered', w: 'inset', c: { id: 'resources', kicker: 'Resources', title: 'Useful, not endless.', items: [
          { name: 'Our reading routine', desc: 'Questions to ask before, during and after a book.', price: 'Open' },
          { name: 'Making tens at home', desc: 'A quick number game with everyday objects.', price: 'Open' },
          { name: 'Current spelling words', desc: 'This week’s spelling patterns.', price: 'Open' },
          { name: 'Where classwork lives', desc: 'A family guide to the school learning platform.', price: 'Open' },
        ] } },
        { block: 'contact-band', c: { title: 'Tell me what your family needs.', lead: 'This page shares general class information only. Private learning details stay in the school’s own systems.', cta: { label: 'Open the family form' }, cta2: { label: 'Call the school office' }, address: 'Bluebird Primary, 9 School Lane', phone: '555 0177', hours: 'Office in school hours' } },
        { block: 'footer-strip', c: { brand: 'Bluebird Primary Class', links: L, small: 'Room 4B · Ms. Carter' } },
      ] });
  }
  {
    const L = [{ id: 'about', label: 'Approach' }, { id: 'work', label: 'Selected work' }, { id: 'experience', label: 'Experience' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'teacher-portfolio', name: 'Elena Maren, Humanities Teacher', category: 'Education and community', niche: 'Teaching portfolio', style: 'magazine', p: 1, f: 1,
      description: 'A teacher’s portfolio: teaching approach, three units of work, experience and a contact call.', tags: ['teacher', 'portfolio', 'education', 'cv', 'school'], goals: ['showcase'],
      prompt: 'Primary outcome: get schools to contact Elena about a teaching role or workshop.',
      sections: [
        nav('Elena Maren', L, 'Get in touch'),
        { block: 'hero-split', c: { kicker: 'Humanities teacher · grades 7–12', title: 'History is a way to read the present.', lead: 'I design humanities classrooms where students handle evidence, test interpretations and leave with language for the world around them.', cta: { label: 'See selected work', href: '#work' }, cta2: { label: 'Read experience', href: '#experience' }, photo: 'teaching-portfolio--1', alt: 'Elena Maren in her classroom' } },
        { block: 'marquee', c: { words: ['Real questions', 'Evidence before certainty', 'Brave discussion', 'Reflection is assessment'] } },
        { block: 'about-values', c: { id: 'about', kicker: 'Teaching approach', title: 'Students learn more when the room belongs to their thinking.', items: [
          { name: 'Begin with a problem', text: 'Units open with a question worth arguing about, then build the knowledge to answer it.' },
          { name: 'Make thinking visible', text: 'Students annotate sources, compare claims and explain how evidence changed their mind.' },
          { name: 'Assess the whole process', text: 'Feedback covers preparation, discussion, drafting, reflection and final work.' },
        ] } },
        { block: 'svc-numbered', w: 'wide', c: { id: 'work', kicker: 'Selected work', title: 'Three units that show how I plan, teach and adjust.', items: [
          { name: 'Whose city gets remembered?', desc: 'Grade 8 mapped monuments, oral histories and community archives, then proposed a new public marker.', price: 'Grade 8' },
          { name: 'Can a photograph tell the truth?', desc: 'Grade 10 studied framing and captions, then built an exhibition of competing readings.', price: 'Grade 10' },
          { name: 'Letters from an unfinished revolution', desc: 'Grade 12 traced how political ideals changed using speeches, letters and newspapers.', price: 'Grade 12' },
        ] } },
        { block: 'rev-center', w: 'narrow', c: { id: 'reviews', kicker: 'From colleagues', text: 'Add a short quote from a real colleague or head of department here.', by: 'Name · role, school', note: 'Ask for permission before you publish it.' } },
        { block: 'proc-timeline', w: 'inset', c: { id: 'experience', kicker: 'Experience', title: 'Prepared for the classroom and the work around it.', steps: [
          { when: '2022 – now', name: 'Humanities Teacher · Northbank School', text: 'Grades 8–12 history and humanities.' },
          { when: '2019 – 2022', name: 'History Teacher · Harbor Middle School', text: 'Grade 7 world history, advisory and debate club.' },
          { when: '2018 – 2019', name: 'Resident Teacher · Alder Academy', text: 'Mentored residency in secondary social studies.' },
          { when: '2018', name: 'M.Ed. Secondary Education', text: 'History licensure.' },
        ] } },
        { block: 'cta-giant', c: { title: 'Let’s talk about the students you want to serve well.', cta: { label: 'Send a note' }, info: 'Teaching roles, curriculum work or workshops · elena@maren.edu' } },
        { block: 'footer-big', c: { brand: 'Elena Maren', text: 'Humanities teacher and curriculum designer.', links: L, small: 'elena@maren.edu' } },
      ] });
  }

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_TEMPLATES3 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
