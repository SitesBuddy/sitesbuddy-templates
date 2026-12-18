/* FAQ content for the example pages (Robert 2026-12-18: most pages need an FAQ,
   5 questions each, answers as long as they need to be, in the niche's own voice).
   build.js puts these into the page: an existing FAQ block keeps its layout and
   gets these questions; a page without one gets the block named here, placed
   before its contact section. Facts must match the page (prices, hours, places). */
const F = {};
const q = (question, answer) => ({ q: question, a: answer });

/* ---------- Health, beauty, fitness ---------- */
F['studio-calm'] = { title: 'Before you book', items: [
  q('I have never done yoga or pilates. Is that OK?', 'Yes, and you will not be the only one. Most of our students started with Gentle flow and no experience at all. Every class has easier options for each pose, and the teacher will come over and show you how to adjust it so it feels right for your body today.'),
  q('What should I bring?', 'Comfortable clothes you can move in and a bottle of water. Mats, blocks, straps, bolsters and blankets are all here and cleaned after every class. For reformer classes we ask you to wear grip socks; you can buy a pair at the desk for $8 if you do not have them.'),
  q('Can I come if I am pregnant or have an injury?', 'Often yes. Please tell us when you book, or have a word with the teacher before class. Depending on how you feel and what your doctor or physio says, we will suggest the right class or a private session where we can plan everything around you.'),
  q('How does the 10-class card work?', 'You pay for nine classes and get ten. The card is valid for four months and works for every group class on the timetable, yoga or reformer. You can book with it in the app, and your balance shows after every booking.'),
  q('How do I cancel a class?', 'Cancel in the booking app up to 12 hours before the class starts and the class goes straight back on your card. Later than that we count it as used, because small groups mean someone else could have taken your place.'),
] };

F['outdoor-gym'] = { title: 'Good to know', items: [
  q('What happens if it rains?', 'We train anyway. Half the yard is covered, and the coach moves the session under the roof when the weather turns. We only cancel for storms or lightning, and if we do, the session goes back on your plan and you get a message by 5 am.'),
  q('I am not fit at all. Can I still join?', 'Yes, that is exactly who the free trial is for. Every exercise has an easier version, and the coach shows it to you before the group starts. Groups are 14 people at most, so the coach has time to watch your form and tell you when to rest.'),
  q('Where do I change and leave my things?', 'There are changing rooms with showers and lockers next to the entrance. Bring a padlock or borrow one at the desk. Towels are not provided, so pack one if you want to shower after training.'),
  q('Can I pause or cancel my plan?', 'Monthly plans run until the end of the month, so just tell us a week before and it stops. You can also pause any plan for up to a month a year, for vacations, injuries or a busy patch at work. There is no joining fee and no long contract.'),
  q('Do you have student or senior prices?', 'Yes. Students and people over 60 get a lower price on the Regular and Unlimited plans. Ask at the yard or call 555 0177 and bring a student card or ID when you sign up.'),
] };

F['golf-club'] = { title: 'Before your first round', items: [
  q('Do I need a handicap or a membership?', 'No. Hillside is a public club, so anyone can book a tee time. Complete beginners usually start on the 9-hole loop, and we ask new players to take one short lesson first so you know the basics of safety and pace of play.'),
  q('Is there a dress code?', 'Smart casual. A collared shirt or a neat top, golf pants, chinos or tailored shorts. Please no jeans or sports vests on the course. Soft-spike golf shoes or clean sneakers are both fine.'),
  q('Can I rent clubs and a cart?', 'Yes. The pro shop rents full sets and half sets for adults, junior sets for children, plus push carts. Book them together with your tee time so they are ready when you arrive, and pick them up at the shop from 8:00.'),
  q('How do lessons work?', 'Group lessons run on Saturday mornings for $25, with no more than six people per coach. Private lessons are $60 and can be booked any day of the week. Clubs for lessons are included, so you do not need your own set to start.'),
  q('Can I come just for lunch on the terrace?', 'Of course. The terrace restaurant is open to everyone from 11:00, golfers or not. It is a lovely spot for a long lunch with a view over the course, and there is free parking at the clubhouse.'),
] };

F['hair-studio'] = { title: 'Before your visit', items: [
  q('Do I need to book, or can I walk in?', 'Booking online is the surest way to get the time you want, but we keep a few walk-in slots every day for cuts and fringe tidies. If you are passing by, pop in and ask. Thursday evenings are the busiest, so book those ahead.'),
  q('How long does color take?', 'Root color takes about 90 minutes including the blow-dry. Balayage takes two and a half to three hours because every section is painted by hand. If it is your first color with us, we start with a free 10-minute consultation and a small strand test.'),
  q('Is the price on the list the final price?', 'For cuts, yes: the prices include a wash and a blow-dry. Balayage is shown as "from" because the time depends on the length and thickness of your hair. We always tell you the exact price before we start, never after.'),
  q('Do you cut children’s hair?', 'Yes, and children under 12 pay half price for cuts. We keep a booster seat and a few cartoons on the tablet for the little ones. Morning appointments usually work best for younger children.'),
  q('What if I need to cancel or I am running late?', 'You can cancel or move your appointment for free up to 24 hours before. If you are running late, give us a call on 555 0110: we will do our best to fit you in, though we may need to shorten the service.'),
] };

F['family-dental'] = { title: 'Good to know', items: [
  q('Do you see children?', 'Yes, from their very first tooth. Children’s check-ups are short and playful, and we let them sit in the chair, ride it up and down and meet the mirror before anything else happens. There is always a sticker at the end.'),
  q('I am nervous about the dentist. What can you do?', 'Tell us when you book, and we will plan a longer slot so nothing feels rushed. We explain each step before we do it, and you can raise your hand at any time to pause. Many of our patients started out nervous and now come in without a second thought.'),
  q('Will I know the price before treatment?', 'Always. After the check-up you get a written plan with every step and its price to take home. Nothing starts until you have agreed to it, and if anything changes during treatment we stop and tell you first.'),
  q('Can I pay in installments?', 'For treatment over $300 you can split the price into three monthly payments at no extra cost. Just ask at the desk when you get your plan. We accept cards, cash and bank transfer.'),
  q('What should I do if I am in pain?', 'Call us at 555 0120 as early in the morning as you can. We keep emergency slots every weekday for pain, swelling or a broken tooth, and an emergency visit costs $50. On Saturdays we are open for emergencies only.'),
] };

F['local-electrician'] = { title: 'Good to know', items: [
  q('How fast can you come?', 'For faults, usually the same day. Call before noon and we can normally be with you that afternoon. New installations like light fittings or an EV charger are booked within a week. If it is an emergency, such as burning smell or sparks, switch off the main breaker and call us straight away.'),
  q('What does the call-out price include?', 'The $60 call-out covers coming to you, finding the fault and the first hour of work. Most small repairs are done within that hour. Parts are extra, and we always tell you the price of parts before we fit them.'),
  q('Do you give free quotes?', 'Yes, for installations and bigger jobs. Send us a few photos of the fuse board or the room and what you have in mind, and we will reply with a price. For larger work we come and look on site at no charge.'),
  q('Are you licensed and insured?', 'Yes. Both of us are fully licensed electricians, and we carry public liability insurance. After a fuse board upgrade or new wiring you get a safety test certificate, which you may need for your insurer or when you sell the house.'),
  q('Which areas do you cover, and how can I pay?', 'We cover the city and towns up to 30 km away. You can pay by card, cash or bank transfer, and you always get a proper invoice with every job listed.'),
] };

F['bookkeeper'] = { title: 'Common questions', items: [
  q('Which software do you use?', 'We work in the bookkeeping tool you already have, or set one up for you if you are starting fresh. You never have to install anything yourself: you send invoices and receipts by email or photo, and we do the rest.'),
  q('How do I switch from my current accountant?', 'Switching is free and takes about two weeks. Once you say yes, we contact your old accountant, collect your records and check that everything is up to date. You do not have to have an awkward conversation: we handle it politely.'),
  q('My books are behind. Can you fix old records?', 'Yes, this happens more often than you think. We look at what is missing and give you a one-off price to bring everything up to date, before your monthly plan starts. No judgement, just a clean start.'),
  q('What happens if I go over my invoice limit?', 'Nothing dramatic. If you go over in one busy month, we simply carry on. If it happens for three months in a row, we will suggest moving to the next plan, and you decide.'),
  q('Do I need to come to your office?', 'No. Everything works online, and your monthly report call can be on video or by phone. That said, you are always welcome at 56 Station Road for a coffee and a chat about your numbers.'),
] };

/* ---------- Food and drink, places, events ---------- */
F['dinner-restaurant'] = { block: 'faq-accordion', kicker: 'Good to know', title: 'Before you come', items: [
  q('Do I need to book a table?', 'We recommend it, especially on Friday and Saturday. We keep a few seats at the counter by the fire for walk-ins, first come first served. For groups of seven or more, please call 555 0150 so we can set up the long table for you.'),
  q('Can you cook for allergies or a vegetarian diet?', 'Yes. Tell us when you book and again when you sit down. The menu changes every week, so the kitchen plans around you on the day: there is always at least one vegetarian main from the fire, like the celeriac steak.'),
  q('What is the chef’s menu?', 'Five courses chosen by Daniel from what the farmers brought that week, for $58 per person. You can add a wine pairing for $35, with natural wines picked to go with each course. The whole table needs to order it, and it takes about two and a half hours.'),
  q('Do you have Sunday lunch?', 'Yes, every Sunday from 12:00 to 16:00. It is a slower, family-style lunch with dishes to share in the middle of the table. Children are very welcome, and we have high chairs and a smaller plate for them.'),
  q('Can we book the whole room for a private event?', 'Yes, from Wednesday to Saturday. The room seats 40 people, and we create a menu with you in advance. Email table@ember.com with your date, the number of guests and what you are celebrating.'),
] };

F['seaside-villa'] = { title: 'Before you book', items: [
  q('How long is the minimum stay?', 'Three nights for most of the year, and seven nights in July and August, when arrivals are on Saturdays. If you want a shorter stay in a gap between bookings, just ask: we are happy to fill a free weekend.'),
  q('How far is the beach, and do we need a car?', 'The beach is a ten-minute walk down a quiet lane. The village shop, a bakery and two restaurants are within fifteen minutes on foot. A car is handy for day trips along the coast, and there is one private parking space next to the house.'),
  q('What is in the house?', 'Three bedrooms with linen sheets, blackout shutters and air conditioning, two bathrooms, a full kitchen, washing machine and fast Wi-Fi. Outside there is the terrace with a long table under the vines, a barbecue and loungers facing the bay. Towels, beach towels and bed linen are included.'),
  q('Can we bring a dog?', 'Small dogs are welcome for $15 a night. The garden is fenced, and there is a dog-friendly beach about a kilometre along the coast. Please let us know when you book so we can leave a water bowl and a blanket.'),
  q('How do payment and cancellation work?', 'You pay 30% to confirm the booking and the rest two weeks before arrival. If you cancel more than 30 days before, you get the 30% back in full. Booking directly with us is always cheaper than booking through a travel website.'),
] };

