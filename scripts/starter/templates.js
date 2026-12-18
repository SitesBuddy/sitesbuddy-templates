/* SitesBuddy Starter Templates: complete pages built from blocks.
   Text is realistic starter content the owner edits. No invented reviews,
   awards or numbers: the review block asks for a real one. */
(function (root) {
  'use strict';
  const T = [];

  T.push({
    id: 'studio-calm', name: 'Sage Yoga & Pilates', category: 'Health and beauty', niche: 'Yoga & pilates studio', style: 'calmnature',
    description: 'A calm studio page with a class price list, a first-visit guide and opening hours.', tags: ['yoga', 'pilates', 'studio', 'wellness', 'classes', 'starter'], goals: ['bookings'],
    prompt: 'Primary outcome: help a beginner pick a first class and book it.',
    sections: [
      { block: 'nav', c: { brand: 'Sage Yoga & Pilates', links: [{ id: 'classes', label: 'Classes' }, { id: 'about', label: 'About' }, { id: 'first-visit', label: 'First visit' }, { id: 'faq', label: 'FAQ' }], cta: { label: 'Book a class' } } },
      { block: 'hero-circle', c: { title: 'Slow down. Your body will thank you.', lead: 'Small yoga and reformer pilates classes, never more than eight people. Gentle for beginners, steady for regulars.', cta: { label: 'Book your first class' }, cta2: { label: 'See the timetable', href: '#classes' }, note: 'First class $12 · mats and props provided', ring: 'breathe · stretch · rest · repeat · breathe · stretch · rest · repeat ·', photo: 'yoga-pilates-studio--restorative-class', alt: 'Students resting on yoga mats in a calm, sunlit studio' } },
      { block: 'svc-pricelist', c: { id: 'classes', kicker: 'Classes', title: 'Find the class that fits your week', intro: 'All classes are 60 minutes unless noted. Prices are per class.', groups: [
        { name: 'Yoga', items: [{ name: 'Gentle flow', desc: 'Easy pace, lots of breathing. Good first class.', price: '$15' }, { name: 'Slow strength', desc: 'Longer holds to build steady strength.', price: '$15' }, { name: 'Restore', desc: 'Bolsters, blankets and long rests. 75 min.', price: '$18' }] },
        { name: 'Reformer pilates', items: [{ name: 'Reformer basics', desc: 'Learn the machine and the core moves.', price: '$22' }, { name: 'Reformer flow', desc: 'Full-body class for people who know the basics.', price: '$22' }, { name: 'Private session', desc: 'One-to-one, planned around you. 50 min.', price: '$55' }] },
      ], foot: '10-class card: pay for 9. Valid for 4 months.' } },
      { block: 'about-letter', c: { id: 'about', kicker: 'About the studio', title: 'A quiet room, not a gym', paras: ['We opened Sage because most classes we tried felt rushed and crowded. Here the groups stay small, the music stays low, and the teacher knows your name by the second class.', 'Bring any body and any level of fitness. We will show you how to adjust each pose so it works for you today.'], sign: 'Grace, studio owner', photo: 'yoga-pilates-studio--reformer-class', alt: 'Reformer pilates class with a teacher guiding a student' } },
      { block: 'proc-row', c: { id: 'first-visit', kicker: 'Your first visit', title: 'What happens when you come in', steps: [{ name: 'Book online', text: 'Pick any class marked "good first class". You get a reminder the day before.' }, { name: 'Arrive 10 minutes early', text: 'We show you around, find you a mat and ask about any injuries.' }, { name: 'Take it easy', text: 'Rest whenever you like. Nobody is watching how deep you stretch.' }, { name: 'Stay for tea', text: 'Herbal tea after every class, and time to ask questions.' }] } },
      { block: 'rev-single', c: { id: 'reviews', kicker: 'What students say', text: 'Add a short review from a real student here. One or two honest sentences work best.', by: 'Student name · how long they have been coming', note: 'Tip: copy a review from your Google profile, with permission.' } },
      { block: 'faq-accordion', c: { kicker: 'Questions', title: 'Before you book', items: [{ q: 'I have never done yoga. Is that OK?', a: 'Yes. Most of our students started with Gentle flow and no experience at all.' }, { q: 'What should I bring?', a: 'Comfortable clothes and water. Mats, blocks, straps and blankets are here.' }, { q: 'Can I come if I am pregnant or have an injury?', a: 'Often yes. Tell us before class and we will suggest the right class or a private session.' }, { q: 'How do I cancel?', a: 'Cancel up to 12 hours before class in the booking app and the class goes back on your card.' }] } },
      { block: 'contact-hours', c: { kicker: 'Visit us', title: 'Come and try a class', intro: 'Two minutes from the main square, with bike parking at the door.', address: '12 Linden Street, 2nd floor', phone: '555 0100', email: 'hello@sageyoga.studio', cta: { label: 'Book a class' }, hours: [['Monday to Friday', '7:00 – 21:00'], ['Saturday', '8:00 – 14:00'], ['Sunday', '9:00 – 12:00']] } },
      { block: 'footer', c: { brand: 'Sage Yoga & Pilates', text: 'Small yoga and pilates classes in the city centre.', links: [{ id: 'classes', label: 'Classes' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }], small: '12 Linden Street · 555 0100' } },
    ],
  });

  T.push({
    id: 'outdoor-gym', name: 'Open Yard Fitness', category: 'Fitness and sport', niche: 'Outdoor gym & group training', style: 'energy',
    description: 'A bold training page with membership plans, a photo strip and a first-week timeline.', tags: ['gym', 'fitness', 'training', 'bootcamp', 'sport', 'starter'], goals: ['bookings', 'sell'],
    prompt: 'Primary outcome: get people to book a free first session and pick a plan.',
    sections: [
      { block: 'nav', c: { brand: 'Open Yard Fitness', links: [{ id: 'plans', label: 'Plans' }, { id: 'gallery', label: 'The yard' }, { id: 'how', label: 'How it works' }, { id: 'faq', label: 'FAQ' }], cta: { label: 'Free trial' } } },
      { block: 'hero-fullbleed', c: { title: 'Train outside. Every day.', lead: 'Group sessions in an open-air yard, rain or shine. Coaches on site from 6 am, beginners welcome.', cta: { label: 'Book a free session' }, cta2: { label: 'See plans', href: '#plans' }, photo: 'open-air-gym--hero-group', alt: 'Group training session warming up outdoors in the sun' } },
      { block: 'svc-packages', c: { id: 'plans', kicker: 'Plans', title: 'Pick how often you want to train', intro: 'No joining fee. Pause any plan for up to a month a year.', items: [
        { name: 'Drop in', price: '$14', per: '/ session', desc: 'Come when it suits you.', points: ['Any group session', 'Coach on every session', 'Pay at the yard'], cta: 'Book a session' },
        { name: 'Regular', price: '$59', per: '/ month', desc: 'Two to three times a week.', points: ['12 sessions a month', 'Book a week ahead', 'Free body check every 3 months'], cta: 'Start Regular', main: true },
        { name: 'Unlimited', price: '$89', per: '/ month', desc: 'For daily training.', points: ['All sessions, all week', 'Open-gym hours', 'One personal plan session a month'], cta: 'Start Unlimited' },
      ], foot: 'Student and over-60 prices on request.' } },
      { block: 'gal-strip', c: { id: 'gallery', kicker: 'The yard', title: 'Built for training outdoors', photos: [{ photo: 'open-air-gym--training-zone', alt: 'Outdoor training equipment in a park', cap: 'Rigs, bars and benches under the trees' }, { photo: 'open-air-gym--first-visit', alt: 'Coach leading an outdoor training session', cap: 'Every session starts with a coached warm-up' }, { photo: 'group-fitness-studio--community', alt: 'Three people resting after a workout', cap: 'Stay and stretch after' }] } },
      { block: 'proc-timeline', c: { id: 'how', kicker: 'How it works', title: 'Your first week', intro: 'You never train alone or guess what to do.', steps: [{ when: 'Day 1', name: 'Free trial session', text: 'Join any group session. The coach shows you the moves and checks your form.' }, { when: 'Day 2', name: 'Short body check', text: '15 minutes: mobility, strength and any old injuries, so we can adjust.' }, { when: 'Day 3 – 7', name: 'Pick a plan', text: 'Train two or three more times, then choose the plan that fits your week.' }] } },
      { block: 'about-band', c: { id: 'about', title: 'No mirrors. No machines. Just good training.', facts: [{ big: '6 am', text: 'First session every weekday' }, { big: '14', text: 'People at most per group' }, { big: 'All year', text: 'Covered area when it rains' }] } },
      { block: 'faq-split', c: { id: 'faq', kicker: 'Questions', title: 'Good to know', cta: { label: 'Ask us anything' }, items: [{ q: 'What if it rains?', a: 'Half the yard is covered. We only cancel for storms, and you get the session back.' }, { q: 'I am not fit. Can I join?', a: 'Yes. Every exercise has an easier version and the coach will show it to you.' }, { q: 'Where do I change?', a: 'Changing rooms with showers and lockers are next to the entrance.' }, { q: 'Can I cancel my plan?', a: 'Monthly plans stop at the end of the month. Tell us a week before.' }] } },
      { block: 'contact-band', c: { title: 'Come train with us this week', lead: 'Your first session is free. Bring water and shoes you can run in.', cta: { label: 'Book a free session' }, cta2: { label: 'Call the yard' }, address: 'Riverside Park, gate 3', phone: '555 0177', hours: 'Mon–Fri 6–21 · Sat–Sun 8–14' } },
      { block: 'footer', c: { brand: 'Open Yard Fitness', text: 'Outdoor group training in Riverside Park.', links: [{ id: 'plans', label: 'Plans' }, { id: 'how', label: 'How it works' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }], small: 'Riverside Park, gate 3 · 555 0177' } },
    ],
  });

  T.push({
    id: 'golf-club', name: 'Hillside Golf Club', category: 'Fitness and sport', niche: 'Golf club', style: 'luxeserif',
    description: 'A quiet, premium club page with green fees, lessons, visitor questions and contact.', tags: ['golf', 'club', 'sport', 'course', 'hospitality', 'starter'], goals: ['bookings'],
    prompt: 'Primary outcome: get visitors to book a tee time or a lesson.',
    sections: [
      { block: 'nav', c: { brand: 'Hillside Golf Club', links: [{ id: 'about', label: 'The club' }, { id: 'play', label: 'Play & learn' }, { id: 'faq', label: 'Visiting' }, { id: 'contact', label: 'Contact' }], cta: { label: 'Book a tee time' } } },
      { block: 'hero-sideband', c: { kicker: 'Public golf club · open to everyone', title: 'Eighteen holes, one long view.', lead: 'A friendly hillside course with a clubhouse terrace, lessons for every level and green fees without a membership.', cta: { label: 'Book a tee time' }, cta2: { label: 'Green fees', href: '#play' }, photo: 'public-golf-club--hero-course', alt: 'Golfer on a green hillside course' } },
      { block: 'about-quote', c: { kicker: 'The club', quote: 'We are a public club. You do not need a membership, a handicap or the right shoes to come and play. You only need a tee time.', by: 'The Hillside team' } },
      { block: 'svc-altrows', c: { id: 'play', kicker: 'Play & learn', title: 'Ways to enjoy the course', items: [
        { photo: 'public-golf-club--hero-course', alt: 'Golf course fairway on a sunny day', name: 'Green fees', desc: 'Play 9 or 18 holes any day of the week. Clubs and trolleys can be rented at the pro shop.', price: '9 holes $30 · 18 holes $50', link: 'Book a tee time' },
        { photo: 'public-golf-club--clubhouse-terrace', alt: 'Friends having a drink on the clubhouse terrace', name: 'Lessons & the terrace', desc: 'Group lessons on Saturday mornings, private lessons all week. Then lunch on the terrace, open to everyone, golfers or not.', price: 'Group lesson $25 · private $60', link: 'Ask about lessons' },
      ] } },
      { block: 'faq-accordion', c: { id: 'faq', kicker: 'Visiting', title: 'Before your first round', items: [{ q: 'Do I need a handicap?', a: 'No. Beginners can play the 9-hole loop. We ask new players to book a short lesson first.' }, { q: 'Is there a dress code?', a: 'Smart casual. Collared shirt, no jeans on the course. Soft-spike shoes or trainers are fine.' }, { q: 'Can I rent clubs?', a: 'Yes, full sets and half sets at the pro shop. Book them with your tee time.' }, { q: 'Can I come just for lunch?', a: 'Yes. The terrace restaurant is open to everyone from 11:00.' }] } },
      { block: 'contact-photo', c: { kicker: 'Contact', title: 'Find us on the hill', intro: '20 minutes from town, free parking at the clubhouse.', address: 'Hillside Road 40', phone: '555 0142', email: 'play@hillsidegolf.club', hours: [['Course', 'Daily, sunrise – sunset'], ['Pro shop', '8:00 – 18:00'], ['Terrace', '11:00 – 22:00']], cta: { label: 'Book a tee time' }, photo: 'public-golf-club--clubhouse-terrace', alt: 'Clubhouse terrace in the evening' } },
      { block: 'footer', c: { brand: 'Hillside Golf Club', text: 'A public 18-hole course with lessons and a terrace restaurant.', links: [{ id: 'about', label: 'The club' }, { id: 'play', label: 'Play & learn' }, { id: 'faq', label: 'Visiting' }, { id: 'contact', label: 'Contact' }], small: 'Hillside Road 40 · 555 0142' } },
    ],
  });

  root.SBST_TEMPLATES = T;
  if (typeof module !== 'undefined') module.exports = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
