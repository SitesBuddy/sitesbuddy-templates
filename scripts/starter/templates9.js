/* SitesBuddy example pages, batch 9 (Robert 2026-12-18): companies and intranets.
   Built on the corporate section family (blocks-corp.js): firm pages (Services),
   a B2B software page (Selling and events) and internal company pages (Intranets).
   Neutral places, 555 phone numbers, .com emails, dollar prices, no invented
   clients, reviews, awards or numbers. Figures that a company must fill in say so.
   FAQs for the firm and software pages live in faqs.js. US English. */
(function (root) {
  'use strict';
  const T = [];
  const nav = (brand, links, cta, href, util) => ({ block: 'j-nav', c: { brand, links, cta: { label: cta, href: href || '#contact' }, ...(util ? { util } : {}) } });
  const faq = (title, kicker) => ({ block: 'j-faq', c: { id: 'faq', kicker: kicker || 'Questions', title, items: [] } });
  const foot = (c) => ({ block: 'j-footer', c });
  const mail = (a) => ({ label: a, href: 'mailto:' + a });

  /* ════════ Firms (Services) ════════ */

  // ── Accounting ──
  {
    const L = [{ id: 'services', label: 'Services' }, { id: 'plans', label: 'Pricing' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'accounting-firm', name: 'Ledgerline Accounting Firm', category: 'Services', niche: 'Accounting firm', style: 'trust', width: 'wide',
      description: 'An accounting firm page: hero with a checklist card, numbered services, a plan comparison table, how onboarding works, the team, FAQ and a request form that opens an email.', tags: ['accounting', 'accountant', 'bookkeeping', 'tax', 'cpa', 'payroll', 'firm', 'finance'], goals: ['calls'],
      prompt: 'Primary outcome: book a first call. Calm, precise, trustworthy. Plans and what is included must stay clear.',
      sections: [
        nav('Ledgerline Accounting Firm', L, 'Book a call', '#contact', [{ icon: 'phone', label: '555 0142', href: 'tel:5550142' }, { icon: 'clock', label: 'Mon to Fri, 8:30 to 5:30' }]),
        { block: 'j-hero', c: { kicker: 'Accounting for small businesses', title: 'Your books, taxes and payroll, *handled*.', lead: 'We keep your books up to date every month, file your taxes on time and answer your questions in plain English. You get one accountant who knows your business.', cta: { label: 'Book a free call', href: '#contact' }, cta2: { label: 'See pricing', href: '#plans' }, photo: 'acct--team', alt: 'Accountants talking over papers at a table', card: { title: 'Every month we', items: ['Reconcile your bank and card accounts', 'Send a short profit and loss report', 'Track sales tax and deadlines', 'Answer your questions within a day'] }, trust: ['Fixed monthly price', 'One named accountant', 'Cloud bookkeeping tools'] } },
        { block: 'j-areas', c: { kicker: 'Services', title: 'What we *take care* of', intro: 'Pick one service or let us run the whole finance side for you.', items: [
          { icon: 'book', title: 'Bookkeeping', text: 'Every transaction recorded and reconciled each month, so your numbers are always ready.', points: ['Bank and card reconciliation', 'Receipts and invoices matched', 'Monthly close'] },
          { icon: 'calc', title: 'Tax returns and planning', text: 'Business and personal returns prepared and filed, with planning during the year so there are no surprises.', points: ['Business and owner returns', 'Quarterly estimates', 'Year-end planning'] },
          { icon: 'wallet', title: 'Payroll', text: 'Staff paid on time, payslips sent and payroll taxes filed for you.', points: ['Weekly or monthly runs', 'Payroll tax filings', 'Year-end forms'] },
          { icon: 'chart', title: 'Advisory', text: 'Budgets, cash flow forecasts and a quarterly review to plan the next steps for your business.', points: ['Cash flow forecast', 'Quarterly review call', 'Pricing and hiring questions'] },
        ] } },
        { block: 'j-plans', c: { kicker: 'Pricing', title: 'Simple monthly *plans*', intro: 'A fixed price each month. No hourly surprises.', plans: [
          { name: 'Starter', price: '$290', per: '/month', for: 'Freelancers and new businesses', cta: { label: 'Start with Starter', href: '#contact' } },
          { name: 'Growing', price: '$540', per: '/month', for: 'Small teams with payroll', featured: 'Most chosen', cta: { label: 'Choose Growing', href: '#contact' } },
          { name: 'Full finance', price: '$980', per: '/month', for: 'Businesses that want a finance team', cta: { label: 'Talk to us', href: '#contact' } },
        ], rows: [
          { label: 'Monthly bookkeeping', vals: [true, true, true] },
          { label: 'Business tax return', vals: [true, true, true] },
          { label: 'Payroll', vals: [false, 'Up to 10 people', 'Up to 30 people'] },
          { label: 'Quarterly review call', vals: [false, true, true] },
          { label: 'Cash flow forecast', vals: [false, false, true] },
          { label: 'Reply time', vals: ['2 business days', '1 business day', 'Same day'] },
        ], note: 'Catch-up bookkeeping for past months is quoted separately after a first look.' } },
        { block: 'j-process', c: { kicker: 'Getting started', title: 'How we *start* working together', items: [
          { label: 'Week 1', name: 'Free call', text: 'A 30-minute call about your business, your tools and what you need.' },
          { label: 'Week 1', name: 'Fixed quote', text: 'You get a written monthly price and a list of what is included.' },
          { label: 'Week 2', name: 'Set up', text: 'We connect your bank feeds and tidy up the books you already have.' },
          { label: 'Monthly', name: 'Reports and answers', text: 'Your report arrives each month, and your accountant is one email away.' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'A small firm that *answers* the phone.', paras: ['Ledgerline is a team of accountants and bookkeepers who work with owner-run businesses: shops, studios, trades and agencies.', 'Every client has one named accountant who knows their numbers. You will never be passed around a call center or wait weeks for an answer.'], photo: 'acct--desk', alt: 'A desk with a laptop, calculator and paperwork', caption: 'Our office at 48 Market Street', values: [{ title: 'Plain English', text: 'We explain what the numbers mean, not just what they are.' }, { title: 'On time', text: 'Deadlines go in our calendar, not yours.' }, { title: 'Fixed prices', text: 'You know the cost before we start.' }] } },
        faq('Questions about working with an accountant'),
        { block: 'j-quote', c: { kicker: 'Contact', title: 'Book a *free* first call.', lead: 'Tell us a little about your business and we will reply within one business day.', info: [{ icon: 'phone', k: 'Phone', v: '555 0142', href: 'tel:5550142' }, { icon: 'mail', k: 'Email', v: 'hello@ledgerline.com', href: 'mailto:hello@ledgerline.com' }, { icon: 'pin', k: 'Office', v: '48 Market Street, Suite 3' }], email: 'hello@ledgerline.com', subject: 'Free call request', formTitle: 'Request a free call', topics: ['Bookkeeping', 'Taxes', 'Payroll', 'Advisory', 'Not sure yet'], button: 'Send request' } },
        foot({ brand: 'Ledgerline Accounting Firm', text: 'Bookkeeping, taxes and payroll for small businesses.', links: L, cols: [{ title: 'Contact', lines: ['48 Market Street, Suite 3', '555 0142', mail('hello@ledgerline.com')] }, { title: 'Hours', lines: ['Mon to Fri, 8:30 to 5:30', 'Closed on public holidays'] }], small: '© Ledgerline Accounting', legal: ['Privacy', 'Terms of service'] }),
      ] });
  }

  // ── Law office ──
  {
    const L = [{ id: 'services', label: 'Practice areas' }, { id: 'why', label: 'How we work' }, { id: 'team', label: 'Lawyers' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'business-law-firm', name: 'Harbor & Vale Business Law Firm', category: 'Services', niche: 'Law firm', style: 'luxeserif', width: 'wide',
      description: 'A business law firm page: a photo band hero with key facts, practice areas with what each covers, how fees work, lawyer profiles, FAQ and a consultation request form.', tags: ['law', 'lawyer', 'attorney', 'legal', 'law firm', 'contracts', 'business law', 'counsel'], goals: ['calls'],
      prompt: 'Primary outcome: request a consultation. Serious, clear, no legal jargon in headings. Never promise outcomes.',
      sections: [
        nav('Harbor & Vale Business Law Firm', L, 'Request a consultation', '#contact'),
        { block: 'j-hero-band', c: { photo: 'law--office', alt: 'Tall wooden bookshelves with a library ladder', kicker: 'Business law', title: 'Clear legal advice for *growing* companies.', lead: 'Contracts, company set-up, employment and disputes. We explain your options in plain words and tell you what it will cost before we start.', cta: { label: 'Request a consultation', href: '#contact' }, cta2: { label: 'Practice areas', href: '#services' }, facts: [{ icon: 'clock', k: 'First reply', v: 'Within one business day' }, { icon: 'doc', k: 'Fees', v: 'Fixed or capped where possible' }, { icon: 'pin', k: 'Office', v: '12 Harbor Square' }] } },
        { block: 'j-areas', c: { kicker: 'Practice areas', title: 'Where we can *help*', items: [
          { icon: 'doc', title: 'Contracts', text: 'Drafting and reviewing the agreements your business runs on.', points: ['Client and supplier contracts', 'Terms and conditions', 'NDAs and licenses'] },
          { icon: 'building', title: 'Company law', text: 'Setting up, changing and selling companies.', points: ['Formation and shareholder agreements', 'Investment rounds', 'Buying or selling a business'] },
          { icon: 'people', title: 'Employment', text: 'Hiring, policies and difficult conversations, done right.', points: ['Employment contracts', 'Handbooks and policies', 'Terminations and settlements'] },
          { icon: 'scale', title: 'Disputes', text: 'Resolving disagreements early, and representing you when they go further.', points: ['Debt recovery', 'Contract disputes', 'Mediation and court'] },
        ] } },
        { block: 'j-split', c: { id: 'why', photo: 'law--desk', alt: 'A lawyer reading documents at a desk', kicker: 'How we work', title: 'You always know the *next step* and the cost.', paras: ['Every matter starts with a short consultation. Afterwards you get a written summary of your options and a fee estimate.'], points: [{ title: 'Fixed fees', text: 'for contracts, company set-up and most routine work.' }, { title: 'Capped fees', text: 'for disputes, agreed with you at each stage.' }, { title: 'One lawyer', text: 'leads your matter from start to finish.' }], cta: { label: 'Ask about fees', href: '#contact' } } },
        { block: 'j-people', c: { kicker: 'Lawyers', title: 'The people you will *work* with', items: [
          { name: 'Claire Harbor', role: 'Partner · Company law', text: 'Advises founders and owners on set-up, investment and sales.', email: 'claire@harborvale.com' },
          { name: 'Daniel Vale', role: 'Partner · Disputes', text: 'Handles contract disputes, debt recovery and mediation.', email: 'daniel@harborvale.com' },
          { name: 'Priya Shah', role: 'Associate · Employment', text: 'Writes contracts and policies and guides clients through hard conversations.', email: 'priya@harborvale.com' },
          { name: 'Owen Clarke', role: 'Associate · Contracts', text: 'Drafts and reviews client, supplier and licensing agreements.', email: 'owen@harborvale.com' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'A business law firm, *not* a law factory.', paras: ['Harbor & Vale works only with businesses: founders, owner-run companies and their teams. Keeping our focus narrow means we know the questions you will ask before you ask them.', 'We keep our team small on purpose, so the lawyer you meet is the lawyer who does the work.'], values: [{ title: 'Plain words', text: 'Advice you can act on, without the jargon.' }, { title: 'Upfront costs', text: 'A fee estimate before any work starts.' }, { title: 'Honest odds', text: 'We tell you when a fight is not worth it.' }] } },
        faq('Before your first consultation'),
        { block: 'j-quote', c: { kicker: 'Contact', title: 'Request a *consultation*.', lead: 'Describe your matter in a few lines. A lawyer will reply within one business day to arrange a call.', info: [{ icon: 'phone', k: 'Phone', v: '555 0119', href: 'tel:5550119' }, { icon: 'mail', k: 'Email', v: 'office@harborvale.com', href: 'mailto:office@harborvale.com' }, { icon: 'pin', k: 'Office', v: '12 Harbor Square, 4th floor' }], email: 'office@harborvale.com', subject: 'Consultation request', formTitle: 'Tell us about your matter', topics: ['Contracts', 'Company law', 'Employment', 'A dispute', 'Something else'], topicLabel: 'Area', placeholder: 'Please do not send confidential documents yet', button: 'Send request', note: 'This opens your email app. Sending it does not make us your lawyers yet.' } },
        foot({ brand: 'Harbor & Vale Business Law Firm', text: 'Business law for founders and owner-run companies.', links: L, cols: [{ title: 'Office', lines: ['12 Harbor Square, 4th floor', '555 0119', mail('office@harborvale.com')] }], small: '© Harbor & Vale. This page is general information, not legal advice.', legal: ['Privacy', 'Complaints'] }),
      ] });
  }

  // ── IT services ──
  {
    const L = [{ id: 'services', label: 'Services' }, { id: 'plans', label: 'Plans' }, { id: 'process', label: 'Switching' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'managed-it', name: 'Northbeam Managed IT Services', category: 'Services', niche: 'IT services company', style: 'product', width: 'wide',
      description: 'A managed IT services page: a hero with a support checklist, services, per-user plans in a comparison table, how switching works, about the team, FAQ and a quote form.', tags: ['it services', 'managed it', 'it support', 'msp', 'cybersecurity', 'help desk', 'cloud', 'tech support'], goals: ['quotes'],
      prompt: 'Primary outcome: request a quote. Practical, reassuring, no scare tactics about hackers.',
      sections: [
        nav('Northbeam Managed IT Services', L, 'Get a quote', '#contact', [{ icon: 'support', label: 'Clients: help desk 555 0160', href: 'tel:5550160' }]),
        { block: 'j-hero', c: { kicker: 'IT support for offices of 5 to 150', title: 'IT that just *works*, so your team can too.', lead: 'We look after your laptops, accounts, Wi-Fi, backups and security for a fixed price per person. When something breaks, you call one number and a real person picks up.', cta: { label: 'Get a quote', href: '#contact' }, cta2: { label: 'See plans', href: '#plans' }, photo: 'it--servers', alt: 'A technician working on a server rack', card: { title: 'Included in every plan', items: ['Help desk by phone, email and chat', 'Updates and antivirus on every device', 'Daily backups you can restore', 'New starter and leaver setup'] } } },
        { block: 'j-areas', c: { kicker: 'Services', title: 'Everything *behind* the screen', items: [
          { icon: 'support', title: 'Help desk', text: 'Friendly support for password resets, printers, email and everything in between.' },
          { icon: 'lock', title: 'Security', text: 'Multi-factor sign-in, device protection and staff training that people actually finish.' },
          { icon: 'cloud', title: 'Cloud and email', text: 'Moving to and managing Google Workspace or Microsoft 365, with files that are easy to find.' },
          { icon: 'server', title: 'Networks and backups', text: 'Office Wi-Fi, firewalls and backups that are tested, not just switched on.' },
        ] } },
        { block: 'j-plans', c: { kicker: 'Plans', title: 'Per person, per *month*', intro: 'Prices per user. Devices and accounts for that person are included.', plans: [
          { name: 'Essentials', price: '$45', per: '/user', for: 'Small offices with cloud tools', cta: { label: 'Quote Essentials', href: '#contact' } },
          { name: 'Business', price: '$85', per: '/user', for: 'Teams that need security covered', featured: 'Most chosen', cta: { label: 'Quote Business', href: '#contact' } },
          { name: 'Complete', price: '$130', per: '/user', for: 'Offices with servers and on-site needs', cta: { label: 'Quote Complete', href: '#contact' } },
        ], rows: [
          { label: 'Help desk', vals: ['Business hours', 'Business hours', '24/7'] },
          { label: 'Device updates and antivirus', vals: [true, true, true] },
          { label: 'Daily cloud backup', vals: [true, true, true] },
          { label: 'Security training and phishing tests', vals: [false, true, true] },
          { label: 'On-site visits', vals: [false, 'Monthly', 'Weekly'] },
          { label: 'Server and network care', vals: [false, false, true] },
        ], note: 'Hardware is not included. We can buy and set it up for you at cost.' } },
        { block: 'j-process', c: { kicker: 'Switching', title: 'Switching to us takes about *a month*', items: [
          { label: 'Week 1', name: 'IT check', text: 'We look at your devices, accounts and backups and send you a short report.' },
          { label: 'Week 2', name: 'Handover', text: 'We collect passwords and notes from your old provider, politely.' },
          { label: 'Week 3', name: 'Set up', text: 'Monitoring, backups and security installed on every device.' },
          { label: 'Week 4', name: 'Meet the team', text: 'A short session so your staff know how to ask for help.' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'Engineers who *explain* things.', paras: ['Northbeam is a team of support engineers who like fixing problems for good, not just for today. We work with offices, clinics, studios and nonprofits.', 'You get a named account manager, a monthly report in plain English and a help desk that remembers your name.'], photo: 'it--help', alt: 'A support engineer helping a colleague at a laptop', values: [{ title: 'Real people', text: 'No phone menus, no chatbots.' }, { title: 'No lock-in', text: 'Monthly terms and full documentation.' }, { title: 'Tested backups', text: 'We restore a file every month to prove it works.' }] } },
        faq('Questions before you switch'),
        { block: 'j-quote', c: { kicker: 'Quote', title: 'Get a quote in *two days*.', lead: 'Tell us how many people and devices you have. We reply with a fixed monthly price.', info: [{ icon: 'phone', k: 'Sales', v: '555 0161', href: 'tel:5550161' }, { icon: 'mail', k: 'Email', v: 'hello@northbeamit.com', href: 'mailto:hello@northbeamit.com' }, { icon: 'support', k: 'Existing clients', v: 'Help desk 555 0160', href: 'tel:5550160' }], email: 'hello@northbeamit.com', subject: 'IT quote request', formTitle: 'Request a quote', topics: ['1 to 10 people', '11 to 50 people', '51 to 150 people'], topicLabel: 'Team size', placeholder: 'What tools do you use, and what is bothering you most?', button: 'Request quote' } },
        foot({ brand: 'Northbeam Managed IT Services', text: 'Managed IT and help desk for small and mid-size offices.', links: L, cols: [{ title: 'Contact', lines: ['200 Station Road', '555 0161', mail('hello@northbeamit.com')] }, { title: 'Help desk', lines: ['555 0160', mail('help@northbeamit.com')] }], small: '© Northbeam IT', legal: ['Privacy', 'Service terms'] }),
      ] });
  }

  // ── Logistics ──
  {
    const L = [{ id: 'services', label: 'Services' }, { id: 'network', label: 'Coverage' }, { id: 'process', label: 'How it works' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'freight-logistics', name: 'Crossway Freight and Logistics', category: 'Services', niche: 'Logistics company', style: 'bigtype', width: 'full',
      description: 'A freight and logistics page: a full photo band hero with service facts, freight services, a drawn coverage map with regions, how shipping works, warehouse split, FAQ and a freight quote form.', tags: ['logistics', 'freight', 'shipping', 'trucking', 'warehouse', 'transport', 'delivery', 'supply chain'], goals: ['quotes'],
      prompt: 'Primary outcome: request a freight quote. Strong, direct, operational. Quote button always close.',
      sections: [
        nav('Crossway Freight and Logistics', L, 'Get a freight quote', '#contact'),
        { block: 'j-hero-band', c: { photo: 'freight--trucks', alt: 'Trucks lined up at a loading dock', kicker: 'Road, sea and warehouse', title: 'Freight that arrives *when you planned*.', lead: 'Full and part loads, container freight and storage for manufacturers, wholesalers and online shops. One contact person from pickup to delivery.', cta: { label: 'Get a freight quote', href: '#contact' }, cta2: { label: 'Our services', href: '#services' }, facts: [{ icon: 'truck', k: 'Road freight', v: 'Full and part loads' }, { icon: 'globe', k: 'Sea freight', v: 'Containers and groupage' }, { icon: 'box', k: 'Warehousing', v: 'Storage and pick and pack' }] } },
        { block: 'j-areas', c: { kicker: 'Services', title: 'Ways to *move* your goods', items: [
          { icon: 'truck', title: 'Road freight', text: 'Full truck loads and shared part loads on fixed weekly routes.', points: ['Pallets and full loads', 'Tail-lift delivery', 'Temperature-controlled trucks'] },
          { icon: 'globe', title: 'Sea freight', text: 'Container bookings, customs paperwork and delivery from the port to your door.', points: ['Full and shared containers', 'Customs clearance', 'Port to door'] },
          { icon: 'box', title: 'Warehousing', text: 'Short and long-term storage with pick, pack and dispatch for online orders.', points: ['Pallet storage', 'Order picking', 'Returns handling'] },
        ] } },
        { block: 'j-routes', c: { kicker: 'Coverage', title: 'Where we *drive* and ship', intro: 'Weekly road routes from our hub, and sea freight through the main ports.', regions: [
          { icon: 'pin', name: 'Regional', text: 'Next-day pallet delivery within the region, five days a week.' },
          { icon: 'truck', name: 'National', text: 'Fixed routes to the main cities two to three times a week.' },
          { icon: 'globe', name: 'International', text: 'Road freight across Europe and sea freight worldwide through partners.' },
        ] } },
        { block: 'j-process', c: { kicker: 'How it works', title: 'From booking to *delivered*', items: [
          { name: 'Quote', text: 'Send weight, size and addresses. You get a price the same day.' },
          { name: 'Book', text: 'Confirm the pickup time and we send the labels and paperwork.' },
          { name: 'Track', text: 'Your contact person sends updates at pickup, on the way and on delivery.' },
          { name: 'Proof', text: 'A signed delivery note arrives by email, with photos if you need them.' },
        ] } },
        { block: 'j-split', c: { id: 'warehouse', photo: 'freight--warehouse', alt: 'Tall shelves full of pallets in a warehouse', flip: true, kicker: 'Warehouse', title: 'Store it with us, *ship* it when it sells.', paras: ['Our warehouse next to the hub keeps your stock dry, counted and insured. Orders that come in by noon leave the same day.'], points: ['Live stock list you can check any time', 'Pick and pack for online shops', 'Returns checked and put back on the shelf'], cta: { label: 'Ask about storage', href: '#contact' } } },
        { block: 'j-about', c: { kicker: 'About', title: 'A family-run *freight* company.', paras: ['Crossway started with one truck and a list of local customers who needed things moved on time. Today we run our own fleet, a warehouse and partner routes overseas, and we still answer the phone ourselves.', 'Every customer gets one contact person who books, tracks and sorts out problems, so you never explain the same thing twice.'], photo: 'freight--port', alt: 'Shipping containers stacked at a port', values: [{ title: 'One contact', text: 'From quote to delivery.' }, { title: 'Clear prices', text: 'Fuel and extras shown on the quote.' }, { title: 'Honest updates', text: 'We call you if a delivery will be late.' }] } },
        faq('Shipping questions'),
        { block: 'j-quote', c: { kicker: 'Quote', title: 'Get a freight *quote* today.', lead: 'Add the pickup and delivery towns, the number of pallets and the weight in the message.', info: [{ icon: 'phone', k: 'Bookings', v: '555 0188', href: 'tel:5550188' }, { icon: 'mail', k: 'Email', v: 'quotes@crosswayfreight.com', href: 'mailto:quotes@crosswayfreight.com' }, { icon: 'pin', k: 'Hub', v: '5 Depot Lane, North Industrial Park' }], email: 'quotes@crosswayfreight.com', subject: 'Freight quote', formTitle: 'Request a freight quote', topics: ['Road freight', 'Sea freight', 'Warehousing', 'Not sure'], topicLabel: 'Service', placeholder: 'From, to, pallets, weight, pickup date', button: 'Request quote' } },
        foot({ brand: 'Crossway Freight and Logistics', text: 'Road freight, sea freight and warehousing.', links: L, cols: [{ title: 'Hub', lines: ['5 Depot Lane', 'North Industrial Park', '555 0188'] }, { title: 'Hours', lines: ['Office: Mon to Fri, 7 to 6', 'Warehouse: Mon to Sat, 6 to 10'] }], small: '© Crossway Freight', legal: ['Privacy', 'Terms of carriage'] }),
      ] });
  }

  // ── Manufacturing ──
  {
    const L = [{ id: 'services', label: 'What we make' }, { id: 'capabilities', label: 'Capabilities' }, { id: 'industries', label: 'Industries' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'metal-manufacturing', name: 'Ironfield Metal Manufacturing', category: 'Services', niche: 'Manufacturing company', style: 'swiss', width: 'wide',
      description: 'A contract manufacturing page: hero with a capabilities card, what the factory makes, a specification list next to a photo, industries served as tiles, quality steps, FAQ and a request-for-quote form.', tags: ['manufacturing', 'factory', 'metal', 'fabrication', 'cnc', 'machining', 'welding', 'industrial', 'b2b'], goals: ['quotes'],
      prompt: 'Primary outcome: request a quote for parts. Precise, technical but readable. Specs listed, not bragged about.',
      sections: [
        nav('Ironfield Metal Manufacturing', L, 'Request a quote', '#contact'),
        { block: 'j-hero', c: { kicker: 'Contract metal manufacturing', title: 'Precision parts, from one-off to *full runs*.', lead: 'We cut, machine, weld and finish steel and aluminum parts for equipment makers and engineers. Send a drawing, get a quote and a lead time you can plan with.', cta: { label: 'Request a quote', href: '#contact' }, cta2: { label: 'See capabilities', href: '#capabilities' }, photo: 'mfg--line', alt: 'A production line inside a metal workshop', card: { title: 'Send us', items: ['A drawing or 3D file', 'Material and finish', 'Quantity and target date'] } } },
        { block: 'j-areas', c: { kicker: 'What we make', title: 'From sheet to *finished* part', items: [
          { icon: 'gear', title: 'CNC machining', text: 'Milled and turned parts in steel, stainless and aluminum.' },
          { icon: 'layout', title: 'Sheet metal', text: 'Laser cutting, bending and punching for brackets, panels and enclosures.' },
          { icon: 'building', title: 'Welding and assembly', text: 'Frames, structures and sub-assemblies, welded and checked to drawing.' },
          { icon: 'shield', title: 'Finishing', text: 'Powder coating, painting and plating through tested partners.' },
        ] } },
        { block: 'j-specs', c: { kicker: 'Capabilities', title: 'What our shop *can do*', intro: 'The details engineers usually ask about first.', rows: [{ k: 'Materials', v: 'Mild steel, stainless steel, aluminum' }, { k: 'Laser cutting', v: 'Sheet up to 3 x 1.5 m, plate up to 20 mm' }, { k: 'CNC', v: '3 and 5-axis milling, turning' }, { k: 'Welding', v: 'MIG, TIG and robot welding' }, { k: 'Quantities', v: 'Prototypes to batches of thousands' }, { k: 'Files', v: 'PDF, DXF, STEP, IGES' }], photo: 'mfg--weld', alt: 'A welder working with sparks flying', cta: { label: 'Send a drawing', href: '#contact' } } },
        { block: 'j-tiles', c: { kicker: 'Industries', title: 'Who we make *parts* for', items: [{ icon: 'gear', label: 'Machinery', text: 'Frames and guards' }, { icon: 'truck', label: 'Vehicles', text: 'Brackets and bodies' }, { icon: 'building', label: 'Construction', text: 'Steel details' }, { icon: 'cloud', label: 'Energy', text: 'Enclosures' }, { icon: 'heart', label: 'Food equipment', text: 'Stainless parts' }, { icon: 'box', label: 'Retail fittings', text: 'Shelves and stands' }] } },
        { block: 'j-process', c: { kicker: 'Quality', title: 'Every order, the *same* steps', items: [
          { name: 'Drawing check', text: 'An engineer reviews your drawing and asks questions before we quote.' },
          { name: 'First part', text: 'For new parts we make one, measure it and send you the report.' },
          { name: 'Production', text: 'Parts are checked during the run, not just at the end.' },
          { name: 'Delivery', text: 'Packed to protect the finish, with an inspection note in the box.' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'A workshop run by *engineers*.', paras: ['Ironfield is a metal workshop with designers, machinists and welders under one roof. We like the jobs other shops find fiddly.', 'You talk to the engineer who plans your part, and you can visit the shop floor any time to see it being made.'], photo: 'mfg--engineer', alt: 'An engineer checking a part with a measuring tool', values: [{ title: 'Honest lead times', text: 'The date we give is the date we plan for.' }, { title: 'Made to drawing', text: 'Measured and recorded, every batch.' }, { title: 'Small runs welcome', text: 'No minimum order for prototypes.' }] } },
        faq('Before you send a drawing'),
        { block: 'j-quote', c: { kicker: 'Request a quote', title: 'Send a drawing, get a *price*.', lead: 'Email your files with the quantity and date. We usually reply within two working days.', info: [{ icon: 'phone', k: 'Sales', v: '555 0133', href: 'tel:5550133' }, { icon: 'mail', k: 'Drawings', v: 'quotes@ironfieldmetal.com', href: 'mailto:quotes@ironfieldmetal.com' }, { icon: 'pin', k: 'Workshop', v: '17 Foundry Road' }], email: 'quotes@ironfieldmetal.com', subject: 'Quote request', formTitle: 'Request a quote', topics: ['CNC machining', 'Sheet metal', 'Welding and assembly', 'A mix'], topicLabel: 'Work type', placeholder: 'Material, quantity, finish, target date. Attach files in the email.', button: 'Request quote' } },
        foot({ brand: 'Ironfield Metal Manufacturing', text: 'Contract metal parts, machining and welding.', links: L, cols: [{ title: 'Workshop', lines: ['17 Foundry Road', '555 0133', mail('quotes@ironfieldmetal.com')] }, { title: 'Hours', lines: ['Mon to Fri, 7 to 4', 'Visits by appointment'] }], small: '© Ironfield Metal', legal: ['Privacy', 'Terms of sale'] }),
      ] });
  }

  // ── Architecture and engineering ──
  {
    const L = [{ id: 'services', label: 'Services' }, { id: 'projects', label: 'Projects' }, { id: 'process', label: 'Process' }, { id: 'about', label: 'Studio' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'architecture-engineering', name: 'Fieldnote Architecture and Engineering', category: 'Services', niche: 'Architecture and engineering firm', style: 'gallery', width: 'wide',
      description: 'An architecture and engineering firm page: hero photo with a services card, services, project cards with photos and drawn icons, project stages, the studio, FAQ and a project enquiry form.', tags: ['architecture', 'architect', 'engineering', 'structural', 'design', 'building', 'planning', 'construction'], goals: ['inquiries'],
      prompt: 'Primary outcome: start a project conversation. Quiet, visual, confident. Let the photos carry it.',
      sections: [
        nav('Fieldnote Architecture and Engineering', L, 'Start a project', '#contact'),
        { block: 'j-hero', c: { kicker: 'Architecture and structural engineering', title: 'Buildings designed and *engineered* in one studio.', lead: 'Architects and engineers working at the same table, from the first sketch to the last site visit. Homes, workplaces and public buildings.', cta: { label: 'Start a project', href: '#contact' }, cta2: { label: 'See projects', href: '#projects' }, photo: 'arch--building', alt: 'A modern building with large windows', card: { title: 'One team for', items: ['Design and permits', 'Structural engineering', 'Tender drawings', 'Site supervision'] } } },
        { block: 'j-areas', c: { kicker: 'Services', title: 'From *idea* to keys', items: [
          { icon: 'layout', title: 'Architecture', text: 'Concept, design and permit drawings for new buildings and renovations.' },
          { icon: 'building', title: 'Structural engineering', text: 'Calculations and drawings for steel, timber and concrete structures.' },
          { icon: 'doc', title: 'Permits and tender', text: 'Applications, tender packages and help choosing a contractor.' },
          { icon: 'compass', title: 'Site supervision', text: 'Regular site visits to make sure what is built matches the drawings.' },
        ] } },
        { block: 'j-projects', c: { kicker: 'Projects', title: 'Recent *work*', intro: 'Replace these with your own projects and photos.', items: [
          { photo: 'arch--site', alt: 'A building under construction with a crane', meta: 'Office · New build', name: 'Riverside workplace', text: 'A three-story timber office with a shared courtyard.' },
          { photo: 'arch--plans', alt: 'Architectural plans and drawings on a table', meta: 'Housing · Renovation', name: 'Mill Street apartments', text: 'An old warehouse turned into twelve apartments.' },
        ] } },
        { block: 'j-process', c: { kicker: 'Process', title: 'How a project *moves*', items: [
          { label: 'Stage 1', name: 'Brief', text: 'We visit the site and listen to what you need and what you can spend.' },
          { label: 'Stage 2', name: 'Concept', text: 'Sketches and options, with an early cost check.' },
          { label: 'Stage 3', name: 'Design and permit', text: 'Detailed drawings, engineering and the permit application.' },
          { label: 'Stage 4', name: 'Build', text: 'Tender, contractor choice and site visits until handover.' },
        ] } },
        { block: 'j-about', c: { kicker: 'Studio', title: 'Architects and engineers, *one* table.', paras: ['Fieldnote brings design and engineering into one small studio. Problems get solved in a morning conversation instead of a month of emails between offices.', 'We take on a limited number of projects at a time, so each one gets a partner who stays with it from brief to handover.'], values: [{ title: 'Buildable ideas', text: 'Engineering checks start at the first sketch.' }, { title: 'Honest budgets', text: 'Cost checks at every stage.' }, { title: 'Light and materials', text: 'Simple spaces that age well.' }] } },
        faq('Questions about starting a project'),
        { block: 'j-quote', c: { kicker: 'Contact', title: 'Tell us about your *project*.', lead: 'Share the address, what you want to build and your rough budget. We reply within a week to arrange a first meeting.', info: [{ icon: 'phone', k: 'Studio', v: '555 0127', href: 'tel:5550127' }, { icon: 'mail', k: 'Email', v: 'studio@fieldnote.com', href: 'mailto:studio@fieldnote.com' }, { icon: 'pin', k: 'Studio', v: '3 Canal Yard' }], email: 'studio@fieldnote.com', subject: 'New project', formTitle: 'Start a project', topics: ['New home', 'Renovation or extension', 'Workplace', 'Public building', 'Engineering only'], topicLabel: 'Project type', placeholder: 'Address, what you want to build, rough budget and timing', button: 'Send' } },
        foot({ brand: 'Fieldnote Architecture and Engineering', text: 'Architecture and structural engineering in one studio.', links: L, cols: [{ title: 'Studio', lines: ['3 Canal Yard', '555 0127', mail('studio@fieldnote.com')] }], small: '© Fieldnote Studio', legal: ['Privacy'] }),
      ] });
  }

  // ── Insurance agency ──
  {
    const L = [{ id: 'cover', label: 'Insurance' }, { id: 'process', label: 'How it works' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }, { id: 'contact', label: 'Get a quote' }];
    T.push({ id: 'insurance-agency', name: 'Kindred Insurance Agency', category: 'Services', niche: 'Insurance agency', style: 'softpastel', width: 'wide',
      description: 'An independent insurance agency page: hero with a checklist card, cover cards that list what each type covers, how a review works, the team, FAQ and a quote request form.', tags: ['insurance', 'insurance agent', 'broker', 'home insurance', 'car insurance', 'business insurance', 'life insurance', 'agency'], goals: ['quotes'],
      prompt: 'Primary outcome: request a quote or review. Warm, human, clear. No fear selling.',
      sections: [
        nav('Kindred Insurance Agency', L, 'Get a quote', '#contact', [{ icon: 'phone', label: 'Claims help 555 0154', href: 'tel:5550154' }]),
        { block: 'j-hero', c: { kicker: 'Independent insurance agency', title: 'The right cover, *explained* by a person.', lead: 'We compare policies from several insurers for your home, car, business and family, and help you when it is time to make a claim.', cta: { label: 'Get a quote', href: '#contact' }, cta2: { label: 'What we cover', href: '#cover' }, photo: 'ins--meeting', alt: 'An agent talking with a couple at a table', card: { title: 'A free review shows', items: ['What you are covered for today', 'Where you might pay too much', 'Gaps worth closing', 'Options from several insurers'] } } },
        { block: 'j-cover', c: { kicker: 'Insurance', title: 'What we can *cover*', items: [
          { icon: 'house', name: 'Home', text: 'For owners and renters.', covers: ['Building and contents', 'Water damage and fire', 'Liability at home'], not: ['Flood areas', 'Vacation homes'], cta: { label: 'Quote home cover', href: '#contact' } },
          { icon: 'car', name: 'Car', text: 'For one car or the whole family.', covers: ['Liability and collision', 'Theft and glass', 'Roadside help'], not: ['Classic cars', 'Ride sharing'], cta: { label: 'Quote car cover', href: '#contact' } },
          { icon: 'briefcase', name: 'Business', text: 'For shops, trades and offices.', covers: ['Property and equipment', 'Public liability', 'Business interruption'], not: ['Professional liability', 'Cyber cover'], cta: { label: 'Quote business cover', href: '#contact' } },
          { icon: 'heart', name: 'Life and health', text: 'For you and the people who depend on you.', covers: ['Term life', 'Income protection', 'Critical illness'], not: ['Group plans for staff'], cta: { label: 'Talk about life cover', href: '#contact' } },
        ] } },
        { block: 'j-process', c: { kicker: 'How it works', title: 'A review in *three* steps', items: [
          { name: 'Tell us', text: 'Send your current policies or answer a few questions by phone.' },
          { name: 'Compare', text: 'We check several insurers and explain the differences in plain words.' },
          { name: 'Choose', text: 'You pick. We handle the paperwork and stay your contact for claims.' },
        ] } },
        { block: 'j-split', c: { id: 'claims', photo: 'ins--home', alt: 'A family home with a front garden', flip: true, kicker: 'Claims', title: 'When something goes wrong, *call us* first.', paras: ['A burst pipe or a car accident is stressful enough. We help you report the claim, gather what the insurer needs and follow up until it is settled.'], points: ['One number for every claim', 'Help with photos and forms', 'We chase the insurer for you'], cta: { label: 'Claims help: 555 0154', href: 'tel:5550154' } } },
        { block: 'j-people', c: { id: 'about', kicker: 'About', title: 'Your *local* agents', intro: 'Kindred is an independent agency: we work for you, not for one insurer.', items: [
          { name: 'Grace Morales', role: 'Agency owner · Home and car', email: 'grace@kindredinsurance.com' },
          { name: 'Tom Becker', role: 'Business insurance', email: 'tom@kindredinsurance.com' },
          { name: 'Hana Ito', role: 'Life and health', email: 'hana@kindredinsurance.com' },
        ] } },
        faq('Insurance questions'),
        { block: 'j-quote', c: { kicker: 'Get a quote', title: 'Ask for a *free* review.', lead: 'Tell us what you want to insure. We reply within one business day.', info: [{ icon: 'phone', k: 'Office', v: '555 0153', href: 'tel:5550153' }, { icon: 'mail', k: 'Email', v: 'hello@kindredinsurance.com', href: 'mailto:hello@kindredinsurance.com' }, { icon: 'pin', k: 'Office', v: '9 Elm Avenue' }], email: 'hello@kindredinsurance.com', subject: 'Insurance quote', formTitle: 'Request a quote', topics: ['Home', 'Car', 'Business', 'Life and health', 'Review everything'], topicLabel: 'Insurance type', button: 'Request quote' } },
        foot({ brand: 'Kindred Insurance Agency', text: 'Independent insurance for homes, cars, businesses and families.', links: L, cols: [{ title: 'Office', lines: ['9 Elm Avenue', '555 0153', mail('hello@kindredinsurance.com')] }, { title: 'Claims help', lines: ['555 0154'] }], small: '© Kindred Insurance Agency', legal: ['Privacy', 'Licenses'] }),
      ] });
  }

  // ── Recruiting ──
  {
    const L = [{ id: 'jobs', label: 'Jobs' }, { id: 'services', label: 'For employers' }, { id: 'process', label: 'How it works' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'recruiting-agency', name: 'Brightpath Recruiting and Staffing', category: 'Services', niche: 'Recruiting agency', style: 'energy', width: 'wide',
      description: 'A recruiting and staffing agency page: hero for both job seekers and employers, a job board with working search and filters, services for employers, how hiring works, about, FAQ and a hiring request form.', tags: ['recruiting', 'recruitment', 'staffing', 'hiring', 'jobs', 'careers', 'headhunter', 'temp agency'], goals: ['applications', 'inquiries'],
      prompt: 'Primary outcome: candidates apply and employers send a hiring request. Upbeat, fast, people first.',
      sections: [
        nav('Brightpath Recruiting and Staffing', L, 'Hire with us', '#contact'),
        { block: 'j-hero', c: { kicker: 'Recruiting and staffing', title: 'Good people, *matched* with good jobs.', lead: 'We find permanent and temporary staff for offices, warehouses and tech teams, and help candidates find work that fits their life.', cta: { label: 'See open jobs', href: '#jobs' }, cta2: { label: 'I am hiring', href: '#contact' }, photo: 'recruit--interview', alt: 'Two people talking in a job interview', card: { title: 'For candidates', items: ['Free, always', 'Honest feedback after interviews', 'Jobs that are really open'] } } },
        { block: 'j-jobs', c: { kicker: 'Open jobs', title: 'Jobs open *right now*', intro: 'Search by title or pick a type. Each job opens an email to the recruiter.', search: 'Search by title or skill', filters: [{ key: '', label: 'All' }, { key: 'office', label: 'Office' }, { key: 'warehouse', label: 'Warehouse' }, { key: 'tech', label: 'Tech' }, { key: 'temp', label: 'Temporary' }], items: [
          { title: 'Office administrator', text: 'Run the front desk and keep a busy office organized.', place: 'Downtown', type: 'Full time', pay: '$22 to $25 an hour', tags: 'office', href: 'mailto:jobs@brightpath.com?subject=Office administrator' },
          { title: 'Warehouse team lead', text: 'Lead a shift of eight people picking and packing orders.', place: 'North Industrial Park', type: 'Full time', pay: '$24 an hour', tags: 'warehouse', href: 'mailto:jobs@brightpath.com?subject=Warehouse team lead' },
          { title: 'Front-end developer', text: 'Build and improve web apps for a product team.', place: 'Hybrid', type: 'Full time', pay: '$95k to $115k', tags: 'tech', href: 'mailto:jobs@brightpath.com?subject=Front-end developer' },
          { title: 'Event staff', text: 'Help run conferences and trade fairs on weekends.', place: 'Convention center', type: 'Temporary', pay: '$19 an hour', tags: 'temp', href: 'mailto:jobs@brightpath.com?subject=Event staff' },
          { title: 'Accounts assistant', text: 'Process invoices and help the finance team close the month.', place: 'Downtown', type: 'Temporary, 3 months', pay: '$23 an hour', tags: 'office temp', href: 'mailto:jobs@brightpath.com?subject=Accounts assistant' },
          { title: 'IT support technician', text: 'Help staff with laptops, accounts and printers.', place: 'On site', type: 'Full time', pay: '$55k to $62k', tags: 'tech', href: 'mailto:jobs@brightpath.com?subject=IT support technician' },
        ], apply: 'Apply', empty: 'No jobs match right now. Send us your resume and we will call you when one does.' } },
        { block: 'j-areas', c: { kicker: 'For employers', title: 'Ways we can *help* you hire', items: [
          { icon: 'target', title: 'Permanent hiring', text: 'We search, screen and shortlist. You only pay when someone starts.' },
          { icon: 'clock', title: 'Temporary staff', text: 'Cover for busy seasons, sick leave and projects, often within days.' },
          { icon: 'people', title: 'Volume hiring', text: 'Several people for a new shift, site or team, hired together.' },
        ] } },
        { block: 'j-process', c: { kicker: 'How it works', title: 'From request to *first day*', items: [
          { name: 'Brief', text: 'A short call about the role, the team and the pay.' },
          { name: 'Search', text: 'We advertise, search our network and interview candidates.' },
          { name: 'Shortlist', text: 'You meet three to five people who really fit.' },
          { name: 'Start', text: 'We handle offers and check in after the first weeks.' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'Recruiters who *call back*.', paras: ['Brightpath is a team of recruiters who believe hiring should feel human on both sides. We tell candidates where they stand and tell employers what the market really looks like.', 'Each recruiter focuses on one area, so the person you talk to knows the jobs, the pay and the people.'], photo: 'recruit--team', alt: 'A smiling team working together in an office', values: [{ title: 'Honest feedback', text: 'Every candidate hears back.' }, { title: 'Fair pay', text: 'Pay ranges on every job.' }, { title: 'Pay on start', text: 'No fee until someone starts.' }] } },
        faq('Questions from candidates and employers'),
        { block: 'j-quote', c: { kicker: 'Hiring', title: 'Tell us who you *need*.', lead: 'Describe the role and we will call you within one business day. Candidates can send a resume to jobs@brightpath.com.', info: [{ icon: 'phone', k: 'Employers', v: '555 0171', href: 'tel:5550171' }, { icon: 'mail', k: 'Candidates', v: 'jobs@brightpath.com', href: 'mailto:jobs@brightpath.com' }, { icon: 'pin', k: 'Office', v: '61 Union Street' }], email: 'hire@brightpath.com', subject: 'Hiring request', formTitle: 'Send a hiring request', topics: ['Permanent hire', 'Temporary staff', 'Several people'], topicLabel: 'What you need', placeholder: 'Role, number of people, start date, pay range', button: 'Send request' } },
        foot({ brand: 'Brightpath Recruiting and Staffing', text: 'Permanent and temporary staff for offices, warehouses and tech teams.', links: L, cols: [{ title: 'Office', lines: ['61 Union Street', '555 0171'] }, { title: 'Email', lines: [mail('hire@brightpath.com'), mail('jobs@brightpath.com')] }], small: '© Brightpath Recruiting', legal: ['Privacy', 'Candidate terms'] }),
      ] });
  }

  /* ════════ B2B software (Selling and events) ════════ */
  {
    const L = [{ id: 'services', label: 'Features' }, { id: 'process', label: 'How it works' }, { id: 'plans', label: 'Pricing' }, { id: 'about', label: 'About' }, { id: 'faq', label: 'FAQ' }];
    T.push({ id: 'b2b-saas', name: 'Tidyflow Invoicing Software', category: 'Selling and events', niche: 'B2B software product', style: 'bento', width: 'wide',
      description: 'A B2B software page: a hero with a drawn app window, feature list, how it works, pricing table with a feature comparison, a team photo split, FAQ and a demo request form.', tags: ['saas', 'software', 'b2b', 'app', 'startup', 'invoicing', 'product', 'tool', 'platform'], goals: ['signups', 'demos'],
      prompt: 'Primary outcome: start a free trial or book a demo. Clear, confident, product first. No invented customer logos or numbers.',
      sections: [
        nav('Tidyflow Invoicing Software', L, 'Start free trial', '#plans'),
        { block: 'j-hero-app', c: { kicker: 'Invoicing for service businesses', title: 'Send invoices and get *paid* without chasing.', lead: 'Tidyflow turns tracked time and finished jobs into invoices, sends polite reminders and shows who has paid. Set up in an afternoon.', cta: { label: 'Start a free trial', href: '#plans' }, cta2: { label: 'Book a demo', href: '#contact' }, note: '14 days free. No card needed.', app: { name: 'Tidyflow', label: 'A drawing of the Tidyflow invoices screen', title: 'Invoices this month', nav: [{ icon: 'layout', label: 'Overview' }, { icon: 'doc', label: 'Invoices' }, { icon: 'people', label: 'Clients' }, { icon: 'chart', label: 'Reports' }], cards: [{ label: 'Sent', value: '$12,400' }, { label: 'Paid', value: '$9,150' }, { label: 'Due', value: '$3,250' }], rows: [{ name: 'Northside Studio', status: 'Paid' }, { name: 'Maple Dental', status: 'Open' }, { name: 'Field & Co', status: 'Late' }] } } },
        { block: 'j-areas', c: { kicker: 'Features', title: 'Everything from quote to *paid*', items: [
          { icon: 'doc', title: 'Quotes to invoices', text: 'Turn an accepted quote or tracked hours into an invoice in one click.' },
          { icon: 'mail', title: 'Automatic reminders', text: 'Friendly reminders go out before and after the due date, in your words.' },
          { icon: 'wallet', title: 'Online payments', text: 'Clients pay by card or bank transfer from the invoice itself.' },
          { icon: 'chart', title: 'Cash flow view', text: 'See what is due this week and who is late, without a spreadsheet.' },
        ] } },
        { block: 'j-process', c: { kicker: 'How it works', title: 'Up and running in an *afternoon*', items: [
          { name: 'Import', text: 'Bring in clients and open invoices from a spreadsheet or your old tool.' },
          { name: 'Brand', text: 'Add your logo, colors and payment details.' },
          { name: 'Send', text: 'Send your first invoice and switch on reminders.' },
        ] } },
        { block: 'j-plans', c: { kicker: 'Pricing', title: 'Plans that grow with your *team*', intro: 'Monthly prices. Cancel any time.', plans: [
          { name: 'Solo', price: '$12', per: '/month', for: 'One person', cta: { label: 'Try Solo free', href: 'mailto:hello@tidyflow.com?subject=Solo trial' } },
          { name: 'Team', price: '$39', per: '/month', for: 'Up to 10 people', featured: 'Most chosen', cta: { label: 'Try Team free', href: 'mailto:hello@tidyflow.com?subject=Team trial' } },
          { name: 'Business', price: '$89', per: '/month', for: 'Up to 50 people', cta: { label: 'Book a demo', href: '#contact' } },
        ], rows: [
          { label: 'Unlimited invoices and clients', vals: [true, true, true] },
          { label: 'Automatic reminders', vals: [true, true, true] },
          { label: 'Online payments', vals: [true, true, true] },
          { label: 'Time tracking', vals: [false, true, true] },
          { label: 'Approval steps', vals: [false, false, true] },
          { label: 'Support', vals: ['Email', 'Email and chat', 'Named contact'] },
        ], note: 'All plans include a 14-day free trial.' } },
        { block: 'j-split', c: { id: 'about', photo: 'saas--team', alt: 'A small team working together around laptops', kicker: 'About', title: 'Built by people who *hated* chasing invoices.', paras: ['Tidyflow was started by a small team that ran a design studio and spent too many Fridays sending payment reminders. We built the tool we wanted, then opened it to everyone.', 'We are still small, we read every support email, and the roadmap comes from what customers ask for.'], points: ['Your data stays yours, export it any time', 'No setup fees', 'Help from the people who build it'] } },
        faq('Questions before you try it'),
        { block: 'j-quote', c: { kicker: 'Demo', title: 'See it with *your* invoices.', lead: 'Book a 20-minute demo and we will set it up with an example from your business.', info: [{ icon: 'mail', k: 'Email', v: 'hello@tidyflow.com', href: 'mailto:hello@tidyflow.com' }, { icon: 'chat', k: 'Support', v: 'support@tidyflow.com', href: 'mailto:support@tidyflow.com' }], email: 'hello@tidyflow.com', subject: 'Demo request', formTitle: 'Book a demo', topics: ['Just me', '2 to 10 people', '11 to 50 people'], topicLabel: 'Team size', placeholder: 'What do you use for invoicing today?', button: 'Book a demo' } },
        foot({ brand: 'Tidyflow Invoicing Software', text: 'Invoices, reminders and payments for service businesses.', links: L, cols: [{ title: 'Product', lines: [{ label: 'Features', href: '#services' }, { label: 'Pricing', href: '#plans' }] }, { title: 'Contact', lines: [mail('hello@tidyflow.com'), mail('support@tidyflow.com')] }], small: '© Tidyflow', legal: ['Privacy', 'Terms', 'Security'] }),
      ] });
  }

  /* ════════ Intranets ════════ */
  const INT = 'Intranets';

  // ── Intranet home ──
  {
    const L = [{ id: 'news', label: 'News' }, { id: 'events', label: 'Events' }, { id: 'team', label: 'People' }, { id: 'documents', label: 'Documents' }];
    T.push({ id: 'company-intranet', name: 'Company Intranet Home', category: INT, niche: 'Company intranet', style: 'scandi', width: 'wide',
      description: 'A company intranet home page: a greeting by time of day with a working quick-link search, company news, upcoming events, a people directory with search and team filters, and key documents.', tags: ['intranet', 'company', 'internal', 'staff', 'employees', 'portal', 'hub', 'workplace', 'google sites intranet'], goals: ['internal'],
      prompt: 'Internal company home page. Fast to scan. Quick links first, then news and people. Friendly, not corporate speak.',
      sections: [
        nav('Brightwater Company Intranet', L, 'IT help', '#documents', [{ icon: 'clock', label: 'Office open 8 to 6' }, { icon: 'support', label: 'Help desk ext. 200', href: 'tel:200' }]),
        { block: 'j-hello', c: { greet: 'Good morning', who: 'team', title: 'Everything you need for *work*, in one place.', lead: 'Find tools, forms and people. Type to filter the links below.', search: 'Find a tool, form or page', links: [
          { icon: 'mail', label: 'Email and calendar', note: 'Gmail and Google Calendar', href: '#' },
          { icon: 'calendar', label: 'Book time off', note: 'Vacation and sick days', href: '#' },
          { icon: 'wallet', label: 'Expenses', note: 'Submit receipts', href: '#' },
          { icon: 'support', label: 'IT help desk', note: 'Report a problem', href: '#' },
          { icon: 'book', label: 'Handbook', note: 'Policies and how-tos', href: '#' },
          { icon: 'key', label: 'Book a room', note: 'Meeting rooms and desks', href: '#' },
          { icon: 'chart', label: 'Dashboards', note: 'Sales and finance', href: '#' },
          { icon: 'people', label: 'Org chart', note: 'Who reports to whom', href: '#team' },
        ] } },
        { block: 'j-news', c: { kicker: 'News', title: 'What is *new* this week', items: [
          { tag: 'Company', date: 'December 15', title: 'Our plans for next year, in one page', text: 'The leadership team shares the three goals for next year and what they mean for each team. Questions are welcome at Thursday\u2019s all-hands.' },
          { tag: 'Office', date: 'December 12', title: 'New coffee machine on floor 2', text: 'Beans are from a local roaster. Please rinse the milk jug after use.' },
          { tag: 'People', date: 'December 10', title: 'Welcome to our five new starters', text: 'Say hello to the new faces in sales, support and finance.' },
          { tag: 'IT', date: 'December 8', title: 'Password manager rollout', text: 'Everyone moves to the new password manager by January 15. A short guide is in the handbook.' },
        ] } },
        { block: 'j-events', c: { kicker: 'Calendar', title: 'Coming *up*', items: [
          { day: '19', month: 'Dec', title: 'All-hands meeting', time: '10:00 to 11:00', place: 'Main hall and video call' },
          { day: '20', month: 'Dec', title: 'Year-end party', time: 'From 6:00 pm', place: 'Rooftop terrace' },
          { day: '8', month: 'Jan', title: 'Office reopens after the holidays', time: '8:00', place: 'All offices' },
          { day: '15', month: 'Jan', title: 'Lunch and learn: better meetings', time: '12:30 to 1:30', place: 'Room Oak' },
        ] } },
        { block: 'j-people', c: { kicker: 'People', title: 'Find a *colleague*', search: 'Search by name or role', filters: [{ key: '', label: 'Everyone' }, { key: 'sales', label: 'Sales' }, { key: 'product', label: 'Product' }, { key: 'ops', label: 'Operations' }], items: [
          { name: 'Ella Nguyen', role: 'Head of Sales', email: 'ella@brightwater.com', team: 'sales' },
          { name: 'Marcus Lee', role: 'Account Manager', email: 'marcus@brightwater.com', team: 'sales' },
          { name: 'Sofia Romero', role: 'Product Designer', email: 'sofia@brightwater.com', team: 'product' },
          { name: 'Ben Carter', role: 'Engineering Lead', email: 'ben@brightwater.com', team: 'product' },
          { name: 'Aisha Khan', role: 'People and HR', email: 'aisha@brightwater.com', team: 'ops' },
          { name: 'Leo Fischer', role: 'Office Manager', email: 'leo@brightwater.com', team: 'ops' },
        ], empty: 'Nobody matches that search.' } },
        { block: 'j-about', c: { kicker: 'About us', title: 'Who we are and *why* we do it.', paras: ['Brightwater helps small businesses manage their customers. We are a team spread across two offices and a few home desks.', 'This intranet is ours: if something is missing or out of date, tell the office team and we will fix it.'], photo: 'intranet--office', alt: 'People working in a bright open office', values: [{ title: 'Customers first', text: 'We start with their problem.' }, { title: 'Say it plainly', text: 'Short messages, clear owners.' }, { title: 'Help each other', text: 'Ask early, share what you learn.' }] } },
        { block: 'j-docs', c: { kicker: 'Documents', title: 'Most used *documents*', action: 'Open', items: [
          { type: 'PDF', name: 'Employee handbook', date: 'Updated November 2026', href: '#' },
          { type: 'DOC', name: 'Expense policy', date: 'Updated September 2026', href: '#' },
          { type: 'SHEET', name: 'Holiday calendar', date: 'Next year', href: '#' },
          { type: 'PDF', name: 'Brand basics', date: 'Updated June 2026', href: '#' },
        ] } },
        foot({ brand: 'Brightwater Company Intranet', text: 'For Brightwater staff only. Please do not share links outside the company.', links: L, cols: [{ title: 'Help', lines: ['IT help desk: ext. 200', mail('office@brightwater.com')] }], small: 'Brightwater internal' }),
      ] });
  }

  // ── Onboarding hub ──
  {
    const L = [{ id: 'checklist', label: 'Checklist' }, { id: 'schedule', label: 'First week' }, { id: 'team', label: 'Your people' }, { id: 'faq', label: 'Questions' }];
    T.push({ id: 'employee-onboarding', name: 'Employee Onboarding Hub', category: INT, niche: 'Employee onboarding', style: 'colorblock', width: 'wide',
      description: 'A new-starter onboarding page: welcome hero with key facts, a first-week checklist that saves progress on the device, a first-week schedule in day tabs, the people to know, a welcome note and common questions.', tags: ['onboarding', 'new hire', 'new starter', 'welcome', 'first day', 'employee', 'hr', 'intranet'], goals: ['internal'],
      prompt: 'Internal page for new hires. Warm, practical, step by step. The checklist is the heart of the page.',
      sections: [
        nav('Brightwater Onboarding Hub', L, 'Ask HR', '#team'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'People', 'Onboarding'], kicker: 'Welcome to the team', title: 'Your first weeks at *Brightwater*.', lead: 'Everything you need for day one and beyond: a checklist, your first-week plan and the people who can help.', cta: { label: 'Open your checklist', href: '#checklist' }, cta2: { label: 'See the first week', href: '#schedule' }, meta: [{ k: 'Start time', v: '9:30 on day one' }, { k: 'Where', v: 'Reception, 48 Market Street' }, { k: 'Bring', v: 'ID and bank details' }], photo: 'onboard--welcome', alt: 'A welcome bottle and card on a desk' } },
        { block: 'j-checklist', c: { kicker: 'Checklist', title: 'Your first-week *checklist*', intro: 'Tick things off as you go. Your progress is saved on this device.', key: 'onboarding', groups: [
          { icon: 'laptop', title: 'Day one', items: ['Pick up your laptop and badge', 'Sign in to email and chat', 'Set up two-step sign-in', 'Have lunch with your buddy'] },
          { icon: 'doc', title: 'This week', items: ['Read the handbook', 'Fill in your HR profile', 'Book a 1:1 with your manager', 'Join your team channels'] },
          { icon: 'target', title: 'By week four', items: ['Agree your 90-day goals', 'Shadow a customer call', 'Share one idea at a team meeting'] },
        ], note: 'Stuck on anything? Ask your buddy first, then HR.' } },
        { block: 'j-schedule', c: { kicker: 'First week', title: 'What your first week *looks* like', days: [
          { label: 'Monday', date: 'Day 1', items: [{ time: '9:30', title: 'Welcome at reception', text: 'Your buddy meets you and shows you around.' }, { time: '10:30', title: 'Laptop and accounts', text: 'IT helps you set everything up.' }, { time: '12:30', title: 'Team lunch' }, { time: '14:00', title: 'Meet your manager' }] },
          { label: 'Tuesday', date: 'Day 2', items: [{ time: '10:00', title: 'Company story and goals', text: 'A short talk with someone from leadership.' }, { time: '13:00', title: 'Product tour' }, { time: '15:00', title: 'Time to read the handbook' }] },
          { label: 'Wednesday', date: 'Day 3', items: [{ time: '9:30', title: 'Shadow your team', text: 'Join meetings and watch how work moves.' }, { time: '14:00', title: 'Tools training' }] },
          { label: 'Thursday', date: 'Day 4', items: [{ time: '10:00', title: 'Customer call shadowing' }, { time: '16:00', title: 'All-hands meeting' }] },
          { label: 'Friday', date: 'Day 5', items: [{ time: '11:00', title: 'Week one check-in', text: 'What went well, what is confusing.' }, { time: '15:00', title: 'Friday coffee with the office' }] },
        ] } },
        { block: 'j-people', c: { kicker: 'Your people', title: 'Who to ask for *what*', items: [
          { name: 'Your buddy', role: 'Day-to-day questions', text: 'A colleague who has been here a while. Ask them anything.' },
          { name: 'Aisha Khan', role: 'People and HR', text: 'Contracts, pay, benefits and time off.', email: 'aisha@brightwater.com' },
          { name: 'Leo Fischer', role: 'Office Manager', text: 'Badges, desks, keys and the coffee machine.', email: 'leo@brightwater.com' },
          { name: 'IT help desk', role: 'Laptops and accounts', text: 'Passwords, software and anything that will not connect.', email: 'it@brightwater.com' },
        ] } },
        { block: 'j-about', c: { kicker: 'A note from us', title: 'We are *glad* you are here.', paras: ['Nobody expects you to know everything in your first month. Ask questions, take notes and tell us what was confusing so we can make this page better for the next person.', 'Your manager will check in weekly for the first month, and HR will ask how it is going after 30 and 90 days.'], photo: 'onboard--desk', alt: 'A tidy desk with a laptop and notebook' } },
        { block: 'j-faq', c: { id: 'faq', kicker: 'Questions', title: 'New starters often *ask*', items: [
          { q: 'When do I get paid?', a: 'Pay arrives on the last working day of each month. Your first payslip shows in the HR app the day before.' },
          { q: 'Can I work from home?', a: 'After your first two weeks, most teams work from home up to two days a week. Agree the days with your manager.' },
          { q: 'How do I book time off?', a: 'Use the time-off form in the HR app. Your manager approves it, and it shows in the team calendar.' },
          { q: 'Where do I find the handbook?', a: 'In the documents list on the intranet home page, or ask HR for a copy.' },
          { q: 'Who do I call if I am sick?', a: 'Message your manager before 9:30 and log the day in the HR app when you are back.' },
        ] } },
        foot({ brand: 'Brightwater Onboarding Hub', text: 'For new Brightwater staff. Questions go to people@brightwater.com.', links: L, cols: [{ title: 'Help', lines: [mail('people@brightwater.com'), 'IT help desk: ext. 200'] }], small: 'Brightwater internal' }),
      ] });
  }

  // ── HR policies and benefits ──
  {
    const L = [{ id: 'benefits', label: 'Benefits' }, { id: 'policies', label: 'Policies' }, { id: 'documents', label: 'Forms' }, { id: 'team', label: 'HR team' }];
    T.push({ id: 'hr-benefits', name: 'HR Policies and Benefits Hub', category: INT, niche: 'HR policies and benefits', style: 'calmnature', width: 'wide',
      description: 'An internal HR page: hero with key dates, benefit cards, policies in tabs with questions that open, forms to download, the HR team and a short about note.', tags: ['hr', 'human resources', 'benefits', 'policies', 'handbook', 'time off', 'employees', 'intranet'], goals: ['internal'],
      prompt: 'Internal HR page. Calm, clear, kind. Answers first, policy language second.',
      sections: [
        nav('Brightwater People and HR', L, 'Email HR', '#team'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'People', 'HR and benefits'], kicker: 'People and HR', title: 'Benefits, policies and *answers*.', lead: 'What you get, how time off works and which form to use. If you cannot find an answer here, the HR team is one email away.', cta: { label: 'See benefits', href: '#benefits' }, cta2: { label: 'Find a policy', href: '#policies' }, meta: [{ k: 'Payday', v: 'Last working day' }, { k: 'Benefits sign-up', v: 'January 1 to 31' }, { k: 'HR hours', v: 'Mon to Fri, 9 to 5' }], photo: 'hr--talk', alt: 'Two colleagues having a relaxed conversation' } },
        { block: 'j-benefits', c: { kicker: 'Benefits', title: 'What you *get*', intro: 'Replace these with your own benefits.', items: [
          { icon: 'heart', title: 'Health cover', text: 'Medical, dental and vision for you and your family. The company pays most of the cost.' },
          { icon: 'plane', title: 'Time off', text: '25 vacation days plus public holidays, and your birthday off.' },
          { icon: 'house', title: 'Flexible work', text: 'Up to two days a week from home.' },
          { icon: 'book', title: 'Learning budget', text: '$1,000 a year for courses, books and conferences.' },
          { icon: 'people', title: 'Parental leave', text: 'Paid leave for all new parents. Talk to HR about your plans.' },
        ] } },
        { block: 'j-tabs', c: { kicker: 'Policies', title: 'Policies in *plain* words', intro: 'Pick a topic. The full policy documents are in the forms list below.', groups: [
          { icon: 'calendar', title: 'Time off', intro: 'Vacation, sick days and other leave.', items: [{ q: 'How do I request vacation?', a: 'Use the time-off form in the HR app at least two weeks before. Your manager approves it.' }, { q: 'Can I carry over unused days?', a: 'Up to five days roll over to the next year. Use them by March 31.' }, { q: 'What if I am sick?', a: 'Tell your manager before 9:30. For more than three days in a row, we ask for a doctor\u2019s note.' }] },
          { icon: 'house', title: 'Working from home', intro: 'How hybrid work works here.', items: [{ q: 'How many days can I work from home?', a: 'Up to two days a week, agreed with your team.' }, { q: 'Do I get equipment for home?', a: 'Yes. You can order a screen, keyboard and chair through IT.' }] },
          { icon: 'wallet', title: 'Expenses', intro: 'Travel, meals and equipment.', items: [{ q: 'How do I claim expenses?', a: 'Upload the receipt in the expense app within 30 days. It is paid with your next salary.' }, { q: 'What can I claim?', a: 'Work travel, client meals and approved equipment. Check the expense policy for limits.' }] },
          { icon: 'shield', title: 'Conduct', intro: 'How we treat each other.', items: [{ q: 'Where do I report a problem?', a: 'Talk to your manager or HR. You can also use the anonymous form in the forms list.' }, { q: 'Is it confidential?', a: 'Yes. Only the people who need to know will know.' }] },
        ] } },
        { block: 'j-docs', c: { kicker: 'Forms', title: 'Forms and *documents*', action: 'Download', items: [
          { type: 'PDF', name: 'Employee handbook', date: 'Updated November 2026', href: '#' },
          { type: 'FORM', name: 'Time-off request', date: 'Online form', href: '#' },
          { type: 'PDF', name: 'Benefits guide', date: 'This year', href: '#' },
          { type: 'FORM', name: 'Anonymous feedback', date: 'Online form', href: '#' },
          { type: 'DOC', name: 'Expense policy', date: 'Updated September 2026', href: '#' },
        ] } },
        { block: 'j-people', c: { kicker: 'HR team', title: 'Your *HR* team', items: [
          { name: 'Aisha Khan', role: 'Head of People', text: 'Policies, contracts and anything sensitive.', email: 'aisha@brightwater.com' },
          { name: 'Jonas Berg', role: 'Payroll and benefits', text: 'Pay, health cover and the retirement plan.', email: 'jonas@brightwater.com' },
          { name: 'Mei Tan', role: 'Recruiting and onboarding', text: 'Hiring, new starters and references.', email: 'mei@brightwater.com' },
        ] } },
        { block: 'j-about', c: { kicker: 'About HR', title: 'We are here to *help*, not police.', paras: ['The people team looks after pay, benefits, hiring and the policies that keep work fair. Most questions get an answer the same day.', 'Policies change from time to time. When they do, we post a note in the company news and update this page.'] } },
        foot({ brand: 'Brightwater People and HR', text: 'For Brightwater staff. Write to people@brightwater.com with any question.', links: L, cols: [{ title: 'Contact', lines: [mail('people@brightwater.com'), 'Mon to Fri, 9 to 5'] }], small: 'Brightwater internal' }),
      ] });
  }

  // ── Team / department page ──
  {
    const L = [{ id: 'about', label: 'What we do' }, { id: 'team', label: 'Team' }, { id: 'roadmap', label: 'Priorities' }, { id: 'services', label: 'Ask us' }];
    T.push({ id: 'team-page', name: 'Marketing Team Department Page', category: INT, niche: 'Team or department page', style: 'craft', width: 'wide',
      description: 'An internal team page: hero with team facts, what the team does, members with search, this quarter\u2019s priorities as a now/next/later board, how to ask the team for help, and team events.', tags: ['team', 'department', 'marketing team', 'internal', 'intranet', 'org', 'squad', 'group'], goals: ['internal'],
      prompt: 'Internal page for one team. Friendly, useful for other teams: who we are, what we work on, how to ask us.',
      sections: [
        nav('Marketing Team at Brightwater', L, 'Send a request', '#services'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'Teams', 'Marketing'], kicker: 'Marketing team', title: 'We help people *find* and love Brightwater.', lead: 'Website, campaigns, events and brand. Here is who we are, what we are working on and how to ask us for help.', cta: { label: 'Send us a request', href: '#services' }, cta2: { label: 'Meet the team', href: '#team' }, meta: [{ k: 'Team lead', v: 'Nora Bell' }, { k: 'Channel', v: '#marketing' }, { k: 'Standup', v: 'Daily at 9:45' }], photo: 'team--whiteboard', alt: 'A team planning ideas on a whiteboard' } },
        { block: 'j-about', c: { kicker: 'What we do', title: 'Our *job* in one paragraph.', paras: ['We tell the world what Brightwater does and why it matters. That means the website, emails, ads, social posts, events and the brand guidelines that keep it all looking like us.', 'We work best when other teams bring us problems early, not finished slides late.'], photo: 'team--group', alt: 'A smiling team posing together', values: [{ title: 'Clear briefs', text: 'One page beats ten meetings.' }, { title: 'Test and learn', text: 'Small tries before big launches.' }, { title: 'One voice', text: 'Everything sounds like us.' }] } },
        { block: 'j-people', c: { kicker: 'Team', title: 'Who is *who*', search: 'Search the team', items: [
          { name: 'Nora Bell', role: 'Head of Marketing', text: 'Plans, budget and priorities.', email: 'nora@brightwater.com' },
          { name: 'Sam Rivera', role: 'Content Lead', text: 'Blog, emails and the website copy.', email: 'sam@brightwater.com' },
          { name: 'Ivy Chen', role: 'Designer', text: 'Brand, campaigns and slides.', email: 'ivy@brightwater.com' },
          { name: 'Lina Haddad', role: 'Events', text: 'Trade fairs, webinars and meetups.', email: 'lina@brightwater.com' },
        ] } },
        { block: 'j-roadmap', c: { kicker: 'Priorities', title: 'What we are working *on*', cols: [
          { label: 'Now', title: 'This month', items: ['New pricing page', 'January email campaign', 'Customer story videos'] },
          { label: 'Next', title: 'Next quarter', items: ['Website speed update', 'Spring trade fair', 'Partner newsletter'] },
          { label: 'Later', title: 'This year', items: ['Brand refresh', 'Help center redesign'] },
        ] } },
        { block: 'j-areas', c: { kicker: 'Ask us', title: 'How to *ask* us for help', intro: 'Send requests at least two weeks before you need them.', items: [
          { icon: 'layout', title: 'Design request', text: 'Slides, one-pagers, social images. Use the design request form.' },
          { icon: 'doc', title: 'Copy review', text: 'Send your draft to Sam with the audience and the deadline.' },
          { icon: 'calendar', title: 'Event support', text: 'Booth, swag or a webinar? Tell Lina six weeks ahead.' },
        ], cta: { label: 'Email the team', href: 'mailto:marketing@brightwater.com' } } },
        { block: 'j-events', c: { kicker: 'Team calendar', title: 'Team *dates*', items: [
          { day: '7', month: 'Jan', title: 'Quarter planning', time: '10:00 to 3:00', place: 'Room Maple' },
          { day: '21', month: 'Jan', title: 'Campaign review', time: '2:00 to 3:00', place: 'Video call' },
          { day: '4', month: 'Feb', title: 'Team lunch', time: '12:30', place: 'The corner deli' },
        ] } },
        foot({ brand: 'Marketing Team at Brightwater', text: 'Internal team page. Updated by the marketing team.', links: L, cols: [{ title: 'Contact', lines: [mail('marketing@brightwater.com'), '#marketing'] }], small: 'Brightwater internal' }),
      ] });
  }

  // ── Project status hub ──
  {
    const L = [{ id: 'status', label: 'Status' }, { id: 'milestones', label: 'Milestones' }, { id: 'team', label: 'Team' }, { id: 'documents', label: 'Files' }];
    T.push({ id: 'project-status', name: 'Project Status Hub', category: INT, niche: 'Project status page', style: 'darkphoto', width: 'wide',
      description: 'An internal project page: hero with owner and dates, overall status with a workstream table and open risks, a milestone timeline, the project team, files and a project summary.', tags: ['project', 'status', 'project management', 'tracker', 'roadmap', 'milestones', 'internal', 'intranet', 'pmo'], goals: ['internal'],
      prompt: 'Internal project status page. Honest and scannable: overall status first, then what is late and who owns it.',
      sections: [
        nav('Website Relaunch Project Hub', L, 'Weekly update', '#status'),
        { block: 'j-hero-int', c: { crumbs: ['Intranet', 'Projects', 'Website relaunch'], kicker: 'Project hub', title: 'Website *relaunch*: where we are.', lead: 'A new website with clearer pricing and faster pages. This page is updated every Friday by the project lead.', cta: { label: 'See status', href: '#status' }, cta2: { label: 'Open files', href: '#documents' }, meta: [{ k: 'Project lead', v: 'Ben Carter' }, { k: 'Sponsor', v: 'Ella Nguyen' }, { k: 'Launch', v: 'March 3' }], photo: 'project--board', alt: 'Sticky notes on a project planning board' } },
        { block: 'j-status', c: { kicker: 'Status', title: 'This *week*', overall: { label: 'Overall', state: 'On track', text: 'Design is signed off and building has started. Content is a week behind but can catch up.', updated: 'Updated Friday, December 12' }, items: [
          { name: 'Design', owner: 'Sofia Romero', due: 'December 5', state: 'Done' },
          { name: 'Content', owner: 'Sam Rivera', due: 'January 16', state: 'At risk' },
          { name: 'Build', owner: 'Ben Carter', due: 'February 13', state: 'On track' },
          { name: 'Testing', owner: 'Ivy Chen', due: 'February 27', state: 'Not started' },
        ], risksTitle: 'Open risks', risks: [
          { risk: 'Pricing copy needs sign-off', plan: 'Review meeting booked for December 18', owner: 'Ella' },
          { risk: 'Old blog links may break', plan: 'Redirect list in progress', owner: 'Ben' },
        ] } },
        { block: 'j-milestones', c: { kicker: 'Milestones', title: 'The *plan*', items: [
          { date: 'November 14', name: 'Kick-off', state: 'Done' },
          { date: 'December 5', name: 'Design signed off', state: 'Done' },
          { date: 'January 16', name: 'All content ready', state: 'At risk' },
          { date: 'February 13', name: 'Site built', state: 'On track' },
          { date: 'March 3', name: 'Launch', state: 'Not started' },
        ] } },
        { block: 'j-people', c: { kicker: 'Team', title: 'Who is on the *project*', items: [
          { name: 'Ben Carter', role: 'Project lead · Build', email: 'ben@brightwater.com' },
          { name: 'Sofia Romero', role: 'Design', email: 'sofia@brightwater.com' },
          { name: 'Sam Rivera', role: 'Content', email: 'sam@brightwater.com' },
          { name: 'Ivy Chen', role: 'Testing', email: 'ivy@brightwater.com' },
        ] } },
        { block: 'j-docs', c: { kicker: 'Files', title: 'Project *files*', action: 'Open', items: [
          { type: 'DOC', name: 'Project brief', date: 'November 14', href: '#' },
          { type: 'SHEET', name: 'Content tracker', date: 'Updated weekly', href: '#' },
          { type: 'LINK', name: 'Design files', date: 'Signed off December 5', href: '#' },
          { type: 'DOC', name: 'Launch checklist', date: 'Draft', href: '#' },
        ] } },
        { block: 'j-about', c: { kicker: 'Why this project', title: 'What we are *changing*, and why.', paras: ['Customers told us the current website makes pricing hard to find and loads slowly on phones. The relaunch fixes both and moves the site to a simpler setup the marketing team can update without help.', 'Questions or ideas? Post them in #website-relaunch or email the project lead.'] } },
        foot({ brand: 'Website Relaunch Project Hub', text: 'Internal project page. Updated every Friday.', links: L, cols: [{ title: 'Contact', lines: [mail('ben@brightwater.com'), '#website-relaunch'] }], small: 'Brightwater internal' }),
      ] });
  }

  // ── Internal event / offsite ──
  {
    const L = [{ id: 'schedule', label: 'Agenda' }, { id: 'checklist', label: 'Packing list' }, { id: 'about', label: 'Venue' }, { id: 'faq', label: 'Questions' }];
    T.push({ id: 'company-offsite', name: 'Company Offsite Event Page', category: INT, niche: 'Company offsite or internal event', style: 'retro70', width: 'wide',
      description: 'An internal event page for a company offsite: photo band hero with dates and place, the agenda in day tabs, a packing list that saves progress, the venue, travel info and questions.', tags: ['offsite', 'retreat', 'company event', 'team building', 'internal event', 'all hands', 'intranet', 'summit'], goals: ['internal'],
      prompt: 'Internal page for a company trip. Fun but organized. Dates, agenda and what to bring are what people come back for.',
      sections: [
        nav('Brightwater Company Offsite', L, 'Sign up', 'mailto:offsite@brightwater.com?subject=I am coming'),
        { block: 'j-hero-band', c: { photo: 'offsite--lodge', alt: 'A wooden lodge by a lake surrounded by trees', kicker: 'Company offsite', title: 'Three days by the *lake*, all of us together.', lead: 'Plans for next year, a few good talks, time outside and long dinners. Everyone is invited.', cta: { label: 'Sign up by January 20', href: 'mailto:offsite@brightwater.com?subject=I am coming' }, cta2: { label: 'See the agenda', href: '#schedule' }, facts: [{ icon: 'calendar', k: 'When', v: 'February 11 to 13' }, { icon: 'pin', k: 'Where', v: 'Pinecrest Lake Lodge' }, { icon: 'truck', k: 'Travel', v: 'Bus from the office' }] } },
        { block: 'j-schedule', c: { kicker: 'Agenda', title: 'The *plan*', days: [
          { label: 'Wednesday', date: 'February 11', items: [{ time: '9:00', title: 'Bus leaves the office' }, { time: '12:00', title: 'Lunch and room check-in' }, { time: '14:00', title: 'Where we are now', text: 'The leadership team on this year and next.' }, { time: '19:00', title: 'Dinner by the fire' }] },
          { label: 'Thursday', date: 'February 12', items: [{ time: '8:00', title: 'Breakfast and morning walk' }, { time: '9:30', title: 'Team workshops', text: 'Each team plans its first quarter.' }, { time: '14:00', title: 'Afternoon outside', text: 'Hike, kayak or a quiet afternoon. Your pick.' }, { time: '19:30', title: 'Party night' }] },
          { label: 'Friday', date: 'February 13', items: [{ time: '9:00', title: 'Late breakfast' }, { time: '10:30', title: 'Show and tell', text: 'Every team shares its plan in five minutes.' }, { time: '13:00', title: 'Lunch and bus home' }] },
        ] } },
        { block: 'j-checklist', c: { kicker: 'Packing list', title: 'What to *bring*', intro: 'Tick things off as you pack. Saved on this device.', key: 'offsite', groups: [
          { icon: 'briefcase', title: 'Essentials', items: ['ID', 'Phone charger', 'Laptop for workshops', 'Any medicine you need'] },
          { icon: 'compass', title: 'Outdoors', items: ['Walking shoes', 'Warm jacket', 'Hat and gloves', 'Water bottle'] },
          { icon: 'heart', title: 'Evenings', items: ['Something nice for party night', 'Swimsuit for the sauna'] },
        ] } },
        { block: 'j-about', c: { kicker: 'Venue', title: 'Pinecrest Lake *Lodge*.', paras: ['A lodge on the edge of a lake, two hours from the office by bus. Rooms are shared by two people; tell us if you need a room to yourself.', 'Meals are included. The kitchen can cook for any diet: add yours when you sign up.'], photo: 'offsite--dinner', alt: 'A long table set for a group dinner', values: [{ title: 'Rooms', text: 'Shared twin rooms, private on request.' }, { title: 'Meals', text: 'All included, any diet.' }, { title: 'Wi-Fi', text: 'In the main hall only. Enjoy it.' }] } },
        { block: 'j-split', c: { id: 'travel', photo: 'offsite--hike', alt: 'People walking on a forest trail', flip: true, kicker: 'Travel', title: 'Getting *there* and back.', paras: ['A bus leaves from the office at 9:00 on Wednesday and brings everyone back by 4:00 on Friday.'], points: ['Driving yourself? Parking is free at the lodge', 'Joining late? Tell Leo and he will plan a pickup', 'Travel costs are covered by the company'] } },
        { block: 'j-faq', c: { id: 'faq', kicker: 'Questions', title: 'Good to *know*', items: [
          { q: 'Do I have to go?', a: 'It is not required, but we would love to see you. If you cannot come, tell your manager so we can share what you missed.' },
          { q: 'Can I bring a partner or kids?', a: 'This trip is for staff only, so we can all focus on each other for a few days.' },
          { q: 'What if I have dietary needs?', a: 'Add them to your sign-up email. The lodge kitchen will plan around them.' },
          { q: 'Is the outdoor afternoon required?', a: 'No. You can hike, kayak, or stay in and read by the fire.' },
          { q: 'Who do I ask about travel?', a: 'Leo Fischer, the office manager, at offsite@brightwater.com.' },
        ] } },
        foot({ brand: 'Brightwater Company Offsite', text: 'Internal event page. Questions to offsite@brightwater.com.', links: L, cols: [{ title: 'Contact', lines: [mail('offsite@brightwater.com')] }], small: 'Brightwater internal' }),
      ] });
  }

  // ── Investor relations ──
  {
    const L = [{ id: 'figures', label: 'Key figures' }, { id: 'documents', label: 'Reports' }, { id: 'events', label: 'Calendar' }, { id: 'team', label: 'Leadership' }, { id: 'contact', label: 'Contact' }];
    T.push({ id: 'investor-relations', name: 'Investor Relations and Annual Report', category: INT, niche: 'Investor relations', style: 'magazine', width: 'wide',
      description: 'An investor relations page: hero with report facts, key figures with fill-in placeholders, a letter from the CEO, reports and filings to download, the financial calendar, leadership and an investor contact form.', tags: ['investor relations', 'annual report', 'investors', 'shareholders', 'financial results', 'ir', 'board', 'company'], goals: ['internal'],
      prompt: 'Investor relations page. Sober, factual, well ordered. Every figure must come from the company; never make numbers up.',
      sections: [
        nav('Brightwater Investor Relations', L, 'Annual report', '#documents'),
        { block: 'j-hero-int', c: { kicker: 'Investor relations', title: 'Annual report and *results*.', lead: 'Our results, reports and the dates that matter to shareholders. Figures on this page are placeholders until the company adds its own.', cta: { label: 'Download the annual report', href: '#documents' }, cta2: { label: 'Financial calendar', href: '#events' }, meta: [{ k: 'Fiscal year', v: 'January to December' }, { k: 'Next results', v: 'February 26' }, { k: 'Contact', v: 'ir@brightwater.com' }], photo: 'ir--building', alt: 'A glass office building seen from below' } },
        { block: 'j-figures', c: { kicker: 'Key figures', title: 'The year in *numbers*', intro: 'Add your audited figures here.', items: [
          { label: 'Revenue', value: '$ —', note: 'Add your figure' },
          { label: 'Operating profit', value: '$ —', note: 'Add your figure' },
          { label: 'Customers', value: '—', note: 'Add your figure' },
          { label: 'Employees', value: '—', note: 'Add your figure' },
        ], note: 'All figures come from the audited annual report.' } },
        { block: 'j-split', c: { id: 'letter', photo: 'ir--board', alt: 'A board meeting around a long table', kicker: 'Letter from the CEO', title: 'A year of *focus*.', paras: ['This year we chose to do fewer things and do them well. We simplified our product, invested in support and kept costs steady.', 'Next year we will keep that focus: better tools for the customers we already serve, and careful growth in new markets. Thank you for your trust.'], points: [{ title: 'Claire Morgan', text: 'Chief Executive Officer' }] } },
        { block: 'j-docs', c: { kicker: 'Reports', title: 'Reports and *filings*', action: 'Download', items: [
          { type: 'PDF', name: 'Annual report', date: 'Last fiscal year', href: '#' },
          { type: 'PDF', name: 'Q3 results', date: 'October 28', href: '#' },
          { type: 'PDF', name: 'Q2 results', date: 'July 29', href: '#' },
          { type: 'PDF', name: 'Corporate governance statement', date: 'This year', href: '#' },
          { type: 'SLIDES', name: 'Investor presentation', date: 'November', href: '#' },
        ] } },
        { block: 'j-events', c: { kicker: 'Calendar', title: 'Financial *calendar*', items: [
          { day: '26', month: 'Feb', title: 'Full-year results', time: '8:00', place: 'Webcast' },
          { day: '14', month: 'Apr', title: 'Annual general meeting', time: '14:00', place: 'Head office and online' },
          { day: '29', month: 'Apr', title: 'Q1 results', time: '8:00', place: 'Webcast' },
          { day: '28', month: 'Jul', title: 'Half-year results', time: '8:00', place: 'Webcast' },
        ] } },
        { block: 'j-people', c: { kicker: 'Leadership', title: 'Board and *leadership*', items: [
          { name: 'Claire Morgan', role: 'Chief Executive Officer' },
          { name: 'Martin Hale', role: 'Chief Financial Officer' },
          { name: 'Margaret Osei', role: 'Chair of the Board' },
          { name: 'David Lindqvist', role: 'Board member' },
        ] } },
        { block: 'j-about', c: { kicker: 'About', title: 'Brightwater in *brief*.', paras: ['Brightwater makes customer management software for small businesses. The company is owned by its founders, employees and a group of long-term investors.', 'We publish results every quarter and hold an annual general meeting each spring.'] } },
        { block: 'j-quote', c: { kicker: 'Contact', title: 'Investor *questions*.', lead: 'Our investor relations team answers shareholder and analyst questions.', info: [{ icon: 'mail', k: 'Email', v: 'ir@brightwater.com', href: 'mailto:ir@brightwater.com' }, { icon: 'phone', k: 'Phone', v: '555 0190', href: 'tel:5550190' }], email: 'ir@brightwater.com', subject: 'Investor question', formTitle: 'Ask investor relations', companyLabel: 'Organization', topics: ['Shareholder question', 'Analyst request', 'Annual general meeting', 'Other'], topicLabel: 'Topic', button: 'Send question' } },
        foot({ brand: 'Brightwater Investor Relations', text: 'Results, reports and shareholder information.', links: L, cols: [{ title: 'Contact', lines: [mail('ir@brightwater.com'), '555 0190'] }], small: '© Brightwater', legal: ['Disclaimer', 'Privacy'] }),
      ] });
  }

  if (typeof module !== 'undefined') module.exports = T;
  root.SBST_TEMPLATES9 = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);