F['wedding-photos'] = { block: 'faq-split', kicker: 'Questions', title: 'Couples often ask', cta: { label: 'Check your date' }, items: [
  q('How far ahead should we book?', 'Most couples book 9 to 15 months before the wedding, and summer Saturdays go first. That said, I sometimes have a weekday or a winter date free at short notice, so it is always worth asking. A date is held for you once the contract is signed and the deposit is paid.'),
  q('Do you travel?', 'Yes, I photograph weddings everywhere. Within two hours of the coast, travel is included. For anything further, I charge travel and one night of accommodation at cost, and I tell you the total before you book.'),
  q('Will you tell us how to pose?', 'Barely. Most of the day I stay in the background and photograph what really happens. For portraits we take a short walk together, about twenty minutes, and I give you simple things to do, like walking, talking or holding hands, so the photos look like you and not like a pose.'),
  q('When do we get our photos?', 'You get a sneak peek of 20 photos within a week, and the full online gallery within four weeks. You can download every photo in high resolution and share the gallery with family and guests. Printed albums can be added at any time.'),
  q('How does payment work?', 'A 30% deposit holds your date, and the rest is due two weeks before the wedding. If the wedding has to move, the deposit moves with it to a new date when I am free.'),
] };

F['interior-studio'] = { title: 'Good to know', items: [
  q('Do we have to redo the whole house?', 'Not at all. Many projects are a single room, or even just a color and materials plan. A two-hour home consultation for $150 is a good place to start: we walk through the space, talk about what bothers you, and you get notes and ideas the next day.'),
  q('How do you handle the budget?', 'We agree on a budget together before any design work starts, and every option we show you fits inside it. The design comes with a full price list, item by item, so you can see where the money goes and choose where to save or spend.'),
  q('Can we keep our own furniture?', 'Yes, and we usually encourage it. Good pieces you already love give a room its character. We plan around them, and suggest new things only where they make a real difference.'),
  q('Can we use our own builder?', 'Of course. We send your builder clear drawings, a materials list and specifications they can work from, and we are happy to answer their questions during the works. On full-home projects we also visit the site to check the details.'),
  q('Do you work outside the city, and how far ahead do you book?', 'We work anywhere within a day’s drive, and online for single rooms, with a video call and a box of samples by post. We usually book new projects four to six weeks ahead.'),
] };

F['maths-tutor'] = { title: 'Parents often ask', items: [
  q('What age and level do you teach?', 'I teach students from 10 to 18, from primary school arithmetic up to the state graduation exam. Before we start, the free trial lesson shows me where your child is, what feels hard and what they already know well, so we never waste time on the wrong topics.'),
  q('Do online lessons really work?', 'Yes. We use a shared online whiteboard where we both write and draw, and I save the notes after every lesson. Many students find it easier to focus at home, and nobody has to drive across town. If you prefer, I also teach in person in the city.'),
  q('How will I know if my child is making progress?', 'After every lesson you get a short note about what we covered and what to practice. On the Weekly plan you also get a short monthly report. Most parents notice calmer homework evenings first, and better test results a few weeks later.'),
  q('What if we miss a lesson?', 'Cancel at least 24 hours before and we move the lesson to another day that week. Later cancellations count as a lesson, unless your child is ill: then just send me a message and we will find a new time.'),
  q('Can we pause in the summer or during exams?', 'Of course. The Weekly plan can be paused for any month you like. Many families pause in July and August and start again two weeks before school, with a short review lesson to warm up.'),
] };

F['food-bank'] = { title: 'Getting food, giving food', items: [
  q('How do I get food?', 'Come to the community hall on Saturday between 11:00 and 13:00 and bring a bag. There are no forms and no questions: if you need food, you are welcome. If you cannot come on Saturday, call 555 0200 and we will try to arrange a pick-up during the week.'),
  q('What kind of food do you give out?', 'Mostly fresh food that shops and markets cannot sell: fruit, vegetables, bread, dairy and some packaged food. What we have changes every week. We always try to include something for children and basics like pasta, rice and tinned food.'),
  q('My shop has extra food. Can you take it?', 'Yes, please! Call us and we will pick it up the same day. We take fresh, chilled and packaged food that is still safe to eat. Our drivers bring crates and cool boxes, so you do not need to pack anything.'),
  q('How can I volunteer?', 'Come along on a Saturday at 9:00 to sort and pack food for two hours, or drive for us on weekday evenings to collect from shops. No experience needed, someone will show you what to do. Children can help from 14 with a parent and from 16 on their own.'),
  q('Where does my donation go?', 'Every dollar goes to running costs: fuel for the pick-ups, boxes, bags and fridge repairs. $10 pays for fuel and boxes for one week. We share a short report every year showing what came in and where it went.'),
] };

F['workshop-day'] = { title: 'Good to know', items: [
  q('Do I need any experience?', 'No. The day is made for busy business owners, not tech experts. You pick one thing you want finished, like a simple website, a set of product photos or a month of social posts, and a coach sits with you at your table until it is done.'),
  q('What should I bring?', 'Your laptop and charger, your logo if you have one, and a few photos of your business or products on your phone. If you want to work on a website, bring the texts you already have, even rough ones. We bring Wi-Fi, extension cables, coffee and lunch.'),
  q('What is included in the ticket?', 'The whole day from 9:30 to 17:00: short demos, hands-on coaching with one of five coaches, lunch made by a local café, and coffee and snacks all day. There are 40 seats, so every coach works with about eight people.'),
  q('Can I get a refund if I cannot come?', 'Yes, you get a full refund up to 7 days before the event. After that we cannot refund, but you can pass your ticket to a colleague or friend: just email us their name.'),
  q('Will I get an invoice for my business?', 'Yes, every ticket comes with an invoice for your business. Add your company name and tax number when you buy, or email us afterwards and we will send a corrected one.'),
] };

F['app-launch'] = { title: 'Before you start', items: [
  q('Is the Small plan really free?', 'Yes, forever, for teams of up to five people. You get the weekly board, time-off requests and the phone app. You only pay when your team grows past five people and you want extras like shift swaps and reports.'),
  q('Do I need a card for the trial?', 'No. The 14-day trial of the Team plan starts without a card. If you decide to stay, you add a card at the end; if not, your account simply moves to the free Small plan and nothing is lost.'),
  q('Can I import our current schedule?', 'Yes. Copy your list of people from a spreadsheet and paste it in: Planwell sets up the team for you. Recurring shifts can be copied from one week to the next with one click, so you only plan your usual week once.'),
  q('Does my team need to install anything?', 'They can use the free phone app or any browser. Each person gets an invite by email or text message, and they see their own shifts and tasks as soon as they join. They get a notification when the plan changes.'),
  q('Where is our data stored, and can we leave?', 'Your data is stored on secure servers in the EU and backed up every day. You can export everything to a spreadsheet at any time, and if you close your account we delete your data within 30 days.'),
] };

/* ---------- Home, trades, professional ---------- */
F['home-renovation'] = { block: 'faq-accordion', kicker: 'Questions', title: 'Before you start a renovation', items: [
  q('How much will my renovation cost?', 'It depends on the size of the room, what stays and what moves, and the finishes you choose, so we do not give prices over the phone. After the site visit you get a written scope with a realistic budget range. Before any work is booked, we agree a fixed price for the scope, and we tell you straight away if something found behind a wall changes it.'),
  q('How long does a kitchen or bathroom take?', 'A typical bathroom takes three to four weeks on site, and a kitchen four to six weeks, once materials have arrived. Whole-home work is planned room by room. Your timeline is written into the scope, and your site lead updates you every week if anything shifts.'),
  q('Can we live in the house during the work?', 'Usually, yes. We seal off the work area with dust screens, protect floors and keep a clear path through the house. For a kitchen, we can set up a temporary sink and worktop so you can still make breakfast. For whole-home work, we plan the order so you always have a working bathroom.'),
  q('Who will actually be in our home?', 'One site lead runs your project from start to finish and is your single point of contact. They work with a small group of local trades we have used for years: plumbers, electricians, tilers and joiners. You always know who is coming and when.'),
  q('Is the work guaranteed?', 'Yes. Our workmanship is guaranteed for two years after handover, and appliances and fittings carry their own manufacturer warranties, which we hand over in one folder. If something is not right, call your site lead and we come back to fix it.'),
] };

F['strategy-consultant'] = { block: 'faq-split', kicker: 'Questions', title: 'Before we talk', cta: { label: 'Book an intro call' }, items: [
  q('What kind of companies do you work with?', 'Mostly founder-led companies with 10 to 150 people, at a point where the old way of deciding no longer works: a new offer, a fast-growing team, or a choice that keeps getting pushed to the next meeting. I work with the founder and the leadership team, not with the whole company at once.'),
  q('What happens in the intro call?', 'It is 30 minutes, free, and there is no pitch. You tell me what is changing and what feels stuck. I ask questions and tell you honestly whether I think I can help, and if not, who might. If it is a fit, I send a short proposal within two working days.'),
  q('How is a strategy intensive run?', 'It is one full day with you and up to five people from your team. Before the day, I talk to each person for 30 minutes and read what you send me. On the day we name the real problem, test the options and agree priorities. You leave with a written 90-day plan, and we have a follow-up call a month later.'),
  q('How do you charge?', 'Every engagement has a fixed fee agreed up front, so nobody watches the clock. Intensives and positioning projects are priced per project. Leadership advisory is a monthly fee for a set number of sessions, and you can stop with one month’s notice.'),
  q('Do you work in person?', 'Most work happens online, and it works well. For intensives I often travel to you, because a full day in one room changes the conversation. Travel costs are agreed in the proposal before anything is booked.'),
] };

F['property-advisor'] = { block: 'faq-cards', kicker: 'Questions', title: 'Buyers and sellers often ask', items: [
  q('How do you work with buyers?', 'We start with a long conversation about the life you want the home to support: work, school, quiet, light, space. I then search on and off the market, view homes first so you only see the serious ones, and negotiate the price and terms with you, step by step.'),
  q('What does it cost to sell with you?', 'I charge a percentage of the final sale price, agreed in writing before we start, and nothing if the home does not sell. Photography, floor plans and preparing the listing are included. I will also tell you honestly if I think a small repair or a fresh coat of paint will earn more than it costs.'),
  q('How do you set the asking price?', 'I look at what similar homes nearby actually sold for, not what they were listed at, and at what buyers are asking for right now. You get a written price advice with the reasons behind it. We agree the asking price together.'),
  q('How long does it take to buy or sell?', 'A well-priced home often sells in four to eight weeks. Buying depends on how specific your wish list is. Most of my buyers find their home within three months. From an agreed sale to the keys usually takes another one to three months.'),
  q('Can you help me buy if I live abroad?', 'Yes. Many of my clients are moving from another city or country. I do video viewings, send detailed notes on every home, and handle the local steps for you. You only travel when there is a home worth seeing in person.'),
] };

