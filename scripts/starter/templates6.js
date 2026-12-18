/* SitesBuddy example pages, batch 6 (Robert 2026-12-18): music and creators.
   Built on the new music and creator section family (blocks-stage.js), not on
   the patterns the other pages use. Pexels photos baked as WebP, drawn record
   covers and icons for the rest. Neutral places, 555 phone numbers, dollar
   prices, no invented reviews, awards or numbers. FAQs live in faqs.js. */
(function (root) {
  'use strict';
  const T = [];
  const CAT = 'Creators and portfolios';
  const nav = (brand, links, cta, href) => ({ block: 'm-nav', c: { brand, links, cta: { label: cta, ...(href ? { href } : {}) } } });
  const foot = (brand, text, links, small, socials, edge) => ({ block: 'm-footer', c: { brand, text, links, small, socials, edge } });
  const faq = (title, kicker) => ({ block: 'm-faq', c: { id: 'faq', kicker: kicker || 'Questions', title, items: [] } });
  const SOC = (...n) => n.map((label) => ({ label }));

  // ── Band ──
  {
    const L = [{ id: 'music', label: 'Music' }, { id: 'tour', label: 'Tour' }, { id: 'about', label: 'About' }, { id: 'booking', label: 'Booking' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'indie-band', name: 'Paper Lanterns Indie Band', category: CAT, niche: 'Band', style: 'darkphoto', width: 'full',
      description: 'A gig-poster page for a band: new music, tour dates with ticket links, a live video, the members, booking and a press kit.', tags: ['band', 'music', 'rock', 'indie', 'concert', 'tour', 'gig', 'musicians'], goals: ['tickets'],
      prompt: 'Primary outcome: sell tickets for the next shows and get people to listen to the new album.',
      sections: [
        nav('Paper Lanterns Indie Band', L, 'Get tickets', '#tour'),
        { block: 'm-hero-poster', c: { kicker: 'New album out now', title: 'Loud songs for *quiet* towns.', lead: 'Four friends from Amsterdam playing big-chorus indie rock. The new album is out, and we are taking it on the road.', cta: { label: 'Get tickets', href: '#tour' }, cta2: { label: 'Listen now', href: '#music' }, photo: 'band--stage', alt: 'Paper Lanterns playing live under red stage lights', next: { label: 'Next show', date: 'Fri 13 Mar', place: 'The Lantern Room, Amsterdam', href: '#tour' } } },
        { block: 'm-listen', c: { title: 'Listen everywhere', items: [{ label: 'Spotify' }, { label: 'Apple Music' }, { label: 'Bandcamp' }, { label: 'YouTube' }] } },
        { block: 'm-releases', c: { id: 'music', kicker: 'Music', title: 'Fresh from the *van*', intro: 'Stream it, buy the vinyl at a show, or get it on Bandcamp where most of the money comes straight to us.', items: [
          { type: 'Album', year: '2026', name: 'Quiet Towns', cover: 'Quiet Towns', art: 'rings', text: 'Ten songs written on the road between small venues.' },
          { type: 'Single', year: '2026', name: 'Night Bus', cover: 'Night Bus', art: 'stripes', text: 'The one we always play last.' },
          { type: 'EP', year: '2025', name: 'Paper Walls', cover: 'Paper Walls', art: 'sun', text: 'Five songs recorded live in one weekend.' },
          { type: 'Live', year: '2025', name: 'Live at the Lantern', cover: 'Live', art: 'grid', text: 'Our hometown show, start to finish.' },
        ] } },
        { block: 'm-tour', c: { id: 'tour', kicker: 'Tour', title: 'Come see us *live*', items: [
          { day: '13', month: 'Mar', wd: 'Fri', city: 'Amsterdam', venue: 'The Lantern Room', status: 'Few left' },
          { day: '14', month: 'Mar', wd: 'Sat', city: 'Rotterdam', venue: 'Harbor Hall' },
          { day: '20', month: 'Mar', wd: 'Fri', city: 'Berlin', venue: 'Kanal Club' },
          { day: '21', month: 'Mar', wd: 'Sat', city: 'Hamburg', venue: 'Dock Seven' },
          { day: '27', month: 'Mar', wd: 'Fri', city: 'London', venue: 'The Basement', status: 'Sold out' },
          { day: '28', month: 'Mar', wd: 'Sat', city: 'Manchester', venue: 'Northern Room' },
        ], note: 'More dates soon. Join the list below to hear about them first.' } },
        { block: 'm-video', c: { id: 'video', kicker: 'Watch', title: 'Night Bus, *live*', photo: 'band--rehearsal', alt: 'The band playing in their rehearsal room', caption: 'Watch on YouTube: Night Bus, live in the rehearsal room', href: 'https://www.youtube.com/' } },
        { block: 'm-about', c: { id: 'about', kicker: 'About', title: 'Four friends, one *van*.', paras: ['We met at school, started a band in a garage, and never really stopped. Paper Lanterns is loud guitars, big choruses and lyrics about the places nobody writes songs about.', 'We book our own shows, drive our own van and sell our own records at the merch table after every gig. Come and say hello.'], photo: 'band--portrait', alt: 'The four members of Paper Lanterns', sticker: 'Since school', credits: [{ k: 'Based in', v: 'Amsterdam' }, { k: 'Sounds like', v: 'Indie rock, big choruses' }, { k: 'Line-up', v: 'Vocals, guitar, bass, drums' }, { k: 'Label', v: 'Independent' }] } },
        { block: 'm-members', c: { id: 'band', kicker: 'The band', title: 'Who plays *what*', items: [
          { icon: 'mic', name: 'Nora Vale', role: 'Vocals', text: 'Writes most of the words, usually on the back seat of the van.' },
          { icon: 'guitar', name: 'Theo Marsh', role: 'Guitar', text: 'Owns too many pedals and uses all of them.' },
          { icon: 'bass', name: 'Jules Okafor', role: 'Bass', text: 'Keeps the songs moving and the tour on schedule.' },
          { icon: 'drums', name: 'Sam Reid', role: 'Drums', text: 'Counts every song in. Loudly.' },
        ] } },
        { block: 'm-booking', c: { id: 'booking', kicker: 'Booking', title: 'Book the *band*', lead: 'We play clubs, festivals and the occasional very good party. Tell us the date and the place and we will get back to you within two days.', items: [
          { name: 'Club and festival shows', text: 'Full band, 45 to 90 minute sets.' },
          { name: 'Support slots', text: 'Happy to open for bands we love.' },
          { name: 'Private events', text: 'Weddings and parties, if you like it loud.' },
          { name: 'Press and radio', text: 'Interviews, live sessions and premieres.' },
        ], kit: { title: 'Press kit', text: 'Photos, bio, logo and our tech rider in one download.', cta: { label: 'Download press kit', href: '#' }, rows: [{ k: 'Booking', v: 'booking@paperlanterns.com', href: 'mailto:booking@paperlanterns.com' }, { k: 'Press', v: 'press@paperlanterns.com', href: 'mailto:press@paperlanterns.com' }] } } },
        { block: 'm-subscribe', c: { id: 'list', title: 'Hear about new *shows* first.', lead: 'One short email when we announce dates or release new music.', cta: { label: 'Join the list', href: 'mailto:hello@paperlanterns.com?subject=Add me to the list' }, note: 'No spam. Leave any time.' } },
        faq('Fans and bookers ask'),
        { block: 'm-contact', c: { kicker: 'Say hello', title: 'See you down the *front*.', lead: 'Tickets for every show are on this page. For anything else, write to us.', cta: { label: 'Get tickets', href: '#tour' }, cta2: { label: 'Email the band', href: 'mailto:hello@paperlanterns.com' }, info: [{ k: 'Hello', v: 'hello@paperlanterns.com', href: 'mailto:hello@paperlanterns.com' }, { k: 'Booking', v: 'booking@paperlanterns.com', href: 'mailto:booking@paperlanterns.com' }, { k: 'Based in', v: 'Amsterdam' }] } },
        foot('Paper Lanterns Indie Band', 'Indie rock band from Amsterdam.', L, '© Paper Lanterns · hello@paperlanterns.com', SOC('Instagram', 'YouTube', 'Bandcamp', 'Spotify')),
      ] });
  }

  // ── DJ ──
  {
    const L = [{ id: 'night', label: 'Your night' }, { id: 'prices', label: 'Prices' }, { id: 'mixes', label: 'Mixes' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'party-dj', name: 'Nova Sound Wedding & Party DJ', category: CAT, niche: 'Wedding and party DJ', style: 'energy', p: 2, width: 'wide',
      description: 'A wedding and party DJ page: the night planned hour by hour, packages as cassette tapes, sample mixes, how the DJ reads a room and a date check.', tags: ['dj', 'wedding dj', 'party', 'events', 'music', 'disco', 'entertainment'], goals: ['leads'],
      prompt: 'Primary outcome: get couples and party hosts to check if their date is free.',
      sections: [
        nav('Nova Sound DJ', L, 'Check my date'),
        { block: 'm-hero-cover', c: { kicker: 'Wedding and party DJ', title: 'A full dance floor, all *night*.', lead: 'I play the songs your guests actually want to dance to, from first dance to last call, with sound and lights included.', cta: { label: 'Check my date' }, cta2: { label: 'Hear a mix', href: '#mixes' }, photo: 'dj--decks', alt: 'DJ hands on a red vinyl turntable and mixer', sticker: 'Weddings · parties · events', playing: { label: 'Now playing', title: 'Summer wedding mix', time: '58:12', href: 'https://www.mixcloud.com/' } } },
        { block: 'm-night', c: { id: 'night', kicker: 'Your night', title: 'Planned from the first *song*', intro: 'We plan the music together, then I read the room on the night.', items: [
          { time: '18:00', name: 'Drinks', text: 'Easy soul and acoustic covers while guests arrive.', level: 1 },
          { time: '19:30', name: 'Dinner', text: 'Background music at talking volume.', level: 2 },
          { time: '21:00', name: 'First dance', text: 'Your song, cued and faded just right.', level: 3 },
          { time: '21:15', name: 'Floor opens', text: 'Classics everyone knows, to get the whole family up.', level: 5 },
          { time: '23:30', name: 'Peak hour', text: 'Bigger beats for the ones still dancing.', level: 6 },
          { time: '00:45', name: 'Last song', text: 'A singalong to end on.', level: 2 },
        ] } },
        { block: 'm-rates', c: { id: 'prices', kicker: 'Prices', title: 'Pick your *package*', intro: 'Sound system, lights and a wireless mic for speeches are always included.', items: [
          { name: 'Party', price: '$450', per: 'up to 4 hours', lines: ['Birthdays and house parties', 'Music planning call', 'Sound and dance-floor lights'], cta: { label: 'Check my date' } },
          { name: 'Wedding', price: '$890', per: 'drinks to last song', lines: ['Ceremony and dinner music', 'First dance and speeches', 'Planning meeting and song list', 'Up to 7 hours'], cta: { label: 'Check my date' }, featured: 'Most booked' },
          { name: 'Company event', price: 'from $650', per: 'evening events', lines: ['Awards nights and parties', 'Mic for announcements', 'Quiet set-up before guests arrive'], cta: { label: 'Ask for a quote' } },
        ], note: 'Travel within 50 km is included. Further away, I add a fixed travel fee before you book.' } },
        { block: 'm-tracks', c: { id: 'mixes', kicker: 'Mixes', title: 'Hear how I *play*', intro: 'A few recorded sets, so you know what your night could sound like.', cta: { label: 'All mixes on Mixcloud', href: 'https://www.mixcloud.com/' }, items: [
          { name: 'Wedding warm-up', sub: 'Soul, Motown and disco', length: '45:10' },
          { name: 'Everybody on the floor', sub: 'Pop and party classics', length: '58:12' },
          { name: 'Back to the 90s', sub: 'Throwbacks for every age', length: '52:30' },
          { name: 'Late night house', sub: 'For the last dancers', length: '61:05' },
          { name: 'Garden party', sub: 'Easy, sunny, low volume', length: '40:48' },
        ] } },
        { block: 'm-feature', c: { id: 'how', kicker: 'How I work', title: 'Every crowd is *different*.', photo: 'dj--dancefloor', alt: 'Bride dancing with guests on a busy dance floor', tag: 'Real wedding', paras: ['A playlist is only a starting point. I watch the floor all night: who is dancing, who is about to, and what will bring the next table up.', 'You tell me your must-play and do-not-play songs, and I take care of the rest, so you can enjoy your own party.'], cta: { label: 'Check my date' } } },
        { block: 'm-about', c: { id: 'about', kicker: 'About me', title: 'Hi, I am *Alex*.', paras: ['I have played weddings, birthdays and company parties for years, from barns to rooftop bars.', 'I bring my own sound system and lights, arrive early, set up quietly and keep the volume where your grandparents can still talk at dinner.'], photo: 'dj--mix', alt: 'Alex mixing music on a DJ controller', sticker: 'Your DJ', credits: [{ k: 'Plays', v: 'Pop, soul, disco, house, throwbacks' }, { k: 'Brings', v: 'Sound, lights, wireless mic' }, { k: 'Travels', v: 'City and 50 km around' }], sign: 'Alex, Nova Sound DJ' } },
        faq('Before you book'),
        { block: 'm-contact', c: { kicker: 'Is your date free?', title: 'Let’s fill your dance *floor*.', lead: 'Send me your date and venue. I reply within a day with a yes, a price and a few questions.', cta: { label: 'Check my date', href: 'mailto:hello@novasounddj.com?subject=Is my date free?' }, phone: '555 0170', info: [{ k: 'Email', v: 'hello@novasounddj.com', href: 'mailto:hello@novasounddj.com' }, { k: 'Phone', v: '555 0170', href: 'tel:5550170' }, { k: 'Area', v: 'City and 50 km around' }] } },
        foot('Nova Sound DJ', 'Wedding and party DJ with sound and lights included.', L, '© Nova Sound DJ · 555 0170', SOC('Instagram', 'Mixcloud', 'TikTok')),
      ] });
  }

  // ── Singer-songwriter ──
  {
    const L = [{ id: 'music', label: 'Music' }, { id: 'shows', label: 'Shows' }, { id: 'about', label: 'About' }, { id: 'booking', label: 'Private gigs' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'singer-songwriter', name: 'Ellie Rowan, Singer-Songwriter', category: CAT, niche: 'Singer-songwriter', style: 'luxeserif', width: 'wide',
      description: 'A warm page for a solo singer: the new single with a record sleeve hero, music, upcoming shows, a live video and private gig bookings.', tags: ['singer', 'songwriter', 'musician', 'acoustic', 'folk', 'wedding singer', 'artist'], goals: ['listens', 'bookings'],
      prompt: 'Primary outcome: get people to listen to the new single and book private gigs.',
      sections: [
        nav('Ellie Rowan, Singer-Songwriter', L, 'Listen', '#music'),
        { block: 'm-hero-cover', c: { kicker: 'New single · out now', title: 'Small songs about *big* feelings.', lead: 'Quiet folk songs with one guitar and a warm voice. Written at the kitchen table, played in small rooms near you.', cta: { label: 'Listen to Kitchen Light', href: '#music' }, cta2: { label: 'See shows', href: '#shows' }, photo: 'singer--hero', alt: 'Ellie singing and playing acoustic guitar on stage', sticker: 'Out now', playing: { label: 'New single', title: 'Kitchen Light', time: '3:42' }, platforms: [{ label: 'Spotify' }, { label: 'Apple Music' }, { label: 'YouTube' }, { label: 'Bandcamp' }] } },
        { block: 'm-releases', c: { id: 'music', kicker: 'Music', title: 'Songs to *keep*', items: [
          { type: 'Single', year: '2026', name: 'Kitchen Light', cover: 'Kitchen Light', art: 'sun', text: 'About the room where every song starts.' },
          { type: 'EP', year: '2025', name: 'Paper Moon', cover: 'Paper Moon', art: 'half', text: 'Four songs for late evenings.' },
          { type: 'Album', year: '2024', name: 'Songs from the Back Room', cover: 'Back Room', art: 'grid', text: 'Eleven songs, recorded at home in one winter.' },
        ] } },
        { block: 'm-tour', c: { id: 'shows', kicker: 'Shows', title: 'Come to a *show*', intro: 'Small rooms, candles, and a song or two nobody has heard yet.', items: [
          { day: '06', month: 'Feb', wd: 'Fri', city: 'London', venue: 'The Listening Room' },
          { day: '14', month: 'Feb', wd: 'Sat', city: 'Bristol', venue: 'St Mary’s Hall', status: 'Few left' },
          { day: '27', month: 'Feb', wd: 'Fri', city: 'Dublin', venue: 'The Snug' },
          { day: '07', month: 'Mar', wd: 'Sat', city: 'Amsterdam', venue: 'Huiskamer Sessions' },
        ], note: 'Want me to play your town or living room? Write to me.' } },
        { block: 'm-about', c: { id: 'about', kicker: 'About', title: 'I write songs at the *kitchen* table.', paras: ['I started writing songs as a teenager to make sense of things, and never stopped. Most of them still start with a cup of tea and an open notebook.', 'On stage it is just me, a guitar and sometimes a piano. I like small rooms where people listen, and I always stay after the show to say hello.'], photo: 'singer--home', alt: 'Ellie playing guitar at home', sticker: 'Hello', credits: [{ k: 'Based in', v: 'London' }, { k: 'Plays', v: 'Guitar, piano, voice' }, { k: 'Sounds like', v: 'Quiet folk, warm voices' }], sign: 'Ellie' } },
        { block: 'm-video', c: { id: 'video', kicker: 'Watch', title: 'Kitchen Light, *unplugged*', photo: 'singer--live', alt: 'Ellie playing to a small audience in a cozy bar', caption: 'Watch on YouTube: Kitchen Light, live at The Listening Room', href: 'https://www.youtube.com/' } },
        { block: 'm-booking', c: { id: 'booking', kicker: 'Private gigs', title: 'Songs for your *day*', lead: 'I sing at weddings, house concerts and small events. Gentle, live and always tuned to the room.', items: [
          { name: 'Wedding ceremony', text: 'Your walk-in song, signing music and a song to leave on.' },
          { name: 'Drinks reception', text: 'Up to two hours of acoustic covers and originals.' },
          { name: 'House concerts', text: 'A living-room show for you and your friends.' },
          { name: 'Small events', text: 'Launches, dinners and quiet celebrations.' },
        ], icon: 'mic', kit: { title: 'Song list and prices', text: 'My full song list, two sample videos and prices for private events.', cta: { label: 'Ask for the song list', href: 'mailto:hello@ellierowan.com?subject=Song list' }, rows: [{ k: 'Email', v: 'hello@ellierowan.com', href: 'mailto:hello@ellierowan.com' }, { k: 'Phone', v: '555 0182', href: 'tel:5550182' }] } } },
        { block: 'm-subscribe', c: { id: 'list', icon: 'mail', title: 'Letters from the *back room*.', lead: 'New songs, show dates and the story behind each one. About once a month.', cta: { label: 'Get the letters', href: 'mailto:hello@ellierowan.com?subject=Letters' }, note: 'Unsubscribe any time.' } },
        faq('Things people ask'),
        { block: 'm-contact', c: { kicker: 'Say hello', title: 'Write me a *note*.', lead: 'For bookings, press or just to say a song meant something to you.', cta: { label: 'Email Ellie', href: 'mailto:hello@ellierowan.com' }, phone: '555 0182', info: [{ k: 'Email', v: 'hello@ellierowan.com', href: 'mailto:hello@ellierowan.com' }, { k: 'Based in', v: 'London' }] } },
        foot('Ellie Rowan, Singer-Songwriter', 'Singer-songwriter. Quiet folk songs, small rooms.', L, '© Ellie Rowan · hello@ellierowan.com', SOC('Instagram', 'YouTube', 'Spotify')),
      ] });
  }

  // ── Music school ──
  {
    const L = [{ id: 'lessons', label: 'Lessons' }, { id: 'term', label: 'First term' }, { id: 'prices', label: 'Prices' }, { id: 'about', label: 'Teachers' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'music-school', name: 'Upbeat Music School', category: CAT, niche: 'Music school', style: 'craft', width: 'wide',
      description: 'A friendly music school page with a drawn keyboard hero: piano, voice, guitar and drum lessons, the first term step by step, prices and the teachers.', tags: ['music school', 'music lessons', 'piano lessons', 'singing lessons', 'guitar lessons', 'drum lessons', 'kids'], goals: ['signups'],
      prompt: 'Primary outcome: get parents and adults to book a free trial lesson.',
      sections: [
        nav('Upbeat Music School', L, 'Book a free trial'),
        { block: 'm-hero-keys', c: { kicker: 'Piano, voice, guitar and drums', title: 'Music lessons they *love* to practice.', lead: 'Friendly one-on-one lessons for children from six and for grown-ups who always wanted to play. Your first lesson is free.', cta: { label: 'Book a free trial' }, cta2: { label: 'See lessons', href: '#lessons' }, photos: [
          { photo: 'music-school--piano', alt: 'Teacher helping a girl at the piano', cap: 'Piano', icon: 'keys' },
          { photo: 'music-school--drums', alt: 'Happy boy playing the drums', cap: 'Drums', icon: 'drums' },
          { photo: 'music-school--voice', alt: 'Teacher and girl singing together', cap: 'Voice', icon: 'mic' },
        ] } },
        { block: 'm-lessons', c: { id: 'lessons', kicker: 'Lessons', title: 'Pick an *instrument*', intro: 'Lessons are 30 or 45 minutes, once a week, after school or in the evening.', items: [
          { icon: 'keys', name: 'Piano', who: 'Ages 6+', text: 'From first notes to reading music and playing with both hands.', meta: '30 or 45 min', price: 'from $32' },
          { icon: 'mic', name: 'Voice', who: 'Ages 8+', text: 'Breathing, pitch and confidence, with songs you choose.', meta: '30 or 45 min', price: 'from $32' },
          { icon: 'guitar', name: 'Guitar', who: 'Ages 7+', text: 'Acoustic or electric. Chords first, then songs, then solos.', meta: '30 or 45 min', price: 'from $30' },
          { icon: 'drums', name: 'Drums', who: 'Ages 7+', text: 'Rhythm, coordination and playing along to real songs.', meta: '30 or 45 min', price: 'from $34' },
          { icon: 'note', name: 'Little Musicians', who: 'Ages 4 to 6', text: 'A small group class with songs, rhythm games and percussion.', meta: '40 min group', price: '$18' },
        ] } },
        { block: 'm-night', c: { id: 'term', kicker: 'Your first term', title: 'From first lesson to first *concert*', items: [
          { time: 'Week 1', name: 'Free trial', text: 'Meet your teacher, try the instrument, no pressure.', level: 1 },
          { time: 'Weeks 2 to 4', name: 'First songs', text: 'A simple song you know, played at home for the family.', level: 2 },
          { time: 'Weeks 5 to 10', name: 'Reading music', text: 'Notes and rhythm, step by step, with a practice plan.', level: 3 },
          { time: 'Week 12', name: 'Student concert', text: 'A relaxed concert for families. Playing is optional.', level: 5 },
        ] } },
        { block: 'm-rates', c: { id: 'prices', kicker: 'Prices', title: 'Simple *prices*', items: [
          { name: 'Pay as you go', price: '$36', per: 'per 30 minute lesson', lines: ['Book week by week', 'Any instrument', 'Cancel up to 24 hours before'], cta: { label: 'Book a free trial' } },
          { name: 'Term of 12', price: '$360', per: '12 lessons of 30 minutes', lines: ['Same teacher, same time each week', 'Student concert included', 'Practice plan and progress notes'], cta: { label: 'Book a free trial' }, featured: 'Best value' },
          { name: 'Little Musicians', price: '$18', per: 'per group class', lines: ['Ages 4 to 6', 'All instruments provided', 'Parents welcome to stay'], cta: { label: 'Book a free class' } },
        ], note: 'Siblings get 10% off. Instruments to borrow for the first term.' } },
        { block: 'm-members', c: { id: 'about', kicker: 'Our teachers', title: 'Meet the *teachers*', intro: 'Every teacher is a working musician who loves teaching beginners.', items: [
          { icon: 'keys', name: 'Clara Benson', role: 'Piano', text: 'Patient, playful and very good at making scales fun.' },
          { icon: 'mic', name: 'Priya Nair', role: 'Voice', text: 'Sings in a choir and helps shy singers find their voice.' },
          { icon: 'guitar', name: 'Diego Alvarez', role: 'Guitar', text: 'Plays in a band at weekends and teaches the songs kids ask for.' },
          { icon: 'drums', name: 'Ben Foster', role: 'Drums', text: 'Brings the energy, and the ear defenders.' },
        ] } },
        faq('Parents ask us'),
        { block: 'm-contact', c: { kicker: 'Free trial lesson', title: 'Come and *play* with us.', lead: 'Tell us the instrument and a time that suits you. We reply the same day.', cta: { label: 'Book a free trial', href: 'mailto:hello@upbeatmusic.com?subject=Free trial lesson' }, phone: '555 0164', info: [{ k: 'Where', v: '48 Market Street' }, { k: 'Lessons', v: 'Mon–Fri 14:00–20:00 · Sat 9:00–13:00' }, { k: 'Email', v: 'hello@upbeatmusic.com', href: 'mailto:hello@upbeatmusic.com' }] } },
        foot('Upbeat Music School', 'Piano, voice, guitar and drum lessons for all ages.', L, '48 Market Street · 555 0164 · hello@upbeatmusic.com'),
      ] });
  }

  // ── Podcast ──
  {
    const L = [{ id: 'episodes', label: 'Episodes' }, { id: 'about', label: 'About' }, { id: 'guest', label: 'Be a guest' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'shop-podcast', name: 'Small Shop Talk Podcast', category: CAT, niche: 'Podcast', style: 'bento', width: 'wide',
      description: 'A podcast page with an on-air player card: where to listen, latest episodes, the hosts, a guest and sponsor panel and a newsletter.', tags: ['podcast', 'show', 'episodes', 'audio', 'interviews', 'creator', 'small business'], goals: ['listens'],
      prompt: 'Primary outcome: get visitors to play the latest episode and follow the show.',
      sections: [
        nav('Small Shop Talk Podcast', L, 'Listen now', '#episodes'),
        { block: 'm-hero-onair', c: { lamp: 'New every Tuesday', title: 'Honest talk about running a *small* shop.', lead: 'Two shop owners talk with other small business owners about money, customers and the hard days nobody posts about.', cta: { label: 'Play the latest episode', href: '#episodes' }, cta2: { label: 'Be a guest', href: '#guest' }, platforms: [{ label: 'Spotify' }, { label: 'Apple Podcasts' }, { label: 'YouTube' }, { label: 'RSS' }], photo: 'podcast--hosts', alt: 'The two hosts recording an episode at their microphones', episode: { no: 'Ep. 12', label: 'Latest episode', title: 'Pricing without the panic', guest: 'With a bakery owner who raised her prices twice', at: '12:40', length: '46:15' } } },
        { block: 'm-episodes', c: { id: 'episodes', kicker: 'Episodes', title: 'Start *here*', intro: 'New episodes every Tuesday morning, about 40 minutes each.', cta: { label: 'All episodes', href: 'https://open.spotify.com/' }, items: [
          { no: '12', meta: 'Latest · 46 min', title: 'Pricing without the panic', text: 'How a neighborhood bakery raised its prices twice and kept its regulars, and the exact words they used to tell them.' },
          { no: '11', meta: '38 min', title: 'Your first part-time hire', text: 'What to look for, what to pay and what to write down before day one.' },
          { no: '10', meta: '42 min', title: 'Slow months', text: 'Three shop owners on surviving January.' },
          { no: '09', meta: '35 min', title: 'Instagram without the stress', text: 'Posting less, selling more, and other small experiments.' },
          { no: '08', meta: '44 min', title: 'Moving to a bigger space', text: 'A florist on rent, risk and the week everything went wrong.' },
        ] } },
        { block: 'm-about', c: { id: 'about', kicker: 'About the show', title: 'Two shop owners, two *microphones*.', paras: ['We started Small Shop Talk because the business advice we found was written for big companies. We wanted to hear from people who open their own doors every morning.', 'Each week we sit down with another owner and ask the questions we really want answers to. No guru talk, just what worked and what did not.'], photo: 'podcast--mic', alt: 'Studio microphone with a pop filter', sticker: 'On air', credits: [{ k: 'New episodes', v: 'Every Tuesday' }, { k: 'Length', v: 'About 40 minutes' }, { k: 'Made in', v: 'A back room in Brooklyn' }] } },
        { block: 'm-members', c: { id: 'hosts', kicker: 'Your hosts', title: 'Who is *talking*', items: [
          { icon: 'mic', name: 'Rosa Grant', role: 'Host', text: 'Runs a flower shop and asks the awkward money questions.' },
          { icon: 'headphones', name: 'Owen Price', role: 'Co-host', text: 'Runs a bike repair shop and edits every episode.' },
        ] } },
        { block: 'm-booking', c: { id: 'guest', kicker: 'Be a guest', title: 'Be a guest or *sponsor*', lead: 'We are always looking for small business owners with a story worth sharing, and for brands that small shops actually use.', icon: 'mic', items: [
          { name: 'Tell your story', text: 'Own a small shop, café or studio? Pitch us your episode.' },
          { name: 'How recording works', text: 'One hour online or in our studio. We do the editing.' },
          { name: 'Sponsor an episode', text: 'A short read by the hosts, only for products we trust.' },
          { name: 'Send a question', text: 'We answer listener questions at the end of the month.' },
        ], kit: { title: 'Guest and sponsor guide', text: 'How recording works, what we talk about and the sponsor options.', cta: { label: 'Get the guide', href: 'mailto:hello@smallshoptalk.com?subject=Guest guide' }, rows: [{ k: 'Guests', v: 'guests@smallshoptalk.com', href: 'mailto:guests@smallshoptalk.com' }, { k: 'Sponsors', v: 'hello@smallshoptalk.com', href: 'mailto:hello@smallshoptalk.com' }] } } },
        { block: 'm-subscribe', c: { id: 'list', icon: 'mail', title: 'Each episode in your *inbox*.', lead: 'A short email every Tuesday with the new episode and one practical tip from it.', cta: { label: 'Subscribe', href: 'mailto:hello@smallshoptalk.com?subject=Subscribe' }, note: 'Free. Unsubscribe any time.' } },
        faq('Listeners ask'),
        { block: 'm-contact', c: { kicker: 'Get in touch', title: 'Got a story? *Pitch* us.', lead: 'Guests, questions, ideas for an episode: we read everything.', cta: { label: 'Email the show', href: 'mailto:hello@smallshoptalk.com' }, cta2: { label: 'Play the latest episode', href: '#episodes' }, info: [{ k: 'Email', v: 'hello@smallshoptalk.com', href: 'mailto:hello@smallshoptalk.com' }, { k: 'New episodes', v: 'Every Tuesday' }] } },
        foot('Small Shop Talk Podcast', 'A podcast for people who run small shops.', L, '© Small Shop Talk Podcast · hello@smallshoptalk.com', SOC('Spotify', 'Apple Podcasts', 'YouTube', 'Instagram')),
      ] });
  }

  // ── Link in bio ──
  {
    const L = [{ id: 'latest', label: 'New work' }, { id: 'shop', label: 'Shop' }, { id: 'faq', label: 'Commissions' }];
    T.push({ id: 'artist-link-page', name: 'Maya Brooks Painter Link Page', category: CAT, niche: 'Link in bio page', style: 'softpastel', width: 'narrow',
      description: 'A link-in-bio page for an artist or creator: photo, short bio, social links, big link buttons, the newest work, a few prints for sale and commission questions.', tags: ['link in bio', 'bio link', 'linktree', 'creator', 'artist', 'instagram', 'influencer', 'painter'], goals: ['clicks'],
      prompt: 'Primary outcome: send visitors from social media to the shop, commissions and workshops.',
      sections: [
        { block: 'm-links', c: { name: 'Maya *Brooks*', role: 'Painter and illustrator', bio: 'Bright paintings of gardens, kitchens and the people in them. Prints, commissions and Saturday workshops.', photo: 'biolink--avatar', alt: 'Maya smiling and holding paint brushes', socials: SOC('Instagram', 'TikTok', 'YouTube', 'Pinterest'), items: [
          { icon: 'bag', label: 'Shop prints', sub: 'The new spring collection', featured: true, href: '#shop' },
          { icon: 'brush', label: 'Book a commission', sub: 'Portraits, homes and pets', href: '#faq' },
          { icon: 'palette', label: 'Painting workshops', sub: 'Saturday mornings in my studio' },
          { icon: 'play', label: 'Watch me paint', sub: 'A new video every week' },
          { icon: 'mail', label: 'Email me', sub: 'hello@mayabrooks.com', href: 'mailto:hello@mayabrooks.com' },
        ] } },
        { block: 'm-feature', c: { id: 'latest', kicker: 'New in the studio', title: 'The *spring* collection is here.', photo: 'biolink--studio', alt: 'Maya painting a large canvas in her studio', tag: 'New', paras: ['Eight new paintings of gardens waking up, painted over one long, rainy winter.', 'Signed prints are ready to ship. The originals go to the first people who ask.'], cta: { label: 'See the prints', href: '#shop' } } },
        { block: 'm-picks', c: { id: 'shop', kicker: 'Shop', title: 'Prints for your *walls*', intro: 'Printed on thick cotton paper, signed and packed by hand.', items: [
          { photo: 'biolink--print', alt: 'Bright abstract prints above a bed', name: 'Garden Party', meta: 'A4 print, signed', price: '$35' },
          { photo: 'biolink--wall', alt: 'Botanical prints in a gallery wall', name: 'Botanical set of four', meta: 'A5 prints', price: '$120' },
          { art: 'sun', cover: 'Original', name: 'Original paintings', meta: 'One of a kind', price: 'from $450' },
        ], note: 'Free shipping on orders over $80.' } },
        { block: 'm-subscribe', c: { id: 'list', icon: 'palette', title: 'Studio *letters*.', lead: 'New paintings, workshop dates and first pick of the originals. Once a month.', cta: { label: 'Sign up', href: 'mailto:hello@mayabrooks.com?subject=Studio letters' }, note: 'No spam, ever.' } },
        faq('Commissions and orders', 'Good to know'),
        foot('Maya Brooks, Painter', 'Painter and illustrator.', L, '© Maya Brooks · hello@mayabrooks.com', SOC('Instagram', 'TikTok', 'YouTube'), 'plain'),
      ] });
  }

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_TEMPLATES6 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
