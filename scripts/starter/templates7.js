/* SitesBuddy example pages, batch 7 (Robert 2026-12-18): selling and coaching.
   Built on the new selling and coaching section family (blocks-sell.js), not
   on the patterns the other pages use. Pexels photos baked as WebP, drawn
   icons for the rest. Neutral places, 555 phone numbers, dollar prices, no
   invented reviews, awards or numbers. FAQs live in faqs.js. */
(function (root) {
  'use strict';
  const T = [];
  const CAT = 'Selling and events';
  const nav = (brand, links, cta, href) => ({ block: 'x-nav', c: { brand, links, cta: { label: cta, ...(href ? { href } : {}) } } });
  const faq = (title, help, kicker) => ({ block: 'x-faq', c: { id: 'faq', kicker: kicker || 'Questions', title, items: [], help } });
  const foot = (c) => ({ block: 'x-footer', c });
  const week = (pick, on) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, k) => ({ d, n: String(12 + k), on: on.includes(k), pick: k === pick }));

  // ── Sales page (one product) ──
  {
    const L = [{ id: 'inside', label: 'Inside the book' }, { id: 'about', label: 'About Lena' }, { id: 'buy', label: 'Buy' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'cookbook-sales', name: 'Weeknight Dinners Cookbook', category: CAT, niche: 'Sales page for one product', style: 'magazine', width: 'wide',
      description: 'A long sales page for one product, here a cookbook: price next to the button, before and after, what is inside, who it is for, a letter from the author, a ticket-style offer and a closing call.', tags: ['sales page', 'landing page', 'product', 'book', 'cookbook', 'ebook', 'author', 'one product'], goals: ['sales'],
      prompt: 'Primary outcome: sell the book. Every section leads to the Buy button; the price is always visible next to it.',
      sections: [
        nav('Weeknight Dinners Cookbook', L, 'Buy the book', '#buy'),
        { block: 'x-hero-sales', c: { kicker: 'New cookbook by Lena Hart', title: 'Dinner on the table in *30 minutes*.', lead: 'Sixty weeknight recipes that use one pan, one pot or one tray, and the shopping you already do. Written for tired people who still want to eat well.', checks: ['60 recipes', 'One pan or one pot', 'Shopping lists for every week'], cta: { label: 'Buy the book', href: '#buy' }, price: { now: '$29', note: 'Hardback, free shipping' }, photo: 'cookbook--book', alt: 'The open cookbook on a stand on a kitchen counter', sticker: 'Signed first print', note: 'Also as an ebook for $15' } },
        { block: 'x-problem', c: { id: 'why', kicker: 'Sound familiar?', title: 'From *what do we eat* to dinner, fast.', intro: 'The book is built around the moment you open the fridge at six and have no plan.', before: { title: 'Most weeknights', items: ['Scrolling recipes while everyone is hungry', 'Ten ingredients for one dinner', 'A sink full of pots', 'Takeout again, because it is late'] }, after: { title: 'With the book', items: ['A plan for the whole week on one page', 'Short lists of things you already buy', 'One pan, one pot or one tray', 'Food on the table in about half an hour'] } } },
        { block: 'x-includes', c: { id: 'inside', kicker: 'Inside the book', title: 'What you *get*', intro: '240 pages, a photo for every recipe and a lay-flat binding that stays open on the counter.', items: [
          { icon: 'pan', name: 'One-pan dinners', tag: '18 recipes', text: 'Traybakes and skillets that cook while you set the table.' },
          { icon: 'bowl', name: 'One-pot pasta and soups', tag: '14 recipes', text: 'The pasta cooks in the sauce, so there is only one pot to wash.' },
          { icon: 'leaf', name: 'Vegetable nights', tag: '16 recipes', text: 'Filling meat-free dinners that nobody calls a side dish.' },
          { icon: 'clock', name: 'Ten-minute fixes', tag: '12 recipes', text: 'For the nights when even thirty minutes is too long.' },
          { icon: 'book', name: 'Weekly plans and lists', tag: '8 weeks', text: 'Plans that reuse ingredients, with a shopping list for each.' },
        ] } },
        { block: 'x-for', c: { id: 'for', kicker: 'Who it is for', title: 'Made for *busy* kitchens.', yes: ['You cook most nights after work', 'You feed kids who do not like surprises', 'You want fewer pots in the sink', 'You are tired of buying food that goes off'], noTitle: 'Probably not for you if', no: ['You love long weekend projects and fancy plating', 'You are looking for a baking book'] } },
        { block: 'x-letter', c: { id: 'about', kicker: 'From the author', title: 'Hi, I am *Lena*.', photo: 'cookbook--author', alt: 'Lena Hart cooking in her kitchen', cap: 'Lena in her home kitchen', paras: ['I cooked in restaurants for ten years, then had two kids and a desk job, and suddenly I could not get dinner on the table. The recipes I loved took an hour and every pot I owned.', 'So I started writing down what actually worked on a Tuesday. This book is that notebook, tested by friends, neighbors and one very fussy six-year-old.'], sign: 'Lena Hart', role: 'Cook and author', facts: [{ k: 'Pages', v: '240, lay-flat' }, { k: 'Format', v: 'Hardback and ebook' }, { k: 'Ships', v: 'Within 3 working days' }] } },
        { block: 'x-offer', c: { id: 'buy', kicker: 'Get your copy', title: 'One book, *every* weeknight.', name: 'Weeknight Dinners, hardback', items: ['60 recipes with a photo each', '8 weekly plans with shopping lists', 'Lay-flat binding for the counter', 'Free ebook copy for your phone', 'Signed first print while it lasts'], price: '$29', per: 'one-time, free shipping', cta: { label: 'Buy the book', href: 'mailto:orders@weeknightdinners.com?subject=Order' }, small: 'Ebook only: $15', seal: { big: '30', small: 'day refund' }, promise: { title: 'Cook from it for 30 days.', text: 'If it does not earn its place in your kitchen, send it back for a full refund.' } } },
        faq('Before you *order*', { text: 'Ordering for a group, a shop or a school? Write to us for a quote.', cta: { label: 'Email us', href: 'mailto:orders@weeknightdinners.com' } }),
        { block: 'x-close', c: { title: 'Tonight could be the *first* easy one.', lead: 'Order today and the book ships within three working days. The ebook arrives in your inbox straight away.', cta: { label: 'Buy the book for $29', href: '#buy' }, small: 'Free shipping · 30-day refund' } },
        foot({ brand: 'Weeknight Dinners Cookbook', text: 'Sixty quick dinners by Lena Hart.', links: L, cols: [{ title: 'Orders', lines: [{ label: 'orders@weeknightdinners.com', href: 'mailto:orders@weeknightdinners.com' }, 'Ships within 3 working days'] }], small: '© Weeknight Dinners · Lena Hart', socials: [{ label: 'Instagram' }, { label: 'Pinterest' }, { label: 'YouTube' }] }),
      ] });
  }

  // ── Online course ──
  {
    const L = [{ id: 'modules', label: 'Course' }, { id: 'how', label: 'How it works' }, { id: 'about', label: 'Your teacher' }, { id: 'prices', label: 'Prices' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'spanish-course', name: 'Hola Spanish Online Course', category: 'Education and community', niche: 'Online course', style: 'product', width: 'wide',
      description: 'An online course page: a course player card in the hero, what you get, modules that open to show each lesson, how it works, the teacher, plans and a free first lesson.', tags: ['online course', 'course', 'e-learning', 'language', 'spanish', 'lessons', 'teacher', 'membership'], goals: ['signups'],
      prompt: 'Primary outcome: people start the free first lesson, then buy a plan.',
      sections: [
        nav('Hola Spanish Online Course', L, 'Try a free lesson', '#contact'),
        { block: 'x-hero-course', c: { kicker: 'Online course for beginners', title: 'Order dinner in *Spanish* by summer.', lead: 'Short video lessons, real conversations and a teacher who answers your questions. Fifteen minutes a day, on your phone or laptop.', cta: { label: 'Try a free lesson', href: '#contact' }, cta2: { label: 'See the course', href: '#modules' }, facts: [{ k: 'Lessons', v: '48 short videos' }, { k: 'Pace', v: '15 min a day' }, { k: 'Level', v: 'Total beginner' }], photo: 'course--study', alt: 'A student taking notes in front of a laptop', card: { label: 'Module 2 · At the café', title: 'Ordering food and drinks', progress: 40, lessons: [{ name: 'Saying what you want', time: '6:10', done: true }, { name: 'Numbers and prices', time: '7:45', done: true }, { name: 'Asking for the bill', time: '5:30', now: true }, { name: 'Practice conversation', time: '9:00' }] } } },
        { block: 'x-includes', c: { id: 'inside', kicker: 'What you get', title: 'Everything to start *speaking*', intro: 'One course, no textbook to buy. Everything works in the browser and on your phone.', items: [
          { icon: 'play2', name: 'Video lessons', tag: '48 lessons', text: 'Each one is five to ten minutes, so you can learn on the bus.' },
          { icon: 'chat', name: 'Conversation practice', tag: 'Every module', text: 'Listen, pause and answer, like a real chat in a real café.' },
          { icon: 'book', name: 'Printable phrase sheets', tag: '6 sheets', text: 'The words from each module on one page for the fridge.' },
          { icon: 'calendar2', name: 'Live practice calls', tag: 'With a plan', text: 'Small group calls with Sofía to try out what you learned.' },
        ] } },
        { block: 'x-modules', c: { id: 'modules', kicker: 'The course', title: 'Six modules, one *step* at a time', intro: 'Start at the top. Each module ends with a short conversation you can do on your own.', items: [
          { name: 'First words', text: 'Hello, names and where you are from.', lessons: [{ name: 'Saying hello', time: '5:20' }, { name: 'Your name and where you live', time: '6:40' }, { name: 'The sounds of Spanish', time: '8:10' }, { name: 'Practice conversation', time: '7:00' }] },
          { name: 'At the café', text: 'Order, pay and say thank you.', lessons: [{ name: 'Saying what you want', time: '6:10' }, { name: 'Numbers and prices', time: '7:45' }, { name: 'Asking for the bill', time: '5:30' }, { name: 'Practice conversation', time: '9:00' }] },
          { name: 'Getting around', text: 'Directions, tickets and taxis.', lessons: ['Asking the way', 'Buying a ticket', 'Times and days', 'Practice conversation'] },
          { name: 'Shopping', text: 'Sizes, colors and the market.', lessons: ['At the market', 'In a clothes shop', 'Talking about prices', 'Practice conversation'] },
          { name: 'Talking about you', text: 'Work, family and what you like.', lessons: ['Your job', 'Your family', 'What you like doing', 'Practice conversation'] },
          { name: 'Your first real chat', text: 'Put it all together.', lessons: ['Asking questions back', 'When you do not understand', 'Small talk', 'Final conversation'] },
        ], note: 'New lessons are added for free when they come out.' } },
        { block: 'x-path', c: { id: 'how', kicker: 'How it works', title: 'From sign-up to your first *chat*', items: [
          { when: 'Today', name: 'Try the free lesson', text: 'No card needed. See if the way Sofía teaches suits you.' },
          { when: 'Week 1', name: 'Fifteen minutes a day', text: 'Watch one lesson, repeat it out loud, tick it off. The app reminds you.' },
          { when: 'Every module', name: 'Practice a conversation', text: 'Each module ends with a chat you answer out loud, at your own speed.' },
          { when: 'Week 8', name: 'Order dinner in Spanish', text: 'By the end you can handle a café, a shop and small talk with a stranger.' },
        ] } },
        { block: 'x-letter', c: { id: 'about', kicker: 'Your teacher', title: 'Hola, I am *Sofía*.', photo: 'course--teacher', alt: 'Sofía Romero holding her notes', cap: 'Sofía, your teacher', paras: ['I grew up in Seville and have taught Spanish to adults for twelve years, in classrooms first and online since. Most of my students are busy people who were told they are bad at languages.', 'They are not. They just need short lessons, a lot of speaking and someone who answers their questions. That is what this course is.'], sign: 'Sofía Romero', role: 'Spanish teacher', facts: [{ k: 'Teaches', v: 'Adults, beginners' }, { k: 'Speaks', v: 'Spanish, English' }, { k: 'Answers', v: 'Within a day' }] } },
        { block: 'x-plans', c: { id: 'prices', kicker: 'Prices', title: 'Pick how you want to *learn*', intro: 'Pay once and keep the course. Change plans any time.', items: [
          { name: 'Self-paced', tab: 'On your own', price: '$79', per: 'once', text: 'The whole course at your own speed.', lines: ['All 48 video lessons', 'Practice conversations', 'Printable phrase sheets'], cta: { label: 'Get the course' } },
          { name: 'With practice calls', featured: 'Best start', price: '$149', per: 'once', text: 'The course plus live practice with Sofía.', lines: ['Everything in Self-paced', '8 small group calls', 'Questions answered by email', 'Certificate when you finish'], cta: { label: 'Get the course and calls' } },
          { name: 'Private lessons', tab: 'One to one', price: '$35', per: 'per lesson', text: 'Fifty minutes, just you and Sofía, online.', lines: ['A plan for your goals', 'Homework and feedback'], cta: { label: 'Ask for a time' } },
        ], note: 'Not sure? Start with the free lesson first.' } },
        faq('Before you *start*', { text: 'Buying the course as a gift or for a team? Send a quick email and we will set it up.', cta: { label: 'Email Sofía', href: 'mailto:hola@holaspanish.com' } }),
        { block: 'x-book', c: { kicker: 'Free lesson', title: 'Try your first lesson *free*.', lead: 'Leave your email and the first lesson arrives in a few minutes. Or book a short call to find the right plan.', cta: { label: 'Send me the free lesson', href: 'mailto:hola@holaspanish.com?subject=Free lesson' }, cta2: { label: 'Book a short call', href: '#contact' }, info: [{ k: 'Email', v: 'hola@holaspanish.com', href: 'mailto:hola@holaspanish.com' }, { k: 'Calls', v: 'Online, 15 minutes' }], cal: { title: 'Short call with Sofía', sub: '15 minutes, online, free', days: week(2, [1, 2, 3, 5]), times: ['9:00', '12:30', '17:00', '18:00', '19:30', '20:00'], foot: 'Times are shown in your time zone.' } } },
        foot({ brand: 'Hola Spanish Online Course', text: 'Spanish for busy beginners, online.', links: L, cols: [{ title: 'Contact', lines: [{ label: 'hola@holaspanish.com', href: 'mailto:hola@holaspanish.com' }] }], small: '© Hola Spanish · hola@holaspanish.com', socials: [{ label: 'YouTube' }, { label: 'Instagram' }, { label: 'TikTok' }] }),
      ] });
  }

  // ── Life coach (career change) ──
  {
    const L = [{ id: 'for', label: 'Is it for you' }, { id: 'how', label: 'How it works' }, { id: 'prices', label: 'Prices' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'career-coach', name: 'Next Step Career Coaching', category: 'Services', niche: 'Life and career coach', style: 'scandi', width: 'wide',
      description: 'A calm page for a life or career coach: arched portrait, who it is for as sticky notes, the coaching path, packages as folders, a personal letter and a booking card for a free call.', tags: ['life coach', 'career coach', 'coaching', 'mentor', 'business coach', 'personal development'], goals: ['bookings'],
      prompt: 'Primary outcome: people book the free 20-minute call.',
      sections: [
        nav('Next Step Career Coaching', L, 'Book a free call'),
        { block: 'x-hero-calm', c: { kicker: 'Career coaching with Claire Benton', title: 'Stuck in a job that no longer *fits*?', lead: 'One-on-one coaching for people who want a different kind of work but do not know where to start. We find out what you want, then make a plan you can actually follow.', cta: { label: 'Book a free call' }, cta2: { label: 'How it works', href: '#how' }, pills: ['Career change', 'Going freelance', 'Back to work', 'Asking for more'], photo: 'coach--portrait', alt: 'Claire Benton, career coach, smiling in her office', note: { icon: 'compass', title: 'Online or in person', text: 'Video calls, or at the studio on 48 Market Street' } } },
        { block: 'x-for', c: { id: 'for', kicker: 'Is it for you', title: 'Coaching helps if you *nod* at these.', yes: ['Sunday evenings feel heavy', 'You have ideas but no plan', 'You keep saying "next year"', 'You want work that uses what you are good at', 'You are scared to make the wrong move', 'You need someone in your corner'], noTitle: 'Coaching is not the right fit if', no: ['You are looking for therapy or help with your mental health', 'You want someone to find you a job'] } },
        { block: 'x-path', c: { id: 'how', kicker: 'How it works', title: 'Three months, one clear *next step*', items: [
          { when: 'Free, 20 minutes', name: 'Get to know each other', text: 'A short call to hear where you are and see if we are a good fit.' },
          { when: 'Weeks 1 to 3', name: 'Find what you want', text: 'We look at your strengths, your values and what drains you, and name what you are really after.' },
          { when: 'Weeks 4 to 8', name: 'Try it in small steps', text: 'Conversations, short projects and tests, so you learn before you leap.' },
          { when: 'Weeks 9 to 12', name: 'Make the move', text: 'A plan with dates, your CV and story ready, and support while you take the step.' },
        ], cta: { label: 'Book a free call' } } },
        { block: 'x-plans', c: { id: 'prices', kicker: 'Packages', title: 'Ways to work *together*', intro: 'Every package starts with a free call. Payment plans are possible.', items: [
          { name: 'Single session', tab: 'Try it', price: '$120', per: '60 minutes', text: 'One focused session on one question.', lines: ['A clear next step', 'Notes after the call'], cta: { label: 'Book a session' } },
          { name: 'Next Step program', featured: 'Most complete', price: '$1,200', per: '3 months', text: 'The full path from stuck to moving.', lines: ['6 sessions of 75 minutes', 'Strengths and values work', 'CV and LinkedIn review', 'Messages between sessions'], cta: { label: 'Book a free call' } },
          { name: 'Check-ins', tab: 'After the program', price: '$90', per: 'per month', text: 'Stay on track once you have moved.', lines: ['One call a month', 'Messages when you need them'], cta: { label: 'Ask about check-ins' } },
        ] } },
        { block: 'x-letter', c: { id: 'about', kicker: 'About me', title: 'I changed careers *twice*.', photo: 'coach--session', alt: 'Claire in a coaching conversation over coffee', cap: 'A first session over coffee', paras: ['I spent eight years in banking, then retrained as a teacher, then found coaching. Each change was scary, slow and the best thing I did.', 'Now I help other people make their move with less fear and fewer wrong turns. I listen a lot, ask honest questions and keep you to your plan.'], sign: 'Claire Benton', role: 'Career coach', facts: [{ k: 'Training', v: 'Certified coach' }, { k: 'Sessions', v: 'Online and in person' }, { k: 'Languages', v: 'English, French' }] } },
        faq('Questions before the *call*', { text: 'Not sure coaching is for you? That is exactly what the free call is for.', cta: { label: 'Book a free call', href: '#contact' } }),
        { block: 'x-book', c: { kicker: 'Free call', title: 'Book a free *20-minute* call.', lead: 'Pick a time that suits you. We talk about where you are, and you decide afterwards, with no pressure.', cta: { label: 'Book a free call', href: 'mailto:hello@nextstepcoaching.com?subject=Free call' }, phone: '555 0130', info: [{ k: 'Email', v: 'hello@nextstepcoaching.com', href: 'mailto:hello@nextstepcoaching.com' }, { k: 'Studio', v: '48 Market Street' }], cal: { title: 'Free intro call', sub: '20 minutes, video or phone', days: week(3, [0, 1, 3, 4]), times: ['8:30', '10:00', '12:30', '15:00', '17:30', '19:00'] } } },
        foot({ brand: 'Next Step Career Coaching', text: 'One-on-one career coaching with Claire Benton.', links: L, cols: [{ title: 'Contact', lines: [{ label: 'hello@nextstepcoaching.com', href: 'mailto:hello@nextstepcoaching.com' }, { label: '555 0130', href: 'tel:5550130' }, '48 Market Street'] }], small: '© Next Step Career Coaching', socials: [{ label: 'LinkedIn' }, { label: 'Instagram' }] }),
      ] });
  }

  // ── Therapist ──
  {
    const L = [{ id: 'help', label: 'How I help' }, { id: 'first', label: 'First session' }, { id: 'about', label: 'About' }, { id: 'prices', label: 'Fees' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'therapist-practice', name: 'Still Water Therapy Practice', category: 'Health, beauty and fitness', niche: 'Therapist or counsellor', style: 'calmnature', width: 'wide',
      description: 'A quiet page for a therapist or counsellor: arched portrait, what you can help with as soft tags, what the first session is like, a personal letter, fees and a gentle booking card.', tags: ['therapist', 'counsellor', 'psychologist', 'therapy', 'counselling', 'mental health', 'psychotherapy'], goals: ['bookings'],
      prompt: 'Primary outcome: people book a free 15-minute call. Keep the tone calm and plain, never salesy.',
      sections: [
        nav('Still Water Therapy Practice', L, 'Book a free call'),
        { block: 'x-hero-calm', c: { kicker: 'Counselling with Hannah Lowe', title: 'A calm place to *talk*.', lead: 'Therapy for adults dealing with anxiety, low mood, stress or a big change. We go at your pace, in a quiet room or online.', cta: { label: 'Book a free 15-minute call' }, cta2: { label: 'What to expect', href: '#first' }, pills: ['Anxiety', 'Stress', 'Grief', 'Relationships'], photo: 'therapy--portrait', alt: 'Hannah Lowe sitting in an armchair in her therapy room', note: { icon: 'leaf', title: 'In person and online', text: 'Evening times available' } } },
        { block: 'x-topics', c: { id: 'help', kicker: 'How I help', title: 'What people come to me *with*', intro: 'You do not need a label or a crisis to start therapy. Many people come because something feels heavy and they want to understand it.', items: ['Anxiety and worry', 'Low mood', 'Stress and burnout', 'Grief and loss', 'Relationship problems', 'Big life changes', 'Self-esteem', 'Sleep problems', 'Feeling stuck', 'Work and study pressure', 'Family conflict', 'Panic'], note: { icon: 'heart', title: 'In a crisis?', text: 'This practice is not an emergency service. If you are in danger, call your local emergency number now.' } } },
        { block: 'x-session', c: { id: 'first', kicker: 'Your first session', title: 'What the first hour is *like*', intro: 'Many people feel nervous before the first session. This is what happens, so there are no surprises.', items: [
          { time: 'Before', name: 'A short form', text: 'A few questions by email, so you do not have to repeat the basics.' },
          { time: 'First 10 minutes', name: 'Settling in', text: 'Tea or water, how confidentiality works, and any questions you have.' },
          { time: 'The main part', name: 'Your story', text: 'You talk about what brought you here, in your own words and at your own pace.' },
          { time: 'Last 10 minutes', name: 'Next steps', text: 'We agree whether to keep going, how often and what you want from therapy.' },
        ], aside: { icon: 'chat', title: 'You decide.', text: 'There is no commitment after the first session. Some people come for six weeks, some for longer.' } } },
        { block: 'x-letter', c: { id: 'about', kicker: 'About me', title: 'Hello, I am *Hannah*.', photo: 'therapy--room', alt: 'The therapy room with armchairs, plants and soft light', cap: 'The therapy room', paras: ['I am a licensed counsellor and have worked with adults for over ten years, first in a community clinic and now in private practice. My work is warm, practical and based on talking therapy and CBT.', 'People tell me they feel listened to rather than judged. My job is not to fix you. It is to help you understand what is going on and find your own way through it.'], sign: 'Hannah Lowe', role: 'Licensed counsellor', facts: [{ k: 'Works with', v: 'Adults, 18+' }, { k: 'Approach', v: 'Talking therapy, CBT' }, { k: 'Sessions', v: '50 minutes' }] } },
        { block: 'x-plans', c: { id: 'prices', kicker: 'Fees', title: 'Sessions and *fees*', intro: 'Paid after each session by card or bank transfer. Some lower-fee places are kept for students and people on low income.', items: [
          { name: 'Intro call', tab: 'Start here', price: 'Free', per: '15 minutes', text: 'A short phone or video call to see if we are a good fit.', lines: ['No commitment', 'Ask anything'], cta: { label: 'Book a free call' } },
          { name: 'Individual session', featured: 'Most people', price: '$95', per: '50 minutes', text: 'Weekly or every two weeks, in person or online.', lines: ['In the room or by video', 'Evening times', '48 hours to cancel'], cta: { label: 'Book a session' } },
          { name: 'Lower fee', tab: 'Ask about it', price: '$55', per: '50 minutes', text: 'For students and people on a low income.', lines: ['A few places each month', 'Ask in confidence'], cta: { label: 'Ask about a place' } },
        ] } },
        faq('Common *questions*', { text: 'Have a question you would rather ask privately? Send a short email. Only I read it.', cta: { label: 'Email Hannah', href: 'mailto:hannah@stillwatertherapy.com' } }),
        { block: 'x-book', c: { kicker: 'Get in touch', title: 'Take the *first* small step.', lead: 'Book a free 15-minute call. We talk briefly about what is going on, and you decide if you want to start.', cta: { label: 'Book a free call', href: 'mailto:hannah@stillwatertherapy.com?subject=Free call' }, phone: '555 0144', info: [{ k: 'Email', v: 'hannah@stillwatertherapy.com', href: 'mailto:hannah@stillwatertherapy.com' }, { k: 'Practice', v: '12 Linden Road, first floor' }], note: 'If you are in crisis, call your local emergency number.', cal: { title: 'Free intro call', sub: '15 minutes, phone or video', days: week(1, [1, 2, 4]), times: ['9:00', '11:00', '13:30', '16:00', '18:30', '19:30'], foot: 'Replies within one working day.' } } },
        foot({ brand: 'Still Water Therapy Practice', text: 'Counselling for adults with Hannah Lowe.', links: L, cols: [{ title: 'Practice', lines: ['12 Linden Road, first floor', { label: '555 0144', href: 'tel:5550144' }, { label: 'hannah@stillwatertherapy.com', href: 'mailto:hannah@stillwatertherapy.com' }] }], small: '© Still Water Therapy Practice · Not an emergency service' }),
      ] });
  }

  // ── Freelancer ──
  {
    const L = [{ id: 'work', label: 'Work' }, { id: 'services', label: 'Services' }, { id: 'how', label: 'Process' }, { id: 'prices', label: 'Prices' }, { id: 'about', label: 'About' }];
    T.push({ id: 'freelance-designer', name: 'Mara Quinn Freelance Web Designer', category: 'Creators and portfolios', niche: 'Freelancer', style: 'swiss', width: 'wide',
      description: 'A portfolio and sales page for a freelancer: a fan of project cards, case studies in browser windows, services with tools, the process, fixed-price packages and a call booking card.', tags: ['freelancer', 'web designer', 'designer', 'developer', 'portfolio', 'consultant', 'copywriter', 'agency'], goals: ['leads'],
      prompt: 'Primary outcome: get project inquiries. Show real work first, then make it easy to book a call.',
      sections: [
        nav('Mara Quinn Freelance Web Designer', L, 'Start a project'),
        { block: 'x-hero-work', c: { status: 'Taking new projects from March', title: 'Websites that small businesses can *run themselves*.', lead: 'I am Mara, a freelance web designer. I design and build clear, fast websites for shops, studios and local services, then show you how to update them yourself.', cta: { label: 'Start a project' }, cta2: { label: 'See my work', href: '#work' }, photos: [{ photo: 'freelance--cafe', alt: 'A portfolio website open on a laptop on a café table', cap: 'Portfolio for a photographer' }, { photo: 'freelance--desk', alt: 'A craft shop website open on a laptop', cap: 'Online shop for a craft store' }, { photo: 'freelance--typing', alt: 'Someone updating a studio website on a laptop', cap: 'Booking site for a yoga studio' }] } },
        { block: 'x-cases', c: { id: 'work', kicker: 'Selected work', title: 'Recent *projects*', items: [
          { photo: 'freelance--web', alt: 'A bakery website open on a laptop', url: 'cornerbakery.com', client: 'Corner Bakery', name: 'A website that takes cake orders', text: 'The old site was a PDF menu. Now customers pick a cake, a date and a pickup time, and the bakery gets one tidy email.', did: ['Web design', 'Order form', 'Photos'] },
          { photo: 'freelance--shop', alt: 'A flower shop website on a laptop', url: 'petalandstem.com', client: 'Petal & Stem Florist', name: 'A small online flower shop', text: 'Twelve bouquets, local delivery days and a gift note field. The owner adds new bouquets herself every week.', did: ['Online shop', 'Copywriting', 'Training'] },
          { photo: 'freelance--studio', alt: 'Design work open on two screens', url: 'northlightstudio.com', client: 'Northlight Studio', name: 'New brand and portfolio site', text: 'A new logo, colors and a portfolio site that loads fast and shows big pictures of their work.', did: ['Brand', 'Web design', 'Build'] },
        ] } },
        { block: 'x-includes', c: { id: 'services', kicker: 'Services', title: 'What I can *do* for you', intro: 'Most projects mix two or three of these. You get one person from the first call to launch day.', toolsTitle: 'Tools I use', tools: ['Figma', 'Webflow', 'Google Sites', 'Shopify', 'WordPress'], items: [
          { icon: 'layout', name: 'Website design', tag: 'From $1,800', text: 'A clear structure, words that sell and a look that fits your business.' },
          { icon: 'code', name: 'Build and launch', tag: 'Included', text: 'Fast pages that work on phones, set up on a tool you can edit.' },
          { icon: 'bag', name: 'Small online shops', tag: 'From $2,400', text: 'Up to 50 products, payments, delivery options and stock.' },
          { icon: 'pen', name: 'Logo and brand', tag: 'From $900', text: 'A simple logo, colors and fonts that work everywhere.' },
          { icon: 'chart', name: 'Care plan', tag: '$120 a month', text: 'Updates, small changes and a monthly check that all is working.' },
        ] } },
        { block: 'x-path', c: { id: 'how', kicker: 'Process', title: 'How a project *runs*', items: [
          { when: 'Week 1', name: 'Call and plan', text: 'We talk about your business, your customers and what the site must do. You get a fixed price.' },
          { when: 'Weeks 2 to 3', name: 'Design', text: 'You see the home page first, give feedback, then the rest of the pages follow.' },
          { when: 'Weeks 4 to 5', name: 'Build', text: 'I build the site, add your words and photos and test it on every screen size.' },
          { when: 'Launch day', name: 'Go live and learn', text: 'We launch together and I show you how to update it yourself, in a recorded call.' },
        ] } },
        { block: 'x-plans', c: { id: 'prices', kicker: 'Prices', title: 'Fixed prices, no *surprises*', intro: 'Half up front, half at launch. Every price includes a training call.', items: [
          { name: 'One-page site', tab: 'Small', price: '$1,800', per: 'fixed', text: 'For a new business or a single offer.', lines: ['One long page', 'Contact form', 'Ready in 3 weeks'], cta: { label: 'Ask about it' } },
          { name: 'Business site', featured: 'Most projects', price: '$3,600', per: 'fixed', text: 'For services, studios and local businesses.', lines: ['Up to 6 pages', 'Words help included', 'Booking or quote form', 'Ready in 5 weeks'], cta: { label: 'Start a project' } },
          { name: 'Online shop', tab: 'Selling', price: '$4,800', per: 'fixed', text: 'For selling products online.', lines: ['Up to 50 products', 'Payments and delivery', 'Ready in 6 weeks'], cta: { label: 'Ask about it' } },
        ] } },
        { block: 'x-letter', c: { id: 'about', kicker: 'About me', title: 'One designer, *start to finish*.', photo: 'freelance--portrait', alt: 'Mara Quinn working at her desk', cap: 'Mara at her desk', paras: ['I worked at a design agency for seven years before going freelance. I loved the work but not the layers between me and the people I was making things for.', 'Now you talk to the person who designs and builds your site. I keep projects small, prices fixed and words plain, and I only take on a few projects at a time.'], sign: 'Mara Quinn', role: 'Freelance web designer', facts: [{ k: 'Based in', v: 'Amsterdam, works remote' }, { k: 'Projects', v: 'Three at a time' }, { k: 'Replies', v: 'Within a day' }] } },
        faq('Before we *start*', { text: 'Have a project that does not fit a package? Tell me about it and I will send a price.', cta: { label: 'Email Mara', href: 'mailto:hello@maraquinn.com' } }),
        { block: 'x-book', c: { kicker: 'Start a project', title: 'Tell me about your *project*.', lead: 'Book a 30-minute call or send a short email with what you need and when. You get a fixed price within two days.', cta: { label: 'Book a call', href: 'mailto:hello@maraquinn.com?subject=New project' }, cta2: { label: 'Email me', href: 'mailto:hello@maraquinn.com' }, info: [{ k: 'Email', v: 'hello@maraquinn.com', href: 'mailto:hello@maraquinn.com' }, { k: 'Next free start', v: 'March' }], cal: { title: 'Project call', sub: '30 minutes, video', days: week(2, [0, 2, 3]), times: ['9:30', '11:00', '14:00', '15:30', '16:30', '17:30'] } } },
        foot({ brand: 'Mara Quinn Freelance Web Designer', text: 'Websites for small businesses, designed and built by one person.', links: L, cols: [{ title: 'Contact', lines: [{ label: 'hello@maraquinn.com', href: 'mailto:hello@maraquinn.com' }, 'Amsterdam and remote'] }], small: '© Mara Quinn', socials: [{ label: 'LinkedIn' }, { label: 'Dribbble' }, { label: 'Instagram' }] }),
      ] });
  }

  // ── Real estate agent with listings ──
  {
    const L = [{ id: 'listings', label: 'Homes for sale' }, { id: 'area', label: 'Areas' }, { id: 'sell', label: 'Selling' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'estate-listings', name: 'Harbor & Main Real Estate', category: CAT, niche: 'Real estate agent', style: 'trust', width: 'full',
      description: 'A listings page for a real estate agent: a big photo with a property search bar, home cards with price and specs, the neighborhoods on a drawn map, selling services, the agent and a valuation booking.', tags: ['real estate', 'realtor', 'real estate agent', 'property', 'homes for sale', 'rentals', 'listings', 'broker'], goals: ['leads'],
      prompt: 'Primary outcome: buyers ask about a home, sellers book a free valuation.',
      sections: [
        nav('Harbor & Main Real Estate', L, 'Free valuation'),
        { block: 'x-hero-search', c: { kicker: 'Homes in Maple Bay and around', title: 'Find a home you will *love* coming back to.', lead: 'Houses, apartments and family homes for sale and to rent, from a small local team that knows every street.', photo: 'estate--hero', alt: 'A modern family house with a wide green lawn', tabs: ['Buy', 'Rent', 'Sell'], fields: [{ k: 'Area', v: 'All areas' }, { k: 'Type', v: 'Houses and apartments', options: [{ label: 'Houses', value: 'House' }, { label: 'Apartments', value: 'Apartment' }] }, { k: 'Price', v: 'Any price', options: [{ label: 'Up to $300,000', max: 300000, deal: 'buy' }, { label: 'Up to $400,000', max: 400000, deal: 'buy' }, { label: 'Up to $500,000', max: 500000, deal: 'buy' }, { label: 'Up to $650,000', max: 650000, deal: 'buy' }, { label: 'Up to $1,500 a month', max: 1500, deal: 'rent' }, { label: 'Up to $2,000 a month', max: 2000, deal: 'rent' }, { label: 'Up to $2,500 a month', max: 2500, deal: 'rent' }] }], cta: { label: 'Show homes' } } },
        { block: 'x-listings', c: { id: 'listings', kicker: 'Homes for sale', title: 'New on the *market*', filters: ['All', { label: 'Houses', type: 'House' }, { label: 'Apartments', type: 'Apartment' }, { label: 'To rent', deal: 'rent' }], items: [
          { photo: 'estate--white', alt: 'A white modern house with large windows', status: 'New', price: '$640,000', type: 'House', name: 'Modern house with a garden', place: 'Hillcrest', beds: '4 beds', baths: '2 baths', size: '1,900 sq ft' },
          { photo: 'estate--living', alt: 'A bright living room with a corner sofa', status: 'For sale', price: '$385,000', type: 'Apartment', name: 'Bright apartment near the park', place: 'Parkview', beds: '2 beds', baths: '1 bath', size: '880 sq ft' },
          { photo: 'estate--row', alt: 'A row of new houses with dark and wood facades', status: 'Under offer', price: '$520,000', type: 'House', name: 'New-build townhouse', place: 'Riverside', beds: '3 beds', baths: '2 baths', size: '1,450 sq ft' },
          { photo: 'estate--doors', alt: 'Two painted front doors on an old street', status: 'For sale', price: '$455,000', type: 'House', name: 'Old town house with character', place: 'Old Town', beds: '3 beds', baths: '1 bath', size: '1,200 sq ft' },
          { photo: 'estate--kitchen', alt: 'A modern kitchen with wood cabinets', status: 'To rent', price: '$1,850 / month', type: 'Apartment', name: 'Apartment with a new kitchen', place: 'Harbor Side', beds: '2 beds', baths: '1 bath', size: '760 sq ft' },
          { photo: 'estate--brick', alt: 'A brick apartment building with roof terraces', status: 'For sale', price: '$298,000', type: 'Apartment', name: 'Top-floor apartment with terrace', place: 'Old Town', beds: '1 bed', baths: '1 bath', size: '610 sq ft' },
        ], cta: { label: 'Ask about all our homes', href: '#contact' } } },
        { block: 'x-area', c: { id: 'area', kicker: 'Areas', title: 'Know the *neighborhood*', intro: 'We live here too. Ask us about schools, parking, noise and the best bakery on any street.', items: [
          { name: 'Old Town', tag: 'Character homes', text: 'Narrow streets, old houses and cafés, five minutes from the station.' },
          { name: 'Hillcrest', tag: 'Families', text: 'Bigger houses with gardens, two primary schools and quiet roads.' },
          { name: 'Riverside', tag: 'New builds', text: 'Modern townhouses along the river path, with good parking.' },
          { name: 'Harbor Side', tag: 'Apartments to rent', text: 'Apartments near the water, the market and the ferry.' },
          { name: 'Parkview', tag: 'First homes', text: 'Good-value apartments next to the big park and the sports center.' },
        ] } },
        { block: 'x-includes', c: { id: 'sell', kicker: 'Selling with us', title: 'Selling your *home*', intro: 'One fixed fee, paid only when your home is sold. No long contracts.', items: [
          { icon: 'house', name: 'Free valuation', tag: 'In 48 hours', text: 'We visit, look at recent sales nearby and give you an honest price.' },
          { icon: 'camera', name: 'Photos and floor plan', tag: 'Included', text: 'Bright professional photos and a clear floor plan for every listing.' },
          { icon: 'key', name: 'Viewings', tag: 'Evenings and weekends', text: 'We show your home, so you do not have to clean and leave each time.' },
          { icon: 'chat', name: 'Offers and paperwork', tag: 'Start to finish', text: 'We handle offers, buyers and lawyers and keep you updated weekly.' },
        ] } },
        { block: 'x-letter', c: { id: 'about', kicker: 'About us', title: 'A small team that *answers the phone*.', photo: 'estate--agent', alt: 'Diane Moss, real estate agent, at the door of a home', cap: 'Diane at a viewing', paras: ['Harbor & Main started with one desk on Main Street. We are still small on purpose: three agents who know the town and handle every sale and rental ourselves.', 'You get the same person from the first visit to the day you hand over the keys, and you can always reach them.'], sign: 'Diane Moss', role: 'Founder and agent', facts: [{ k: 'Office', v: '7 Main Street' }, { k: 'Open', v: 'Mon to Sat' }, { k: 'Areas', v: 'Maple Bay and around' }] } },
        faq('Buyers and sellers *ask*', { text: 'Looking for something you do not see here? Tell us what you need and we will call you first.', cta: { label: 'Tell us what you want', href: '#contact' } }),
        { block: 'x-book', c: { kicker: 'Free valuation', title: 'What is your home *worth*?', lead: 'Book a free valuation. We visit, look around and give you a price and a plan within 48 hours.', cta: { label: 'Book a free valuation', href: 'mailto:hello@harborandmain.com?subject=Valuation' }, phone: '555 0172', info: [{ k: 'Office', v: '7 Main Street, Maple Bay' }, { k: 'Email', v: 'hello@harborandmain.com', href: 'mailto:hello@harborandmain.com' }, { k: 'Open', v: 'Mon to Fri 9 to 6, Sat 10 to 2' }], cal: { title: 'Valuation visit', sub: 'About 45 minutes at your home', days: week(4, [0, 2, 4, 5]), times: ['9:00', '10:30', '12:00', '14:00', '16:00', '17:30'] } } },
        foot({ brand: 'Harbor & Main Real Estate', text: 'Homes for sale and to rent in Maple Bay.', links: L, cta: { label: 'Free valuation', href: '#contact' }, cols: [{ title: 'Office', lines: ['7 Main Street, Maple Bay', { label: '555 0172', href: 'tel:5550172' }, { label: 'hello@harborandmain.com', href: 'mailto:hello@harborandmain.com' }] }], small: '© Harbor & Main Real Estate', socials: [{ label: 'Instagram' }, { label: 'Facebook' }] }),
      ] });
  }

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_TEMPLATES7 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