F['skincare-shop'] = { block: 'faq-accordion', kicker: 'Questions', title: 'Good to know before you order', items: [
  q('Which product should I start with?', 'If you are not sure, start with the Cloud Rest Cream: it suits almost every skin type and is gentle enough for reactive skin. If your skin feels tight after washing, add the Soft Start Cleansing Balm. Or send us one sentence about how your skin feels, and we will reply with a short routine for free.'),
  q('Is it suitable for sensitive or reactive skin?', 'Our formulas are short and fragrance-free, and we print every ingredient with the reason it is there. That said, every skin is different. Try a small amount on the inside of your arm for two days before using it on your face, especially if you react easily.'),
  q('How long does a jar last once opened?', 'Because we make small batches without harsh preservatives, use each product within six months of opening. A jar of cream used morning and evening lasts about two months, the face oil about three months, and the balm about two months.'),
  q('How fast is delivery?', 'We pack orders by hand and send them within two working days. Delivery is free on orders over $45. You get a tracking link by email as soon as your parcel leaves our workshop.'),
  q('What if a product does not suit me?', 'Tell us within 30 days and we will refund you, even if the jar is opened. We would also like to hear how your skin reacted, so we can suggest something that works better, or tell you honestly if our products are not the right fit.'),
] };

F['personal-coach'] = { block: 'faq-split', kicker: 'Questions', title: 'Before your first session', cta: { label: 'Book your call' }, items: [
  q('I have tried and quit before. Why would this be different?', 'Because the plan changes when your life does. Most people do not quit because they are lazy, but because the plan only worked in a perfect week. We build sessions you can do when you are tired, busy or traveling, so a missed week stays a missed week and does not turn into a missed year.'),
  q('Do I need to be fit to start?', 'No. Your first sessions are about learning the basic movements well, at a pace that suits you. We check old injuries, how you sleep and how much time you really have, and start from there.'),
  q('What happens in the 20-minute call?', 'We talk about what you want to feel stronger for, what made training hard to keep up before, and what your week looks like. There is no workout and no hard sell. If it is not the right fit, I will tell you and point you to something better.'),
  q('How does online coaching work?', 'You get a simple plan in an app, with short videos for each exercise. You film one or two sets when you want feedback on your form, and we have a weekly check-in by message. It works in any gym, or at home with a few dumbbells.'),
  q('Where do in-person sessions take place?', 'In a small private training studio in town, on weekday mornings, evenings and some Saturdays. Partner sessions run in the same studio. Sessions last 50 minutes, so you can fit them before work or in a long lunch break.'),
] };

F['event-venue'] = { block: 'faq-cards', kicker: 'Questions', title: 'Couples often ask', items: [
  q('Can we bring our own caterer and suppliers?', 'Yes. The Old Press Hall has a full kitchen for your caterer, and we share a list of caterers, florists and musicians who know the estate well. You are free to bring your own: we simply ask for their details a month before the wedding.'),
  q('What happens if it rains?', 'Every wedding has a wet-weather plan. The ceremony moves to Lantern Court, which is covered and seats up to 180, and drinks move into the hall. Your venue host decides with you on the morning, so you are not worrying about the forecast all week.'),
  q('Where do our guests sleep?', 'The Full weekend package includes 18 guest rooms for two nights, enough for about 36 guests. For the Small wedding, six rooms are included. We also have a list of nearby guesthouses, all within a ten-minute drive.'),
  q('Is there a time limit for music?', 'Music in the hall finishes at 23:30. After that the bar moves to Lantern Court for quieter music and late-night pizza, so guests can keep celebrating while the rooms stay quiet for those who want to sleep.'),
  q('How do we book a viewing and hold a date?', 'Send us your preferred date and guest count, and we reply within two working days with availability, the full pricing guide and times for a private walk-through. A date is held once the contract is signed and the deposit is paid.'),
] };

/* ---------- Shops, food, local services ---------- */
F['farm-box'] = { block: 'faq-split', kicker: 'Questions', title: 'How the farm box works', cta: { label: 'Order this week’s box' }, items: [
  q('How do I order?', 'Email or message us your list before midnight on Thursday. Pick anything from this week’s list, in any amount, and tell us your name and phone number. You get a short reply to confirm, and if something sells out we tell you before Saturday.'),
  q('When and where do I pick up?', 'Every Saturday between 8:00 and 12:00 at the farm gate on Farm Lane. Your order waits in a labeled bag with your name on it. If you cannot make it, a neighbor or friend can collect it for you: just tell us their name.'),
  q('How do I pay?', 'You pay at the gate when you collect, by card or cash. There is no subscription and no minimum order, so you only buy what you want each week.'),
  q('Why does the list change every week?', 'Because we only sell what is ready in our fields. Everything is picked on Friday morning or on the morning of pickup, so the list follows the seasons: salads and greens in spring, tomatoes and courgettes in summer, squash and roots in fall.'),
  q('Do you use sprays or chemicals?', 'We grow without synthetic pesticides or fertilisers, using compost, crop rotation and a lot of hand weeding. We are a small farm and not certified organic, but you are welcome to walk around the fields on a Saturday and ask us anything.'),
] };

F['aquarium-shop'] = { block: 'faq-accordion', kicker: 'Questions', title: 'First-tank questions', items: [
  q('I have never kept fish. Where do I start?', 'Start with a conversation, not a fish. Tell us where the tank will go, how much time you have each week and what you like the look of. We suggest a tank size and a simple plan, and you go home with clear care notes. The Planted starter at $149 is the most popular way to begin.'),
  q('Why can I not take fish home on the first day?', 'A new tank needs about four weeks to "cycle": good bacteria grow in the filter and make the water safe. Fish added too early often get sick. During that time we test your water for free, and we tell you when it is ready and which fish to add first.'),
  q('How much work is a tank each week?', 'About 20 minutes: a partial water change, a quick wipe of the glass and a look at the plants. Feeding takes a minute a day. If you prefer, our Tank care visit from $45 does all of it for you, with a short care note after every visit.'),
  q('Can you look after my tank while I am on vacation?', 'Yes. We offer holiday feeding visits for local customers, or we can set up an automatic feeder and show you how to use it before you go. Book at least a week ahead in summer and around holidays.'),
  q('Can you test my water?', 'Yes, for free. Bring a small sample in a clean bottle, taken from the tank rather than the tap. We test it while you wait and explain the results in plain words, with one or two things to change if needed.'),
] };

F['cooking-course'] = { title: 'Before you enroll', items: [
  q('Do I need to be vegan or vegetarian?', 'No. Most students simply want to eat more plants, cook more at home or have a few good meat-free dinners in their week. The course teaches techniques, not rules, so you can use them however you like.'),
  q('How much time does it take each week?', 'Plan for about two hours a week: around 40 minutes of short video lessons, plus cooking one or two recipes you would make for dinner anyway. The live Q&A is one hour, and it is recorded if you cannot make it.'),
  q('What if I miss a live session?', 'Every Q&A is recorded and added to the course the same day. You can post your question in the group beforehand, and Maya will answer it in the session. You keep lifetime access, so you can catch up whenever you want.'),
  q('What do I need in my kitchen?', 'A normal home kitchen: a good knife, a chopping board, a big pan, a pot and an oven tray. No blender or special gadgets are needed. Each week comes with a printable shopping list that fits in one trip to an ordinary supermarket.'),
  q('Can I get a refund?', 'Yes. If the course is not for you, email us within 30 days of the start and you get a full refund, no questions asked.'),
] };

F['class-page'] = { title: 'The questions worth answering once.', items: [
  q('Drop-off, pick-up and absence', 'Doors open at 08:35 and lessons start at 08:45. Please report any absence to the school office before 09:00. At the end of the day, children are handed over at the classroom door. If someone new is picking up your child, let the office know in the morning.'),
  q('Homework and extra practice', 'Homework is short: daily reading and one small math activity a week. Extra practice is always optional and can be found under Resources. If homework is causing stress at home, tell me, and we will find a way that works for your family.'),
  q('What to bring every day', 'A named water bottle, a healthy snack for the morning break and a reading book. On Tuesdays children come in gym clothes. Please label sweaters and coats: the lost property box fills up fast.'),
  q('Birthdays, treats and allergies', 'We have children with nut allergies in our class, so please do not send in food containing nuts. For birthdays, children are welcome to bring a book to donate to the class library instead of sweets, and we will read it together.'),
  q('When you need Ms. Carter', 'Use the family form for non-urgent questions, and I will answer within two school days. For anything urgent, like a change in pick-up or a worry about your child that day, call the school office and they will pass the message on straight away.'),
] };

F['corner-bakery'] = { block: 'faq-cards', kicker: 'Questions', title: 'Good to know', items: [
  q('Can I order a cake?', 'Yes, with two days’ notice. Choose from our chocolate, lemon or carrot cake, in sizes for 8, 12 or 20 people. Order in the shop, by phone on 555 0140 or by email, and tell us if you would like a short message on top.'),
  q('Can I reserve bread?', 'Yes. Sourdough often sells out by late morning, so call or ask at the counter and we will keep a loaf aside with your name on it until 13:00. Regulars can also have a standing weekly order.'),
  q('Do you have gluten-free or vegan options?', 'We always have at least one vegan bake on the counter, and oat milk comes at no extra charge for any coffee. We are not a gluten-free kitchen, because flour is everywhere in a bakery, so we cannot promise anything is completely free from gluten.'),
  q('Can I work from the café?', 'Of course, there is Wi-Fi and a few tables near sockets. On weekday mornings it is quiet and perfect for a laptop. On Saturdays we are busy with breakfast, so we ask laptop guests to share tables.'),
  q('Do you deliver or cater for offices?', 'We bring pastry boxes and coffee for meetings and breakfasts nearby, Monday to Friday. Order by 14:00 the day before. Email hello@crumbandco.com with the number of people and the time.'),
] };

F['home-cleaning'] = { title: 'Good to know', items: [
  q('Do I need to be home when you clean?', 'No. Many of our customers leave a key or a door code. Keys are labeled with a number, never your address, and stored in a locked box. We lock up when we leave and send you a message that the clean is done.'),
  q('Will I get the same cleaner every time?', 'Yes, for regular cleans. Your cleaner learns how you like things done and where everything goes. If they are ill or on vacation, we send a colleague and tell you their name in advance.'),
  q('Do you bring the cleaning products?', 'Yes, all products and equipment are included, and we use eco-friendly products by default. If you prefer your own products, or someone at home has allergies, just tell us and we will use what you choose.'),
  q('What if I am not happy with something?', 'Tell us within 24 hours, with a photo if you can, and we come back to fix it for free. We would rather hear about a missed corner than lose a customer over it.'),
  q('Can I skip or cancel a clean?', 'Yes. You can skip a week or move a clean with 48 hours’ notice, at no cost. There is no contract for regular cleans: if you want to stop, just tell us before your next visit.'),
] };

F['plumber-handyman'] = { title: 'Before you call', items: [
  q('How fast can you come?', 'For emergencies, like a burst pipe or no water at all, usually within a few hours, every day from 7:00 to 22:00. Other jobs are normally booked within a few days. While you wait for a leak, turn off the water at the main stopcock, often under the kitchen sink.'),
  q('Can I send a photo first?', 'Yes, please do. Send a photo or a short video of the problem, and for many common jobs I can give you a price straight away. It also means I bring the right parts and fix it on the first visit.'),
  q('Are the prices on the list fixed?', 'They are starting prices for the most common jobs, and they include the first half hour of work. I always tell you the full price before I start, including any parts. If I find something unexpected, I stop and ask before doing more.'),
  q('Do you do small handyman jobs too?', 'Yes. Shelves, doors that stick, flat-pack furniture, curtain rails and other small fixes are charged by the hour at $55. Make a list of everything that needs doing, and I will get through as much as possible in one visit.'),
  q('How can I pay?', 'Card, cash or bank transfer, with a proper invoice that lists the work and the parts. For bigger jobs I may ask for the cost of parts upfront.'),
] };

