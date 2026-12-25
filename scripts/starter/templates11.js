/* SitesBuddy example pages, batch 11 (Robert 2026-12-25): New Year's Eve
   invitations, built on the invitation family (blocks-invite.js).
   One page each: a house party, a sit-down dinner and a kids' party that counts
   down to noon. The countdown, calendar link, map link and RSVP email all read
   the visible date, time, address and email, so editing the text is enough. */
(function (root) {
  'use strict';
  const T = [];
  const CAT = 'Selling and events';
  const HOW = 'The countdown, the Google Calendar link, the map link and the RSVP email read the visible text marked data-y-date, data-y-time, data-y-place, data-y-addr and data-y-email. Keep those attributes and write the date as "Thursday, December 31, 2026" and times as "8:00 PM". Ask for the host names, date, start time, address and reply email first. If the host has a Google Form for replies, replace the RSVP form with a button that opens it in a new tab.';

  T.push({ id: 'new-year-house-party', name: 'New Year’s Eve House Party Invitation', category: CAT, niche: 'New Year’s Eve party invitation', style: 'craft', p: 1, f: 1, width: 'wide',
    description: 'A New Year’s Eve party invitation: an apartment building at night with a live countdown on the roof, windows you can light up, the plan of the night, a what-to-bring list and an RSVP.',
    tags: ['new year', 'new years eve', 'nye', 'invitation', 'invite', 'party', 'house party', 'rsvp', 'countdown', 'celebration', 'event'], goals: ['rsvp'],
    prompt: 'Primary outcome: guests know when and where, and send an RSVP. ' + HOW,
    sections: [
      { block: 'y-hero-house', c: { title: 'Stay up with us.', lead: 'New Year’s Eve at our place. Thursday, December 31, from 8:00 PM until the neighbors give up.', cta: { label: 'Send your RSVP', href: '#rsvp' }, cta2: { label: 'When and where', href: '#details' }, count: { to: 'midnight', label: 'Midnight in', done: 'Happy New Year!' }, hint: 'Tap the dark windows. Wake the whole building and see what happens.', hintDone: 'Everyone is up. Happy almost New Year!' } },
      { block: 'y-details', c: { kind: 'row', event: 'New Year’s Eve house party', date: 'Thursday, December 31, 2026', time: '8:00 PM to 2:00 AM', place: 'Fifth floor, apartment 5B', addr: '48 Market Street', extra: { label: 'Wear', big: 'Something you can dance in', text: 'Shoes come off at the door, so good socks count.' } } },
      { block: 'y-floors', c: { id: 'plan', title: 'How the night goes', intro: 'Come for all of it or drop in on your way to somewhere else.', items: [
        { time: '8:00', title: 'Doors open', text: 'Ring 5B. Coats go on the bed, drinks go on the balcony.' },
        { time: '9:00', title: 'Food comes out', text: 'Chili, a big salad and whatever you all bring.' },
        { time: '10:30', title: 'Living room dance floor', text: 'Add your songs to the playlist when you arrive.' },
        { time: '11:50', title: 'Up to the roof', text: 'Take a coat and a glass. The view covers most of downtown.' },
        { time: '12:00', title: 'Happy New Year', text: 'Countdown, sparklers, hugs. Then back inside to dance.', on: true },
      ] } },
      { block: 'y-bring', c: { id: 'bring', title: 'Can you bring something?', intro: 'We have the chili and the glasses. Pick what you can carry and it goes into your RSVP.', group: 'What I can bring', items: ['A bottle of bubbly', 'Something without alcohol', 'Dessert', 'Bread and cheese', 'Bags of ice', 'Party hats', 'A folding chair'], none: 'Nothing picked yet. Just you is fine too.', some: 'Added to your RSVP below.' } },
      { block: 'y-host', c: { id: 'about', photo: 'nye-house--confetti', alt: 'Friends laughing under falling gold confetti with drinks in hand', title: 'Who is behind this', paras: ['We are Maya and Chris, and this is the fourth year we have talked ourselves into hosting.', 'It is a small apartment and it gets loud. Bring a friend if you like, just tell us so there is enough chili.'], sign: 'Maya and Chris, 5B' } },
      { block: 'y-rsvp', c: { id: 'rsvp', kind: 'stub', title: 'Are you in?', intro: 'Tell us by December 29 so we know how many glasses to borrow.', email: 'maya@example.com', subject: 'New Year’s Eve RSVP from', fields: { name: 'Your name', answer: 'Can you come?', yes: 'Yes, I am in', no: 'Sorry, not this time', count: 'How many of you?', start: 1, note: 'Anything we should know?', hint: 'Allergies, song requests, a late arrival', bring: 'I will bring' }, cta: 'Send my RSVP', sent: 'Your email app should open with this reply, ready to send. If it does not, copy the reply and send it to us any way you like.' } },
      { block: 'y-footer', c: { brand: 'Maya and Chris’s New Year’s Eve Party', text: 'December 31, 48 Market Street, apartment 5B. See you up there.' } },
    ] });

  T.push({ id: 'new-year-dinner', name: 'New Year’s Eve Dinner Invitation', category: CAT, niche: 'New Year’s Eve dinner invitation', style: 'luxeserif', p: 1, f: 0, width: 'wide',
    description: 'A formal New Year’s Eve dinner invitation: a clock at five to midnight, an engraved card with the date and address, the menu course by course, notes for guests and a reply card.',
    tags: ['new year', 'new years eve', 'nye', 'invitation', 'invite', 'dinner party', 'dinner', 'formal', 'elegant', 'menu', 'rsvp', 'countdown', 'event'], goals: ['rsvp'],
    prompt: 'Primary outcome: guests reply with their names and dietary needs. ' + HOW,
    sections: [
      { block: 'y-hero-clock', c: { over: 'Eleanor and James Whitfield invite you to', title: 'Dinner, until midnight', lead: 'Five courses on the last evening of the year, and a toast when the clock strikes twelve.', cta: { label: 'Reply to the invitation', href: '#rsvp' }, count: { to: 'midnight', label: 'Until the toast', done: 'Happy New Year' } } },
      { block: 'y-details', c: { kind: 'card', event: 'New Year’s Eve dinner', title: 'The pleasure of your company', intro: 'Please join us at our table to see the old year out and the new one in.', whenLabel: 'The evening', date: 'Thursday, December 31, 2026', time: '7:30 PM to 12:30 AM', whereLabel: 'The house', place: 'The Whitfield home', addr: '12 Orchard Lane', extra: { label: 'Dress', big: 'Black tie, or your own version of it', text: 'Velvet is always welcome.' } } },
      { block: 'y-menu', c: { id: 'menu', photo: 'nye-dinner--toast', alt: 'Friends raising glasses over a candlelit dinner table', pos: '28% 50%', title: 'The menu', items: [
        { time: '7:30', title: 'Champagne in the hall', text: 'With gougères, warm from the oven' },
        { time: '8:15', title: 'Celery root soup', text: 'Brown butter, hazelnuts, chives' },
        { time: '9:00', title: 'Roast salmon', text: 'Fennel, dill, lemon cream' },
        { time: '10:00', title: 'Cheese and pears', text: 'Three cheeses, walnut bread, honey' },
        { time: '11:00', title: 'Dark chocolate tart', text: 'Sea salt, softly whipped cream' },
        { time: '11:55', title: 'The toast', text: 'Glasses filled, windows open, bells at twelve' },
      ], note: 'Tell us about allergies or a vegetarian plate in your reply.' } },
      { block: 'y-notes', c: { id: 'about', title: 'From your hosts', intro: 'A few things that make the evening easier for everyone.', items: [
        { k: 'Arriving', v: 'Doors open at 7:30 and we sit down at 8:15. If you are running late, call us and we will keep your soup warm.' },
        { k: 'Parking', v: 'There is room for six cars in the drive and plenty on Orchard Lane.' },
        { k: 'Getting home', v: 'We will book cabs for 12:30. Say so in your reply and we will add you to the list.' },
        { k: 'Gifts', v: 'None, please. A story from your year is worth more to us.' },
      ] } },
      { block: 'y-rsvp', c: { id: 'rsvp', kind: 'card', title: 'Kindly reply', intro: 'By December 28, so we can set the table.', email: 'eleanor@example.com', subject: 'New Year’s Eve dinner, reply from', fields: { name: 'Name', answer: 'Will you join us?', yes: 'Accepts with pleasure', no: 'Declines with regret', count: 'Number of guests', start: 2, note: 'Dietary needs, or a cab home', hint: 'For example: one vegetarian, cab for two' }, cta: 'Send the reply', sent: 'Your email app should open with this reply, ready to send. If it does not, copy the reply and send it to us directly.' } },
      { block: 'y-footer', c: { brand: 'The Whitfields’ New Year’s Eve Dinner', text: 'December 31, half past seven, 12 Orchard Lane' } },
    ] });

  T.push({ id: 'noon-year-kids-party', name: 'Noon Year’s Eve Kids Party Invitation', category: CAT, niche: 'Kids New Year’s Eve party invitation', style: 'softpastel', p: 1, f: 1, width: 'wide',
    description: 'A kids’ New Year’s party that counts down to noon: a net of balloons that really drops, a schedule in clock faces, notes for grown-ups and an RSVP with allergies. Good for families, schools and libraries.',
    tags: ['new year', 'new years eve', 'noon years eve', 'nye', 'invitation', 'invite', 'kids', 'children', 'family', 'school', 'library', 'classroom', 'party', 'rsvp', 'countdown'], goals: ['rsvp'],
    prompt: 'Primary outcome: parents know the times and send an RSVP with the number of children and allergies. ' + HOW,
    sections: [
      { block: 'y-hero-balloons', c: { title: 'We moved midnight to noon', lead: 'A New Year’s Eve party for kids, with a real countdown, a real balloon drop and everyone home in time for a nap.', cta: { label: 'Save our spot', href: '#rsvp' }, drop: 'Drop the balloons', again: 'Hang them back up', count: { to: 'noon', label: 'Balloons drop in', done: 'Happy Noon Year!' } } },
      { block: 'y-details', c: { kind: 'bubbles', event: 'Noon Year’s Eve kids party', date: 'Thursday, December 31, 2026', time: '10:30 AM to 1:00 PM', place: 'Maple Street Community Hall', addr: '20 Maple Street', extra: { label: 'Who', big: 'Kids from 3 to 10', text: 'Brothers, sisters and babies are welcome. Every child needs a grown-up with them.' } } },
      { block: 'y-clocks', c: { id: 'plan', title: 'Watch the clock with us', intro: 'Ask your kids to find the clock where both hands point straight up.', items: [
        { time: '10:30', title: 'Paper hats', text: 'Pick a hat, add stickers, write your name on it.' },
        { time: '11:00', title: 'Noisemakers', text: 'Rice, paper cups and a lot of tape.' },
        { time: '11:30', title: 'Wish wall', text: 'Draw one thing you want to do next year.' },
        { time: '12:00', title: 'Countdown', text: 'Ten, nine, eight. Then the balloons come down.', on: true },
        { time: '12:15', title: 'Pizza and juice toast', text: 'Plain, veggie and gluten-free slices.' },
        { time: '1:00', title: 'Home for a nap', text: 'Everyone takes a balloon and their hat.' },
      ] } },
      { block: 'y-host', c: { id: 'about', flip: true, photo: 'nye-kids--confetti', alt: 'Three children in party hats throwing confetti next to gold and pink balloons', pos: '60% 50%', title: 'For the grown-ups', paras: ['We are a group of parents from Maple Street who like New Year’s Eve and also like sleep.', 'There is coffee all morning and a quiet corner for little ones who need a break. Please send indoor shoes, the hall floor gets slippery with balloons.', 'It gets loud at noon. If your child does not like bangs, stand near the back door and step out for a minute.'], sign: 'Hannah, Luis and Priya' } },
      { block: 'y-rsvp', c: { id: 'rsvp', kind: 'soft', title: 'Save a spot', intro: 'Let us know by December 28, so there is a hat, a slice and a balloon for every child.', email: 'hannah@example.com', subject: 'Noon Year’s Eve RSVP from', fields: { name: 'Your family name', answer: 'Are you coming?', yes: 'Yes, count us in', no: 'We cannot make it', count: 'How many kids?', start: 1, note: 'Ages and allergies', hint: 'For example: Leo, 5, no nuts' }, cta: 'Send our RSVP', sent: 'Your email app should open with this reply, ready to send. If it does not, copy the reply and send it to us in a message.' } },
      { block: 'y-footer', c: { brand: 'Maple Street Noon Year’s Eve Party', text: 'December 31, 10:30 in the morning. Bring indoor shoes.' } },
    ] });

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_T11 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
