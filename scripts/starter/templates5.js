/* SitesBuddy example pages, batch 5 (Robert 2026-12-18): dance schools and
   creative classes, built on the new class and studio section family
   (blocks-classes.js) instead of the patterns the other pages use.
   Pexels photos baked as WebP plus drawn illustrations. Neutral places,
   555 phone numbers, dollar prices, no invented reviews or numbers. */
(function (root) {
  'use strict';
  const T = [];
  const nav = (brand, mark, links, cta) => ({ block: 'k-nav', c: { brand, mark, links, cta: { label: cta } } });
  const foot = (brand, text, links, small, word) => ({ block: 'k-footer', c: { brand, text, links, small, word } });
  const REAL = (who) => 'Add a short review from a real ' + who + ' here. One or two honest sentences work best.';
  const voices = (who, by, title) => ({ block: 'k-voices', c: { id: 'reviews', kicker: 'Kind words', title: title || 'What our people say', items: [1, 2, 3].map(() => ({ text: REAL(who), by })), note: 'Tip: copy reviews from your Google profile, with permission.' } });

  // ── Dance ──
  {
    const L = [{ id: 'classes', label: 'Classes' }, { id: 'timetable', label: 'Timetable' }, { id: 'about', label: 'Your instructor' }, { id: 'prices', label: 'Prices' }, { id: 'contact', label: 'Join' }];
    T.push({ id: 'zumba-party', name: 'Fiesta Zumba Classes', category: 'Health, beauty and fitness', niche: 'Zumba and dance fitness', style: 'bigtype', p: 1, f: 1, width: 'wide',
      description: 'A bright, joyful Zumba page: class types, a weekly timetable, the instructor, what to bring and ticket-style prices.', tags: ['zumba', 'dance fitness', 'aerobics', 'cardio', 'dance class', 'fitness'], goals: ['signups'],
      prompt: 'Primary outcome: get people to book their first Zumba class.',
      sections: [
        nav('Fiesta Zumba Classes', 'note', L, 'Try a class free'),
        { block: 'k-hero-arch', c: { kicker: 'Zumba and dance fitness', title: 'Sweat, smile and *dance* it off.', lead: 'An hour of Latin beats and easy-to-follow moves. No dance experience needed, just bring your energy.', cta: { label: 'Try a class free' }, cta2: { label: 'See the timetable', href: '#timetable' }, chips: ['All fitness levels', 'Drop-in welcome', 'Feel-good playlist'], photo: 'zumba--1', alt: 'Women dancing in a bright Zumba class', seal: { big: 'Free', small: 'first class' }, float: { icon: 'clock', k: 'Next class', v: 'Tuesday 18:30' } } },
        { block: 'k-ribbons', c: { words: ['Merengue', 'Salsa', 'Reggaeton', 'Cumbia', 'Party vibes'], words2: ['Burn energy', 'Make friends', 'No mirrors needed', 'Just move'] } },
        { block: 'k-styles', c: { id: 'classes', kicker: 'Classes', title: 'Pick your *party*', intro: 'Every class is a full workout disguised as a dance party.', items: [
          { icon: 'note', name: 'Zumba Classic', text: 'The original: Latin rhythms, big smiles and simple steps.', level: 1, meta: '60 min' },
          { icon: 'sneaker', name: 'Zumba Step', text: 'Dance on a step for stronger legs and glutes.', level: 2, meta: '45 min' },
          { icon: 'heart', name: 'Zumba Gold', text: 'Gentler moves for active older adults and beginners.', level: 1, meta: '45 min' },
          { icon: 'sun', name: 'Saturday Fiesta', text: 'A longer weekend session with themed playlists.', level: 2, meta: '75 min' },
        ] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'Timetable', title: 'Find your *night*', intro: 'Book online or just turn up five minutes early.', legend: ['Everyone', 'More cardio', 'Party'], days: [
          { day: 'Mon', classes: [{ time: '9:30', name: 'Zumba Gold', level: 1 }, { time: '18:30', name: 'Zumba Classic', level: 1 }] },
          { day: 'Tue', classes: [{ time: '18:30', name: 'Zumba Step', level: 2 }] },
          { day: 'Wed', classes: [{ time: '12:15', name: 'Lunch Express', level: 2, note: '30 min' }, { time: '19:00', name: 'Zumba Classic', level: 1 }] },
          { day: 'Thu', classes: [{ time: '18:30', name: 'Zumba Step', level: 2 }] },
          { day: 'Fri', classes: [{ time: '18:00', name: 'Zumba Classic', level: 1 }] },
          { day: 'Sat', classes: [{ time: '10:00', name: 'Saturday Fiesta', level: 3 }] },
          { day: 'Sun', classes: [] },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'Your instructor', title: 'Hi, I’m Carla. Let’s *move*.', paras: ['I fell in love with Zumba in a tiny community hall and never stopped. Now I teach the class I wish I had found back then: welcoming, loud and never judgy.', 'Lost the steps? Perfect. Keep moving and smile, you are doing it right.'], photo: 'zumba--3', alt: 'Instructor smiling in a sunny dance studio', tag: 'that’s me!', facts: [{ k: 'Teaches', v: 'Classic, Step and Gold' }, { k: 'Favourite track', v: 'Anything with trumpets' }, { k: 'Licensed', v: 'Zumba instructor' }], sign: 'Carla' } },
        { block: 'k-bring', c: { id: 'bring', kicker: 'First class?', title: 'What to *bring*', items: [
          { icon: 'sneaker', name: 'Trainers', text: 'Light shoes with smooth soles, so you can turn.' },
          { icon: 'bottle', name: 'Water', text: 'You will need it. Refills are free at the studio.' },
          { icon: 'towel', name: 'A small towel', text: 'It gets warm in here, in the best way.' },
          { icon: 'heart', name: 'Good mood', text: 'That is all the experience you need.' },
        ] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Grab your *ticket*', items: [
          { name: 'Drop-in', price: '$12', per: 'per class', lines: ['Any class on the timetable', 'Pay at the door or online'], cta: { label: 'Book a class' } },
          { name: '10-class pass', price: '$99', per: 'valid 3 months', lines: ['Two classes free', 'Share with a friend', 'Book any class'], cta: { label: 'Get the pass' }, featured: 'Most popular' },
          { name: 'Unlimited', price: '$59', per: 'per month', lines: ['Every class, every week', 'Cancel any time'], cta: { label: 'Go unlimited' } },
        ], note: 'Your first class is free. No card needed.' } },
        voices('dancer', 'Name · comes on Tuesdays'),
        { block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Before you *come*', icon: 'star', aside: 'Still unsure? Send a message and Carla will answer herself.', cta: { label: 'Send a message', href: 'mailto:hola@fiestafit.com' }, items: [
          { q: 'I have never danced. Can I join?', a: 'Yes. Most people start with zero dance experience. The steps repeat, so you catch on fast.' },
          { q: 'How fit do I need to be?', a: 'Not at all. Go at your own pace and make moves smaller when you need a break.' },
          { q: 'Is there a changing room?', a: 'Yes, with lockers and a shower.' },
          { q: 'Can I bring a friend?', a: 'Please do. Their first class is free too.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Join the party', title: 'Your first class is on *us*.', lead: 'Pick a class, turn up in comfy clothes and leave smiling.', stub: { big: 'Admit one', small: 'Free first class' }, icon: 'ticket', info: [{ k: 'Studio', v: '48 Market Street, 1st floor' }, { k: 'Email', v: 'hola@fiestafit.com', href: 'mailto:hola@fiestafit.com' }, { k: 'Classes', v: 'Every day except Sunday' }], cta: { label: 'Book my free class' }, phone: '555 0301' } },
        foot('Fiesta Zumba Classes', 'Zumba and dance fitness for every body.', L, '48 Market Street · 555 0301', 'Fiesta'),
      ] });
  }
  {
    const L = [{ id: 'path', label: 'Levels' }, { id: 'timetable', label: 'Week' }, { id: 'gallery', label: 'Socials' }, { id: 'about', label: 'Teachers' }, { id: 'prices', label: 'Prices' }];
    T.push({ id: 'salsa-nights', name: 'Noche Salsa School', category: 'Health, beauty and fitness', niche: 'Salsa dance school', style: 'darkphoto', p: 2, f: 2, width: 'full',
      description: 'A dark, glamorous salsa school page: the next class as a ticket, levels as a path, the week, social nights and prices.', tags: ['salsa', 'bachata', 'latin dance', 'dance school', 'couples', 'social dance'], goals: ['signups'],
      prompt: 'Primary outcome: get beginners to join the next salsa course.',
      sections: [
        nav('Noche Salsa School', 'note', L, 'Join a course'),
        { block: 'k-hero-stage', c: { kicker: 'Salsa and bachata school', title: 'Learn to dance *salsa*. Stay for the nights.', lead: 'Friendly courses from your very first step to spinning on a full dance floor. Come alone or bring a partner.', cta: { label: 'Join a beginners course' }, cta2: { label: 'See levels', href: '#path' }, photo: 'salsa--1', alt: 'A salsa couple in a dramatic dance pose on a dark stage', next: { label: 'Next beginners course', day: 'Wed 15 Jan', time: '19:30 · 8 weeks', place: 'Studio 2, 7 Mill Road' } } },
        { block: 'k-path', c: { id: 'path', kicker: 'Levels', title: 'From first step to *social*', steps: [
          { icon: 'sneaker', when: 'Level 1', name: 'Basics', text: 'Timing, the basic step and your first turns.' },
          { icon: 'note', when: 'Level 2', name: 'Flow', text: 'Combinations that flow and smooth lead and follow.' },
          { icon: 'spark', when: 'Level 3', name: 'Style', text: 'Shines, styling and musicality.' },
          { icon: 'moon', when: 'Anytime', name: 'Social nights', text: 'Practise everything on a real dance floor.' },
        ] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'Weekly classes', title: 'The *week* at Noche', legend: ['Beginners', 'Improvers', 'Social night'], days: [
          { day: 'Mon', classes: [{ time: '19:30', name: 'Salsa 1', level: 1 }, { time: '20:45', name: 'Salsa 2', level: 2 }] },
          { day: 'Tue', classes: [{ time: '19:30', name: 'Bachata 1', level: 1 }] },
          { day: 'Wed', classes: [{ time: '19:30', name: 'Salsa 1', level: 1 }, { time: '20:45', name: 'Salsa 3', level: 2 }] },
          { day: 'Thu', classes: [{ time: '20:00', name: 'Ladies styling', level: 2 }] },
          { day: 'Fri', classes: [{ time: '21:00', name: 'Noche social', level: 3, note: 'until late' }] },
        ] } },
        { block: 'k-wall', c: { id: 'gallery', kicker: 'Social nights', title: 'Friday is for *dancing*', photos: [
          { photo: 'salsa--2', alt: 'Couple dancing to a live band', cap: 'Live band night' },
          { photo: 'salsa--3', alt: 'Joyful couple dancing in colourful clothes', cap: 'Summer social' },
          { photo: 'salsa--5', alt: 'Dance couple in the spotlight', cap: 'Teacher showcase' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'Your teachers', title: 'Two teachers, one *rhythm*.', paras: ['We are Rosa and Luis. We met on a salsa floor and have taught together ever since.', 'We teach lead and follow side by side, so everyone learns both what to do and why it feels good.'], photo: 'salsa--4', alt: 'Rosa and Luis dancing to a live band', tag: 'Rosa & Luis', facts: [{ k: 'Teach', v: 'Salsa and bachata' }, { k: 'Rotate partners', v: 'Yes, always optional' }], sign: 'Rosa & Luis' } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Choose your *rhythm*', items: [
          { name: '8-week course', price: '$120', per: 'one class a week', lines: ['One level, one night a week', 'Free entry to Friday socials'], cta: { label: 'Join a course' }, featured: 'Start here' },
          { name: 'Two courses', price: '$210', per: '8 weeks', lines: ['Salsa and bachata', 'Free Friday socials'], cta: { label: 'Book two' } },
          { name: 'Social night', price: '$8', per: 'at the door', lines: ['Friday from 21:00', 'Short lesson at the start'], cta: { label: 'See dates' } },
        ] } },
        { block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', icon: 'heart', aside: 'Not sure which level? Message us and we will help you choose.', items: [
          { q: 'Do I need a partner?', a: 'No. We rotate partners in class, so you will dance with everyone.' },
          { q: 'What shoes should I wear?', a: 'Shoes with a smooth sole that let you turn. No trainers with grip.' },
          { q: 'I missed a class. Can I catch up?', a: 'Yes, join the same level on another night that week.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Next course', title: 'Your first *salsa* night is closer than you think.', stub: { big: 'Wed 15 Jan', small: 'Beginners, 19:30' }, icon: 'note', info: [{ k: 'Studio', v: '7 Mill Road, Studio 2' }, { k: 'Email', v: 'hola@nochesalsa.com', href: 'mailto:hola@nochesalsa.com' }, { k: 'Socials', v: 'Fridays from 21:00' }], cta: { label: 'Join the course' }, phone: '555 0302' } },
        foot('Noche Salsa School', 'Salsa and bachata school with weekly social nights.', L, '7 Mill Road · 555 0302', 'Noche'),
      ] });
  }
  {
    const L = [{ id: 'classes', label: 'Classes' }, { id: 'path', label: 'First term' }, { id: 'about', label: 'Miss Ella' }, { id: 'faq', label: 'Parents' }, { id: 'contact', label: 'Trial class' }];
    T.push({ id: 'little-ballet', name: 'Little Pliés Ballet School', category: 'Education and community', niche: 'Children’s ballet school', style: 'softpastel', p: 1, f: 0,
      description: 'A soft, playful ballet school page for parents: age groups, the first term, the teacher, what to bring and a free trial class.', tags: ['ballet', 'kids dance', 'children', 'dance school', 'toddler', 'preschool'], goals: ['signups'],
      prompt: 'Primary outcome: get parents to book a free trial ballet class.',
      sections: [
        nav('Little Pliés Ballet School', 'slipper', L, 'Book a trial'),
        { block: 'k-hero-arch', c: { kicker: 'Ballet for ages 3 to 10', title: 'Tiny dancers, *big* smiles.', lead: 'Gentle, playful ballet classes where children learn music, balance and confidence, one twirl at a time.', cta: { label: 'Book a free trial' }, cta2: { label: 'See classes', href: '#classes' }, chips: ['Small groups', 'Parents watch the last 5 minutes', 'Saturday mornings'], photo: 'ballet--1', alt: 'Little girls in pink tutus at the ballet barre', seal: { big: 'Free', small: 'trial class' }, float: { icon: 'slipper', k: 'New term', v: 'Starts in January' } } },
        { block: 'k-styles', c: { id: 'classes', kicker: 'Classes', title: 'A class for every *age*', items: [
          { icon: 'star', name: 'Tiny Toes · 3–4', text: 'Stories, music and first ballet steps. 30 minutes of pure joy.', level: 1, meta: 'Saturday 9:00' },
          { icon: 'slipper', name: 'Pre-Ballet · 5–6', text: 'Posture, positions and simple dances with props.', level: 2, meta: 'Saturday 9:45' },
          { icon: 'spark', name: 'Ballet 1 · 7–10', text: 'Barre work, jumps and a dance for the summer show.', level: 3, meta: 'Saturday 10:45' },
        ] } },
        { block: 'k-path', c: { id: 'path', kicker: 'First term', title: 'What your child will *learn*', steps: [
          { icon: 'heart', when: 'Week 1', name: 'Feel at home', text: 'Meet the group, the music and the studio.' },
          { icon: 'slipper', when: 'Weeks 2–5', name: 'First steps', text: 'Pliés, pointed toes and moving to the beat.' },
          { icon: 'note', when: 'Weeks 6–10', name: 'A little dance', text: 'We learn a short dance together.' },
          { icon: 'star', when: 'Last week', name: 'Watch day', text: 'Parents come in to see the dance.' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'Your teacher', title: 'Hello, I’m Miss *Ella*.', paras: ['I trained in classical ballet and now teach the youngest dancers, which is my favourite job in the world.', 'My classes are calm and kind. Nobody has to be perfect, everyone gets a turn, and we always finish with a bow.'], photo: 'ballet--2', alt: 'Ballet teacher kneeling with young students', tag: 'Miss Ella', facts: [{ k: 'Teaches', v: 'Ages 3 to 10' }, { k: 'Group size', v: 'Small, so everyone is seen' }, { k: 'Checked', v: 'Safeguarding and first aid' }] } },
        { block: 'k-bring', c: { id: 'bring', kicker: 'For the first class', title: 'What to *bring*', items: [
          { icon: 'slipper', name: 'Ballet shoes', text: 'Soft shoes, or socks for the trial class.' },
          { icon: 'heart', name: 'Comfy clothes', text: 'Leotard or leggings and a T-shirt.' },
          { icon: 'bottle', name: 'Water bottle', text: 'Labelled with their name, please.' },
        ] } },
        { block: 'k-wall', c: { id: 'gallery', kicker: 'In the studio', title: 'Saturday *mornings*', photos: [
          { photo: 'ballet--5', alt: 'Children at the barre', cap: 'At the barre' },
          { photo: 'ballet--3', alt: 'Dancer tying pink ballet shoes', cap: 'New shoes day' },
          { photo: 'ballet--4', alt: 'Young dancers practising in the studio', cap: 'Ready for the show' },
        ] } },
        voices('parent', 'Parent name · child’s class', 'What parents say'),
        { block: 'k-faq', c: { id: 'faq', kicker: 'For parents', title: 'Questions from *parents*', icon: 'star', aside: 'Write to us any time. We usually answer the same day.', cta: { label: 'Email Miss Ella', href: 'mailto:hello@littleplies.com' }, items: [
          { q: 'Can I stay and watch?', a: 'Parents wait in the lounge and join for the last five minutes, so children can focus.' },
          { q: 'What if my child is shy?', a: 'Very normal. We let them watch first and join when they are ready.' },
          { q: 'Do you do shows?', a: 'Yes, a small, relaxed summer show. Taking part is always optional.' },
          { q: 'How much is a term?', a: 'A 10-week term is $110. The trial class is free.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Free trial class', title: 'Come and try a *class*.', lead: 'Book a free trial for your child. If they love it, join for the term.', stub: { big: 'Trial', small: 'Free, no obligation' }, icon: 'slipper', info: [{ k: 'Studio', v: '22 Park Lane' }, { k: 'Email', v: 'hello@littleplies.com', href: 'mailto:hello@littleplies.com' }, { k: 'Classes', v: 'Saturday mornings' }], cta: { label: 'Book a free trial' }, phone: '555 0303' } },
        foot('Little Pliés Ballet School', 'Ballet for children aged 3 to 10.', L, '22 Park Lane · 555 0303', 'Plié'),
      ] });
  }
  {
    const L = [{ id: 'timetable', label: 'Classes' }, { id: 'classes', label: 'Styles' }, { id: 'gallery', label: 'Crew' }, { id: 'about', label: 'Coach' }, { id: 'prices', label: 'Prices' }];
    T.push({ id: 'hiphop-crew', name: 'Block Beat Hip-Hop Studio', category: 'Health, beauty and fitness', niche: 'Hip-hop dance studio', style: 'energy', p: 0, f: 0, width: 'full',
      description: 'A loud, high-energy hip-hop studio page: stage hero with the next class, weekly classes, styles, crew photos and passes.', tags: ['hip hop', 'street dance', 'breaking', 'dance studio', 'teens', 'choreography'], goals: ['signups'],
      prompt: 'Primary outcome: get teens and adults to book a first hip-hop class.',
      sections: [
        nav('Block Beat Hip-Hop Studio', 'vinyl', L, 'Book a class'),
        { block: 'k-hero-stage', c: { kicker: 'Hip-hop and street dance', title: 'Find your *groove*.', lead: 'Hip-hop, breaking and choreography classes for teens and adults. Beginners welcome, no attitude.', cta: { label: 'Book your first class' }, cta2: { label: 'See classes', href: '#timetable' }, photo: 'hiphop--1', alt: 'Three dancers performing hip-hop on a purple stage', next: { label: 'Beginners class', day: 'Monday', time: '18:00 · 60 min', place: 'Block Beat Studio' } } },
        { block: 'k-ribbons', c: { words: ['Hip-hop', 'Breaking', 'Popping', 'Choreo', 'Freestyle'], words2: ['Beginners welcome', 'Teens and adults', 'Battle nights', 'Crew vibes'] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'Weekly classes', title: 'Pick your *slot*', legend: ['Beginners', 'Open level', 'Crew training'], days: [
          { day: 'Mon', classes: [{ time: '18:00', name: 'Hip-hop basics', level: 1 }, { time: '19:15', name: 'Choreo', level: 2 }] },
          { day: 'Tue', classes: [{ time: '17:00', name: 'Teens 12–16', level: 1 }, { time: '19:00', name: 'Breaking', level: 2 }] },
          { day: 'Wed', classes: [{ time: '18:00', name: 'Popping', level: 2 }] },
          { day: 'Thu', classes: [{ time: '17:00', name: 'Teens 12–16', level: 1 }, { time: '19:00', name: 'Crew training', level: 3 }] },
          { day: 'Sat', classes: [{ time: '12:00', name: 'Open freestyle', level: 2 }] },
        ] } },
        { block: 'k-styles', c: { id: 'classes', kicker: 'Styles', title: 'Learn the *styles*', items: [
          { icon: 'sneaker', name: 'Hip-hop', text: 'Grooves, bounce and the foundations of it all.', level: 1, meta: 'Start here' },
          { icon: 'spark', name: 'Breaking', text: 'Toprock, footwork and your first freezes.', level: 2, meta: 'Floor work' },
          { icon: 'vinyl', name: 'Popping', text: 'Hits, waves and tight musical control.', level: 2, meta: 'Musicality' },
          { icon: 'mic', name: 'Choreo', text: 'Learn a full routine and film it at the end.', level: 2, meta: 'Video day' },
        ] } },
        { block: 'k-wall', c: { id: 'gallery', kicker: 'The crew', title: 'This is *Block Beat*', photos: [
          { photo: 'hiphop--2', alt: 'Dancer in neon light', cap: 'Neon night' },
          { photo: 'hiphop--3', alt: 'Three dancers in a vintage room', cap: 'Choreo video day' },
          { photo: 'hiphop--4', alt: 'Two dancers practising in the studio', cap: 'Showcase' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'Head coach', title: 'Coach Dre has your *back*.', paras: ['I started dancing in car parks and school corridors. Now I run the studio I wish I had at fifteen.', 'Everybody starts somewhere. In my class we cheer for the first try, not just the best one.'], photo: 'hiphop--5', alt: 'Coach leading a class in the studio', tag: 'Coach Dre', facts: [{ k: 'Teaches', v: 'Hip-hop and choreo' }, { k: 'Rule #1', v: 'Respect the cypher' }] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Passes', title: 'Get your *pass*', items: [
          { name: 'Drop-in', price: '$14', per: 'per class', lines: ['Any open class', 'Pay at the door'], cta: { label: 'Book a class' } },
          { name: 'Monthly', price: '$65', per: 'per month', lines: ['Unlimited classes', 'Free battle nights', 'Crew hoodie discount'], cta: { label: 'Go monthly' }, featured: 'Best value' },
          { name: 'Teens term', price: '$140', per: '12 weeks', lines: ['Two teen classes a week', 'End-of-term showcase'], cta: { label: 'Sign up a teen' } },
        ] } },
        { block: 'k-join', c: { kicker: 'First class', title: 'Pull up and *dance*.', lead: 'Wear trainers, bring water, leave the nerves at the door.', stub: { big: 'Step in', small: 'Beginners welcome' }, icon: 'vinyl', info: [{ k: 'Studio', v: '7 Mill Road, back entrance' }, { k: 'Email', v: 'crew@blockbeat.com', href: 'mailto:crew@blockbeat.com' }, { k: 'Open', v: 'Mon to Sat' }], cta: { label: 'Book my first class' }, phone: '555 0304' } },
        foot('Block Beat Hip-Hop Studio', 'Hip-hop and street dance studio.', L, '7 Mill Road · 555 0304', 'Block Beat'),
      ] });
  }
  {
    const L = [{ id: 'about', label: 'Teachers' }, { id: 'path', label: 'Course' }, { id: 'timetable', label: 'Milongas' }, { id: 'prices', label: 'Prices' }, { id: 'contact', label: 'Join' }];
    T.push({ id: 'tango-school', name: 'Abrazo Tango School', category: 'Health, beauty and fitness', niche: 'Argentine tango school', style: 'magazine', p: 0, f: 2,
      description: 'An elegant, editorial tango page: a stage hero, the teaching couple, the beginners course, milonga nights and prices.', tags: ['tango', 'argentine tango', 'milonga', 'couples dance', 'ballroom', 'dance school'], goals: ['signups'],
      prompt: 'Primary outcome: get beginners to book the next tango course.',
      sections: [
        nav('Abrazo Tango School', 'heart', L, 'Book a course'),
        { block: 'k-hero-stage', c: { kicker: 'Argentine tango', title: 'One embrace. *Endless* conversation.', lead: 'Learn Argentine tango from the first walk to your first milonga. Calm classes, warm people, beautiful music.', cta: { label: 'Book the beginners course' }, cta2: { label: 'Meet the teachers', href: '#about' }, photo: 'tango--1', alt: 'Tango couple dancing under red light', next: { label: 'Beginners course', day: 'Thursday', time: '19:00 · 6 weeks', place: '12 Elm Avenue, ballroom' } } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'Your teachers', title: 'Elena and Marco, *partners* on and off the floor.', paras: ['We fell for tango in a small hall full of strangers who became friends. We teach to share exactly that.', 'Our classes focus on connection and musicality first. Fancy steps come later, and they come easier.'], photo: 'tango--2', alt: 'Tango teachers in a warm, dim café', tag: 'Elena & Marco', facts: [{ k: 'We teach', v: 'Lead and follow' }, { k: 'Language', v: 'Patient and plain' }], sign: 'Elena & Marco' } },
        { block: 'k-path', c: { id: 'path', kicker: 'Beginners course', title: 'Six weeks to your first *milonga*', steps: [
          { icon: 'heart', when: 'Weeks 1–2', name: 'The embrace', text: 'Posture, balance and walking together.' },
          { icon: 'note', when: 'Weeks 3–4', name: 'The music', text: 'Pauses, rhythm and the ocho.' },
          { icon: 'spark', when: 'Week 5', name: 'The figures', text: 'Your first small sequence.' },
          { icon: 'moon', when: 'Week 6', name: 'The milonga', text: 'A guided first social dance together.' },
        ] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'Classes and milongas', title: 'Tango *week*', legend: ['Beginners', 'Improvers', 'Milonga'], days: [
          { day: 'Tue', classes: [{ time: '19:30', name: 'Improvers', level: 2 }] },
          { day: 'Thu', classes: [{ time: '19:00', name: 'Beginners', level: 1 }, { time: '20:30', name: 'Práctica', level: 2, note: 'guided practice' }] },
          { day: 'Sat', classes: [{ time: '21:00', name: 'Milonga', level: 3, note: 'social dance' }] },
          { day: 'Sun', classes: [{ time: '17:00', name: 'Tea-time milonga', level: 3 }] },
        ] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Your *invitation*', items: [
          { name: 'Beginners course', price: '$95', per: '6 weeks', lines: ['Six 75-minute classes', 'Free entry to one milonga'], cta: { label: 'Book the course' }, featured: 'Start here' },
          { name: 'Improvers month', price: '$70', per: '4 classes', lines: ['Tuesday improvers', 'Práctica included'], cta: { label: 'Book a month' } },
          { name: 'Milonga entry', price: '$10', per: 'per night', lines: ['Saturday or Sunday', 'Tea and water included'], cta: { label: 'See dates' } },
        ] } },
        { block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Before your first *class*', icon: 'heart', aside: 'Write to us. We are happy to answer anything, even the shy questions.', items: [
          { q: 'Do I need a partner?', a: 'No. We rotate in class, and we balance leaders and followers when you book.' },
          { q: 'Which shoes?', a: 'Any shoes with a smooth sole that stay on your feet. Tango shoes can wait.' },
          { q: 'Is tango only for couples?', a: 'Not at all. Many of our dancers come alone and find their community here.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Next course', title: 'Come and *walk* with us.', stub: { big: 'Thursday', small: 'Beginners at 19:00' }, icon: 'heart', info: [{ k: 'Where', v: '12 Elm Avenue, ballroom' }, { k: 'Email', v: 'hola@abrazotango.com', href: 'mailto:hola@abrazotango.com' }, { k: 'Milongas', v: 'Saturday and Sunday' }], cta: { label: 'Book the course' }, phone: '555 0305' } },
        foot('Abrazo Tango School', 'Argentine tango classes and milongas.', L, '12 Elm Avenue · 555 0305', 'Abrazo'),
      ] });
  }
  {
    const L = [{ id: 'path', label: 'Courses' }, { id: 'timetable', label: 'Week' }, { id: 'gallery', label: 'Parties' }, { id: 'bring', label: 'First night' }, { id: 'contact', label: 'Join' }];
    T.push({ id: 'swing-club', name: 'Hop & Swing Dance Club', category: 'Health, beauty and fitness', niche: 'Swing and lindy hop club', style: 'retro70', p: 2, f: 2,
      description: 'A retro, playful lindy hop page: taped photo hero, crossing ribbons, a course path, the week and party photos.', tags: ['swing', 'lindy hop', 'jazz dance', 'retro', 'dance club', 'social dance'], goals: ['signups'],
      prompt: 'Primary outcome: get people to sign up for a beginners swing course.',
      sections: [
        nav('Hop & Swing Dance Club', 'vinyl', L, 'Join a course'),
        { block: 'k-hero-frame', c: { kicker: 'Lindy hop and swing', title: 'Happy feet, *big band* beats.', lead: 'Learn lindy hop, the joyful partner dance from the swing era. Bouncy, social and impossible to do without smiling.', cta: { label: 'Join a beginners course' }, cta2: { label: 'See the week', href: '#timetable' }, photos: ['swing--1', 'swing--2'], alt: 'Couple swing dancing in a ballroom', alt2: 'Couple dancing against a red brick wall', note: 'Wednesday nights, no partner needed', icon: 'note' } },
        { block: 'k-ribbons', c: { words: ['Lindy hop', 'Charleston', 'Balboa', 'Big band', 'Swing outs'], words2: ['No partner needed', 'Live music nights', 'Vintage optional'] } },
        { block: 'k-path', c: { id: 'path', kicker: 'Courses', title: 'Your swing *journey*', steps: [
          { icon: 'sneaker', when: 'Course 1', name: 'Swing out', text: 'The basics of 6- and 8-count, and your first swing out.' },
          { icon: 'note', when: 'Course 2', name: 'Charleston', text: 'Kicks, partner Charleston and playful variations.' },
          { icon: 'vinyl', when: 'Course 3', name: 'Musicality', text: 'Breaks, jams and dancing with the band.' },
        ] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'Weekly', title: 'Swing *week*', legend: ['Beginners', 'Improvers', 'Party'], days: [
          { day: 'Mon', classes: [{ time: '19:30', name: 'Lindy 2', level: 2 }] },
          { day: 'Wed', classes: [{ time: '19:00', name: 'Lindy 1', level: 1 }, { time: '20:15', name: 'Solo Charleston', level: 1 }] },
          { day: 'Thu', classes: [{ time: '20:00', name: 'Lindy 3', level: 2 }] },
          { day: 'Sat', classes: [{ time: '20:30', name: 'Swing party', level: 3, note: 'monthly, live band' }] },
        ] } },
        { block: 'k-wall', c: { id: 'gallery', kicker: 'Swing parties', title: 'Once a month, the band *plays*', photos: [
          { photo: 'swing--3', alt: 'Friends singing and dancing with a vintage microphone', cap: 'Live band party' },
          { photo: 'swing--4', alt: 'Couple swinging outdoors in the sun', cap: 'Ballroom night' },
          { photo: 'swing--5', alt: 'Couple practising in a bright hall', cap: 'Summer outdoor jam' },
        ] } },
        { block: 'k-bring', c: { id: 'bring', kicker: 'First night', title: 'What to *bring*', items: [
          { icon: 'sneaker', name: 'Smooth shoes', text: 'Soles that slide a little. Leather or suede is great.' },
          { icon: 'bottle', name: 'Water', text: 'Swing is cardio in disguise.' },
          { icon: 'heart', name: 'Curiosity', text: 'Vintage clothes are fun, never required.' },
        ] } },
        voices('dancer', 'Name · since the first course'),
        { block: 'k-join', c: { kicker: 'Join the club', title: 'Grab a *partner*. Or don’t, we rotate.', lead: 'Beginners course: 6 Wednesdays, $85.', stub: { big: 'Swing out', small: 'Beginners welcome' }, icon: 'vinyl', info: [{ k: 'Hall', v: '3 Church Lane, upstairs' }, { k: 'Email', v: 'hello@hopandswing.com', href: 'mailto:hello@hopandswing.com' }, { k: 'Party', v: 'Monthly, live band' }], cta: { label: 'Join a course' }, phone: '555 0306' } },
        foot('Hop & Swing Dance Club', 'Lindy hop and swing dance club.', L, '3 Church Lane · 555 0306', 'Swing'),
      ] });
  }

  // ── Creative classes ──
  {
    const L = [{ id: 'make', label: 'Classes' }, { id: 'timetable', label: 'Dates' }, { id: 'about', label: 'The studio' }, { id: 'prices', label: 'Prices' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'pottery-studio', name: 'Clay Hours Pottery Studio', category: 'Education and community', niche: 'Pottery classes', style: 'calmnature', p: 1, f: 2,
      description: 'A warm, earthy pottery studio page: taped photo hero, what you will make, workshop dates, the potter, a photo wall and prices.', tags: ['pottery', 'ceramics', 'clay', 'wheel', 'workshop', 'crafts', 'date night'], goals: ['bookings'],
      prompt: 'Primary outcome: get people to book a pottery workshop or course.',
      sections: [
        nav('Clay Hours Pottery Studio', 'vase', L, 'Book a workshop'),
        { block: 'k-hero-frame', c: { kicker: 'Pottery classes and workshops', title: 'Get your hands in *clay*.', lead: 'Wheel and hand-building classes in a calm little studio. Make something with your hands and take it home.', cta: { label: 'Book a workshop' }, cta2: { label: 'What you’ll make', href: '#make' }, photos: ['pottery--1', 'pottery--2'], alt: 'Hands shaping clay on a pottery wheel', alt2: 'Two people throwing a pot together', note: 'Your first mug starts here', icon: 'vase' } },
        { block: 'k-make', c: { id: 'make', kicker: 'Classes', title: 'What you’ll *make*', intro: 'All clay, glazes and firing are included. Pieces are ready to collect about three weeks later.', items: [
          { icon: 'cup', name: 'Taster on the wheel', text: 'Two hours, two tries, one favourite cup or bowl.', time: '2 hours', take: 'Take home: 1 glazed piece', price: '$55' },
          { icon: 'vase', name: 'Hand-building', text: 'Pinch, coil and slab: make a small vase or planter.', time: '3 hours', take: 'Take home: 2 pieces', price: '$65' },
          { icon: 'heart', name: 'Date night', text: 'A relaxed evening for two at the wheel, with tea or wine.', time: '2.5 hours', take: 'Take home: 2 pieces', price: '$110 for two' },
        ] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'This month', title: 'Upcoming *workshops*', legend: ['Taster', 'Hand-building', 'Date night'], days: [
          { day: 'Thu', classes: [{ time: '18:30', name: 'Wheel taster', level: 1 }] },
          { day: 'Fri', classes: [{ time: '19:00', name: 'Date night', level: 3 }] },
          { day: 'Sat', classes: [{ time: '10:00', name: 'Wheel taster', level: 1 }, { time: '14:00', name: 'Hand-building', level: 2 }] },
          { day: 'Sun', classes: [{ time: '11:00', name: 'Hand-building', level: 2 }] },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'The studio', title: 'A quiet place to make *something*.', paras: ['I’m Nora. I opened Clay Hours so people could slow down for a few hours and make something real.', 'No skill needed. Wobbly pots are welcome here, they are usually the ones people love most.'], photo: 'pottery--3', alt: 'Potter arranging bowls on studio shelves', tag: 'Nora, potter', facts: [{ k: 'Group size', v: 'Small, one wheel each' }, { k: 'Included', v: 'Clay, glazes, firing, apron' }] } },
        { block: 'k-wall', c: { id: 'gallery', kicker: 'From the studio', title: 'Made by *beginners*', photos: [
          { photo: 'pottery--4', alt: 'A class learning at the wheels', cap: 'Saturday taster' },
          { photo: 'pottery--6', alt: 'Students shaping clay in the studio', cap: 'Waiting for the kiln' },
          { photo: 'pottery--5', alt: 'Teacher helping a young potter', cap: 'Centering, finally' },
        ] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Pick your *session*', items: [
          { name: 'Taster', price: '$55', per: 'one session', lines: ['Two hours on the wheel', 'One glazed piece'], cta: { label: 'Book a taster' } },
          { name: '6-week course', price: '$290', per: 'one evening a week', lines: ['Wheel and trimming', 'Glazing session', 'Studio time between classes'], cta: { label: 'Join the course' }, featured: 'Learn properly' },
          { name: 'Gift card', price: 'from $55', per: 'any class', lines: ['Valid 12 months', 'Sent by email'], cta: { label: 'Buy a gift card' } },
        ] } },
        { block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', icon: 'vase', aside: 'Planning a group or a private event? Ask us.', cta: { label: 'Ask about groups', href: 'mailto:hello@clayhours.com' }, items: [
          { q: 'Will I get messy?', a: 'Yes, a little. We have aprons, but wear clothes you don’t mind getting clay on.' },
          { q: 'When can I collect my pieces?', a: 'After drying, two firings and glazing, usually about three weeks.' },
          { q: 'Can children join?', a: 'Children from 10 can join a taster with a parent.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Book', title: 'Your first *pot* is waiting.', stub: { big: 'Clay day', small: 'From $55' }, icon: 'vase', info: [{ k: 'Studio', v: '5 Garden Row' }, { k: 'Email', v: 'hello@clayhours.com', href: 'mailto:hello@clayhours.com' }, { k: 'Workshops', v: 'Thursday to Sunday' }], cta: { label: 'Book a workshop' }, phone: '555 0307' } },
        foot('Clay Hours Pottery Studio', 'Pottery classes and workshops for beginners.', L, '5 Garden Row · 555 0307', 'Clay'),
      ] });
  }
  {
    const L = [{ id: 'make', label: 'Workshops' }, { id: 'path', label: 'How it works' }, { id: 'about', label: 'About' }, { id: 'prices', label: 'Prices' }, { id: 'contact', label: 'Book' }];
    T.push({ id: 'paint-studio', name: 'Wet Paint Art Classes', category: 'Education and community', niche: 'Painting and watercolour classes', style: 'craft', p: 1, f: 1, width: 'wide',
      description: 'A colourful painting class page: arch hero, workshops you can book, how an evening works, the teacher and prices.', tags: ['painting', 'watercolour', 'art class', 'drawing', 'paint and sip', 'workshop'], goals: ['bookings'],
      prompt: 'Primary outcome: get adults to book a painting workshop.',
      sections: [
        nav('Wet Paint Art Classes', 'palette', L, 'Book a seat'),
        { block: 'k-hero-arch', c: { kicker: 'Painting classes for adults', title: 'You *can* paint. Let’s prove it.', lead: 'Relaxed watercolour and acrylic workshops for complete beginners. Everything is provided, you just show up.', cta: { label: 'Book a seat' }, cta2: { label: 'See workshops', href: '#make' }, chips: ['All materials included', 'Tea, coffee and snacks', 'Small groups'], photo: 'painting--1', alt: 'Art teacher guiding students in a painting workshop', seal: { big: 'All', small: 'materials included' }, float: { icon: 'brush', k: 'This week', v: 'Botanical watercolour' } } },
        { block: 'k-make', c: { id: 'make', kicker: 'Workshops', title: 'Pick your *canvas*', items: [
          { icon: 'flower', name: 'Botanical watercolour', text: 'Loose leaves and flowers with soft, layered colour.', time: '2.5 hours', take: 'Take home: your painting', price: '$45' },
          { icon: 'palette', name: 'Acrylic landscapes', text: 'Bold skies and simple hills on a real canvas.', time: '3 hours', take: 'Take home: a canvas', price: '$55' },
          { icon: 'cup', name: 'Paint and sip', text: 'A guided painting with a glass of wine or juice.', time: '2.5 hours', take: 'Take home: canvas and memories', price: '$49' },
        ] } },
        { block: 'k-path', c: { id: 'path', kicker: 'How it works', title: 'An evening at *Wet Paint*', steps: [
          { icon: 'cup', when: 'Arrive', name: 'Grab a drink', text: 'Find your easel, apron and paints ready for you.' },
          { icon: 'brush', when: 'Learn', name: 'Try the techniques', text: 'Short demos, then you try on scrap paper.' },
          { icon: 'palette', when: 'Paint', name: 'Your own piece', text: 'Step by step, with help whenever you want it.' },
          { icon: 'star', when: 'Leave', name: 'Proud', text: 'Take your painting home the same night.' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'About', title: 'Hi, I’m *Joss*.', paras: ['I am a painter who loves teaching people who “can’t draw a straight line”. Spoiler: you don’t need to.', 'My workshops are about play, not perfection. We laugh at the mistakes and keep the happy accidents.'], photo: 'painting--2', alt: 'Hands painting a botanical watercolour', tag: 'Joss, painter', facts: [{ k: 'Teaches', v: 'Watercolour and acrylic' }, { k: 'Good for', v: 'Total beginners' }] } },
        { block: 'k-bring', c: { id: 'bring', kicker: 'You bring', title: 'Just *yourself*', items: [
          { icon: 'apron', name: 'Nothing to buy', text: 'Paint, brushes, paper, canvas and aprons are ready.' },
          { icon: 'cup', name: 'Drinks included', text: 'Tea, coffee and something sweet.' },
          { icon: 'heart', name: 'A friend, maybe', text: 'Workshops are even better shared.' },
        ] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Choose your *seat*', items: [
          { name: 'Single workshop', price: 'from $45', per: 'per person', lines: ['Any workshop', 'All materials included'], cta: { label: 'Book a seat' } },
          { name: '4-workshop card', price: '$160', per: 'valid 6 months', lines: ['Mix any workshops', 'Save on every seat', 'Shareable'], cta: { label: 'Get the card' }, featured: 'Save more' },
          { name: 'Private party', price: '$35', per: 'per person', lines: ['Birthdays and team events', 'From 6 people'], cta: { label: 'Ask for a date' } },
        ] } },
        voices('painter', 'Name · workshop they joined'),
        { block: 'k-join', c: { kicker: 'Book', title: 'Save your *easel*.', lead: 'Seats are limited, so book a few days ahead.', stub: { big: 'Paint night', small: 'From $45' }, icon: 'palette', info: [{ k: 'Studio', v: '48 Market Street, rear courtyard' }, { k: 'Email', v: 'hello@wetpaint.com', href: 'mailto:hello@wetpaint.com' }, { k: 'Workshops', v: 'Wednesday to Saturday' }], cta: { label: 'Book a seat' }, phone: '555 0308' } },
        foot('Wet Paint Art Classes', 'Painting workshops for beginners.', L, '48 Market Street · 555 0308', 'Wet Paint'),
      ] });
  }
  {
    const L = [{ id: 'classes', label: 'Courses' }, { id: 'path', label: 'A photo walk' }, { id: 'gallery', label: 'Student shots' }, { id: 'about', label: 'Teacher' }, { id: 'prices', label: 'Prices' }];
    T.push({ id: 'photo-walks', name: 'Field Notes Photography', category: 'Education and community', niche: 'Photography classes and walks', style: 'swiss', p: 0, f: 2,
      description: 'A crisp photography course page: stage hero with the next walk, courses, how a photo walk works, student photos and prices.', tags: ['photography', 'camera', 'photo walk', 'course', 'smartphone photography', 'workshop'], goals: ['bookings'],
      prompt: 'Primary outcome: get people to book a photography course or photo walk.',
      sections: [
        nav('Field Notes Photography', 'camera', L, 'Book a walk'),
        { block: 'k-hero-stage', c: { kicker: 'Photography courses and photo walks', title: 'Take photos you’re *proud* of.', lead: 'Small outdoor classes that get you off auto mode and seeing light like a photographer. Any camera, even your phone.', cta: { label: 'Book a photo walk' }, cta2: { label: 'See courses', href: '#classes' }, photo: 'photowalk--2', alt: 'Group of photographers shooting in an old street', next: { label: 'Next photo walk', day: 'Sat 18 Jan', time: '9:00 · 3 hours', place: 'Old town, meet at the fountain' } } },
        { block: 'k-styles', c: { id: 'classes', kicker: 'Courses', title: 'Learn to *see*', items: [
          { icon: 'camera', name: 'Off auto', text: 'Aperture, shutter and ISO explained with your own camera.', level: 1, meta: '4 evenings' },
          { icon: 'sun', name: 'Light and colour', text: 'Golden hour, shade and window light.', level: 2, meta: '1 day' },
          { icon: 'pin', name: 'Street photo walk', text: 'Stories, people and moments in the old town.', level: 2, meta: '3 hours' },
          { icon: 'film', name: 'Phone photography', text: 'Great pictures with the camera in your pocket.', level: 1, meta: '2 hours' },
        ] } },
        { block: 'k-path', c: { id: 'path', kicker: 'A photo walk', title: 'Three hours, one *route*', steps: [
          { icon: 'cup', when: '9:00', name: 'Coffee and settings', text: 'A quick setup check and today’s theme.' },
          { icon: 'pin', when: '9:30', name: 'Walk and shoot', text: 'Short stops with one small task at each.' },
          { icon: 'sun', when: '11:00', name: 'Find the light', text: 'Practise in shade, backlight and reflections.' },
          { icon: 'star', when: '11:45', name: 'Favourites', text: 'Share your best three and get feedback.' },
        ] } },
        { block: 'k-wall', c: { id: 'gallery', kicker: 'On the walks', title: 'Out in the *field*', photos: [
          { photo: 'photowalk--1', alt: 'Teacher showing camera settings in a park', cap: 'Settings, sorted' },
          { photo: 'photowalk--3', alt: 'Hands holding a vintage camera', cap: 'Film day' },
          { photo: 'photowalk--5', alt: 'Group shooting together outdoors', cap: 'Old town walk' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'Your teacher', title: 'I’ll help you get off *auto*.', paras: ['I’m Sam, a working photographer who loves teaching more than editing. I keep the tech simple and the walks fun.', 'You will learn the settings, sure, but mostly you will learn to notice: light, shapes and moments.'], photo: 'photowalk--4', alt: 'Students taking photos in a park', tag: 'Sam', facts: [{ k: 'Bring', v: 'Any camera or phone' }, { k: 'Groups', v: 'Small, everyone gets help' }] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Pick your *frame*', items: [
          { name: 'Photo walk', price: '$40', per: '3 hours', lines: ['Weekend mornings', 'Coffee included'], cta: { label: 'Book a walk' } },
          { name: 'Off auto course', price: '$160', per: '4 evenings', lines: ['Small group', 'Homework with feedback', 'One free photo walk'], cta: { label: 'Join the course' }, featured: 'Most complete' },
          { name: 'Private lesson', price: '$70', per: 'per hour', lines: ['Your camera, your questions', 'Online or outdoors'], cta: { label: 'Ask for a time' } },
        ] } },
        { block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', icon: 'camera', aside: 'Not sure your camera is right? Send us the model, we will tell you.', items: [
          { q: 'What camera do I need?', a: 'Any camera that lets you change settings, or a smartphone for the phone class.' },
          { q: 'What if it rains?', a: 'We shoot reflections and umbrellas, or move the walk to the next weekend.' },
          { q: 'Can I come with a friend?', a: 'Yes, book two seats. Friends sharing one camera can join for half price.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Book', title: 'See you at the *fountain*.', stub: { big: 'Sat 9:00', small: 'Next photo walk' }, icon: 'camera', info: [{ k: 'Meeting point', v: 'Old town fountain' }, { k: 'Email', v: 'hello@fieldnotesphoto.com', href: 'mailto:hello@fieldnotesphoto.com' }, { k: 'Walks', v: 'Most weekends' }], cta: { label: 'Book a photo walk' }, phone: '555 0309' } },
        foot('Field Notes Photography', 'Photography courses and photo walks.', L, 'hello@fieldnotesphoto.com · 555 0309', 'Field Notes'),
      ] });
  }
  {
    const L = [{ id: 'path', label: 'Your path' }, { id: 'classes', label: 'Lessons' }, { id: 'about', label: 'Teacher' }, { id: 'prices', label: 'Prices' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'guitar-lessons', name: 'First Chord Guitar Lessons', category: 'Education and community', niche: 'Guitar lessons', style: 'scandi', p: 1, f: 0, width: 'narrow',
      description: 'A warm guitar lessons page: arch hero, a path from first chord to first song, lesson types, the teacher and simple prices.', tags: ['guitar', 'music lessons', 'guitar teacher', 'kids music', 'ukulele', 'music school'], goals: ['bookings'],
      prompt: 'Primary outcome: get students or parents to book a first guitar lesson.',
      sections: [
        nav('First Chord Guitar Lessons', 'guitar', L, 'Book a lesson'),
        { block: 'k-hero-arch', c: { kicker: 'Guitar lessons for kids and adults', title: 'Play your first *song* this month.', lead: 'Patient one-to-one guitar lessons at your pace. We start with songs you love, not boring exercises.', cta: { label: 'Book a first lesson' }, cta2: { label: 'How it works', href: '#path' }, chips: ['Ages 8 and up', 'Acoustic and electric', 'Online or in person'], photo: 'guitar--1', alt: 'Teacher giving a guitar lesson to a young boy', seal: { big: 'Half price', small: 'first lesson' }, float: { icon: 'note', k: 'Lesson length', v: '30 or 45 minutes' } } },
        { block: 'k-path', c: { id: 'path', kicker: 'Your path', title: 'From first chord to first *song*', steps: [
          { icon: 'guitar', when: 'Lesson 1', name: 'Hold it right', text: 'Tuning, posture and your first two chords.' },
          { icon: 'note', when: 'Weeks 2–4', name: 'Strum along', text: 'Rhythms and chord changes with real songs.' },
          { icon: 'star', when: 'Month 1', name: 'Your first song', text: 'Play a full song you chose, start to finish.' },
          { icon: 'mic', when: 'Later', name: 'Your style', text: 'Fingerpicking, riffs, or singing along.' },
        ] } },
        { block: 'k-styles', c: { id: 'classes', kicker: 'Lessons', title: 'Lessons that *fit*', items: [
          { icon: 'guitar', name: 'Kids', text: 'Fun, short lessons with games and favourite songs.', level: 1, meta: '30 min' },
          { icon: 'note', name: 'Adults', text: 'Never too late. Learn the songs you always wanted to play.', level: 1, meta: '45 min' },
          { icon: 'mic', name: 'Sing and play', text: 'Accompany your own voice with confidence.', level: 2, meta: '45 min' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'Your teacher', title: 'Hi, I’m *Theo*.', paras: ['I have played guitar in bands, cafés and living rooms, and I love seeing a student play their first full song.', 'Lessons are relaxed and practical. You leave every lesson with one small thing to practise and a song to enjoy.'], photo: 'guitar--3', alt: 'Close-up of a hand playing acoustic guitar', tag: 'Theo', facts: [{ k: 'Teaches', v: 'Acoustic and electric' }, { k: 'Styles', v: 'Pop, folk, rock, blues' }], sign: 'Theo' } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Simple *prices*', items: [
          { name: 'Single lesson', price: '$35', per: '45 minutes', lines: ['Pay as you go', 'Online or in person'], cta: { label: 'Book a lesson' } },
          { name: 'Monthly', price: '$120', per: '4 lessons', lines: ['Same weekly time', 'Song sheets included', 'Practice videos'], cta: { label: 'Start monthly' }, featured: 'Most students' },
        ], note: 'First lesson at half price, so you can see if we click.' } },
        voices('student or parent', 'Name · plays since'),
        { block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Before your first *lesson*', icon: 'guitar', items: [
          { q: 'Do I need my own guitar?', a: 'For practice, yes. I can help you choose a good beginner guitar on any budget.' },
          { q: 'What age can children start?', a: 'From about 8, or 6 on a small guitar or ukulele.' },
          { q: 'Do I have to read music?', a: 'No. We use chord charts and tabs, and add reading later if you want.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Book', title: 'Ready to *play*?', stub: { big: 'Lesson 1', small: 'Half price' }, icon: 'guitar', info: [{ k: 'Studio', v: '22 Park Lane' }, { k: 'Email', v: 'theo@firstchord.com', href: 'mailto:theo@firstchord.com' }, { k: 'Lessons', v: 'Weekdays after school, Saturdays' }], cta: { label: 'Book a first lesson' }, phone: '555 0310' } },
        foot('First Chord Guitar Lessons', 'Guitar lessons for kids and adults.', L, '22 Park Lane · 555 0310', 'First Chord'),
      ] });
  }
  {
    const L = [{ id: 'make', label: 'Classes' }, { id: 'timetable', label: 'Dates' }, { id: 'about', label: 'About' }, { id: 'prices', label: 'Prices' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'sewing-school', name: 'Loose Thread Sewing School', category: 'Education and community', niche: 'Sewing classes', style: 'bento', p: 2, f: 2,
      description: 'A friendly sewing school page: taped photo hero, projects you will make, class dates, what to bring, the teacher and prices.', tags: ['sewing', 'dressmaking', 'textiles', 'crafts', 'workshop', 'alterations', 'quilting'], goals: ['bookings'],
      prompt: 'Primary outcome: get beginners to book a sewing class.',
      sections: [
        nav('Loose Thread Sewing School', 'needle', L, 'Book a class'),
        { block: 'k-hero-frame', c: { kicker: 'Sewing classes for beginners', title: 'Make it, mend it, *wear* it.', lead: 'Learn to sew on a machine in a bright, friendly studio. Start with a tote bag, finish with your own clothes.', cta: { label: 'Book a beginners class' }, cta2: { label: 'See projects', href: '#make' }, photos: ['sewing--1', 'sewing--2'], alt: 'Two women working on a sewing project', alt2: 'Fabric moving under a sewing machine needle', note: 'Machines and fabric provided', icon: 'scissors' } },
        { block: 'k-make', c: { id: 'make', kicker: 'Classes', title: 'What you’ll *make*', items: [
          { icon: 'apron', name: 'Sewing basics', text: 'Thread the machine, sew straight and make a tote bag.', time: '3 hours', take: 'Take home: a lined tote bag', price: '$60' },
          { icon: 'scissors', name: 'Simple skirt', text: 'Read a pattern, cut and sew an elastic-waist skirt.', time: '2 sessions', take: 'Take home: your skirt', price: '$120' },
          { icon: 'needle', name: 'Mending club', text: 'Hems, buttons and patches. Bring your own clothes.', time: '2 hours', take: 'Take home: fixed favourites', price: '$30' },
        ] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'Dates', title: 'Classes this *month*', legend: ['Beginners', 'Projects', 'Mending club'], days: [
          { day: 'Tue', classes: [{ time: '18:30', name: 'Sewing basics', level: 1 }] },
          { day: 'Wed', classes: [{ time: '18:30', name: 'Simple skirt', level: 2, note: 'part 1 of 2' }] },
          { day: 'Thu', classes: [{ time: '18:30', name: 'Mending club', level: 3 }] },
          { day: 'Sat', classes: [{ time: '10:00', name: 'Sewing basics', level: 1 }, { time: '14:00', name: 'Open studio', level: 2 }] },
        ] } },
        { block: 'k-bring', c: { id: 'bring', kicker: 'First class', title: 'What to *bring*', items: [
          { icon: 'heart', name: 'Nothing at all', text: 'Machines, fabric, thread and scissors are ready.' },
          { icon: 'scissors', name: 'Your own fabric', text: 'Optional, if you have one you love.' },
          { icon: 'cup', name: 'A cuppa', text: 'Or just use ours, the kettle is always on.' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'About', title: 'Sewing is easier with a *friend*.', paras: ['I’m Rosa. I learned to sew from my grandmother and still use her pin cushion in every class.', 'I teach the way she taught me: slowly, with lots of encouragement, and always unpicking with a smile.'], photo: 'sewing--3', alt: 'Sewing machine in a cosy studio', tag: 'Rosa', facts: [{ k: 'Machines', v: 'One each, always' }, { k: 'Groups', v: 'Small and friendly' }] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Choose your *project*', items: [
          { name: 'Single class', price: 'from $30', per: 'per class', lines: ['Any class or club', 'All materials included'], cta: { label: 'Book a class' } },
          { name: 'Beginners bundle', price: '$160', per: '3 classes', lines: ['Basics, skirt and mending', 'Fabric included'], cta: { label: 'Get the bundle' }, featured: 'Best start' },
          { name: 'Open studio', price: '$15', per: 'per 2 hours', lines: ['Use our machines', 'Help when you need it'], cta: { label: 'Book a machine' } },
        ] } },
        { block: 'k-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', icon: 'needle', aside: 'Planning a hen party or group class? We love those.', cta: { label: 'Ask about groups', href: 'mailto:hello@loosethread.com' }, items: [
          { q: 'I have never used a machine. Is that OK?', a: 'Perfect. The basics class starts with how to switch it on.' },
          { q: 'Can I bring my own machine?', a: 'Yes, and we will help you get to know it.' },
          { q: 'Do you do alterations?', a: 'We teach you to do your own in the mending club.' },
        ] } },
        { block: 'k-join', c: { kicker: 'Book', title: 'Thread the *needle* with us.', stub: { big: 'Sew-in', small: 'Beginners welcome' }, icon: 'needle', info: [{ k: 'Studio', v: '12 Elm Avenue, ground floor' }, { k: 'Email', v: 'hello@loosethread.com', href: 'mailto:hello@loosethread.com' }, { k: 'Classes', v: 'Tuesday to Saturday' }], cta: { label: 'Book a class' }, phone: '555 0311' } },
        foot('Loose Thread Sewing School', 'Sewing classes for beginners.', L, '12 Elm Avenue · 555 0311', 'Loose Thread'),
      ] });
  }
  {
    const L = [{ id: 'make', label: 'Workshops' }, { id: 'gallery', label: 'Gallery' }, { id: 'about', label: 'The florist' }, { id: 'timetable', label: 'Dates' }, { id: 'prices', label: 'Prices' }];
    T.push({ id: 'floristry-workshops', name: 'Stem & Petal Flower Workshops', category: 'Education and community', niche: 'Floristry workshops', style: 'gallery', p: 2, f: 1, width: 'wide',
      description: 'An elegant flower-arranging workshop page: taped photo hero, workshops you can book, a photo wall, the florist, dates and prices.', tags: ['florist', 'floristry', 'flower arranging', 'workshop', 'wreath', 'bouquet', 'flowers'], goals: ['bookings'],
      prompt: 'Primary outcome: get people to book a flower-arranging workshop.',
      sections: [
        nav('Stem & Petal Flower Workshops', 'flower', L, 'Book a workshop'),
        { block: 'k-hero-frame', c: { kicker: 'Flower arranging workshops', title: 'Arrange flowers like a *florist*.', lead: 'Hands-on workshops with fresh seasonal flowers. Learn the tricks, make something beautiful and take it home.', cta: { label: 'Book a workshop' }, cta2: { label: 'See workshops', href: '#make' }, photos: ['floristry--1', 'floristry--3'], alt: 'Florists making a bouquet of roses', alt2: 'Tulips tied with twine on a table', note: 'Fresh flowers every season', icon: 'flower' } },
        { block: 'k-ribbons', c: { words: ['Hand-tied bouquets', 'Table centrepieces', 'Wreaths', 'Seasonal flowers'], words2: ['Prosecco included', 'Take it home', 'Gift cards'] } },
        { block: 'k-make', c: { id: 'make', kicker: 'Workshops', title: 'What you’ll *make*', items: [
          { icon: 'flower', name: 'Hand-tied bouquet', text: 'The spiral technique florists use, with seasonal stems.', time: '2 hours', take: 'Take home: your bouquet', price: '$75' },
          { icon: 'vase', name: 'Table centrepiece', text: 'A low, lush arrangement without floral foam.', time: '2.5 hours', take: 'Take home: arrangement and vase', price: '$85' },
          { icon: 'leaf', name: 'Seasonal wreath', text: 'Greenery, dried flowers and ribbon on a natural base.', time: '2.5 hours', take: 'Take home: your wreath', price: '$80' },
        ] } },
        { block: 'k-wall', c: { id: 'gallery', kicker: 'From the workshops', title: 'Petals *everywhere*', photos: [
          { photo: 'floristry--6', alt: 'Group arranging flowers in a cosy studio', cap: 'Saturday workshop' },
          { photo: 'floristry--5', alt: 'Bouquets of pink roses taking shape', cap: 'Spring tulips' },
          { photo: 'floristry--4', alt: 'Florist wrapping a finished bouquet', cap: 'Spiral technique' },
        ] } },
        { block: 'k-teacher', c: { id: 'about', kicker: 'The florist', title: 'Hello, I’m *Iris*.', paras: ['I have arranged flowers for weddings, shops and kitchen tables. Teaching is my favourite part.', 'In my workshops you learn real florist techniques, but there are no rules about colour. Pick what makes you happy.'], photo: 'floristry--2', alt: 'Florist with students in a flower studio', tag: 'Iris', facts: [{ k: 'Flowers', v: 'Seasonal and local when possible' }, { k: 'Included', v: 'Flowers, tools and a drink' }] } },
        { block: 'k-timetable', c: { id: 'timetable', kicker: 'Dates', title: 'Upcoming *workshops*', legend: ['Bouquet', 'Centrepiece', 'Wreath'], days: [
          { day: 'Thu', classes: [{ time: '18:30', name: 'Hand-tied bouquet', level: 1 }] },
          { day: 'Fri', classes: [{ time: '18:30', name: 'Table centrepiece', level: 2 }] },
          { day: 'Sat', classes: [{ time: '10:30', name: 'Hand-tied bouquet', level: 1 }, { time: '14:30', name: 'Seasonal wreath', level: 3 }] },
        ] } },
        { block: 'k-passes', c: { id: 'prices', kicker: 'Prices', title: 'Choose your *workshop*', items: [
          { name: 'Workshop seat', price: 'from $75', per: 'per person', lines: ['All flowers and tools', 'A drink and something sweet'], cta: { label: 'Book a seat' } },
          { name: 'Private group', price: '$70', per: 'per person', lines: ['Birthdays, hen parties, teams', 'From 6 people', 'Your date, your colours'], cta: { label: 'Plan a group' }, featured: 'Perfect for parties' },
          { name: 'Gift card', price: 'from $75', per: 'any workshop', lines: ['Valid 12 months', 'Beautifully printed'], cta: { label: 'Buy a gift card' } },
        ] } },
        voices('guest', 'Name · workshop they joined'),
        { block: 'k-join', c: { kicker: 'Book', title: 'Bring home *something* beautiful.', stub: { big: 'In bloom', small: 'Workshops from $75' }, icon: 'flower', info: [{ k: 'Studio', v: '5 Garden Row, flower shop' }, { k: 'Email', v: 'hello@stemandpetal.com', href: 'mailto:hello@stemandpetal.com' }, { k: 'Workshops', v: 'Thursday to Saturday' }], cta: { label: 'Book a workshop' }, phone: '555 0312' } },
        foot('Stem & Petal Flower Workshops', 'Flower arranging workshops.', L, '5 Garden Row · 555 0312', 'Stem & Petal'),
      ] });
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  else root.SB_TEMPLATES5 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