F['law-office'] = { title: 'Fees and practical questions', items: [
  q('What does a first meeting cost?', 'A one-hour first meeting costs $150. You leave with a written summary of your situation, your options and the likely cost of each. If you decide to go ahead with us, we take the $150 off the final bill.'),
  q('Do you work with fixed fees?', 'Yes, for wills, powers of attorney, property sales and standard contracts. You know the full price before we start. For matters that are hard to predict, like a dispute, we give you an estimate and update you before it changes.'),
  q('What should I bring to the first meeting?', 'Any documents that relate to your question, such as contracts, letters, deeds or an earlier will, plus a short list of the questions you want answered. If you are not sure what is relevant, bring it anyway. We will sort through it together.'),
  q('Is what I tell you confidential?', 'Yes, completely, from your first call, even if you decide not to work with us. We only share information with others, such as a bank or the other side, when you have agreed to it.'),
  q('Can we meet online?', 'Yes. Meetings can be in the office or by video call. Many documents can be signed by secure e-signature where the law allows it. Some notarial documents must be signed in person, and we tell you in advance when that is the case.'),
] };

F['car-garage'] = { title: 'Good to know', items: [
  q('Do you work on all makes and models?', 'Yes, gas, diesel and hybrid cars of all makes, including newer cars still under the maker’s warranty. A service with us keeps your warranty valid, as long as it follows the maker’s schedule. We use parts of matching quality and note everything in your service book.'),
  q('Will you call before doing extra work?', 'Always. If we find something beyond what you booked, we call you, explain what we found and give you the price. Nothing extra is done without your OK. If a repair can safely wait, we tell you that too, so you can plan for it.'),
  q('How long will my car be in the garage?', 'Most services, brake jobs and diagnostics are ready the same day if you drop the car off in the morning. For bigger repairs that need parts ordered, we give you a time estimate on the phone and keep you updated.'),
  q('Can I wait, or do you have a courtesy car?', 'For short jobs like a tire change or a quick check, you are welcome to wait: we have coffee and Wi-Fi. For longer repairs we have one small courtesy car, free of charge. Book it together with your repair, as it goes quickly.'),
  q('Can you store my winter or summer tires?', 'Yes. We swap your tires, check the tread and pressure, clean the wheels and store your second set until next season. Book your swap early in fall and spring, when it gets busy.'),
] };

F['pet-clinic'] = { title: 'Before your visit', items: [
  q('Which animals do you see?', 'Cats, dogs and small pets like rabbits, guinea pigs and ferrets. For birds and reptiles we can give first advice, and we refer you to a specialist colleague if needed. Grooming is for dogs and cats only.'),
  q('What if it is an emergency?', 'Call us right away on 555 0190. We keep emergency slots every day between 8:00 and 19:00, and we will tell you on the phone whether to come in straight away. Outside opening hours, our answering message gives the number of the nearest night clinic.'),
  q('My dog is nervous. Can you help?', 'Yes, and many of our patients started out nervous. Tell us when you book, and we will plan a quiet time with no waiting room. We go slowly, use lots of treats and let your dog sniff around first. For very anxious pets, a short "happy visit" with only treats and cuddles can help before the real one.'),
  q('How often does my pet need vaccines?', 'Puppies and kittens need a short series in their first months, which we plan at the Puppy and kitten start visit. After that, most adult pets need a yearly check-up with a booster. We send you a reminder a few weeks before it is due.'),
  q('How long does grooming take, and can I stay?', 'A full groom takes about 90 minutes for a small dog and longer for big or long-haired breeds. Most pets relax better when their owner is not in the room, so we suggest you drop off and we will call you 15 minutes before they are ready.'),
] };

F['physio-studio'] = { title: 'Good to know', items: [
  q('Do I need a doctor’s referral?', 'No, you can book directly. If you have letters, scans or notes from your doctor or a surgeon, bring them to your first assessment. They help us understand what is going on and plan safely.'),
  q('What happens in the first assessment?', 'It takes 60 minutes. We talk about where it hurts, since when and what you want to get back to. Then I do gentle movement tests to find the cause, not only the sore spot. You get your first treatment, two or three exercises for home, and a written plan.'),
  q('How many sessions will I need?', 'It depends on the problem, but most people need three to six sessions, spread over a few weeks. My goal is that you need me less, not more. If you are not improving after three sessions, I tell you honestly and suggest a next step.'),
  q('What should I wear?', 'Comfortable clothes you can move in, like shorts and a T-shirt, or a sports top. For back and neck problems, a loose top helps. There is a private room to change in if you come straight from work.'),
  q('Can I claim it on insurance?', 'Many health insurers cover physiotherapy, and some also cover sports massage. You get a detailed receipt after every session to send to your insurer. Check your policy first, as cover is different for every plan.'),
] };

F['nail-salon'] = { block: 'faq-accordion', kicker: 'Questions', title: 'Before your appointment', items: [
  q('How long does a gel manicure last?', 'Up to three weeks, depending on how fast your nails grow and how much you use your hands. Wearing gloves for cleaning and washing up helps a lot. If a nail chips within five days, come back and we fix it for free.'),
  q('Can I walk in?', 'Often, yes. Ask at the desk: we usually have a free chair on weekday afternoons. Evenings and Saturdays fill up fast, so book online if you want a fixed time.'),
  q('How long do the treatments take?', 'A classic manicure takes about 40 minutes, a gel manicure about an hour, and a pedicure about 50 minutes. Nail art adds 10 to 30 minutes depending on the design. Bring a photo of the look you want, and we will tell you the time and price before we start.'),
  q('How do you keep things clean?', 'Every client gets freshly cleaned and sterilized metal tools, and files and buffers are new for each person. Foot baths are cleaned and disinfected after every pedicure. Ask us anytime: we are happy to show you.'),
  q('What if I need to cancel?', 'Please let us know at least 24 hours before, by phone or online, so we can offer your time to someone else. Gift cards are available at the desk and are valid for a year.'),
] };

F['community-church'] = { title: 'Your first visit', items: [
  q('What happens on a Sunday?', 'The gathering starts at 10:30 and lasts about an hour. There is music, a short talk about faith and everyday life, and time to sit quietly. Afterwards, everyone is invited for coffee and cake in the hall. Nobody will ask you to stand up or say anything.'),
  q('What should I wear?', 'Whatever you are comfortable in. Some people dress up, many come in jeans. What matters is that you are here, not what you are wearing.'),
  q('What about my children?', 'Children are welcome in the main hall, and there are crayons and quiet toys by the door. Children under ten can also go to the kids’ corner with our trained, background-checked volunteers, with stories, songs and crafts. You will get a sticker with a number so we can find you if needed.'),
  q('Do I need to be religious to come?', 'Not at all. Some of our community have believed for a lifetime, some are curious and some come for the meal and the company. Everyone is welcome to join in as much or as little as they like.'),
  q('How can I help?', 'There are lots of ways: cooking or serving at the Wednesday meal, packing groceries at the Saturday food pantry, singing in the choir or welcoming people at the door. Ask anyone with a name badge, or send us an email, and we will find something that suits you.'),
] };

F['club-open-day'] = { title: 'Practical info', items: [
  q('Who can come?', 'Every child aged 6 to 14 is welcome, whether they have played before or not. Brothers and sisters outside that age range can join the family games on the lawn. You do not need to be a member, and there is no sales pitch at the end.'),
  q('What should kids bring?', 'Sports clothes, sneakers, a water bottle and sun cream. If they have their own football boots or tennis racket they can bring them, but we provide all the equipment, so no kit is needed. A hat is a good idea if it is sunny.'),
  q('Do parents need to stay?', 'Yes, for children under 10. Older children can be dropped off, as long as a parent is reachable by phone. Parents are welcome to watch every session from the sidelines, and coffee is on sale by the clubhouse.'),
  q('What if it rains?', 'The day goes ahead. If it rains, we move football and tennis into the sports hall and keep golf on the covered practice area. Check this page on the morning of the event for any changes.'),
  q('Is it really free, and why should we sign up?', 'Yes, it is completely free. Signing up just helps us plan the groups, so we have enough coaches and the right equipment for every age. You can still come on the day without signing up, but your child may have to wait for a free group.'),
] };

/* ---------- Classes and schools (k-faq keeps its side card; title may use *word*) ---------- */
F['zumba-party'] = { items: [
  q('I have never danced. Can I really join?', 'Yes! Most people in class started with zero dance experience. The songs repeat the same few steps, so by the second chorus your feet know what to do. Stand near the back for your first class, follow Carla and just keep moving. Nobody is watching you, everyone is too busy having fun.'),
  q('How fit do I need to be?', 'Not fit at all. You go at your own pace: make the moves smaller, march on the spot or grab some water whenever you need a break. If you are new to exercise or coming back after a while, Zumba Gold is a gentle place to start.'),
  q('Which class should I pick first?', 'Zumba Classic is the best all-round start: 60 minutes of easy Latin steps. Zumba Gold is gentler and great for beginners and active older adults. Zumba Step adds a low step for stronger legs, so try it once you know the basics. The Wednesday Lunch Express is a quick 30-minute burst.'),
  q('Is there a changing room?', 'Yes, with lockers and a shower, so you can come straight from work or head back to the office after Lunch Express. Bring a small padlock for the locker, and a towel: it gets warm in here, in the best way.'),
  q('How do the passes work?', 'Your first class is free, no card needed. After that, pay $12 per class, get a 10-class pass for $99 that lasts three months and can be shared with a friend, or go Unlimited for $59 a month and come to every class. Unlimited can be canceled any time.'),
] };

F['salsa-nights'] = { items: [
  q('Do I need a partner?', 'No. Most of our students come alone. We rotate partners every few minutes in class, so you dance with everyone and learn faster. If you do come as a couple, you can always choose to stay together. Rotating is always optional.'),
  q('I have two left feet. Is salsa for me?', 'Absolutely. Level 1 starts with how to hear the beat and walk the basic step, slowly and without music at first. By week three most people are doing their first turns. Rosa and Luis have taught hundreds of complete beginners, and they love it.'),
  q('What shoes should I wear?', 'Shoes with a smooth sole that let you turn, like leather-soled shoes, smooth flats or dance sneakers. Avoid sneakers with grip: they stick to the floor and are hard on your knees when you spin. No need for special dance shoes in your first course.'),
  q('I missed a class. Can I catch up?', 'Yes. Join the same level on another night that week: Salsa 1 runs on both Monday and Wednesday. Let us know by message so we can balance leaders and followers. We also share a short video of each week’s steps in the course group.'),
  q('What is a social night like?', 'Every Friday from 21:00 the studio turns into a dance floor with dimmed lights and a DJ. There is a short lesson at the start, then you dance with anyone who asks, or ask them yourself. It is relaxed, friendly and free for students on a course. Everyone else pays $8 at the door.'),
] };

