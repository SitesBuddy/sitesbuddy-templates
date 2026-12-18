/* SitesBuddy example pages, batch 8 (Robert 2026-12-18): local and events.
   Built on the new local and events section family (blocks-local.js), not on
   the patterns the other pages use. Pexels photos baked as WebP, drawn icons
   and initials for the rest. Neutral places, 555 phone numbers, dollar prices,
   no invented reviews, awards or numbers. FAQs live in faqs.js. */
(function (root) {
  'use strict';
  const T = [];
  const nav = (brand, links, cta, href) => ({ block: 'z-nav', c: { brand, links, cta: { label: cta, ...(href ? { href } : {}) } } });
  const faq = (title, kicker) => ({ block: 'z-faq', c: { id: 'faq', kicker: kicker || 'Questions', title, items: [] } });
  const foot = (c) => ({ block: 'z-footer', c });
  const SOC = (...n) => n.map((label) => ({ label }));

  // ── Conference ──
  {
    const L = [{ id: 'agenda', label: 'Agenda' }, { id: 'speakers', label: 'Speakers' }, { id: 'tickets', label: 'Tickets' }, { id: 'info', label: 'Venue' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'web-conference', name: 'Small Web Days Conference', category: 'Selling and events', niche: 'Conference or event', style: 'bigtype', width: 'wide',
      description: 'A conference page: a hanging name badge in the hero, the agenda day by day, speakers with their talks, lanyard ticket passes, venue info and a closing call.', tags: ['conference', 'event', 'summit', 'meetup', 'festival', 'workshop', 'tickets', 'speakers', 'agenda'], goals: ['tickets'],
      prompt: 'Primary outcome: sell tickets. Dates, place and the ticket button stay easy to find.',
      sections: [
        nav('Small Web Days Conference', L, 'Get tickets', '#tickets'),
        { block: 'z-hero-event', c: { kicker: 'Two days in Rotterdam · May 14 and 15', title: 'Two days about building a *calmer* web.', lead: 'Talks and hands-on workshops for designers and developers who make small, fast and friendly websites. Around 300 people, one stage, long coffee breaks.', cta: { label: 'Get tickets', href: '#tickets' }, cta2: { label: 'See the agenda', href: '#agenda' }, badge: { event: 'Small Web Days', date: 'May 14 and 15 · Rotterdam', name: 'Your name', role: 'Attendee' }, photo: 'conference--stage', alt: 'A speaker on stage in front of a large screen', facts: [{ k: 'When', v: 'May 14 and 15' }, { k: 'Where', v: 'Harbor Hall, Rotterdam' }, { k: 'Format', v: 'Talks and workshops' }, { k: 'Language', v: 'English' }] } },
        { block: 'z-agenda', c: { id: 'agenda', kicker: 'Agenda', title: 'Two days, one *stage*', intro: 'Talks in the morning, workshops in the afternoon, and time to talk in between.', days: [
          { label: 'Day 1', date: 'Thursday May 14', items: [{ time: '9:00', title: 'Doors open and breakfast', tag: 'Break' }, { time: '10:00', title: 'Small is a feature', who: 'Ada Brennan', tag: 'Talk' }, { time: '11:00', title: 'Fast pages without a framework', who: 'Tomas Weber', tag: 'Talk' }, { time: '12:30', title: 'Lunch in the garden', tag: 'Break' }, { time: '14:00', title: 'Writing for screens', who: 'Lena Park', tag: 'Workshop' }, { time: '17:00', title: 'Drinks by the water', tag: 'Break' }] },
          { label: 'Day 2', date: 'Friday May 15', items: [{ time: '9:30', title: 'Coffee and pastries', tag: 'Break' }, { time: '10:00', title: 'Accessible by default', who: 'Jonah Reyes', tag: 'Talk' }, { time: '11:00', title: 'The case for boring tools', who: 'Mira Holt', tag: 'Talk' }, { time: '12:30', title: 'Lunch', tag: 'Break' }, { time: '14:00', title: 'Design a one-page site in an afternoon', who: 'Sam Okoro', tag: 'Workshop' }, { time: '16:30', title: 'Closing talk and goodbyes', who: 'Ada Brennan', tag: 'Talk' }] },
        ], note: 'Workshop places are limited and picked when you buy your ticket.' } },
        { block: 'z-speakers', c: { id: 'speakers', kicker: 'Speakers', title: 'People worth *listening* to', items: [
          { name: 'Ada Brennan', role: 'Designer and writer', talk: 'Small is a feature' },
          { name: 'Tomas Weber', role: 'Front-end developer', talk: 'Fast pages without a framework' },
          { name: 'Lena Park', role: 'Content designer', talk: 'Writing for screens' },
          { name: 'Jonah Reyes', role: 'Accessibility lead', talk: 'Accessible by default' },
          { name: 'Mira Holt', role: 'Engineering manager', talk: 'The case for boring tools' },
          { name: 'Sam Okoro', role: 'Independent designer', talk: 'A one-page site in an afternoon' },
        ] } },
        { block: 'z-passes', c: { id: 'tickets', kicker: 'Tickets', title: 'Pick your *pass*', intro: 'All passes include coffee, lunch and the evening drinks.', items: [
          { label: 'One day', name: 'Day pass', price: '$190', per: 'one day', lines: ['All talks on one day', 'Lunch and coffee', 'Evening drinks'], cta: { label: 'Buy a day pass', href: 'mailto:tickets@smallwebdays.com?subject=Day pass' } },
          { featured: 'Most popular', name: 'Full pass', price: '$340', per: 'both days', lines: ['All talks on both days', 'One workshop of your choice', 'Lunch, coffee and drinks', 'Talk videos afterwards'], cta: { label: 'Buy a full pass', href: 'mailto:tickets@smallwebdays.com?subject=Full pass' } },
          { label: 'Students', name: 'Student pass', price: '$120', per: 'both days', lines: ['All talks on both days', 'Lunch and coffee', 'Student card needed'], cta: { label: 'Buy a student pass', href: 'mailto:tickets@smallwebdays.com?subject=Student pass' } },
        ], note: 'Team of five or more? Write to us for a group price.' } },
        { block: 'z-about', c: { id: 'about', kicker: 'About', title: 'A conference that stays *small*.', photo: 'conference--panel', alt: 'Speakers talking on a panel on stage', stamp: 'Small Web Days', quote: 'We keep it to one stage and a few hundred people, so you can actually meet the speakers.', paras: ['Small Web Days started as an evening meetup of a dozen web makers in a café. Now it is two days, but the idea is the same: practical talks, honest people and time to talk.', 'The conference is run by a small team of volunteers. Ticket money pays for the venue, the food and the speakers\u2019 travel.'], facts: [{ k: 'One stage', v: 'No clashes' }, { k: 'Long breaks', v: 'Time to talk' }, { k: 'Videos', v: 'After the event' }] } },
        { block: 'z-notes', c: { id: 'info', kicker: 'Venue and travel', title: 'Good to *know*', items: [
          { icon: 'pin', title: 'Harbor Hall', text: 'Harbor Hall, 12 Quay Street, Rotterdam. Ten minutes on foot from the central station.' },
          { icon: 'cup', title: 'Food and drink', text: 'Breakfast, lunch and coffee all day. Vegetarian by default, tell us about allergies when you book.' },
          { icon: 'people', title: 'Access', text: 'Step-free entrance, a quiet room and live captions on the big screen for every talk.' },
          { icon: 'hands', title: 'Code of conduct', text: 'Everyone should feel welcome. Our team is easy to find in yellow shirts if anything is wrong.' },
        ] } },
        faq('Before you *come*'),
        { block: 'z-cta', c: { title: 'See you in *Rotterdam*.', lead: 'Tickets are limited to keep the event small. Full passes include a workshop place.', cta: { label: 'Get tickets', href: '#tickets' }, cta2: { label: 'Email the team', href: 'mailto:hello@smallwebdays.com' }, stamp: 'May 14 and 15' } },
        foot({ brand: 'Small Web Days Conference', text: 'A two-day conference about small, fast and friendly websites.', links: L, cols: [{ title: 'Contact', lines: [{ label: 'hello@smallwebdays.com', href: 'mailto:hello@smallwebdays.com' }] }, { title: 'Venue', lines: ['Harbor Hall', '12 Quay Street, Rotterdam'] }], small: '© Small Web Days', socials: SOC('Mastodon', 'LinkedIn', 'YouTube') }),
      ] });
  }

  // ── Charity ──
  {
    const L = [{ id: 'impact', label: 'Your gift' }, { id: 'how', label: 'Volunteer' }, { id: 'about', label: 'About us' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'river-charity', name: 'Clear River Charity', category: 'Education and community', niche: 'Charity or nonprofit', style: 'colorblock', width: 'full',
      description: 'A charity page: a photo hero with a donate card, what each gift pays for, how to volunteer step by step, ways to help, the story and the team, and a closing call.', tags: ['charity', 'nonprofit', 'ngo', 'donate', 'volunteer', 'fundraising', 'church', 'community', 'foundation'], goals: ['donations'],
      prompt: 'Primary outcome: donations, then volunteers. Keep the donate card and the volunteer button easy to find.',
      sections: [
        nav('Clear River Charity', L, 'Donate', '#top'),
        { block: 'z-hero-cause', c: { kicker: 'Clean rivers, run by volunteers', title: 'Help us give the river *back* to everyone.', lead: 'Every month our volunteers clear trash from the river banks, plant trees and teach children why clean water matters. Your gift keeps them going.', cta2: { label: 'Volunteer with us', href: '#how' }, photo: 'charity--river', alt: 'Volunteers picking up trash along a river bank', donate: { title: 'Make a gift', freq: ['Monthly', 'Once'], amounts: ['$10', '$25', '$50', '$100'], pick: 1, line: '$25 buys gloves and bags for a whole clean-up team.', lines: ['$10 buys gloves, bags and a litter picker for one volunteer.', '$25 buys gloves and bags for a whole clean-up team.', '$50 plants five young trees along the bank.', '$100 pays for a river day for a school class.'], cta: { label: 'Donate $25 a month', href: 'mailto:give@clearriver.org?subject=Donation' }, note: 'We reply with a secure payment link. Cancel a monthly gift any time.' } } },
        { block: 'z-impact', c: { id: 'impact', kicker: 'Your gift', title: 'What your gift *does*', intro: 'We are a small charity. Most of the work is done by volunteers, so your money goes on tools, trees and transport.', items: [
          { amount: '$10', icon: 'hands', text: 'Gloves, bags and a litter picker for one volunteer.' },
          { amount: '$25', icon: 'people', text: 'Kit for a whole clean-up team of six people.' },
          { amount: '$50', icon: 'tree', text: 'Five young trees planted along the bank to stop erosion.' },
          { amount: '$100', icon: 'book', text: 'A river day for a school class, with a guide and water tests.' },
        ], cta: { label: 'Donate now', href: '#top' } } },
        { block: 'z-steps', c: { id: 'how', kicker: 'Volunteer', title: 'Join a clean-up in *three* steps', items: [
          { name: 'Pick a date', text: 'Clean-ups run on the first Saturday of every month, from 9 until 12.' },
          { name: 'Sign up by email', text: 'Tell us your name and how many people are coming. Kids are welcome with an adult.' },
          { name: 'Meet us at the bridge', text: 'We bring the gloves, bags, tools and coffee. You bring boots and good spirits.' },
        ] } },
        { block: 'z-notes', c: { id: 'help', kicker: 'Other ways to help', title: 'More ways to *help*', items: [
          { icon: 'heart', title: 'Give monthly', text: 'A small monthly gift lets us plan the year ahead and buy trees in bulk.' },
          { icon: 'people', title: 'Company days', text: 'Bring your team for a day by the river. We plan it, you get your hands dirty.' },
          { icon: 'gift', title: 'Leave a gift', text: 'Remember the river in your will and help keep it clean for the next generation.' },
          { icon: 'chat', title: 'Spread the word', text: 'Share our clean-up dates with friends, schools and neighbors.' },
        ] } },
        { block: 'z-about', c: { id: 'about', kicker: 'About us', title: 'Started by *neighbors*.', photo: 'charity--volunteer', alt: 'A smiling volunteer by the river holding a full trash bag', stamp: 'Clear River Charity', quote: 'We were tired of walking past plastic in the reeds, so we came back with bags.', paras: ['Clear River began with five neighbors and one shopping cart full of trash. Today we are a registered charity with a small team and a long list of volunteers.', 'We work with the town, local schools and farmers along the river. Every clean-up and every tree is planned with them, so the work lasts.'], facts: [{ k: 'Clean-ups', v: 'Every month' }, { k: 'Run by', v: 'Volunteers' }, { k: 'Registered', v: 'Charity' }] } },
        faq('Questions about *giving*'),
        { block: 'z-cta', c: { title: 'The river needs *you*.', lead: 'Give once, give monthly or come along to the next clean-up. Every bit helps.', cta: { label: 'Donate now', href: '#top' }, cta2: { label: 'Volunteer', href: 'mailto:hello@clearriver.org?subject=Volunteer' }, stamp: 'Clean rivers for all' } },
        foot({ brand: 'Clear River Charity', text: 'Clean rivers, run by volunteers.', links: L, cols: [{ title: 'Contact', lines: [{ label: 'hello@clearriver.org', href: 'mailto:hello@clearriver.org' }, { label: '555 0188', href: 'tel:5550188' }] }, { title: 'Office', lines: ['4 Mill Lane', 'Open Tue to Thu'] }], small: '© Clear River Charity · Registered charity', socials: SOC('Instagram', 'Facebook') }),
      ] });
  }

  // ── Rustic wedding venue ──
  {
    const L = [{ id: 'spaces', label: 'The barn' }, { id: 'how', label: 'Planning' }, { id: 'packages', label: 'Packages' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'barn-venue', name: 'Old Oak Barn Wedding Venue', category: 'Food, shops and stays', niche: 'Wedding venue', style: 'luxeserif', width: 'full',
      description: 'A rustic wedding venue page: a big photo with a turning stamp, the spaces with guest numbers, planning steps, packages as passes, the family story, FAQ and a visit card with opening times.', tags: ['wedding venue', 'barn', 'events venue', 'party venue', 'estate', 'farm', 'weddings', 'celebrations'], goals: ['bookings'],
      prompt: 'Primary outcome: couples book a viewing. Show the spaces and prices honestly.',
      sections: [
        nav('Old Oak Barn Wedding Venue', L, 'Book a viewing'),
        { block: 'z-hero-stamp', c: { kicker: 'Weddings in the countryside', title: 'Say yes under the *old oak*.', lead: 'A restored barn, an open meadow and string lights at dusk. One wedding a day, from April to October, with the whole place just for you.', cta: { label: 'Book a viewing' }, cta2: { label: 'See the barn', href: '#spaces' }, photo: 'barn--ceremony', alt: 'Wedding chairs lined up in front of a wooden barn', stamp: 'One wedding a day', info: [{ k: 'Season', v: 'April to October' }, { k: 'Guests', v: 'Up to 150' }, { k: 'Viewings', v: 'Saturdays' }] } },
        { block: 'z-spaces', c: { id: 'spaces', kicker: 'The barn', title: 'Three places for your *day*', intro: 'Use one or all three. Everything is a short walk apart.', items: [
          { photo: 'barn--couple', alt: 'A couple walking through a summer meadow', tag: 'Ceremony', name: 'The meadow', text: 'Outdoor ceremonies under the old oak, with the hills behind you.', caps: [{ k: 'Seated', v: '150' }, { k: 'Rain plan', v: 'In the barn' }] },
          { photo: 'barn--inside', alt: 'Inside the barn with flowers and wooden beams', tag: 'Dinner', name: 'The barn', text: 'Oak beams, long tables and a dance floor under the hayloft.', caps: [{ k: 'Seated', v: '150' }, { k: 'Standing', v: '200' }] },
          { photo: 'barn--tables', alt: 'Long tables under string lights in the garden', tag: 'Evening', name: 'The garden', text: 'Drinks and evening food under string lights by the orchard.', caps: [{ k: 'Standing', v: '200' }, { k: 'Fire pit', v: 'Yes' }] },
        ] } },
        { block: 'z-steps', c: { id: 'how', kicker: 'Planning', title: 'From first visit to the *big day*', items: [
          { name: 'Come and see', text: 'Book a viewing on a Saturday and walk around with us.' },
          { name: 'Hold your date', text: 'We hold your date for two weeks while you decide.' },
          { name: 'Plan together', text: 'Two planning meetings to sort timings, layout and suppliers.' },
          { name: 'Enjoy the day', text: 'Our venue team runs the day, so you can just enjoy it.' },
        ] } },
        { block: 'z-passes', c: { id: 'packages', kicker: 'Packages', title: 'Wedding *packages*', intro: 'Prices for the venue and our team. You choose your own caterer from our list.', items: [
          { label: 'Weekdays', name: 'Weekday wedding', price: '$6,500', per: 'Mon to Thu', lines: ['Venue from 10 am to midnight', 'Tables, chairs and lights', 'Venue coordinator'], cta: { label: 'Ask about dates' } },
          { featured: 'Most chosen', name: 'Weekend wedding', price: '$9,800', per: 'Fri to Sun', lines: ['Venue from 10 am to 1 am', 'Ceremony in the meadow', 'Tables, chairs and lights', 'Coordinator and setup team'], cta: { label: 'Book a viewing' } },
          { label: 'Small', name: 'Elopement', price: '$2,400', per: 'up to 20 guests', lines: ['Ceremony and dinner', 'Four hours at the venue'], cta: { label: 'Ask about it' } },
        ], note: 'A 25% deposit holds your date. The rest is due six weeks before.' } },
        { block: 'z-about', c: { id: 'about', kicker: 'Our story', title: 'A family farm with an *open door*.', photo: 'barn--white', alt: 'The white barn and its garden on a sunny day', stamp: 'Old Oak Barn', quote: 'We wanted the barn to be full of people again, not just hay.', paras: ['The barn was built by the family who still farm here. When the hay moved to a new shed, we fixed the roof, opened the doors and held a cousin\u2019s wedding inside.', 'Now we host one wedding a day. We live on the farm, know every corner and are there from the first viewing to the last dance.'], facts: [{ k: 'Weddings', v: 'One a day' }, { k: 'Season', v: 'Apr to Oct' }, { k: 'Parking', v: '80 cars' }] } },
        faq('Couples *ask*'),
        { block: 'z-visit', c: { kicker: 'Visit', title: 'Come and *see* the barn.', lead: 'Viewings run on Saturdays. Write or call to book a time, and bring anyone who has an opinion.', cta: { label: 'Book a viewing', href: 'mailto:hello@oldoakbarn.com?subject=Viewing' }, phone: '555 0161', info: [{ k: 'Email', v: 'hello@oldoakbarn.com', href: 'mailto:hello@oldoakbarn.com' }, { k: 'Parking', v: 'Free, on site' }], place: 'Old Oak Barn', address: 'Orchard Lane, Hillford', hours: [{ d: 'Viewings', t: 'Sat 10:00 to 16:00' }, { d: 'Office', t: 'Mon to Fri 9:00 to 17:00' }, { d: 'Weddings', t: 'April to October' }] } },
        foot({ brand: 'Old Oak Barn Wedding Venue', text: 'A restored barn and meadow for one wedding a day.', links: L, small: '© Old Oak Barn · Orchard Lane, Hillford', socials: SOC('Instagram', 'Pinterest') }),
      ] });
  }

  // ── Makeup artist ──
  {
    const L = [{ id: 'prices', label: 'Prices' }, { id: 'gallery', label: 'Work' }, { id: 'how', label: 'Bridal trial' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'makeup-artist', name: 'Iris Lane Makeup Artist', category: 'Health, beauty and fitness', niche: 'Makeup artist', style: 'softpastel', width: 'wide',
      description: 'A page for a makeup artist: a photo with a turning stamp, a price list with times, a work mosaic, the bridal trial step by step, about, FAQ and a booking card with hours.', tags: ['makeup artist', 'bridal makeup', 'beauty', 'hair and makeup', 'mua', 'salon', 'lashes', 'brows'], goals: ['bookings'],
      prompt: 'Primary outcome: brides and event clients ask for a date.',
      sections: [
        nav('Iris Lane Makeup Artist', L, 'Check my date'),
        { block: 'z-hero-stamp', c: { kicker: 'Bridal and event makeup', title: 'Makeup that still looks *like you*.', lead: 'Soft, long-lasting makeup for weddings, events and photo shoots. I come to you, with everything needed for you and your party.', cta: { label: 'Check my date' }, cta2: { label: 'See prices', href: '#prices' }, photo: 'makeup--bride', alt: 'A makeup artist doing a bride\u2019s makeup', stamp: 'I come to you', info: [{ k: 'Travel', v: 'Up to 40 miles' }, { k: 'Party', v: 'Up to 8 people' }, { k: 'Booking', v: '6 to 12 months ahead' }] } },
        { block: 'z-prices', c: { id: 'prices', kicker: 'Prices', title: 'Prices and *times*', intro: 'All prices include lashes and a touch-up kit to take with you.', groups: [
          { icon: 'ring', title: 'Weddings', items: [{ name: 'Bridal makeup', time: '75 min', price: '$220', text: 'Including skin prep and lashes.' }, { name: 'Bridal trial', time: '90 min', price: '$110', text: 'Try the look before the day.' }, { name: 'Bridesmaid or mother', time: '45 min', price: '$95' }] },
          { icon: 'sparkle', title: 'Events and lessons', items: [{ name: 'Event makeup', time: '45 min', price: '$95', text: 'Parties, proms and photo shoots.' }, { name: 'Personal makeup lesson', time: '2 hours', price: '$150', text: 'Learn a day and an evening look.' }, { name: 'Lash application', time: '15 min', price: '$25' }] },
        ], note: 'Travel within 10 miles is free, then $1 per mile. Early starts before 7 am add $40.' } },
        { block: 'z-mosaic', c: { id: 'gallery', kicker: 'Work', title: 'Recent *looks*', photos: [{ photo: 'makeup--eyes', alt: 'Close-up of soft eye makeup', cap: 'Soft bridal eyes' }, { photo: 'makeup--lips', alt: 'Close-up of lipstick being applied', cap: 'Evening lip' }, { photo: 'makeup--brushes', alt: 'Makeup brushes laid out on a table', cap: 'Clean kit, every time' }] } },
        { block: 'z-steps', c: { id: 'how', kicker: 'Bridal trial', title: 'How the bridal *trial* works', items: [
          { name: 'Send your ideas', text: 'Photos of looks you love, your dress and your flowers.' },
          { name: 'Try it on', text: 'We try your look and adjust it until it feels right.' },
          { name: 'Wear it all day', text: 'Wear it to a party or dinner to see how it lasts.' },
          { name: 'Lock it in', text: 'I note every product, so the day looks exactly the same.' },
        ] } },
        { block: 'z-about', c: { id: 'about', kicker: 'About me', title: 'Hi, I am *Iris*.', photo: 'makeup--artist', alt: 'Iris doing a bride\u2019s makeup by a window', stamp: 'Iris Lane Makeup', quote: 'My favorite moment is when someone looks in the mirror and says: that is still me.', paras: ['I trained in theater makeup before falling for weddings. I love skin that looks like skin, and makeup that lasts through tears, hugs and dancing.', 'I work with a small kit of kind, long-wear products and clean every brush between clients.'], facts: [{ k: 'Specialty', v: 'Soft bridal' }, { k: 'Kit', v: 'Cruelty-free' }, { k: 'Party size', v: 'Up to 8' }] } },
        faq('Before you *book*'),
        { block: 'z-visit', c: { kicker: 'Book', title: 'Is your date *free*?', lead: 'Send me your date, the place and how many people need makeup. I reply within two days with a quote.', cta: { label: 'Check my date', href: 'mailto:hello@irislane.com?subject=Date' }, phone: '555 0123', info: [{ k: 'Email', v: 'hello@irislane.com', href: 'mailto:hello@irislane.com' }, { k: 'Studio trials', v: '22 Rose Street' }], place: 'Iris Lane Makeup Studio', address: '22 Rose Street, by appointment', hours: [{ d: 'Trials', t: 'Tue to Thu 10:00 to 18:00' }, { d: 'Weddings', t: 'Fri to Sun' }, { d: 'Replies', t: 'Within 2 days' }] } },
        foot({ brand: 'Iris Lane Makeup Artist', text: 'Bridal and event makeup that still looks like you.', links: L, small: '© Iris Lane Makeup · 22 Rose Street', socials: SOC('Instagram', 'TikTok', 'Pinterest') }),
      ] });
  }

  // ── Tattoo studio ──
  {
    const L = [{ id: 'gallery', label: 'Work' }, { id: 'prices', label: 'Prices' }, { id: 'how', label: 'Booking' }, { id: 'info', label: 'Aftercare' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'tattoo-studio', name: 'Black Lantern Tattoo Studio', category: 'Health, beauty and fitness', niche: 'Tattoo studio', style: 'darkphoto', width: 'wide',
      description: 'A tattoo studio page: a photo with a turning stamp, work in a mosaic, prices for flash and custom pieces, booking steps, aftercare notes, about the studio, FAQ and opening hours.', tags: ['tattoo', 'tattoo studio', 'tattoo artist', 'piercing', 'flash', 'body art', 'ink'], goals: ['bookings'],
      prompt: 'Primary outcome: people send a booking request with their idea.',
      sections: [
        nav('Black Lantern Tattoo Studio', L, 'Send your idea'),
        { block: 'z-hero-stamp', c: { flip: true, kicker: 'Fine line and black work', title: 'Tattoos drawn *just for you*.', lead: 'A small private studio with two artists. We draw every custom piece from scratch and take the time to get it right, from the first sketch to the last line.', cta: { label: 'Send your idea' }, cta2: { label: 'See our work', href: '#gallery' }, photo: 'tattoo--artist', alt: 'A tattoo artist working with concentration', stamp: 'Custom work only', info: [{ k: 'Open', v: 'Tue to Sat' }, { k: 'Style', v: 'Fine line, black work' }, { k: 'Age', v: '18+ with ID' }] } },
        { block: 'z-mosaic', c: { id: 'gallery', kicker: 'Work', title: 'Healed and *fresh*', photos: [{ photo: 'tattoo--fineline', alt: 'A fine line hand tattoo on an arm', cap: 'Fine line' }, { photo: 'tattoo--floral', alt: 'A small floral tattoo on a shoulder', cap: 'Floral' }, { photo: 'tattoo--matching', alt: 'Three people showing matching wrist tattoos', cap: 'Matching set' }] } },
        { block: 'z-prices', c: { id: 'prices', kicker: 'Prices', title: 'Clear *prices*', intro: 'Every price includes a fresh setup, aftercare film and a free touch-up within three months.', groups: [
          { icon: 'needle', title: 'Tattoos', items: [{ name: 'Flash design', time: 'from 1 hour', price: 'from $120', text: 'Ready-drawn designs from our flash wall.' }, { name: 'Small custom', time: '1 to 2 hours', price: 'from $180', text: 'A custom drawing, palm-size or smaller.' }, { name: 'Large custom', time: 'per session', price: '$160 / hour', text: 'Sleeves and bigger pieces over several sessions.' }] },
          { icon: 'shield2', title: 'Good to know', items: [{ name: 'Deposit', price: '$60', text: 'Holds your date and comes off the final price.' }, { name: 'Design changes', price: 'Free', text: 'Two rounds of changes before your session.' }, { name: 'Touch-up', time: 'within 3 months', price: 'Free' }] },
        ] } },
        { block: 'z-steps', c: { id: 'how', kicker: 'Booking', title: 'From idea to *ink*', items: [
          { name: 'Send your idea', text: 'Placement, size and a few reference pictures.' },
          { name: 'Get a quote', text: 'We reply with a price and dates within a week.' },
          { name: 'See the sketch', text: 'You see the drawing a few days before your session.' },
          { name: 'Get tattooed', text: 'Take your time, ask anything, then go home with care tips.' },
        ] } },
        { block: 'z-notes', c: { id: 'info', kicker: 'Aftercare', title: 'Look after your *tattoo*', items: [
          { icon: 'drop', title: 'Keep it clean', text: 'Wash gently with unscented soap and lukewarm water twice a day.' },
          { icon: 'sun2', title: 'No sun or pools', text: 'Keep it out of direct sun, the sea and pools for two weeks.' },
          { icon: 'hands', title: 'Hands off', text: 'Do not scratch or pick. A little itching is normal while it heals.' },
          { icon: 'chat', title: 'Ask us', text: 'Something looks wrong? Send a photo and we answer the same day.' },
        ] } },
        { block: 'z-about', c: { id: 'about', kicker: 'The studio', title: 'Quiet, clean and *by appointment*.', photo: 'tattoo--studio', alt: 'The tattoo studio with plants and framed drawings', stamp: 'Black Lantern Tattoo', quote: 'No walk-in rush. One client at a time per artist, and plenty of time to talk.', paras: ['Black Lantern is a small private studio with two resident artists who love fine line and bold black work.', 'We use single-use needles, vegan inks and a fresh setup for every client, and we are happy to show you how.'], facts: [{ k: 'Artists', v: 'Two residents' }, { k: 'Needles', v: 'Single-use' }, { k: 'Inks', v: 'Vegan' }] } },
        faq('Before your *first* tattoo'),
        { block: 'z-visit', c: { kicker: 'Visit', title: 'Come say *hello*.', lead: 'We work by appointment, but you are welcome to drop by during opening hours to see the flash wall.', cta: { label: 'Send your idea', href: 'mailto:ink@blacklanterntattoo.com?subject=Tattoo idea' }, phone: '555 0177', info: [{ k: 'Email', v: 'ink@blacklanterntattoo.com', href: 'mailto:ink@blacklanterntattoo.com' }, { k: 'Age', v: '18+ with photo ID' }], place: 'Black Lantern Tattoo Studio', address: '9 Canal Street, first floor', hours: [{ d: 'Tue to Fri', t: '11:00 to 19:00' }, { d: 'Saturday', t: '10:00 to 17:00' }, { d: 'Sun and Mon', t: 'Closed' }] } },
        foot({ brand: 'Black Lantern Tattoo Studio', text: 'Fine line and black work, by appointment.', links: L, small: '© Black Lantern Tattoo · 9 Canal Street', socials: SOC('Instagram', 'TikTok') }),
      ] });
  }

  // ── Coffee roastery café ──
  {
    const L = [{ id: 'shop', label: 'Coffee' }, { id: 'menu', label: 'Café menu' }, { id: 'about', label: 'Roastery' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Visit' }];
    T.push({ id: 'coffee-roastery', name: 'Copper Kettle Coffee Roastery', category: 'Food, shops and stays', niche: 'Coffee roastery and café', style: 'retro70', width: 'wide',
      description: 'A roastery café page: a photo with a turning stamp, coffee bags with tasting notes and roast level, a chalkboard café menu, the roastery story, FAQ and a visit card with opening hours.', tags: ['coffee', 'cafe', 'roastery', 'coffee shop', 'bakery', 'tea room', 'espresso bar', 'beans'], goals: ['visits'],
      prompt: 'Primary outcome: people visit the café or order beans.',
      sections: [
        nav('Copper Kettle Coffee Roastery', L, 'Order beans', '#shop'),
        { block: 'z-hero-stamp', c: { kicker: 'Roastery and café', title: 'Roasted on *Tuesday*, in your cup by Friday.', lead: 'We roast small batches of coffee every week in the back of the café. Come in for a cup, or take a bag of fresh beans home.', cta: { label: 'Order beans', href: '#shop' }, cta2: { label: 'See the menu', href: '#menu' }, photo: 'coffee--roaster', alt: 'Hands checking coffee beans in a roasting machine', stamp: 'Roasted every week', info: [{ k: 'Open', v: 'Every day from 7:30' }, { k: 'Roasting', v: 'Tuesdays' }, { k: 'Address', v: '31 Station Road' }] } },
        { block: 'z-bags', c: { id: 'shop', kicker: 'Our coffee', title: 'This week\u2019s *beans*', intro: 'Whole beans or ground for your brewer. Order by email and pick up in the café, or we post it.', scale: 'Roast', items: [
          { region: 'Colombia', name: 'House Espresso', notes: 'Chocolate, caramel, hazelnut', level: 4, size: '250 g', price: '$14' },
          { region: 'Ethiopia', name: 'Morning Bloom', notes: 'Peach, jasmine, black tea', level: 2, size: '250 g', price: '$17' },
          { region: 'Brazil', name: 'Sunday Slow', notes: 'Cocoa, almond, brown sugar', level: 3, size: '250 g', price: '$13' },
          { region: 'Guatemala', name: 'Copper Decaf', notes: 'Toffee, red apple, cocoa', level: 3, size: '250 g', price: '$15' },
        ], note: 'Free local delivery on orders over $40.' } },
        { block: 'z-menu', c: { id: 'menu', kicker: 'Café', title: 'On the *board*', cols: [
          { icon: 'mug', title: 'Coffee', items: [{ name: 'Espresso', price: '$3' }, { name: 'Flat white', price: '$4.20' }, { name: 'Cappuccino', price: '$4.20' }, { name: 'Filter of the week', price: '$3.80', note: 'Ask what we are brewing' }] },
          { icon: 'cup', title: 'Not coffee', items: [{ name: 'Loose-leaf tea', price: '$3.50' }, { name: 'Hot chocolate', price: '$4' }, { name: 'Chai latte', price: '$4.20' }, { name: 'Fresh orange juice', price: '$4.50' }] },
          { icon: 'leaf', title: 'To eat', items: [{ name: 'Cinnamon bun', price: '$3.80' }, { name: 'Banana bread', price: '$3.50' }, { name: 'Toast with jam', price: '$4' }, { name: 'Soup of the day', price: '$7', note: 'From 12:00' }] },
        ], note: 'Oat, soy and almond milk at no extra cost.' } },
        { block: 'z-about', c: { id: 'about', kicker: 'The roastery', title: 'A small roaster in the *back room*.', photo: 'coffee--cafe', alt: 'The café with wooden tables and shelves of books', stamp: 'Copper Kettle', quote: 'We roast what we would like to drink ourselves, a little at a time.', paras: ['Copper Kettle started as a market stall with a borrowed roaster. Now the roaster lives in the back room of our café on Station Road, and you can watch us work through the window.', 'We buy green coffee from importers we trust and roast small batches, so every bag is fresh.'], facts: [{ k: 'Batch size', v: 'Small' }, { k: 'Roast day', v: 'Tuesday' }, { k: 'Seats', v: '30 inside' }] } },
        faq('Coffee *questions*'),
        { block: 'z-visit', c: { kicker: 'Visit', title: 'Come in for a *cup*.', lead: 'We are a five-minute walk from the station. Laptops welcome on weekdays.', cta: { label: 'Order beans', href: 'mailto:hello@copperkettle.com?subject=Beans' }, phone: '555 0155', info: [{ k: 'Email', v: 'hello@copperkettle.com', href: 'mailto:hello@copperkettle.com' }, { k: 'Wi-Fi', v: 'Free on weekdays' }], place: 'Copper Kettle Coffee', address: '31 Station Road', hours: [{ d: 'Mon to Fri', t: '7:30 to 18:00' }, { d: 'Saturday', t: '8:30 to 18:00' }, { d: 'Sunday', t: '9:00 to 15:00' }] } },
        foot({ brand: 'Copper Kettle Coffee Roastery', text: 'Small-batch coffee roasted in the back of our café.', links: L, small: '© Copper Kettle Coffee · 31 Station Road', socials: SOC('Instagram', 'Facebook') }),
      ] });
  }

  // ── Online personal trainer ──
  {
    const L = [{ id: 'how', label: 'How it works' }, { id: 'plan', label: 'The plan' }, { id: 'tickets', label: 'Prices' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'online-trainer', name: 'Fit at Home Online Personal Training', category: 'Health, beauty and fitness', niche: 'Online personal trainer', style: 'energy', width: 'wide',
      description: 'A page for an online personal trainer: a phone with today\u2019s workout, how it works, a 12-week plan as a bar of phases, plans as passes, about the coach, FAQ and a closing call.', tags: ['personal trainer', 'online coach', 'fitness', 'online training', 'home workouts', 'nutrition coach', 'pt'], goals: ['signups'],
      prompt: 'Primary outcome: people book the free intro call.',
      sections: [
        nav('Fit at Home Online Personal Training', L, 'Free intro call'),
        { block: 'z-hero-app', c: { kicker: 'Online personal training', title: 'Get strong at home in *30 minutes* a day.', lead: 'A plan made for you, workouts in an app, and a real coach who checks in every week. No gym, no long drives, just you and a mat.', cta: { label: 'Book a free intro call' }, cta2: { label: 'How it works', href: '#how' }, facts: [{ icon: 'dumbbell', text: 'Plans for any level, from total beginner' }, { icon: 'calendar2', text: 'Weekly video check-ins' }, { icon: 'chat', text: 'Message your coach any day' }], photo: 'trainer--home', alt: 'A woman doing a workout on a mat in her living room', app: { day: 'Week 3 · Day 2', title: 'Lower body and core', items: [{ name: 'Warm-up', sets: '5 min', done: true }, { name: 'Goblet squats', sets: '3 x 12', done: true }, { name: 'Glute bridges', sets: '3 x 15' }, { name: 'Plank', sets: '3 x 40 sec' }], go: 'Continue workout' } } },
        { block: 'z-steps', c: { id: 'how', kicker: 'How it works', title: 'Your coach in your *pocket*', items: [
          { name: 'Free intro call', text: 'We talk about your goals, your week and any injuries.' },
          { name: 'Your plan', text: 'Workouts made for your space, your kit and your time.' },
          { name: 'Train in the app', text: 'Videos for every move, and you log each set.' },
          { name: 'Weekly check-in', text: 'A short video call to adjust the plan as you get stronger.' },
        ] } },
        { block: 'z-program', c: { id: 'plan', kicker: 'The plan', title: 'Twelve weeks, three *phases*', intro: 'Every plan follows the same shape, but the workouts are built around you.', phases: [
          { range: '1 to 4', weeks: 4, name: 'Build the habit', text: 'Three short workouts a week to learn the moves and get into a rhythm.' },
          { range: '5 to 8', weeks: 4, name: 'Get stronger', text: 'More weight or harder versions, and a fourth session if you want it.' },
          { range: '9 to 12', weeks: 4, name: 'Make it yours', text: 'We plan how you keep going on your own after the twelve weeks.' },
        ] } },
        { block: 'z-passes', c: { id: 'tickets', kicker: 'Prices', title: 'Pick your *plan*', intro: 'No contracts. Pay monthly and stop any time.', items: [
          { label: 'Self-guided', name: 'App only', price: '$39', per: 'per month', lines: ['Your plan in the app', 'Video for every move', 'Monthly plan update'], cta: { label: 'Start with the app' } },
          { featured: 'Most popular', name: 'Coached', price: '$129', per: 'per month', lines: ['Plan made for you', 'Weekly video check-in', 'Messages any day', 'Simple food guidance'], cta: { label: 'Book a free intro call' } },
          { label: 'One to one', name: 'Live sessions', price: '$45', per: 'per session', lines: ['Live video workout', 'Form checks in real time'], cta: { label: 'Ask for a time' } },
        ] } },
        { block: 'z-about', c: { id: 'about', kicker: 'Your coach', title: 'Hi, I am *Nadia*.', photo: 'trainer--coach', alt: 'Nadia waving at the camera from her living room', stamp: 'Fit at Home', quote: 'I want you to finish every workout feeling better than when you started.', paras: ['I have coached in gyms for years, and I saw the same thing again and again: busy people who could not get there. So I moved my coaching online.', 'I keep plans short, clear and kind to your joints, and I am there every week to cheer you on and change what is not working.'], facts: [{ k: 'Qualified', v: 'Personal trainer' }, { k: 'Clients', v: 'All levels' }, { k: 'Kit needed', v: 'A mat' }] } },
        faq('Questions before you *start*'),
        { block: 'z-cta', c: { id: 'contact', title: 'Start with a *free* call.', lead: 'Twenty minutes to talk about your goals. You leave with a few moves to try, even if you do not sign up.', cta: { label: 'Book a free intro call', href: 'mailto:hello@fitathome.com?subject=Intro call' }, cta2: { label: 'Email Nadia', href: 'mailto:hello@fitathome.com' }, stamp: 'Train at home' } },
        foot({ brand: 'Fit at Home Online Personal Training', text: 'Online personal training with Nadia, wherever you are.', links: L, cols: [{ title: 'Contact', lines: [{ label: 'hello@fitathome.com', href: 'mailto:hello@fitathome.com' }] }], small: '© Fit at Home', socials: SOC('Instagram', 'YouTube', 'TikTok') }),
      ] });
  }

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_TEMPLATES8 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
