/* SitesBuddy example pages, batch 10 (Robert 2026-12-18): more Intranets pages.
   Same corporate section family as batch 9 (blocks-corp.js). Internal pages for
   the shared example company Brightwater, a school staff intranet and a client
   portal. Every search, filter, tab, checklist and form works on the page.
   Neutral names and places, .com emails, no invented numbers. US English. */
(function (root) {
  'use strict';
  const T = [];
  const INT = 'Intranets';
  const nav = (brand, links, cta, href, util) => ({ block: 'j-nav', c: { brand, links, cta: { label: cta, href: href || '#contact' }, ...(util ? { util } : {}) } });
  const foot = (brand, text, links, lines, small) => ({ block: 'j-footer', c: { brand, text, links, cols: [{ title: 'Help', lines }], small: small || 'Brightwater internal' } });
  const mail = (a) => ({ label: a, href: 'mailto:' + a });

  // ── Knowledge base ──
  {
    const L = [{ id: 'top', label: 'Search' }, { id: 'guides', label: 'Guides' }, { id: 'news', label: 'New articles' }, { id: 'about', label: 'About' }];
    T.push({ id: 'knowledge-base', name: 'Company Knowledge Base Wiki', category: INT, niche: 'Knowledge base or wiki', style: 'swiss', width: 'wide',
      description: 'An internal knowledge base: a search box that filters articles as you type, how-to guides grouped in tabs, recently updated articles, and a note on how to add or fix a page.', tags: ['knowledge base', 'wiki', 'how-to', 'documentation', 'docs', 'help center', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal knowledge base. Search first, short answers, clear owners for each article.',
      sections: [
        nav('Brightwater Knowledge Base', L, 'Suggest an article', 'mailto:wiki@brightwater.com?subject=Article idea'),
        { block: 'j-hello', c: { greet: 'Hello', who: 'team', title: 'How do I *do* that here?', lead: 'Short guides to the way we work. Type to filter the most read articles.', search: 'Search articles, for example "expenses"', links: [
          { icon: 'wallet', label: 'Submit an expense', note: 'Finance · 2 min read', href: '#guides' },
          { icon: 'calendar', label: 'Book time off', note: 'People · 1 min read', href: '#guides' },
          { icon: 'key', label: 'Reset your password', note: 'IT · 1 min read', href: '#guides' },
          { icon: 'laptop', label: 'Set up a new laptop', note: 'IT · 5 min read', href: '#guides' },
          { icon: 'doc', label: 'Write a project brief', note: 'Projects · 4 min read', href: '#guides' },
          { icon: 'chat', label: 'Run a good meeting', note: 'Ways of working · 3 min read', href: '#guides' },
          { icon: 'plane', label: 'Book work travel', note: 'Finance · 3 min read', href: '#guides' },
          { icon: 'shield', label: 'Report a security problem', note: 'IT · 1 min read', href: '#guides' },
        ], empty: 'No article with that name yet. Ask in #help and we will write one.' } },
        { block: 'j-tabs', c: { id: 'guides', kicker: 'Guides', title: 'Guides by *topic*', intro: 'Open a question to read the short answer. Each topic links to its full guide.', groups: [
          { icon: 'wallet', title: 'Money', intro: 'Expenses, travel and buying things.', items: [{ q: 'How do I submit an expense?', a: 'Take a photo of the receipt in the expense app, pick the project and submit. Your manager approves it and it is paid with your next salary.' }, { q: 'How do I book work travel?', a: 'Book through the travel tool so the company pays directly. For trips over three nights, ask your manager first.' }, { q: 'Can I buy software for my team?', a: 'Ask IT first. They check security and whether we already have something that does the job.' }] },
          { icon: 'laptop', title: 'IT and tools', intro: 'Accounts, laptops and security.', items: [{ q: 'I forgot my password. What now?', a: 'Use "Forgot password" on the sign-in page. If two-step sign-in is not working, call the help desk on ext. 200.' }, { q: 'How do I share files with a client?', a: 'Use a shared drive folder with an expiry date on the link. Never email large files as attachments.' }, { q: 'Where do I report a phishing email?', a: 'Use the Report button in your email app, then delete the message. Do not click any links in it.' }] },
          { icon: 'people', title: 'Ways of working', intro: 'Meetings, writing and decisions.', items: [{ q: 'What makes a good meeting here?', a: 'An agenda in the invite, the fewest people possible and notes with owners at the end. If it could be a message, make it a message.' }, { q: 'How do we make decisions?', a: 'The owner writes a short proposal, asks for comments for two days, then decides and posts the result.' }] },
        ] } },
        { block: 'j-news', c: { kicker: 'New articles', title: 'Recently *updated*', items: [
          { tag: 'IT', date: 'December 16', title: 'Moving to the new password manager', text: 'Step by step, with screenshots. Takes about ten minutes.' },
          { tag: 'Finance', date: 'December 11', title: 'New limits for client meals', text: 'Updated amounts and what counts as a client meal.' },
          { tag: 'People', date: 'December 3', title: 'How hybrid weeks work', text: 'Which days teams meet in the office and how to plan around them.' },
        ] } },
        { block: 'j-split', c: { id: 'about', photo: 'kb--laptop', alt: 'A person writing notes next to a laptop', kicker: 'About this wiki', title: 'Found something *wrong*? Fix it.', paras: ['Every article has an owner who keeps it up to date. If something is wrong or missing, tell the owner or suggest a change. Small fixes are always welcome.'], points: ['Short beats complete: answer the question first', 'Add the date when you change a page', 'Link to the full policy instead of copying it'], cta: { label: 'Suggest an article', href: 'mailto:wiki@brightwater.com?subject=Article idea' } } },
        foot('Brightwater Knowledge Base', 'The way we work, written down. For Brightwater staff.', L, [mail('wiki@brightwater.com'), '#help']),
      ] });
  }

  // ── IT help desk ──
  {
    const L = [{ id: 'status', label: 'System status' }, { id: 'policies', label: 'Self-help' }, { id: 'contact', label: 'Open a ticket' }, { id: 'about', label: 'About' }];
    T.push({ id: 'it-help-desk', name: 'IT Help Desk Portal', category: INT, niche: 'IT help desk', style: 'product', width: 'wide',
      description: 'An internal IT help desk page: hero with contact options, live-style system status table, self-help answers in tabs, a ticket form that opens a prefilled email, and the support team.', tags: ['it help desk', 'it support', 'helpdesk', 'service desk', 'tickets', 'tech support', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal IT help desk. Calm and practical. Status and the ticket form must be easy to reach.',
      sections: [
        nav('Brightwater IT Help Desk', L, 'Open a ticket', '#contact', [{ icon: 'support', label: 'Urgent: ext. 200', href: 'tel:200' }, { icon: 'clock', label: 'Mon to Fri, 8 to 6' }]),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'IT', 'Help desk'], kicker: 'IT help desk', title: 'Something not *working*? We can help.', lead: 'Check the system status, try a quick fix, or open a ticket. Urgent problems that stop your work: call ext. 200.', cta: { label: 'Open a ticket', href: '#contact' }, cta2: { label: 'Check system status', href: '#status' }, meta: [{ k: 'Phone', v: 'ext. 200' }, { k: 'Email', v: 'it@brightwater.com' }, { k: 'Walk-in', v: 'Floor 2, desk 14' }], photo: 'helpdesk--team', alt: 'Two support staff with headsets working at laptops' } },
        { block: 'j-status', c: { kicker: 'System status', title: 'Is it *just me*?', cols: ['Service', 'Team', 'Last check', 'State'], tableLabel: 'Services', overall: { label: 'Right now', state: 'On track', text: 'All main systems are working. The printer on floor 3 is waiting for a part.', updated: 'Update this table when something changes' }, items: [
          { name: 'Email and calendar', owner: 'Cloud team', due: 'Today, 9:00', state: 'Live' },
          { name: 'Wi-Fi in the office', owner: 'Network team', due: 'Today, 9:00', state: 'Live' },
          { name: 'Expense app', owner: 'Finance systems', due: 'Today, 9:00', state: 'Live' },
          { name: 'Printer, floor 3', owner: 'Facilities', due: 'Yesterday', state: 'Blocked' },
        ] } },
        { block: 'j-tabs', c: { kicker: 'Self-help', title: 'Quick *fixes* to try first', groups: [
          { icon: 'key', title: 'Accounts', items: [{ q: 'I am locked out of my account', a: 'Wait 15 minutes and try again, or use "Forgot password". If two-step sign-in is the problem, call ext. 200.' }, { q: 'I have a new phone', a: 'Move your sign-in app before you reset the old phone. Stuck? Bring both phones to the walk-in desk.' }] },
          { icon: 'laptop', title: 'Laptop', items: [{ q: 'My laptop is slow', a: 'Restart it. Really. Updates often wait for a restart. If it is still slow, open a ticket.' }, { q: 'The screen will not connect', a: 'Unplug the cable, wait five seconds and plug it in again. Try a different port before opening a ticket.' }] },
          { icon: 'support', title: 'Meetings', items: [{ q: 'No sound in video calls', a: 'Check the speaker and microphone picked in the call settings, and that your headset is charged.' }, { q: 'The meeting room screen is blank', a: 'Press the input button on the remote until you see the laptop. Call ext. 200 if the room is booked for a client.' }] },
        ] } },
        { block: 'j-quote', c: { kicker: 'Open a ticket', title: 'Tell us what is *wrong*.', lead: 'One problem per ticket, please. Add a screenshot in the email if you can.', info: [{ icon: 'phone', k: 'Urgent', v: 'ext. 200', href: 'tel:200' }, { icon: 'mail', k: 'Email', v: 'it@brightwater.com', href: 'mailto:it@brightwater.com' }, { icon: 'pin', k: 'Walk-in', v: 'Floor 2, desk 14' }], email: 'it@brightwater.com', subject: 'IT ticket', formTitle: 'Open a ticket', companyLabel: 'Team', topics: ['Account or password', 'Laptop or phone', 'Software', 'Printer', 'Something else'], topicLabel: 'What is it about?', placeholder: 'What happened, when, and what you already tried', button: 'Open ticket' } },
        { block: 'j-about', c: { kicker: 'About', title: 'A small team that *fixes* things.', paras: ['The IT team looks after laptops, accounts, the office network and the tools we all use. We would rather fix a problem for good than for today.', 'Tickets are answered in the order they arrive, except problems that stop someone from working, which go to the front.'], values: [{ title: 'No silly questions', text: 'Ask early, it saves time.' }, { title: 'Plain answers', text: 'We explain what we did.' }, { title: 'Security first', text: 'We never ask for your password.' }] } },
        foot('Brightwater IT Help Desk', 'IT help for Brightwater staff.', L, ['Urgent: ext. 200', mail('it@brightwater.com')]),
      ] });
  }

  // ── Employee directory ──
  {
    const L = [{ id: 'team', label: 'Directory' }, { id: 'industries', label: 'Departments' }, { id: 'about', label: 'Offices' }];
    T.push({ id: 'employee-directory', name: 'Employee Directory', category: INT, niche: 'Employee directory', style: 'trust', width: 'wide',
      description: 'An internal employee directory: people search with department filters that work as you type, a department overview, and office locations with a photo.', tags: ['employee directory', 'staff directory', 'people', 'org chart', 'phone list', 'team', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal people directory. Fast to search, names and roles easy to read.',
      sections: [
        nav('Brightwater Employee Directory', L, 'Update my profile', 'mailto:people@brightwater.com?subject=Update my profile'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'People', 'Directory'], kicker: 'Employee directory', title: 'Find *anyone* at Brightwater.', lead: 'Search by name or role, or pick a department. Click an email to write to them.', cta: { label: 'Search the directory', href: '#team' }, cta2: { label: 'See departments', href: '#industries' }, meta: [{ k: 'Offices', v: 'Two, plus home desks' }, { k: 'Profile changes', v: 'people@brightwater.com' }], photo: 'directory--office', alt: 'Colleagues working together in a busy open office' } },
        { block: 'j-people', c: { kicker: 'Directory', title: 'Everyone, *A to Z*', search: 'Search by name or role', filters: [{ key: '', label: 'Everyone' }, { key: 'sales', label: 'Sales' }, { key: 'product', label: 'Product' }, { key: 'support', label: 'Support' }, { key: 'ops', label: 'Operations' }], items: [
          { name: 'Aisha Khan', role: 'Head of People', email: 'aisha@brightwater.com', team: 'ops' },
          { name: 'Ben Carter', role: 'Engineering Lead', email: 'ben@brightwater.com', team: 'product' },
          { name: 'Chloe Martin', role: 'Support Specialist', email: 'chloe@brightwater.com', team: 'support' },
          { name: 'Claire Morgan', role: 'Chief Executive', email: 'claire@brightwater.com', team: 'ops' },
          { name: 'Daniel Brooks', role: 'Account Executive', email: 'daniel@brightwater.com', team: 'sales' },
          { name: 'Ella Nguyen', role: 'Head of Sales', email: 'ella@brightwater.com', team: 'sales' },
          { name: 'Felix Wagner', role: 'Backend Developer', email: 'felix@brightwater.com', team: 'product' },
          { name: 'Grace Kim', role: 'Support Team Lead', email: 'grace@brightwater.com', team: 'support' },
          { name: 'Hugo Silva', role: 'Sales Development', email: 'hugo@brightwater.com', team: 'sales' },
          { name: 'Leo Fischer', role: 'Office Manager', email: 'leo@brightwater.com', team: 'ops' },
          { name: 'Marcus Lee', role: 'Account Manager', email: 'marcus@brightwater.com', team: 'sales' },
          { name: 'Sofia Romero', role: 'Product Designer', email: 'sofia@brightwater.com', team: 'product' },
        ], empty: 'Nobody matches that search. Check the spelling or pick Everyone.' } },
        { block: 'j-tiles', c: { kicker: 'Departments', title: 'How we are *organized*', items: [{ icon: 'target', label: 'Sales', text: 'New customers' }, { icon: 'layout', label: 'Product', text: 'Design and engineering' }, { icon: 'support', label: 'Support', text: 'Help for customers' }, { icon: 'chart', label: 'Finance', text: 'Money and reports' }, { icon: 'people', label: 'People', text: 'HR and hiring' }, { icon: 'building', label: 'Office', text: 'Facilities' }] } },
        { block: 'j-about', c: { kicker: 'Offices', title: 'Where we *work*.', paras: ['Most of us work in the main office at 48 Market Street. The support team also has a small office at 12 River Road, and some people work from home full time.', 'Moving desks, changing teams or a new phone number? Write to people@brightwater.com and we update the directory within a day.'], photo: 'directory--team', alt: 'Three colleagues looking at a laptop together', values: [{ title: 'Main office', text: '48 Market Street' }, { title: 'Support office', text: '12 River Road' }, { title: 'Home desks', text: 'See each profile' }] } },
        foot('Brightwater Employee Directory', 'For Brightwater staff only. Please do not share outside the company.', L, [mail('people@brightwater.com')]),
      ] });
  }

  // ── Company news ──
  {
    const L = [{ id: 'news', label: 'Latest' }, { id: 'story', label: 'Feature' }, { id: 'events', label: 'Events' }, { id: 'contact', label: 'Send a story' }];
    T.push({ id: 'company-news', name: 'Company News and Announcements', category: INT, niche: 'Company news and announcements', style: 'bigtype', width: 'wide',
      description: 'An internal news page: a headline hero, the latest announcements with a lead story, a feature story with a photo, upcoming events and a form to send a story idea.', tags: ['company news', 'announcements', 'internal communications', 'newsletter', 'updates', 'newsroom', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal company newsroom. Short, human headlines. Most important announcement first.',
      sections: [
        nav('Brightwater Company News', L, 'Send a story', '#contact'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'News'], kicker: 'Company news', title: 'What is *happening* at Brightwater.', lead: 'Announcements, people news and stories from across the company. New posts every Monday and Thursday.', cta: { label: 'Read the latest', href: '#news' }, cta2: { label: 'Send us a story', href: '#contact' }, meta: [{ k: 'Editor', v: 'Internal comms team' }, { k: 'New posts', v: 'Monday and Thursday' }] } },
        { block: 'j-news', c: { kicker: 'Latest', title: 'The *latest* news', items: [
          { tag: 'Announcement', date: 'December 15', title: 'Our three goals for next year', text: 'Claire shares where we are heading, why, and what changes for each team. The full recording of the all-hands is linked in the post.' },
          { tag: 'People', date: 'December 12', title: 'Five new faces this month', text: 'Meet the people who joined sales, support and finance.' },
          { tag: 'Product', date: 'December 9', title: 'Invoices now arrive in one click', text: 'The product team on the release customers asked for most.' },
          { tag: 'Office', date: 'December 5', title: 'Holiday opening hours', text: 'When the office is open, closed and who to call.' },
          { tag: 'Wellbeing', date: 'December 2', title: 'Winter walks are back', text: 'Join a lunchtime walk every Wednesday from the front door.' },
        ] } },
        { block: 'j-split', c: { id: 'story', photo: 'news--townhall', alt: 'People taking seats in front of a presentation screen', kicker: 'Feature', title: 'Inside our first *company* hack day.', paras: ['Forty ideas, twelve teams and one long day. Here is what people built, what surprised them and which ideas are now on the roadmap.', 'Missed it? The next hack day is in spring, and anyone can pitch an idea.'], points: ['Three ideas move into the product', 'All demos are in the shared drive', 'Next hack day: spring'], cta: { label: 'Read the full story', href: '#news' } } },
        { block: 'j-events', c: { kicker: 'Events', title: 'Coming *up*', items: [
          { day: '19', month: 'Dec', title: 'All-hands meeting', time: '10:00 to 11:00', place: 'Main hall and video call' },
          { day: '20', month: 'Dec', title: 'Year-end party', time: 'From 6:00 pm', place: 'Rooftop terrace' },
          { day: '15', month: 'Jan', title: 'Lunch and learn', time: '12:30 to 1:30', place: 'Room Oak' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'News *by* and for everyone.', paras: ['The internal comms team edits this page, but most stories come from you: a project you finished, a customer who said thanks, a colleague who deserves a mention.', 'Keep it short and add a photo if you have one. We help with the writing.'] } },
        { block: 'j-quote', c: { kicker: 'Send a story', title: 'Got news? *Tell* us.', lead: 'A few lines are enough. We will get back to you within two days.', info: [{ icon: 'mail', k: 'Email', v: 'news@brightwater.com', href: 'mailto:news@brightwater.com' }, { icon: 'chat', k: 'Channel', v: '#company-news' }], email: 'news@brightwater.com', subject: 'Story idea', formTitle: 'Send a story idea', companyLabel: 'Team', topics: ['Team news', 'Customer story', 'People news', 'Event', 'Something else'], topicLabel: 'Kind of story', placeholder: 'What happened and who was involved', button: 'Send idea' } },
        foot('Brightwater Company News', 'Company news for Brightwater staff.', L, [mail('news@brightwater.com'), '#company-news']),
      ] });
  }

  // ── Sales enablement ──
  {
    const L = [{ id: 'documents', label: 'Materials' }, { id: 'policies', label: 'Objections' }, { id: 'checklist', label: 'Deal checklist' }, { id: 'team', label: 'Contacts' }];
    T.push({ id: 'sales-enablement', name: 'Sales Enablement Hub', category: INT, niche: 'Sales enablement hub', style: 'energy', width: 'wide',
      description: 'An internal sales hub: hero with the current focus, decks and one-pagers to download, objection answers in tabs, a deal checklist that saves progress, this quarter\u2019s targets as fill-in figures and who to ask.', tags: ['sales enablement', 'sales hub', 'sales playbook', 'pitch deck', 'battlecards', 'sales team', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal hub for the sales team. Fast access to the latest materials and answers. Energetic, short.',
      sections: [
        nav('Brightwater Sales Hub', L, 'Latest deck', '#documents'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'Sales', 'Hub'], kicker: 'Sales hub', title: 'Everything you need to *win* the deal.', lead: 'The latest decks, answers to tough questions and the steps every deal goes through. Updated by sales ops every Monday.', cta: { label: 'Get the latest deck', href: '#documents' }, cta2: { label: 'Handle an objection', href: '#policies' }, meta: [{ k: 'This quarter', v: 'Focus on renewals' }, { k: 'Owner', v: 'Sales operations' }, { k: 'Channel', v: '#sales' }], photo: 'sales--call', alt: 'Two sales reps with headsets on calls' } },
        { block: 'j-docs', c: { kicker: 'Materials', title: 'Decks and *one-pagers*', action: 'Open', items: [
          { type: 'SLIDES', name: 'Main pitch deck', date: 'Updated December 15', href: '#' },
          { type: 'PDF', name: 'Product one-pager', date: 'Updated December 1', href: '#' },
          { type: 'PDF', name: 'Pricing sheet', date: 'This year', href: '#' },
          { type: 'DOC', name: 'Customer story: Northside Studio', date: 'November', href: '#' },
          { type: 'SHEET', name: 'Competitor comparison', date: 'Updated monthly', href: '#' },
        ] } },
        { block: 'j-tabs', c: { kicker: 'Objections', title: 'When they *say*...', groups: [
          { icon: 'wallet', title: 'Price', items: [{ q: '"It is too expensive."', a: 'Ask what they compare it with. Then show time saved per month on the pricing sheet, and offer the Solo plan if the team is small.' }, { q: '"We need a discount."', a: 'Offer annual billing first. Bigger discounts need sales manager approval.' }] },
          { icon: 'clock', title: 'Timing', items: [{ q: '"Not right now."', a: 'Ask what would make it the right time, agree a date to follow up and send the one-pager.' }, { q: '"We are busy with other projects."', a: 'Explain that setup takes an afternoon and our team does the import.' }] },
          { icon: 'target', title: 'Competition', items: [{ q: '"We already use another tool."', a: 'Ask what they like and miss. Use the comparison sheet, and never criticize the other product.' }] },
        ] } },
        { block: 'j-checklist', c: { kicker: 'Deal checklist', title: 'Before you mark it *won*', intro: 'Use it for each deal. Ticks are saved on this device; clear them for the next one.', key: 'deal', groups: [
          { icon: 'chat', title: 'Discovery', items: ['Main problem written down', 'Decision maker named', 'Budget and timing agreed'] },
          { icon: 'doc', title: 'Proposal', items: ['Demo with their own example', 'Proposal sent', 'Questions answered in writing'] },
          { icon: 'check', title: 'Close', items: ['Contract signed', 'Handover to onboarding', 'Deal updated in the CRM'] },
        ] } },
        { block: 'j-figures', c: { kicker: 'Targets', title: 'This *quarter*', intro: 'Sales ops updates these every Monday.', items: [{ label: 'New customers', value: '—', note: 'Add your target' }, { label: 'Renewals', value: '—', note: 'Add your target' }, { label: 'Demos booked', value: '—', note: 'Add your number' }] } },
        { block: 'j-people', c: { kicker: 'Contacts', title: 'Who to *ask*', items: [
          { name: 'Ella Nguyen', role: 'Head of Sales', text: 'Discounts and big deals.', email: 'ella@brightwater.com', team: 'sales' },
          { name: 'Hugo Silva', role: 'Sales operations', text: 'CRM, reports and this page.', email: 'hugo@brightwater.com' },
          { name: 'Sofia Romero', role: 'Product', text: 'Roadmap questions from customers.', email: 'sofia@brightwater.com' },
        ] } },
        { block: 'j-about', c: { kicker: 'About this hub', title: 'One place, always the *latest* version.', paras: ['Old decks cause confusion. Everything on this page is the current version, and older files are archived. If you change a deck, tell sales ops so it can be updated here.'] } },
        foot('Brightwater Sales Hub', 'For the Brightwater sales team.', L, [mail('salesops@brightwater.com'), '#sales']),
      ] });
  }

  // ── Brand guidelines ──
  {
    const L = [{ id: 'colors', label: 'Colors' }, { id: 'policies', label: 'Voice' }, { id: 'documents', label: 'Downloads' }, { id: 'contact', label: 'Ask design' }];
    T.push({ id: 'brand-guidelines', name: 'Brand Guidelines and Assets', category: INT, niche: 'Brand guidelines and marketing assets', style: 'gallery', width: 'wide',
      description: 'An internal brand page: hero, brand colors you can click to copy, voice and logo rules in tabs, logo and template downloads, and a design request form.', tags: ['brand guidelines', 'brand book', 'style guide', 'logo', 'marketing assets', 'brand colors', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal brand guidelines. Clear rules, easy downloads. Show, do not lecture.',
      sections: [
        nav('Brightwater Brand Guidelines', L, 'Download logos', '#documents'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'Marketing', 'Brand'], kicker: 'Brand guidelines', title: 'How Brightwater *looks* and sounds.', lead: 'Colors, logos, templates and the way we write. Use these and everything we make will feel like one company.', cta: { label: 'Download logos', href: '#documents' }, cta2: { label: 'See our colors', href: '#colors' }, meta: [{ k: 'Owner', v: 'Marketing design' }, { k: 'Version', v: 'Add your version' }], photo: 'brand--swatches', alt: 'Color swatches and notebooks on an orange desk' } },
        { block: 'j-swatches', c: { kicker: 'Colors', title: 'Our *colors*', intro: 'Click a color to copy its code. Replace these with your own brand colors.', items: [
          { name: 'Brightwater Blue', hex: '#1F4E79', use: 'Logo, headings, main buttons' },
          { name: 'Sky', hex: '#6FA8DC', use: 'Charts and highlights' },
          { name: 'Sand', hex: '#F3EDE2', use: 'Page backgrounds' },
          { name: 'Coral', hex: '#E8735A', use: 'Small accents only' },
          { name: 'Ink', hex: '#1C1C1E', use: 'Body text' },
        ], note: 'Keep text dark on light colors, and light on Brightwater Blue.' } },
        { block: 'j-tabs', c: { kicker: 'Voice and logo', title: 'The *rules* in short', groups: [
          { icon: 'chat', title: 'How we write', items: [{ q: 'What does our voice sound like?', a: 'Friendly, clear and direct. Short sentences, everyday words, no buzzwords.' }, { q: 'Words we avoid', a: 'Synergy, leverage, revolutionary, seamless. Say what the thing actually does.' }] },
          { icon: 'layout', title: 'Logo', items: [{ q: 'Which logo do I use?', a: 'The full logo on white or sand. The white logo on Brightwater Blue or photos.' }, { q: 'What should I never do?', a: 'Stretch it, recolor it, add effects or put it on a busy background.' }] },
          { icon: 'book', title: 'Fonts', items: [{ q: 'Which fonts do we use?', a: 'Our heading font for titles and our body font for everything else. Both are in the downloads.' }] },
        ] } },
        { block: 'j-docs', c: { kicker: 'Downloads', title: 'Logos and *templates*', action: 'Download', items: [
          { type: 'ZIP', name: 'Logo pack (color, white, black)', date: 'All formats', href: '#' },
          { type: 'SLIDES', name: 'Presentation template', date: 'Latest version', href: '#' },
          { type: 'DOC', name: 'Letter and document template', date: 'Latest version', href: '#' },
          { type: 'PDF', name: 'Full brand book', date: 'Latest version', href: '#' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'A brand is a *promise*, kept often.', paras: ['These guidelines are here to save you time, not to slow you down. If something you need is missing, ask the design team and we will add it.'] } },
        { block: 'j-quote', c: { kicker: 'Ask design', title: 'Need something *designed*?', lead: 'Send a request at least two weeks before your deadline.', info: [{ icon: 'mail', k: 'Email', v: 'design@brightwater.com', href: 'mailto:design@brightwater.com' }, { icon: 'chat', k: 'Channel', v: '#design' }], email: 'design@brightwater.com', subject: 'Design request', formTitle: 'Request a design', companyLabel: 'Team', topics: ['Slides', 'Social image', 'Print', 'Event material', 'Other'], topicLabel: 'What do you need?', placeholder: 'What it is for, the size, and the deadline', button: 'Send request' } },
        foot('Brightwater Brand Guidelines', 'Brand guidelines for Brightwater staff and partners.', L, [mail('design@brightwater.com'), '#design']),
      ] });
  }

  // ── Training portal ──
  {
    const L = [{ id: 'jobs', label: 'Courses' }, { id: 'roadmap', label: 'Learning paths' }, { id: 'benefits', label: 'Budget' }, { id: 'about', label: 'About' }];
    T.push({ id: 'training-portal', name: 'Training and Learning Portal', category: INT, niche: 'Training and learning portal', style: 'softpastel', width: 'wide',
      description: 'An internal learning page: a course catalog with working search and filters, learning paths for each level, the learning budget, and a note from the learning team.', tags: ['training', 'learning', 'courses', 'lms', 'learning and development', 'l&d', 'upskilling', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal learning portal. Encouraging and easy to browse. Course list is the heart of the page.',
      sections: [
        nav('Brightwater Learning Portal', L, 'Browse courses', '#jobs'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'People', 'Learning'], kicker: 'Learning portal', title: 'Learn something *new* this month.', lead: 'Short courses, workshops and learning paths for every role. Pick one and enroll in a click.', cta: { label: 'Browse courses', href: '#jobs' }, cta2: { label: 'See learning paths', href: '#roadmap' }, meta: [{ k: 'Learning budget', v: '$1,000 a year' }, { k: 'Learning time', v: 'Two hours a week' }], photo: 'training--class', alt: 'A group of adults in a workshop with a presenter' } },
        { block: 'j-jobs', c: { kicker: 'Courses', title: 'Course *catalog*', intro: 'Search or filter. Enroll opens an email to the learning team.', search: 'Search courses', searchLabel: 'Search courses', filterLabel: 'Filter courses', filters: [{ key: '', label: 'All' }, { key: 'skills', label: 'Work skills' }, { key: 'lead', label: 'Leadership' }, { key: 'tools', label: 'Tools' }, { key: 'online', label: 'Online' }], items: [
          { title: 'Writing clear emails', text: 'Shorter messages that get answers.', place: 'Online', type: '45 minutes', tags: 'skills online', href: 'mailto:learning@brightwater.com?subject=Enroll: Writing clear emails' },
          { title: 'Running better meetings', text: 'Agendas, notes and fewer meetings.', place: 'Room Oak', type: 'Half day', tags: 'skills', href: 'mailto:learning@brightwater.com?subject=Enroll: Running better meetings' },
          { title: 'First-time managers', text: 'One-to-ones, feedback and delegation.', place: 'Room Maple', type: 'Four sessions', tags: 'lead', href: 'mailto:learning@brightwater.com?subject=Enroll: First-time managers' },
          { title: 'Giving good feedback', text: 'Kind, clear and useful.', place: 'Online', type: '1 hour', tags: 'lead online', href: 'mailto:learning@brightwater.com?subject=Enroll: Giving good feedback' },
          { title: 'Spreadsheets for everyone', text: 'Formulas, filters and charts.', place: 'Online', type: '2 hours', tags: 'tools online', href: 'mailto:learning@brightwater.com?subject=Enroll: Spreadsheets for everyone' },
          { title: 'Security basics', text: 'Passwords, phishing and safe sharing.', place: 'Online', type: '30 minutes', tags: 'tools online', href: 'mailto:learning@brightwater.com?subject=Enroll: Security basics' },
        ], apply: 'Enroll', empty: 'No course matches yet. Suggest one to the learning team.' } },
        { block: 'j-roadmap', c: { kicker: 'Learning paths', title: 'Where to *start*', cols: [
          { label: 'Starter', title: 'Your first months', items: ['Security basics', 'Writing clear emails', 'Spreadsheets for everyone'] },
          { label: 'Growing', title: 'After a year', items: ['Running better meetings', 'Giving good feedback', 'Presenting with confidence'] },
          { label: 'Leading', title: 'New managers', items: ['First-time managers', 'Hiring well', 'Coaching your team'] },
        ] } },
        { block: 'j-benefits', c: { kicker: 'Budget', title: 'Your learning *budget*', items: [
          { icon: 'wallet', title: '$1,000 a year', text: 'For courses, books and conferences. Ask your manager, then send the receipt through expenses.' },
          { icon: 'clock', title: 'Two hours a week', text: 'Time in your calendar for learning, protected from meetings.' },
          { icon: 'book', title: 'Book library', text: 'Borrow from the shelf on floor 2, or ask us to order one.' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'Learning is *part* of the job.', paras: ['The learning team runs workshops, finds good online courses and helps managers plan growth with their teams. Courses are free for everyone at Brightwater.', 'Want to teach a short session yourself? We will help you plan it.'] } },
        foot('Brightwater Learning Portal', 'Courses and learning for Brightwater staff.', L, [mail('learning@brightwater.com')]),
      ] });
  }

  // ── Office and facilities ──
  {
    const L = [{ id: 'capabilities', label: 'Office basics' }, { id: 'industries', label: 'Spaces' }, { id: 'policies', label: 'How to' }, { id: 'team', label: 'Contacts' }];
    T.push({ id: 'office-facilities', name: 'Office and Facilities Info', category: INT, niche: 'Office and facilities info', style: 'calmnature', width: 'wide',
      description: 'An internal office guide: a photo band hero with address and hours, office basics like Wi-Fi and access, the spaces you can book, how-to answers in tabs and the facilities contacts.', tags: ['office', 'facilities', 'workplace', 'office guide', 'meeting rooms', 'building', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal office guide. Practical details people look up: hours, Wi-Fi, rooms, who to call.',
      sections: [
        nav('Brightwater Office Guide', L, 'Report a problem', 'mailto:office@brightwater.com?subject=Office problem'),
        { block: 'j-hero-band', c: { photo: 'office--lobby', alt: 'A bright modern office reception with plants', kicker: 'Office guide', title: 'Everything about *our* office.', lead: 'Hours, Wi-Fi, keys, rooms and who to call when the coffee machine stops.', cta: { label: 'Office basics', href: '#capabilities' }, cta2: { label: 'Book a room', href: '#industries' }, facts: [{ icon: 'pin', k: 'Address', v: '48 Market Street' }, { icon: 'clock', k: 'Open', v: 'Mon to Fri, 7 to 8' }, { icon: 'key', k: 'After hours', v: 'Badge access' }] } },
        { block: 'j-specs', c: { kicker: 'Office basics', title: 'The *details*', rows: [{ k: 'Wi-Fi', v: 'Brightwater-Staff (password on the kitchen board)' }, { k: 'Guest Wi-Fi', v: 'Brightwater-Guest, new code every Monday' }, { k: 'Visitors', v: 'Sign in at reception and wear a badge' }, { k: 'Deliveries', v: 'Reception, floor 1' }, { k: 'Bikes', v: 'Bike room in the basement' }, { k: 'First aid', v: 'Kits in every kitchen' }], photo: 'office--meeting', alt: 'A small team meeting around a table with a screen', cta: { label: 'Email the office team', href: 'mailto:office@brightwater.com' } } },
        { block: 'j-tiles', c: { kicker: 'Spaces', title: 'Spaces you can *book*', intro: 'Book rooms in the calendar. Desks are first come, first served.', items: [{ icon: 'people', label: 'Room Oak', text: 'Up to 12 people' }, { icon: 'people', label: 'Room Maple', text: 'Up to 6 people' }, { icon: 'chat', label: 'Phone booths', text: 'Four on floor 2' }, { icon: 'laptop', label: 'Quiet zone', text: 'Floor 3, no calls' }, { icon: 'heart', label: 'Wellbeing room', text: 'Ask reception' }, { icon: 'building', label: 'Main hall', text: 'All-hands and events' }] } },
        { block: 'j-tabs', c: { kicker: 'How to', title: 'Common *questions*', groups: [
          { icon: 'key', title: 'Access', items: [{ q: 'I lost my badge', a: 'Tell reception right away so they can block it. A new badge is ready the same day.' }, { q: 'Can I bring a guest?', a: 'Yes. Add them to the visitor list the day before so reception can print a badge.' }] },
          { icon: 'heart', title: 'Kitchen', items: [{ q: 'Who cleans the kitchen?', a: 'Cleaners come every evening. During the day, please load the dishwasher and wipe what you used.' }, { q: 'Is there food?', a: 'Fruit, tea and coffee are free. Lunch is on you, except Friday breakfast.' }] },
          { icon: 'shield', title: 'Safety', items: [{ q: 'What do I do if the fire alarm rings?', a: 'Leave by the nearest stairs and meet at the park across the street. Never use the elevator.' }] },
        ] } },
        { block: 'j-people', c: { kicker: 'Contacts', title: 'Who to *call*', items: [
          { name: 'Leo Fischer', role: 'Office Manager', text: 'Desks, keys, rooms and events.', email: 'leo@brightwater.com' },
          { name: 'Reception', role: 'Floor 1', text: 'Visitors, badges and deliveries.', email: 'office@brightwater.com' },
          { name: 'Building security', role: 'Day and night', text: 'Phone 555 0109 for emergencies after hours.' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'A shared *home* for the team.', paras: ['The office team keeps the building working, organizes events and makes small things better every week. If something is broken, uncomfortable or could be nicer, tell us.'] } },
        foot('Brightwater Office Guide', 'Office information for Brightwater staff.', L, [mail('office@brightwater.com'), 'Security: 555 0109']),
      ] });
  }

  // ── Remote work hub ──
  {
    const L = [{ id: 'benefits', label: 'Support' }, { id: 'checklist', label: 'Home setup' }, { id: 'policies', label: 'How we work' }, { id: 'about', label: 'About' }];
    T.push({ id: 'remote-work', name: 'Remote Work Hub', category: INT, niche: 'Remote work hub', style: 'craft', width: 'wide',
      description: 'An internal page for remote and hybrid staff: hero with core hours, what the company provides, a home setup checklist that saves progress, how remote work runs in tabs, and team rituals.', tags: ['remote work', 'hybrid work', 'work from home', 'distributed team', 'wfh', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Internal remote work hub. Practical and warm. Help people stay connected and set up well.',
      sections: [
        nav('Brightwater Remote Work Hub', L, 'Order equipment', 'mailto:it@brightwater.com?subject=Home equipment'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'People', 'Remote work'], kicker: 'Remote work hub', title: 'Work from *anywhere*, stay close.', lead: 'How remote and hybrid work runs at Brightwater: what we provide, how we stay in touch and how to set up a good home desk.', cta: { label: 'Set up your home desk', href: '#checklist' }, cta2: { label: 'See what we provide', href: '#benefits' }, meta: [{ k: 'Core hours', v: '10:00 to 3:00' }, { k: 'Office days', v: 'Agreed with your team' }], photo: 'remote--desk', alt: 'A tidy home desk with a laptop, lamp and plants' } },
        { block: 'j-benefits', c: { kicker: 'Support', title: 'What we *provide*', items: [
          { icon: 'laptop', title: 'Home equipment', text: 'A screen, keyboard, mouse and a good chair. Order through IT and keep them as long as you work here.' },
          { icon: 'wallet', title: 'Monthly allowance', text: 'A small monthly amount for internet and electricity. Add your amount here.' },
          { icon: 'building', title: 'Coworking days', text: 'Work from a coworking space near you a few days a month, paid by the company.' },
        ] } },
        { block: 'j-checklist', c: { kicker: 'Home setup', title: 'A good home *desk*', intro: 'Tick off what you have. Saved on this device.', key: 'remote', groups: [
          { icon: 'laptop', title: 'Desk', items: ['Screen at eye height', 'Separate keyboard and mouse', 'Chair that supports your back'] },
          { icon: 'support', title: 'Calls', items: ['Headset with a microphone', 'Light in front of you, not behind', 'A quiet spot for calls'] },
          { icon: 'shield', title: 'Security', items: ['Laptop locks when you walk away', 'Home Wi-Fi has a strong password', 'Work files only in the company drive'] },
        ] } },
        { block: 'j-tabs', c: { kicker: 'How we work', title: 'Remote, the Brightwater *way*', groups: [
          { icon: 'clock', title: 'Hours', items: [{ q: 'Do I have to be online all day?', a: 'Be reachable during core hours, 10:00 to 3:00. Outside that, plan your day the way that works for you and your team.' }, { q: 'What about time zones?', a: 'Meetings happen in the overlap. Everything else can be written down and answered later.' }] },
          { icon: 'chat', title: 'Talking', items: [{ q: 'Chat, email or a call?', a: 'Chat for quick things, email for outside people and decisions, a call when a thread passes five messages.' }, { q: 'Should my camera be on?', a: 'For team meetings, yes if you can. For big presentations, it is up to you.' }] },
          { icon: 'people', title: 'Staying close', items: [{ q: 'How do we stay in touch?', a: 'Weekly team calls, a monthly in-person day and random coffee pairs every two weeks.' }] },
        ] } },
        { block: 'j-events', c: { kicker: 'Rituals', title: 'Regular *meetups*', items: [
          { day: 'Mon', month: 'Weekly', title: 'Team kick-off call', time: '10:00, 20 minutes', place: 'Video call' },
          { day: 'Fri', month: 'Weekly', title: 'Show and tell', time: '3:00, 30 minutes', place: 'Video call' },
          { day: '1st', month: 'Monthly', title: 'Office day and lunch', time: 'All day', place: '48 Market Street' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'Trust over *tracking*.', paras: ['We judge work by what gets done, not by when you are online. Remote work works when we write things down, answer when we said we would, and meet in person now and then.'] } },
        foot('Brightwater Remote Work Hub', 'For remote and hybrid Brightwater staff.', L, [mail('people@brightwater.com'), mail('it@brightwater.com')]),
      ] });
  }

  // ── School staff intranet ──
  {
    const L = [{ id: 'news', label: 'Notices' }, { id: 'schedule', label: 'Bell times' }, { id: 'events', label: 'Calendar' }, { id: 'documents', label: 'Forms' }];
    T.push({ id: 'school-staff', name: 'School Staff Intranet', category: INT, niche: 'School staff intranet', style: 'colorblock', width: 'wide',
      description: 'A staff intranet for a school: greeting with quick links that filter as you type, staff notices, bell times in tabs, the school calendar, forms to download and the office team.', tags: ['school intranet', 'staff portal', 'teachers', 'school', 'staff room', 'education', 'intranet', 'internal'], goals: ['internal'],
      prompt: 'Staff intranet for a school. Quick links first, then this week\u2019s notices and dates. Friendly and clear.',
      sections: [
        nav('Maple Grove School Staff Intranet', L, 'Report an absence', 'mailto:office@maplegroveschool.com?subject=Staff absence', [{ icon: 'phone', label: 'School office 555 0124', href: 'tel:5550124' }]),
        { block: 'j-hello', c: { greet: 'Good morning', who: 'staff', title: 'Your *staff room*, online.', lead: 'Links you use every day. Type to filter them.', search: 'Find a link, for example "attendance"', links: [
          { icon: 'check', label: 'Take attendance', note: 'Before 9:15', href: '#' },
          { icon: 'book', label: 'Gradebook', note: 'Marks and reports', href: '#' },
          { icon: 'calendar', label: 'Book a room', note: 'Library, gym, lab', href: '#' },
          { icon: 'laptop', label: 'Book laptops', note: 'Laptop carts', href: '#' },
          { icon: 'doc', label: 'Lesson plans', note: 'Shared drive', href: '#' },
          { icon: 'mail', label: 'Parent letters', note: 'Templates', href: '#documents' },
          { icon: 'support', label: 'IT help', note: 'Ticket form', href: '#' },
          { icon: 'shield', label: 'Safeguarding', note: 'How to report', href: '#documents' },
        ], empty: 'No link with that name. Ask the school office.' } },
        { block: 'j-news', c: { kicker: 'Notices', title: 'This *week*', items: [
          { tag: 'Important', date: 'Monday', title: 'Report cards due Friday', text: 'Please finish comments in the gradebook by Friday at 4:00 so the office can print them over the weekend.' },
          { tag: 'Staff', date: 'Monday', title: 'Staff meeting moves to the library', text: 'Wednesday at 3:30, because the hall is set up for the concert.' },
          { tag: 'Building', date: 'Tuesday', title: 'Gym closed Thursday morning', text: 'The floor is being cleaned. PE moves outside or to the hall.' },
        ] } },
        { block: 'j-schedule', c: { kicker: 'Bell times', title: 'The school *day*', days: [
          { label: 'Regular day', date: 'Mon to Thu', items: [{ time: '8:30', title: 'Doors open' }, { time: '8:50', title: 'Homeroom' }, { time: '9:00', title: 'Period 1' }, { time: '10:30', title: 'Recess' }, { time: '12:00', title: 'Lunch' }, { time: '3:15', title: 'Dismissal' }] },
          { label: 'Friday', date: 'Early finish', items: [{ time: '8:50', title: 'Homeroom' }, { time: '9:00', title: 'Period 1' }, { time: '12:30', title: 'Lunch' }, { time: '1:45', title: 'Dismissal' }, { time: '2:00', title: 'Staff planning time' }] },
          { label: 'Assembly day', date: 'Once a month', items: [{ time: '8:50', title: 'Assembly in the hall' }, { time: '9:30', title: 'Period 1' }, { time: '3:15', title: 'Dismissal' }] },
        ] } },
        { block: 'j-events', c: { kicker: 'Calendar', title: 'Coming *up*', items: [
          { day: '18', month: 'Dec', title: 'Winter concert', time: '6:00 pm', place: 'School hall' },
          { day: '19', month: 'Dec', title: 'Last day before break', time: 'Dismissal 12:30', place: 'Whole school' },
          { day: '6', month: 'Jan', title: 'Staff training day', time: '9:00 to 3:00', place: 'Library' },
          { day: '7', month: 'Jan', title: 'Students return', time: '8:50', place: 'Whole school' },
        ] } },
        { block: 'j-docs', c: { kicker: 'Forms', title: 'Forms and *documents*', action: 'Open', items: [
          { type: 'FORM', name: 'Staff absence form', date: 'Online form', href: '#' },
          { type: 'DOC', name: 'Field trip permission letter', date: 'Template', href: '#' },
          { type: 'PDF', name: 'Safeguarding policy', date: 'This school year', href: '#' },
          { type: 'PDF', name: 'Staff handbook', date: 'This school year', href: '#' },
        ] } },
        { block: 'j-split', c: { id: 'about', photo: 'school--teacher', alt: 'A teacher talking to a class at a whiteboard', kicker: 'About', title: 'Questions? The *office* can help.', paras: ['The school office handles absences, supplies, room bookings and letters home. Drop by before 8:45 or send an email.'], points: ['Office: 555 0124', 'office@maplegroveschool.com', 'Open from 7:45 to 4:30'] } },
        { block: 'j-cta', c: { id: 'help', title: 'Away *tomorrow*?', lead: 'Report it before 7:00 so we can arrange cover for your classes.', cta: { label: 'Report an absence', href: 'mailto:office@maplegroveschool.com?subject=Staff absence' }, cta2: { label: 'Call 555 0124', href: 'tel:5550124' } } },
        foot('Maple Grove School Staff Intranet', 'For Maple Grove School staff only.', L, [mail('office@maplegroveschool.com'), '555 0124'], 'Maple Grove School, staff only'),
      ] });
  }

  // ── Client portal ──
  {
    const L = [{ id: 'status', label: 'Status' }, { id: 'milestones', label: 'Timeline' }, { id: 'documents', label: 'Files' }, { id: 'team', label: 'Your team' }, { id: 'contact', label: 'Request a change' }];
    T.push({ id: 'client-portal', name: 'Client Project Portal', category: INT, niche: 'Client portal', style: 'luxeserif', width: 'wide',
      description: 'A client portal page for an agency or consultancy: project hero with key dates, a status table, the project timeline, files and invoices to download, the client\u2019s team and a change request form.', tags: ['client portal', 'client area', 'project portal', 'agency', 'consulting', 'customer portal', 'intranet', 'deliverables'], goals: ['internal'],
      prompt: 'A private page for one client. Reassuring and organized: status, next steps, files, who to contact.',
      sections: [
        nav('Northside Studio Client Portal', L, 'Request a change', '#contact'),
        { block: 'j-hero-int', c: { crumbs: ['Client portal', 'Maple Dental', 'New website'], kicker: 'Client portal', title: 'Your new *website*: where things stand.', lead: 'Welcome, Maple Dental. This page shows the project status, the next steps and every file we share with you. We update it every Friday.', cta: { label: 'See project status', href: '#status' }, cta2: { label: 'Open files', href: '#documents' }, meta: [{ k: 'Project', v: 'New website' }, { k: 'Your contact', v: 'Nora Bell' }, { k: 'Launch', v: 'March 3' }], photo: 'client--meeting', alt: 'A team shaking hands with clients at a meeting table' } },
        { block: 'j-status', c: { kicker: 'Status', title: 'This *week*', overall: { label: 'Overall', state: 'On track', text: 'Design is approved and the pages are being built. We need your team photos by January 10.', updated: 'Updated Friday, December 12' }, items: [
          { name: 'Design', owner: 'Northside Studio', due: 'December 5', state: 'Done' },
          { name: 'Team photos', owner: 'Maple Dental', due: 'January 10', state: 'Open' },
          { name: 'Build', owner: 'Northside Studio', due: 'February 13', state: 'On track' },
          { name: 'Your review', owner: 'Maple Dental', due: 'February 24', state: 'Not started' },
        ] } },
        { block: 'j-milestones', c: { kicker: 'Timeline', title: 'The *plan*', items: [
          { date: 'November 14', name: 'Kick-off meeting', state: 'Done' },
          { date: 'December 5', name: 'Design approved', state: 'Done' },
          { date: 'January 10', name: 'Photos and text from you', state: 'Open' },
          { date: 'February 24', name: 'Review the finished site', state: 'Not started' },
          { date: 'March 3', name: 'Launch', state: 'Not started' },
        ] } },
        { block: 'j-docs', c: { kicker: 'Files', title: 'Files and *invoices*', action: 'Open', items: [
          { type: 'PDF', name: 'Project proposal', date: 'November 7', href: '#' },
          { type: 'LINK', name: 'Approved designs', date: 'December 5', href: '#' },
          { type: 'SHEET', name: 'Page text tracker', date: 'Updated weekly', href: '#' },
          { type: 'PDF', name: 'Invoice 1 of 2 (paid)', date: 'November 14', href: '#' },
        ] } },
        { block: 'j-people', c: { kicker: 'Your team', title: 'Who is working on your *project*', items: [
          { name: 'Nora Bell', role: 'Project lead, your main contact', email: 'nora@northsidestudio.com' },
          { name: 'Ivy Chen', role: 'Designer', email: 'ivy@northsidestudio.com' },
          { name: 'Ben Carter', role: 'Developer', email: 'ben@northsidestudio.com' },
        ] } },
        { block: 'j-about', c: { kicker: 'How we work', title: 'No *surprises*, ever.', paras: ['Every Friday we update this page and send you a short email. If something changes the timeline or the price, we tell you before we do it.', 'Changes are welcome. Send them through the form below so nothing gets lost in a long email thread.'] } },
        { block: 'j-quote', c: { kicker: 'Request a change', title: 'Want something *different*?', lead: 'Describe the change. We reply within two working days with what it means for the timeline and the cost.', info: [{ icon: 'mail', k: 'Project lead', v: 'nora@northsidestudio.com', href: 'mailto:nora@northsidestudio.com' }, { icon: 'phone', k: 'Phone', v: '555 0146', href: 'tel:5550146' }], email: 'nora@northsidestudio.com', subject: 'Change request', formTitle: 'Request a change', companyLabel: 'Company', topics: ['Design', 'Text', 'Photos', 'A new page', 'Something else'], topicLabel: 'What should change?', placeholder: 'Which page, what to change, and why', button: 'Send request' } },
        { block: 'j-footer', c: { brand: 'Northside Studio Client Portal', text: 'A private project page for Maple Dental. Please do not share the link.', links: L, cols: [{ title: 'Contact', lines: [mail('nora@northsidestudio.com'), '555 0146'] }], small: '© Northside Studio' } },
      ] });
  }

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_TEMPLATES10 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