F['little-ballet'] = { items: [
  q('Can I stay and watch?', 'Parents wait in the lounge with a coffee and join us for the last five minutes of every class, when the children show what they have learned. Children focus much better without their grown-ups in the room. At the end of term there is a Watch day where you see the whole dance.'),
  q('What if my child is shy?', 'Very normal, especially for our youngest dancers. They can sit and watch first and join in when they are ready, even if that takes a few weeks. Miss Ella gives every child a little job, like holding the ribbon, so they feel part of the group from day one.'),
  q('What should my child wear?', 'For the trial class, comfy clothes and socks are perfect. If they decide to stay, they need soft ballet shoes and a leotard, or leggings and a T-shirt. Please tie long hair back and label everything with their name, especially water bottles.'),
  q('Do you do shows?', 'Yes, a small, relaxed summer show where every class performs a short dance for families. It is a lovely moment, but taking part is always optional. There is no pressure, no expensive costumes and no competition.'),
  q('How does the trial class work?', 'Book a free trial for any Saturday class that matches your child’s age. If they love it, you can join for the rest of the term. If not, there is no obligation at all. Places are limited because we keep groups small, so book a little ahead.'),
] };

F['hiphop-crew'] = { block: 'k-faq', kicker: 'Questions', title: 'Before you *pull up*', icon: 'sneaker', aside: 'Still got questions? DM us or email the crew. Coach Dre answers himself.', cta: { label: 'Email the crew', href: 'mailto:crew@blockbeat.com' }, items: [
  q('I have never danced. Where do I start?', 'Start with Hip-hop basics on Monday at 18:00. It is made for first-timers: we break every move down slow, then put it to music. Nobody expects you to freestyle on day one. In this studio we cheer for the first try, not just the best one.'),
  q('Am I too old, or too young?', 'Neither. Teens from 12 to 16 have their own classes on Tuesday and Thursday at 17:00. Adult classes are open to anyone 16 and up, and we have people in their forties in Breaking. If you can stand up, you can start.'),
  q('What should I wear?', 'Clean sneakers with flat soles, comfortable pants or joggers and a T-shirt you can sweat in. For Breaking, long sleeves and knee pads help with floor work. Bring water and a towel. Leave the jeans at home.'),
  q('What is a battle night?', 'A friendly competition where dancers take turns in the circle, called the cypher, and show what they have got. Beginners can just watch and soak up the vibe. Battle nights are free for monthly members and there is always music, snacks and a lot of noise.'),
  q('How do the teen term and showcase work?', 'The teens term runs for 12 weeks with two classes a week for $140. At the end, the group performs a routine at the showcase for friends and family, and we film it so they can share it. Parents get a short message every few weeks about what we are working on.'),
] };

F['tango-school'] = { items: [
  q('Do I need a partner?', 'No. We rotate partners in class, and when you book we ask whether you want to lead or follow, so we can keep the numbers balanced. Many of our dancers came alone. If you come as a couple, you can stay together whenever you like.'),
  q('Which shoes should I wear?', 'Any shoes with a smooth sole that stay firmly on your feet, like leather-soled shoes or smooth flats. Rubber soles grip the floor and make pivots hard. Proper tango shoes can wait until you know you are hooked.'),
  q('What is a milonga, and when can I go?', 'A milonga is a tango social dance: soft lights, beautiful music, and people dancing in sets of three or four songs. The beginners course ends with a guided first milonga in week six, and your course includes free entry to one Saturday or Sunday milonga. The Sunday tea-time milonga is the gentlest place to start.'),
  q('Is tango only for couples?', 'Not at all. Many of our dancers come alone and find a warm community here. At the milonga you dance with different people all evening. There is a simple, polite way to invite someone and to say no, and we teach it in class.'),
  q('What happens after the beginners course?', 'You move to the Improvers class on Tuesday, either month by month for $70 with the Thursday práctica included, or you can repeat the beginners course at a reduced price if you want more confidence. Most people dance their first milonga on their own within a month or two.'),
] };

F['swing-club'] = { block: 'k-faq', kicker: 'Questions', title: 'Before your first *swing out*', icon: 'vinyl', aside: 'Ask us anything. We love talking about swing almost as much as dancing it.', cta: { label: 'Email the club', href: 'mailto:hello@hopandswing.com' }, items: [
  q('Do I need a partner?', 'No. Most people come on their own. We rotate partners every few minutes, so you meet the whole class and learn to dance with anyone. At the end of a course, you will know half the room by name.'),
  q('What is lindy hop?', 'Lindy hop is the original swing dance, born in Harlem in the 1920s and 30s to big band jazz. It is bouncy, playful and full of improvisation. It is a partner dance, but there is lots of room for your own style, and nobody takes it too seriously.'),
  q('How does the beginners course work?', 'Six Wednesdays from 19:00, for $85. You learn the basic 6- and 8-count rhythms, your first swing out and how to lead or follow. Each class builds on the last, so try to come every week. If you miss one, there is a short recap at the start of the next class.'),
  q('What should I wear?', 'Comfortable clothes you can move in and shoes with soles that slide a little, like leather or suede. Sneakers with grip make turning hard. Vintage clothes are fun, and some people love dressing up for swing parties, but they are never required.'),
  q('What is the swing party?', 'Once a month on Saturday we dance to a live big band, upstairs in the hall from 20:30. It is open to everyone, from first-week beginners to experienced dancers. There is a short taster lesson at the start, then social dancing all night.'),
] };

F['pottery-studio'] = { items: [
  q('I have never touched clay. Is that OK?', 'That is exactly who the Wheel taster is for. We start with how to center the clay, which is the hardest part, and help you with it hands-on. Most people make two tries and leave with one cup or bowl they are proud of. Wonky is allowed, and often the most charming.'),
  q('Will I get messy?', 'Yes, a little, and that is part of the fun. We have aprons, but wear clothes you do not mind getting clay on, and short sleeves or sleeves you can roll up. Keep nails short if you can. Clay washes out of cotton easily.'),
  q('When can I collect my pieces?', 'Your piece needs to dry, go through a first firing, get glazed and go through a second firing. That takes about three weeks. We send you a message when it is ready, and we keep finished pieces for two months.'),
  q('Can children join?', 'Children from 10 can join a Wheel taster or Hand-building session with a parent, as long as you book a seat for each of you. For younger children, Hand-building is often easier than the wheel. Private family sessions are possible on Sundays.'),
  q('Can I book for a group or a private event?', 'Yes. We host birthdays, bachelorette parties and team events for up to ten people, on the wheel or hand-building. You choose the date and time, and we can add drinks and snacks. Gift cards from $55 are also available and are valid for 12 months.'),
] };

F['paint-studio'] = { block: 'k-faq', kicker: 'Questions', title: 'Before you pick up a *brush*', icon: 'palette', aside: 'Planning a birthday or a team night? Ask us for a date.', cta: { label: 'Email the studio', href: 'mailto:hello@wetpaint.com' }, items: [
  q('I cannot draw. Is this for me?', 'Yes, most of our guests say exactly that when they walk in. We start with short demos and let you try every technique on scrap paper first. Then we paint step by step, and the teacher comes round to help whenever you want. You will be surprised by what you take home.'),
  q('What is included in the price?', 'Everything: paper or canvas, paints, brushes, an apron and your easel, all set up when you arrive. At Paint and sip, your first glass of wine or juice is included too. You only need to bring yourself.'),
  q('Which workshop should I choose first?', 'Paint and sip is the most relaxed: one guided painting with a drink, great for a night out. Botanical watercolor is calm and gentle, and Acrylic landscapes is bold and forgiving, since you can paint over mistakes. All three are made for beginners.'),
  q('How does the 4-workshop card work?', 'You pay $160 for four seats and can mix any workshops within six months. The card is shareable, so you can bring a friend and use two seats on the same night. Book each seat online with your card code.'),
  q('Can I book a private party?', 'Yes, for birthdays, bachelorette parties and team events from six people, at $35 per person. You choose the date and the painting, and we can add drinks and snacks. Ask us a couple of weeks ahead, especially for Friday and Saturday evenings.'),
] };

F['photo-walks'] = { items: [
  q('What camera do I need?', 'Any camera that lets you change settings yourself: a mirrorless camera, a DSLR or a compact with manual modes. For the Phone photography class, the phone in your pocket is perfect. Not sure about your camera? Send us the model and we will tell you.'),
  q('I only shoot on auto. Is the course too advanced?', 'Not at all. Off auto is made for exactly that. Over four evenings we explain aperture, shutter speed and ISO in plain words and practice with your own camera. Each week you get a small photo task and feedback on your pictures.'),
  q('What if it rains on a photo walk?', 'Light rain is a gift: reflections, umbrellas and moody streets. We bring a few spare rain covers. If the weather is really bad, we move the walk to the next weekend and you keep your seat.'),
  q('Can I come with a friend?', 'Yes, book two seats. Friends sharing one camera can join for half price on photo walks. Groups stay small, up to eight people, so everyone gets time with the teacher.'),
  q('Where do we meet and how long is it?', 'Photo walks start at 9:00 at the old town fountain, with coffee and a quick settings check. We walk for about three hours with short stops and finish around 12:00 with everyone sharing their three favorite photos.'),
] };

F['guitar-lessons'] = { items: [
  q('Do I need my own guitar?', 'You need one to practice between lessons, yes. If you do not have one yet, I can help you choose a good beginner guitar on any budget, new or second-hand. For the first lesson you can borrow one of mine.'),
  q('What age can children start?', 'From about 8 on a regular guitar, or from 6 on a small guitar or ukulele. Kids’ lessons are 30 minutes, with games and songs they know, so they stay fun and focused. Parents are welcome to sit in.'),
  q('Do I have to read music?', 'No. We use chord charts and tabs, which you can learn in one lesson. Most students play their first full song within a month. If you want to learn to read music later, we add it step by step.'),
  q('How much should I practice?', 'Ten to fifteen minutes a day is better than one long session at the weekend. With the Monthly plan you get song sheets and short practice videos, so you always know what to work on between lessons.'),
  q('Can I take lessons online?', 'Yes. Online lessons work well with a laptop or tablet and a good internet connection. I send song sheets before each lesson. Many students switch between the studio and online, depending on their week.'),
] };

F['sewing-school'] = { items: [
  q('I have never used a sewing machine. Is that OK?', 'Perfect, that is where Sewing basics begins: how to switch the machine on, thread it and sew a straight line. By the end of the three hours you go home with a lined tote bag you made yourself. Groups are small, so help is always close by.'),
  q('What do I need to bring?', 'Nothing for most classes. Machines, fabric, thread and tools are all included. For Mending club, bring the clothes you want to fix. For the Simple skirt class we send you a short note about measuring yourself before the first session.'),
  q('Can I bring my own machine?', 'Yes, and we will help you get to know it, from threading to the right stitch settings. Bring the manual if you still have it, and the power cable and foot pedal. It is a great way to finally use that machine from the cupboard.'),
  q('Do you do alterations?', 'We do not do alterations for you, but we teach you to do your own. At Mending club you learn hems, buttons, patches and simple fixes on your own clothes, with our help. It is a lovely way to keep favorites going for years.'),
  q('Can I book a group class or a bachelorette party?', 'Yes, we love those. Groups of six to ten people can book a private class to make a tote bag, a cushion cover or another simple project. Ask us for a date and we will plan it with you, including drinks if you like.'),
] };

F['floristry-workshops'] = { block: 'k-faq', kicker: 'Questions', title: 'Before you *arrange*', icon: 'flower', aside: 'Planning a bachelorette party or a team event? We will match the flowers to your colors.', cta: { label: 'Plan a group', href: 'mailto:hello@stemandpetal.com' }, items: [
  q('Do I need any experience?', 'None at all. Every workshop starts with a short demo of the technique, like the spiral hold for a hand-tied bouquet. Then you build your own arrangement step by step, and our florist helps you with every stem.'),
  q('What is included?', 'All flowers, greenery and tools, plus a drink and something sweet. For the Table centerpiece, the vase is included too. You go home with your arrangement wrapped and ready to carry.'),
  q('Which flowers will we use?', 'Seasonal flowers from local growers wherever we can: tulips and ranunculus in spring, garden roses and dahlias in summer, and dried flowers and evergreens for winter wreaths. We never use floral foam.'),
  q('How long will my flowers last?', 'A bouquet or centerpiece lasts about a week with fresh water and a quick trim of the stems every two days. We give you a short care card to take home. Wreaths made with dried flowers and greenery last the whole season.'),
  q('Can I book a private group?', 'Yes, for birthdays, bachelorette parties and team events from six people, at $70 per person. You choose the date and the colors, and we take care of the rest. Gift cards from $75 are valid for 12 months.'),
] };

F['group-fitness'] = { items: [
  q('Do I need to be fit to start?', 'No. Tell the instructor it is your first class and they will help you find a pace that works. Every exercise has a lower-impact option, and you can rest whenever you want. Feel-Good Dance and Strength Basics are the best classes to start with.'),
  q('What does it cost?', 'A drop-in class is $14, a 5-class pack is $59 and monthly memberships start at $54. If you are new, the best deal is the 7-day trial for $19: as many classes as you like for one week, with no automatic renewal.'),
  q('How do I know if a class is too hard?', 'Every class on the timetable shows its pace before you book: beginner, open level, medium or high. Start with beginner or open-level classes for your first week, then try a medium one when you feel ready.'),
  q('What if I need to cancel?', 'Cancel up to four hours before class and the credit goes straight back to your account. Later cancellations or no-shows use the credit, because someone on the waiting list could have taken your spot.'),
  q('Is the studio accessible?', 'Yes. The entrance, the main studio and one accessible changing room are step-free, and there are lockers, showers and a water station. If you have an injury or a condition we should know about, tell the instructor before class.'),
] };

F['dance-school'] = { items: [
  q('What should my child wear to the trial?', 'Comfortable clothes they can move in, tied-back hair and bare feet or clean socks. Please wait before buying dancewear: after the trial, the teacher will tell you exactly what your child needs for their class, and we have a small second-hand rail at the school.'),
  q('Can parents watch?', 'Parents may watch the first trial class for younger dancers. After that, children focus better without an audience, so we hold observation weeks each term when families are welcome to sit in, plus the optional open studio sharing in December.'),
  q('How do you choose the level?', 'Age is the starting point, but not the only one. After the trial, the teacher suggests the class where your child will be challenged without feeling lost. We review placements at the end of each term and talk to you before moving anyone up.'),
  q('What are the fees?', 'Monthly fees are $49 for a 40-minute class, $59 for 55 minutes and $69 for 70 to 75 minutes, plus a one-off registration fee of $25. The first trial class is free. Siblings and dancers taking more than one class get a discount.'),
  q('Is performing compulsory?', 'No. The open studio sharing is optional, and nobody is put on stage before they feel ready. Many dancers love it, others prefer to watch the first time. Both are completely fine.'),
] };

/* ---------- Music and creators (batch 6) ---------- */
F['indie-band'] = { items: [
  q('What time do the doors open and when do you go on?', 'Doors usually open at 19:30 and we start around 21:00, after the support band. Exact times are on each venue’s ticket page and on our Instagram on the day. We play for about 90 minutes, encore included, so plan your last train with that in mind.'),
  q('Are the shows all ages?', 'It depends on the venue, not on us. Most club shows are 16+ and some are 18+, and the age rule is always written on the ticket page. If you are under 18 and unsure, check with the venue before you buy, because they will ask for ID at the door.'),
  q('Will there be merch and vinyl at the show?', 'Yes. We bring vinyl, CDs, T-shirts and tote bags to every show, and one of us is usually at the merch table after the set. We take cards and cash. If something sells out on tour, it is back in our Bandcamp shop a few weeks later.'),
  q('Can you play our festival, venue or private party?', 'Very likely. Write to booking@paperlanterns.com with the date, the place, the length of the set and your budget. We play full band sets of 45 to 90 minutes and travel with our own backline. You will get an answer within two days.'),
  q('Can we use your music in our video or film?', 'Often yes, and we like hearing what people make. Write to us with a short description of the project and where it will be shown. For small personal and student projects we usually say yes for free; for ads and commercial work we agree a fair license fee.'),
] };

F['party-dj'] = { items: [
  q('How far ahead should we book?', 'Most couples book 9 to 12 months ahead, and Saturdays from May to September go first. Party and company dates are usually free with a few weeks’ notice. Send your date and venue and I will tell you straight away if I am available. A deposit of $200 holds the date.'),
  q('Can we choose the songs?', 'Yes, as much or as little as you like. A month before the day we go through your must-play list, your do-not-play list and the moments that matter: first dance, cake, last song. On the night I fill the gaps by reading the floor, and I take guest requests if you want me to.'),
  q('What do you bring?', 'A professional sound system sized to your room, dance-floor lights, a wireless microphone for speeches and a backup of everything. I arrive at least 90 minutes before guests, set up quietly and keep cables tidy and taped down. All you need to give me is a table and a power socket.'),
  q('Can you play the ceremony and dinner music too?', 'Yes, that is part of the Wedding package. I play soft music while guests arrive, your entrance and signing songs, and background music for dinner at a volume where people can still talk. Then the tempo goes up when you are ready to open the floor.'),
  q('What if our venue has a sound limit?', 'Many venues do, and it is not a problem. I bring a sound meter and keep the volume under the limit all night, and I use speakers that sound good at lower levels. Tell me the venue when you book and I will check their rules with them.'),
] };

F['singer-songwriter'] = { items: [
  q('Can you sing at our wedding ceremony?', 'Yes, it is one of my favorite things to do. I can sing your walk-in song, a song or two while you sign, and something joyful as you leave. We will pick the songs together, and I can learn one new song for you if it is not already on my list.'),
  q('Do you bring your own sound equipment?', 'Yes. I bring a small, quiet PA, a microphone and my guitar, and I only need a power socket and a little space. For outdoor ceremonies far from power, I have a battery speaker. Everything sets up in about 20 minutes and looks neat in photos.'),
  q('How much does a private gig cost?', 'Prices depend on the length, the day and how far I travel. As a guide, ceremony music starts at $350 and a two-hour drinks reception set at $600, travel within London included. Ask for the song list and I will send the full prices with it.'),
  q('Where can I buy your music?', 'You can stream everything on Spotify, Apple Music and YouTube. If you want to support me directly, buy the songs or the vinyl on Bandcamp, or come to a show, where I sell CDs and vinyl at the merch table. Every purchase helps me make the next record.'),
  q('Will you play a house concert in my living room?', 'I would love to. House concerts work best with 15 to 40 guests who come to listen. You provide the room and the people, I provide about 90 minutes of songs and stories. Write to me with your town and a few possible dates.'),
] };

F['music-school'] = { items: [
  q('What age can my child start?', 'Our Little Musicians group class is for ages 4 to 6, with songs, rhythm games and percussion. One-on-one lessons start at 6 for piano, 7 for guitar and drums, and 8 for voice. If your child is a bit younger and very keen, book a free trial and the teacher will tell you honestly if they are ready.'),
  q('Do we need our own instrument?', 'Not for the first term. We lend keyboards, guitars and practice pads so you can see if your child sticks with it before you buy. Your teacher will help you choose the right instrument when the time comes, and tell you what to avoid.'),
  q('How much practice is needed?', 'Little and often works best. For beginners, 10 to 15 minutes on most days is plenty. Every student gets a simple practice plan after each lesson, so they know exactly what to play at home, and parents know what to listen for.'),
  q('Do you teach adults?', 'Yes, and many of our students are adults who always wanted to play, or played as a child and want to start again. Evening lessons run until 20:00 on weekdays. Lessons are one-on-one, so you go at your own pace with nobody watching.'),
  q('What happens if we miss a lesson?', 'Let us know at least 24 hours before and we will move the lesson to another time in the same week, or add it to the end of the term. Lessons canceled later than that, or missed without notice, are counted, because the teacher’s time was kept free for you.'),
] };

F['shop-podcast'] = { items: [
  q('Where can I listen?', 'Everywhere you get podcasts: Spotify, Apple Podcasts, YouTube and any app that takes an RSS feed. Search for Small Shop Talk and press follow, and each new episode lands on your phone on Tuesday morning. You can also play every episode right here on this page.'),
  q('Is the show only for shop owners?', 'It is made with small shop owners in mind, but most of what we talk about works for any small business: cafés, studios, salons, freelancers. If you serve customers yourself and worry about money and time, you will feel at home here.'),
  q('How do I become a guest?', 'Send us a short email to guests@smallshoptalk.com: what your business is, how long you have run it, and the one story or lesson you would share. We read every pitch. If it is a good fit, we book an hour to record, online or in our studio.'),
  q('Can I sponsor an episode?', 'Yes, if your product is something small shop owners really use. Sponsorship is a short read by one of the hosts at the start of the episode, plus a line in the show notes and the newsletter. Write to us for the guide with dates and prices.'),
  q('Can I send a question for the show?', 'Please do. At the end of each month we answer listener questions about pricing, staff, marketing and the rest. Email us or send a voice note, and tell us if you would like us to keep your name and business private.'),
] };

F['artist-link-page'] = { items: [
  q('How do commissions work?', 'Send me a few photos and tell me the size you would like. I reply with a price and a date, and I start once you pay a 50% deposit. You see a sketch before I paint, and the rest is paid when the painting is finished and you are happy with it.'),
  q('How much does a commission cost?', 'Small paintings start at $450, and the price grows with the size and the detail. Portraits with more than one person or pet cost a little more. You always get a fixed price before I start, so there are no surprises at the end.'),
  q('How long does a commission take?', 'Usually four to six weeks from the sketch to the finished painting, plus shipping. Around the holidays my list fills up fast, so if the painting is a gift, write to me at least two months before you need it.'),
  q('Do you ship prints abroad?', 'Yes, prints go everywhere. They are packed flat between card in a waterproof sleeve. Shipping is free on orders over $80, and every parcel has tracking. Customs fees outside the US are paid by the buyer, depending on your country.'),
  q('Can I come to a workshop if I have never painted?', 'Yes, most people who come have not painted since school. Workshops are on Saturday mornings in my studio, for up to eight people. All paints, brushes and paper are included, and you take your painting home the same day.'),
] };

// ── Batch 7: selling and coaching ──
F['cookbook-sales'] = { items: [
  q('Is this book for beginners?', 'Yes. Every recipe uses plain steps, normal supermarket ingredients and no special equipment beyond a good pan, a pot and a baking tray. If you can chop an onion, you can cook everything in the book.'),
  q('How fast does it ship?', 'Orders ship within three working days with free tracked shipping. Most parcels arrive within a week. The free ebook copy lands in your inbox straight after you order, so you can start cooking tonight.'),
  q('Are there vegetarian recipes?', 'Sixteen recipes are meat-free, and most others have a simple swap printed next to them, for example beans instead of chicken. Each recipe also shows if it is gluten-free or dairy-free.'),
  q('Can I get only the ebook?', 'Yes. The ebook costs $15 and works on phones, tablets and computers. It has the same recipes, photos and weekly shopping lists as the printed book, with tap-to-jump links.'),
  q('What if I do not like it?', 'Cook from it for 30 days. If it does not earn its place in your kitchen, send it back and you get a full refund, shipping included. No questions, no forms.'),
] };

F['spanish-course'] = { items: [
  q('I have never learned Spanish. Is that okay?', 'Yes, the course is made for total beginners. The first lesson starts with hello and your name, and every new word is shown, spoken slowly and repeated. You never need to know grammar words.'),
  q('How much time do I need?', 'About fifteen minutes a day. Each lesson is five to ten minutes, plus a few minutes of speaking practice. Most people finish the course in eight to ten weeks, but you can go at any pace.'),
  q('Do I keep the course after I pay?', 'Yes. You pay once and keep access to all lessons, phrase sheets and future updates. There is no monthly fee unless you add private lessons.'),
  q('How do the live practice calls work?', 'They are small group video calls of up to six students, once a week for eight weeks. Sofía gives you a short situation, like ordering at a café, and everyone gets a turn to speak.'),
  q('Can I get a refund?', 'If the course is not right for you, write within 14 days of buying and you get your money back. That is why the first lesson is free: so you know the teaching style before you pay.'),
] };

F['career-coach'] = { items: [
  q('What is the difference between coaching and therapy?', 'Coaching looks forward: what you want next and how to get there. Therapy looks at your wellbeing and the past. If something heavy comes up, I will say so honestly and help you find the right support.'),
  q('What happens on the free call?', 'Twenty relaxed minutes. You tell me where you are and what feels stuck, I ask a few questions and explain how I work. Then you decide, with no pressure and no sales pitch.'),
  q('Do I need to know what I want before we start?', 'No. Most people come because they do not know yet. The first weeks of the program are there exactly for that: finding out what you are good at, what drains you and what you want more of.'),
  q('Can we meet online?', 'Yes. Most sessions are video calls, which makes it easy to fit them around work. If you prefer to meet in person, my studio is on 48 Market Street, close to the station.'),
  q('Can I pay in installments?', 'Yes. The three-month program can be paid in three monthly payments of $400. Single sessions are paid before each session.'),
] };

F['therapist-practice'] = { items: [
  q('Is what I say confidential?', 'Yes. What you share stays between us. The only exceptions are the ones every therapist has: if there is a serious risk to you or someone else. I explain this clearly in the first session, so you know exactly where you stand.'),
  q('How many sessions will I need?', 'It depends on you and what you are working on. Some people come for six to eight weeks for one problem, others stay longer. We review together every few weeks, and you can stop whenever you want.'),
  q('Do you offer online sessions?', 'Yes, by secure video. Many people find online therapy just as helpful, and it saves travel. You only need a quiet room and headphones. You can also switch between online and in person.'),
  q('What if I cancel a session?', 'Please let me know at least 48 hours before. Sessions canceled later are charged in full, unless something truly unexpected happened. Just tell me, and we will find a fair solution.'),
  q('What if I am in crisis?', 'This practice is not an emergency service and I may not see messages straight away. If you are in danger or thinking about harming yourself, call your local emergency number or go to the nearest emergency department now.'),
] };

F['freelance-designer'] = { items: [
  q('Can I update the website myself?', 'Yes, that is the whole point. I build on tools made for non-designers and give you a recorded training call at launch. Changing text, photos or prices takes minutes.'),
  q('Do you write the words too?', 'For the business site and shop packages, yes. I interview you, write a first version and we edit it together. For the one-page site I edit the words you send me.'),
  q('How do payments work?', 'Half when we start, half at launch. Prices are fixed, so they only change if we agree to add something new, and I always ask before doing extra work.'),
  q('What do I need to have ready?', 'Your logo if you have one, photos of your work or products, and a rough idea of what the site must do. If you are missing something, I can help with photos and words.'),
  q('What happens after launch?', 'You get 30 days of free fixes for anything that does not work as planned. After that you can book changes by the hour or join the care plan for $120 a month.'),
] };

F['estate-listings'] = { items: [
  q('How much does it cost to sell with you?', 'One fixed fee of 1.5% of the sale price, paid only when your home is sold. Photos, floor plan, viewings and paperwork are all included. If the home does not sell, you pay nothing.'),
  q('How is my home valued?', 'We visit, look at the size, condition and location, and compare it with what similar homes nearby sold for recently. You get an honest price within 48 hours, with the sales we compared it to.'),
  q('Can I view a home in the evening or at the weekend?', 'Yes. We run viewings until 7 pm on weekdays and on Saturday mornings. Call or email to book, and the agent who knows the home will meet you there.'),
  q('Do you help with renting too?', 'Yes. We find tenants, check references, prepare the contract and can manage the property for you, including repairs and rent collection.'),
  q('I am buying my first home. Where do I start?', 'Start by finding out how much you can borrow, then tell us what you need. We send you new homes before they go online and explain each step, from the offer to the keys.'),
] };

// ── Batch 8: local and events ──
F['web-conference'] = { items: [
  q('What is included in a ticket?', 'Every pass includes the talks on your days, coffee all day, lunch and the evening drinks. The full pass also includes one afternoon workshop of your choice and the talk videos after the event.'),
  q('Can I get a refund?', 'Yes, until 30 days before the conference you get a full refund. After that you cannot get your money back, but you can give your ticket to a colleague or friend for free. Just email us their name.'),
  q('Is the conference good for beginners?', 'Yes. The talks are practical and explained in plain words, and the workshops start from the basics. Many people come to their first conference with us, and the long breaks make it easy to meet others.'),
  q('Where should I stay?', 'There are several hotels within a ten-minute walk of Harbor Hall. After you book, we send a short list of places at different prices, and a few have a discount for our attendees.'),
  q('Will the talks be recorded?', 'Yes, all talks are filmed and shared with full pass holders about two weeks after the event. Workshops are not recorded, so you can ask questions freely.'),
] };

F['river-charity'] = { items: [
  q('Where does my money go?', 'Almost everything goes straight into the river work: gloves, bags, tools, young trees, skip hire and school river days. Our office is a small room lent by the town, and most of our team are volunteers.'),
  q('Can I cancel a monthly gift?', 'Yes, any time and in one step. Send us an email or cancel through the link in your receipt. There is no minimum period and no questions asked.'),
  q('Do I need experience to volunteer?', 'No. We give a short safety talk at the start of every clean-up and show you how to use the tools. You only need sturdy boots and clothes that can get dirty.'),
  q('Can children come along?', 'Yes, children are very welcome with an adult. We have small gloves and litter pickers, and the youngest helpers usually find the most trash.'),
  q('Can my company volunteer as a team?', 'Yes. We run company days for groups of eight to thirty people from spring to fall. We plan the day and the tools, and ask companies for a donation to cover costs.'),
] };

F['barn-venue'] = { items: [
  q('How many guests can the barn hold?', 'Up to 150 guests seated for dinner in the barn, and up to 200 standing for the evening party. For smaller weddings we can close off part of the barn so it still feels full and cozy.'),
  q('What if it rains?', 'Every outdoor ceremony has a rain plan. We set up the barn for the ceremony at the same time as the meadow, and decide together on the morning. You never pay extra for the change.'),
  q('Can we choose our own caterer?', 'You choose from our list of five trusted caterers, from hog roasts to plated dinners. They all know the barn, the kitchen and our timings, which makes the day run smoothly.'),
  q('Until what time can we party?', 'Music can play until midnight on weekdays and until 1 am on weekends. The bar closes thirty minutes before the music stops, and taxis can come right up to the barn.'),
  q('Is there somewhere to stay?', 'There are two cottages on the farm that sleep ten people in total, often booked by the couple and close family. We also share a list of nearby inns and guest houses.'),
] };

F['makeup-artist'] = { items: [
  q('How early should I book?', 'For weddings, six to twelve months ahead is best, especially for summer Saturdays. For events and photo shoots, a few weeks is usually enough. Send me your date and I will tell you straight away if it is free.'),
  q('Do I need a bridal trial?', 'I strongly recommend it. The trial lets us try your look, test how it lasts and make changes calmly. On the day there is no guessing, and you already know exactly how you will look.'),
  q('What if I have sensitive skin?', 'Tell me when you book. I use gentle, fragrance-free products and can patch test before the trial. If you have a product you know works for you, I am happy to use it.'),
  q('Will my makeup last all day?', 'Yes. I prepare your skin, use long-wear products and set the makeup so it lasts through tears, hugs and dancing. You also get a small touch-up kit with your lipstick to take with you.'),
  q('How does payment work?', 'A $100 deposit holds your date and comes off the final price. The rest is paid by bank transfer a week before the wedding, or on the day for events.'),
] };

F['tattoo-studio'] = { items: [
  q('How do I book a tattoo?', 'Send us your idea by email with the placement, rough size and a few reference pictures. We reply within a week with a price and dates. A $60 deposit holds your appointment.'),
  q('Does it hurt?', 'A little, but most people find it easier than they expected. Fine line work on fleshy areas is gentle, while bony spots like ribs and ankles feel stronger. We take breaks whenever you need them.'),
  q('Can you copy a tattoo I found online?', 'We do not copy another artist\u2019s work, but we are happy to draw something new inspired by what you like. Bring the pictures and we will make it yours.'),
  q('How should I prepare for my appointment?', 'Sleep well, eat a proper meal and drink water before you come. Avoid alcohol the day before, wear clothes that give easy access to the area, and bring your photo ID.'),
  q('What if I need to move my appointment?', 'Let us know at least 48 hours before and we move your deposit to a new date. With less notice, the deposit is kept, because we cannot fill the time.'),
] };

F['coffee-roastery'] = { items: [
  q('Whole beans or ground?', 'Whole beans stay fresh for longer, so we recommend them if you have a grinder. If not, tell us how you brew, such as espresso, filter or French press, and we grind it for that.'),
  q('How fresh is the coffee?', 'We roast every Tuesday, and every bag shows the roast date. Coffee tastes best from about a week to six weeks after roasting, so you always get it at a good time.'),
  q('Do you deliver?', 'Yes. Local delivery is free on orders over $40, and we post anywhere in the country for a small fee. You can also order by email and pick up your bag in the café.'),
  q('Can I get a coffee subscription?', 'Yes. Choose a bag every one, two or four weeks, and we post it fresh after roasting. You can pause, skip or cancel any time by email.'),
  q('Do you supply cafés and offices?', 'We do. We supply a few local cafés and offices with beans, and can help with brewing equipment and staff training. Write to us for wholesale prices.'),
] };

F['online-trainer'] = { items: [
  q('Do I need gym equipment?', 'No. All you need is a mat and a little space. If you have dumbbells or bands we use them, and if not we use your body weight, a chair and a backpack with books.'),
  q('I am a total beginner. Is that okay?', 'Yes, most of my clients start as beginners. Your plan begins with the basics, every move has a short video, and we only make things harder when you are ready.'),
  q('How do the weekly check-ins work?', 'Once a week we have a 15-minute video call. We look at how your workouts went, how you feel and what was hard, and I change your plan for the next week.'),
  q('Can I train with an injury?', 'Often yes, but tell me about it on the intro call. I adapt your workouts around it, and for some injuries I will ask you to check with a doctor or physio first.'),
  q('Is there a contract?', 'No. You pay monthly and can stop or pause any time with one message. Most people stay for the full twelve weeks because that is when the results show.'),
] };

/* ---------- Companies (batch 9) ---------- */
F['accounting-firm'] = { title: 'Questions about working with an accountant', items: [
  q('Do I need to switch to new accounting software?', 'Not always. We work in the common cloud bookkeeping tools, and if you already use one we simply join it. If you are on spreadsheets or a shoebox of receipts, we suggest a tool that fits your business and set it up for you as part of onboarding.'),
  q('My books are behind. Can you still help?', 'Yes, that is common. We look at what is missing first and send you a fixed quote for the catch-up work, separate from your monthly plan. Most catch-ups are finished within a few weeks, and from then on your books stay current every month.'),
  q('What do I need to send you each month?', 'Very little. Bank and card feeds come in automatically. You snap photos of receipts in the app and forward any invoices you receive. If something is unclear, your accountant asks you a short question by email instead of sending a long list.'),
  q('Can I change plans later?', 'Yes. When you hire staff or your business grows, you can move to a bigger plan from the next month. If things get quieter, you can move down too. There is no long contract, just one month\u2019s notice.'),
  q('Who will I actually talk to?', 'One named accountant who knows your business, backed by a bookkeeper who does the monthly work. You get their direct email and phone number, and they join your quarterly review call on the Growing and Full finance plans.'),
] };

F['business-law-firm'] = { title: 'Before your first consultation', items: [
  q('How much does a first consultation cost?', 'The first short call is free. We use it to understand your matter and tell you whether we are the right firm. If we are, you get a written fee estimate before any paid work starts, so you never get a bill you did not expect.'),
  q('Do you work with individuals or only companies?', 'We work with businesses: founders, owner-run companies, their boards and their teams. For personal matters such as family law or a house purchase, we are happy to recommend a colleague who specializes in that area.'),
  q('What should I prepare before the call?', 'A short summary of what happened or what you need, the key dates, and the names of the other people or companies involved. Please do not send confidential documents until we have confirmed that we can act for you.'),
  q('How do fixed and capped fees work?', 'For routine work such as a contract review or setting up a company, we agree a fixed fee up front. For disputes, where the work depends on the other side, we agree a capped fee for each stage. If we expect to go over, we tell you first and ask before going on.'),
  q('How quickly can you start?', 'Urgent matters such as a court deadline can usually start within a day or two. For other work we agree a timeline in the fee estimate and stick to it. Your lawyer keeps you updated by email at each step.'),
] };

F['managed-it'] = { title: 'Questions before you switch', items: [
  q('Do you replace our current IT person?', 'Not necessarily. Many clients keep a person in house who knows the team, and we take care of the security, backups, updates and the problems they do not have time for. Others hand everything to us. We will suggest what fits after the IT check.'),
  q('How fast do you respond?', 'Most help desk requests get a reply within the hour during business hours, and urgent problems such as a whole office being offline are picked up right away. On the Complete plan the help desk runs day and night.'),
  q('Is there a minimum contract?', 'No. Plans run month to month with one month\u2019s notice. If you leave, we hand over every password and document we hold, so your next provider can pick up without a gap.'),
  q('Do you work with Macs and Google Workspace?', 'Yes. We support Windows and Mac laptops, phones and tablets, and both Google Workspace and Microsoft 365. Mixed offices are common, and our engineers work with all of them every day.'),
  q('What does the free IT check include?', 'An engineer looks at your devices, accounts, Wi-Fi and backups, either on site or remotely. You get a short report in plain English with what is fine, what needs attention and what it would cost to fix. There is no obligation to sign up.'),
] };

F['freight-logistics'] = { title: 'Shipping questions', items: [
  q('What information do you need for a quote?', 'The pickup and delivery addresses, the number of pallets or packages, their size and weight, and when you need it moved. If the goods are fragile, chilled or hazardous, please mention it. With that we can usually send a price the same day.'),
  q('Can I ship a single pallet?', 'Yes. Part loads are shared with other customers on our fixed weekly routes, so you only pay for the space you use. Single pallets within the region usually arrive the next working day.'),
  q('How do I know where my shipment is?', 'Your contact person sends updates at pickup, on the way and on delivery, and you can call or email them at any time. You also get a signed delivery note by email, with photos if you ask for them.'),
  q('Do you handle customs paperwork?', 'Yes. For sea freight and international road freight we prepare the customs documents with you and work with licensed customs agents at the border and the port. We tell you up front which papers and codes we need from you.'),
  q('Are my goods insured?', 'Goods in transit are covered by standard carrier liability. For valuable shipments we recommend extra cargo insurance, which we can add to your booking. Ask for it on your quote and we will show the price.'),
] };

F['metal-manufacturing'] = { title: 'Before you send a drawing', items: [
  q('What files should I send?', 'A PDF drawing with dimensions and tolerances, plus a 3D file such as STEP or IGES if you have one. For laser-cut parts a DXF is enough. Add the material, finish and quantity, and we can start the quote right away.'),
  q('Do you make one-off parts and prototypes?', 'Yes. There is no minimum order for prototypes. For a new part we often make a single piece first, measure it and send you the report, so you can check it before a larger batch.'),
  q('How long does a quote take?', 'Most quotes are ready within two working days. Complex assemblies can take a little longer, and an engineer will call you if anything on the drawing is unclear rather than guessing.'),
  q('What lead times can I expect?', 'It depends on the material, the work and the quantity. Your quote always includes a lead time, and that is the date we plan production around. If anything changes, we tell you straight away, not on the delivery day.'),
  q('Can you finish and assemble the parts too?', 'Yes. We weld and assemble in house, and work with tested partners for powder coating, painting and plating. You get one order, one delivery and one contact for the whole job.'),
] };

F['architecture-engineering'] = { title: 'Questions about starting a project', items: [
  q('Why use one studio for architecture and engineering?', 'Because the people who design the building and the people who make it stand up sit at the same table. Structural ideas are checked from the first sketch, so there are fewer surprises later and fewer costly redesigns when the permit drawings are made.'),
  q('How are your fees set?', 'After the first meeting we send a fee proposal for each stage, from brief to handover. You can start with the early stages only and decide on the rest later. Fees depend on the size and complexity of the project, not on the building cost alone.'),
  q('Do you help with permits?', 'Yes. We prepare the permit drawings and the application, talk to the planning office when questions come up, and change the design if they ask for it. Timelines depend on the local office, and we give you a realistic estimate at the start.'),
  q('Can you help us pick a builder?', 'Yes. We put together a tender package, send it to contractors you choose or ones we suggest, compare the prices and help you decide. During building we visit the site regularly to check the work matches the drawings.'),
  q('Do you take on small projects?', 'Yes, including extensions and renovations. We take on a limited number of projects at a time, so the best way to find out is to tell us about yours. If it is not a good fit, we will say so and suggest someone who is.'),
] };

F['insurance-agency'] = { title: 'Insurance questions', items: [
  q('Does it cost more to use an agent?', 'Usually not. Insurers pay us a commission, and the price of the policy is normally the same as buying it directly. What you get on top is a person who compares several insurers for you and helps when you make a claim.'),
  q('What do I need for a quote?', 'For home cover, the address, the rough age and size of the building and the value of your belongings. For a car, the model, the drivers and their driving history. For a business, what you do and roughly how many people work there. Your current policies help too.'),
  q('Can you review the policies I already have?', 'Yes, and that is free. Send us your current documents and we will tell you what you are covered for, where there might be gaps and whether another insurer could offer better cover or a better price.'),
  q('What happens when I need to make a claim?', 'Call us first. We help you report it, tell you which photos and papers the insurer needs and follow up until it is settled. You do not have to sit on hold with a call center alone.'),
  q('Can I bundle home and car cover?', 'Often yes, and many insurers give a discount for it. We will show you both options, bundled and separate, so you can see whether the bundle is really the better deal for you.'),
] };

F['recruiting-agency'] = { title: 'Questions from candidates and employers', items: [
  q('Do candidates pay anything?', 'No, never. Our fees are paid by the employer. If anyone asks you for money to apply for a job, it is not us. Send your resume and we will call you to talk about what you are looking for.'),
  q('How do employer fees work?', 'For permanent roles you pay a fee only when the person starts, based on their first-year salary. For temporary staff you pay an hourly rate that includes their pay and our costs. We send the terms in writing before we begin.'),
  q('How quickly can you find someone?', 'Temporary staff can often start within a few days. For permanent roles, most shortlists are ready in two to three weeks, depending on the role. We tell you honestly how hard the search looks after the first call.'),
  q('What if a new hire leaves early?', 'If a permanent hire leaves within the first three months, we search again at no extra fee. We also check in with both of you after the first weeks, so small problems get sorted before they grow.'),
  q('Will I hear back after an interview?', 'Yes. Every candidate we put forward hears back, whatever the result, with the feedback the employer shared. If a job is not right, we keep your details and call you when something better comes up.'),
] };

F['b2b-saas'] = { title: 'Questions before you try it', items: [
  q('Do I need a card for the free trial?', 'No. You get 14 days with every feature of the plan you pick, and no card is needed. At the end of the trial you choose a plan or your account simply pauses, with your data kept safe for 60 days.'),
  q('Can I import my clients and invoices?', 'Yes. You can upload a spreadsheet of clients and open invoices, and our team can help you move from another invoicing tool. Most teams are sending their first invoice the same afternoon.'),
  q('How do clients pay?', 'Each invoice has a pay button. Your clients can pay by card or bank transfer without creating an account, and the invoice is marked as paid automatically when the money arrives.'),
  q('Can I change or cancel my plan?', 'Any time, from the settings page. Moving up takes effect right away, moving down at the end of your billing month. If you cancel, you can export all your invoices and clients first.'),
  q('Where is my data stored, and is it safe?', 'Your data is encrypted, backed up every day and stored with a major cloud provider. Only you and the people you invite can see it, and you can export or delete it whenever you want.'),
] };

module.exports = F;
