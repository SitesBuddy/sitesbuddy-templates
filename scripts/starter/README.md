# Starter Templates

Complete pages built from blocks whose whole design runs on CSS variables, so the
AI Builder can switch the look (16 styles), colours (3 per style) and fonts
(3 per style) instantly, without AI.

- `templates.js`: the content of each template (sections + text).
- `blocks.js`: the HTML blocks and their CSS.
- `looks.js`: copy of the extension's `js/starter-looks.js` (keep in sync).
- `logo-tools.js`: copy of the extension's `js/logo-tools.js` (keep in sync), used by `check-logo.js`.
- `style-deck.js`: copy of the extension's `js/prompts/style-deck.js` (keep in sync).
- `photos/`: Pexels photos as WebP (credits in PHOTO-CREDITS-pexels.txt). Files named
  `<old-template>--N.webp` are the photos already baked into that existing template, reused.
- `templates2.js`: the second batch of example pages (12, about two per Library category).
- `templates3.js`: the old Library templates rebuilt on these blocks (their own text and photos;
  old invented numbers and customer quotes left out). Life Coach and Lana Social were dropped.
- `blocks-more.js`: more section designs (footers, bottom calls to action, services, about,
  reviews, FAQ, galleries, trust strip) and the width rules.
- `variety.js`: per-page recipes for the older example pages (switch a section to another
  design with the same content, add sections, widths, footer), so no two pages share a pattern.

Widths: each style has its own page width (`--wrap`); a section can be `w: 'narrow' | 'wide' |
'full' | 'inset'`. Templates can set `p` and `f` (palette and font index) to use another colour
set of their style.

Build: `node scripts/starter/build.js` (writes `starter/<id>/` and `starter.json`),
make `preview.webp` (480x600, top of the page; after a text change `node scripts/starter/previews.js <id,...>` redraws it at its current size) and `preview-tall.webp`
(`node scripts/starter/tall-previews.js <id>`, whole page 400px wide, for the Library hover preview), then run
`python3 scripts/check_templates.py` and state the result in the PR.
No invented reviews, awards or numbers in template text.
US English only (Robert 2026-12-18): color, center, favorite, program, enroll, practice, gray; apartment not flat, vacation not holiday, sneakers not trainers, fall not autumn, math not maths; dates as "September 7".

## Style Starter Templates (wireframes.js)

One page per style in the style deck (`style-<id>`), not tied to any business. Placeholder text says what goes where; photo slots are SVG placeholders (`data:image/svg+xml`) that the page CSS tints in the page colours. They appear in starter.json with `"kind": "style"`. The card shows preview.webp at once (800x500, top of the page at 1280x800, palette 1 + fonts 1), then the live page fades in over it (colours + fonts switch on the card, "Use this" opens the page with that look). The yoga, gym and golf pages keep their own Library categories.

## Page rules (2026-12-18)

- Sections on one page share the page width. Width varies per template instead (`data-sb-width` = full, wide or narrow on `<main>`, set by niche in `variety.js`).
- Every page has an About section (`ABOUT` in `variety.js` adds one where the template has none, plus a menu link).
- Navigation design and section heading layout follow the style (`data-sb-style`), so they change with the look switch. Phones get a menu button (`<details class="sb-navmenu">`).
- The photo strip has working arrow buttons (small page script `PAGE_JS` in `blocks.js`) and swipes on phones; the arrows hide when all photos fit.
- `--accent-text` and `--accent-ink` are picked for contrast in `looks.js` (keep the extension's `js/starter-looks.js` in sync).

## Class and studio family (blocks-classes.js, 2026-12-18)

A separate set of section designs, made for dance schools and creative classes and usable later as new Starter Template patterns. Class names start with `sb-k`, block names with `k-`:

- `k-nav`: floating nav with a phone menu
- Heroes: `k-hero-arch`, `k-hero-stage`, `k-hero-frame`
- `k-ribbons`, `k-styles`, `k-timetable`, `k-passes` (ticket prices), `k-teacher`, `k-path`, `k-wall` (polaroids), `k-bring`, `k-make`, `k-voices`, `k-faq`, `k-join`, `k-footer`

The drawn illustrations live in `ICONS` and are coloured by the look variables. Write `*word*` in a title to add the hand-drawn underline. The pages are in templates5.js.

## Learning at home family (blocks-home.js, 2026-12-25)

Pages a teacher sends to parents, for children who cannot read yet. Class names start with `sb-e`, block names with `e-`. Its CSS only goes into pages that use `e-` blocks; the games' script sits inside `e-footer`, so a page with `e-` games needs that footer.

- `e-nav` (picture menu that also shows on phones, sound button, a star on each finished activity), `e-color` (hero = coloring page; pictures in `PICS`, colors in `PAINT`), `e-pairs` (memory game with 6, 8 or 12 cards; drawings in `ART`), `e-count` (tap the apples, hear the numbers, pick the total; up to 5 or 10), `e-note` (teacher's note = the About section, ideas away from the screen, words to hear), `e-footer`
- Speech uses the browser's own voice, with short tones as a fallback on devices without one. Spoken words are in `data-e-say`; `data-e-lang` on a section switches the voice's language.
- Colorings, today's stars and the sound choice stay in the browser (localStorage, or memory when storage is blocked). The script rebuilds every game when the page opens, so a page saved in the middle of a game starts clean. The editor saves the page as it is on the screen, so a script must never remove content it needs again: the pairs game keeps the animals that aren't in play as hidden cards.
- A second click on the same thing within 0.4 seconds is ignored (`twice`), so a double click gives one sound, and double-clicking a picture or card doesn't select the text next to it.
- Drawings keep their own colors on white paper (`--paper`, `--line`) in every style. No FAQ on these pages.
- Preview pictures show the first picture partly colored: `node scripts/starter/home-previews.js <id>` instead of `previews.js` and `tall-previews.js`.

Pages: templates13.js (kindergarten). Category: "Learning at home".

## Music and creator family (blocks-stage.js, 2026-12-18)

A third family of section designs for bands, DJs, singers, music schools, podcasts and link-in-bio pages, made so these pages do not reuse the older patterns. Class names start with `sb-m`, block names with `m-`. Its CSS is only added to pages that use `m-` blocks, so older pages stay byte for byte the same.

- `m-nav` (label bar with an equalizer mark, phone menu), `m-footer` (equalizer skyline, or `edge: 'plain'`)
- Heroes: `m-hero-poster` (gig poster + next show), `m-hero-cover` (record sleeve + vinyl + now playing), `m-hero-onair` (podcast player card), `m-hero-keys` (drawn keyboard + round photos), `m-links` (link in bio)
- `m-listen`, `m-releases` (record sleeves; drawn covers via `art: rings | stripes | sun | grid | half`), `m-tour`, `m-tracks`, `m-episodes`, `m-video`, `m-about` (liner notes), `m-members`, `m-lessons`, `m-rates` (cassette price cards), `m-night` (timeline as bars), `m-booking` (+ press kit), `m-subscribe`, `m-feature`, `m-picks`, `m-faq`, `m-contact`

Pages: templates6.js (band, DJ, singer-songwriter, music school, podcast, link in bio). Wireframes: `wire-music`, `wire-performer`, `wire-podcast`, `wire-biolink`. Library category: "Creators and portfolios" (music school: "Education and community").

## Selling and coaching family (blocks-sell.js, 2026-12-18)

A fourth family for sales pages, online courses, coaches, therapists, freelancers and estate agents. Class names start with `sb-x`, block names with `x-`. Like the music family, its CSS (and its phone menu selector) only goes into pages that use `x-` blocks: blocks.js keeps a `FAMILIES` list (`re`, `css`, `menu`), so a new family is one more line there.

- `x-nav` (tilted initial mark, pill button with arrow), `x-footer` (accent top line, brand + columns + links)
- Heroes: `x-hero-sales` (product stage, price sticker, price next to the button), `x-hero-course` (course player card with lessons and progress), `x-hero-calm` (arched portrait, soft circle, note card), `x-hero-work` (fan of project cards in browser frames, status dot), `x-hero-search` (rounded photo + property search bar)
- `x-problem` (before / after), `x-includes` (table of contents with dotted leaders, optional tools), `x-modules` (course modules that open), `x-path` (zigzag numbered path), `x-offer` (ticket with torn edge, seal and promise), `x-plans` (folder-tab packages), `x-for` (sticky notes + not-for-you list), `x-letter` (pinned photo + letter + signature), `x-topics` (soft tag cloud + note), `x-session` (first session step by step), `x-cases` (case studies in browser windows), `x-listings` (property cards with specs), `x-area` (drawn map with numbered pins), `x-faq` (side heading + help card), `x-book` (booking with a calendar card), `x-close` (accent call with a drawn arrow)
- `*word*` in titles = marker highlight (`.sb-xhl`), not the drawn underline.
- The property search (`x-hero-search`) and `x-listings` really work in a Sites embed: the search is a form with real dropdowns, and listing cards carry `data-deal/area/type/price`. A small script inside `x-listings` fills empty Area/Type dropdowns from the cards, hides cards that don't match (with a "nothing matches" note), and makes the filter pills work. Price options can be tied to Buy or Rent (`deal`). Give every card a `type`.

Pages: templates7.js (cookbook sales page, Spanish online course, career coach, therapist, freelance web designer, estate agent listings). Wireframes: `wire-sales`, `wire-coach`, `wire-listings`. Library categories: "Selling and events" (cookbook, estate listings), "Education and community" (course), "Services" (coach), "Health, beauty and fitness" (therapist), "Creators and portfolios" (freelancer).

## Local and events family (blocks-local.js, 2026-12-18)

A fifth family for events, charities, venues, beauty, studios, cafés and online trainers. Class names start with `sb-z`, block names with `z-`. Its CSS and phone menu selector only go into pages that use `z-` blocks (one line in `FAMILIES`).

- `z-nav` (links left, brand centre, button right), `z-footer` (wavy top edge, centred brand, contact columns)
- Heroes: `z-hero-event` (hanging lanyard badge + photo with a facts bar), `z-hero-cause` (photo + donate card with monthly/once and amounts), `z-hero-stamp` (split photo + turning round stamp, `flip` option), `z-hero-app` (photo + phone with a workout list)
- `z-agenda` (days as columns, time + talk + tag), `z-speakers` (initials avatars + talk title), `z-passes` (lanyard ticket cards), `z-impact` (what each amount pays for), `z-spaces` (rooms with capacity chips), `z-mosaic` (3 or 4 photos with labels), `z-menu` (chalkboard menu with dotted leaders), `z-bags` (coffee bags with roast dots), `z-prices` (price groups with time pills), `z-steps` (stamped numbered steps), `z-program` (phase bar + cards), `z-about` (round photo + stamp + quote + facts), `z-notes` (dashed tip cards with icons), `z-faq` (two-column cards), `z-visit` (drawn map, address, hours table), `z-cta` (dark band with a stamp)
- `*word*` in titles = italic accent word with a wavy underline (`.sb-zhl`). Stamp text is repeated and sized to fill its ring once, so short and long words both read well.
- Links inside cards: `.sb-page a{color:inherit}` beats a one-class rule, so a card that is a link needs `.sb-page .card{color:...}`.

Pages: templates8.js (web conference, river charity, barn wedding venue, makeup artist, tattoo studio, coffee roastery, online personal trainer). Wireframe: `wire-conference`. Categories: existing ones.

## Invitation family (blocks-invite.js, 2026-12-25)

A family for party invitations. Class names start with `sb-y`, block names with `y-`. Its CSS and its own page script (`js` in `FAMILIES`) only go into pages that use `y-` blocks.

- Heroes: `y-hero-house` (building at night, countdown on the roof, windows you can light up, fireworks when all are lit), `y-hero-clock` (half clock at five to midnight), `y-hero-balloons` (balloon net with a button that drops them)
- `y-hero` with a drawing from `invite-art.js` (`art`: disco, street, tv, mask, window, sea, trail, pancakes, calendar, cookies, sweater, gift, wreath, globe, tree, bells, shop), `layout` (split, flip, center, hang, scene), `tone` (bg, surface, inv, accent) and `ph` (hue shift of the second color). Drawings only use color variables, so they follow every style and color set. Some react: `play` adds a button (open the gift, tear off the calendar page, shake the globe, light the tree), `hint` tells people what to tap (cookies, candles, bells, sky). Motion stops with reduced motion.
- `y-string` (schedule on a line), `y-program`, `y-steps`, `y-letter`, `y-call` (one closing action)
- `y-details` (`kind`: row, card, bubbles, band), `y-floors` (plan as elevator buttons), `y-clocks` (schedule as clock faces), `y-menu` (courses next to a photo), `y-bring` (picks go into the RSVP), `y-host`, `y-notes`, `y-rsvp` (`kind`: stub, card, soft), `y-footer`
- The countdown (`to`: midnight, noon, start), calendar link, map link and RSVP email read the visible text of `[data-y-date]`, `[data-y-time]`, `[data-y-place]`, `[data-y-addr]` and `[data-y-email]`, so a user only edits the text. A date it cannot read hides the countdown and the calendar link.
- The RSVP opens the guest's email app with the reply filled in, and shows the same reply with a copy button in case no email app opens. Nothing is stored.
- Invitations have no menu and no FAQ. The host note or notes section is the About section. Sample emails use example.com, so a forgotten placeholder never writes to a stranger.

Pages: templates11.js (New Year's Eve house party, New Year's Eve dinner, Noon Year's Eve kids party) and templates12.js (9 more for New Year's, 8 for Christmas). Category: "Invitations". Dates are fixed text: check weekday and year when you copy a page for the next season.

## Library categories (same as the website gallery)

Education and community · Learning at home · Services (also coaches) · Health, beauty and fitness (also therapists) · Food, shops and stays · Creators and portfolios (music, podcasts, portfolios, resume, freelancers, and the old retro pages in templates.json) · Selling and events (sales pages, estate listings, launches, conferences) · Intranets · Invitations · Wireframes (Library only).

Names, order and the category of each template match www.sitesbuddy.app/templates/ (`src/data/templates.ts` in the website folder). Change both sides together. The order in the Library is `library.order` in builder-config.json. Use one of these for every new page; don't add a new category for a small group.

## Rules for every new template (Robert 2026-12-18; follow these when building)

Content
- Template names say the niche plainly: brand + niche word ("Open Yard Fitness", "Fiesta Zumba Classes"). Never a brand-only made-up name. Same for the nav and footer brand.
- No real location of ours: no Croatia, Zagreb, Croatian streets, +385 phones, .hr emails, Croatian people names. Use neutral placeholders (48 Market Street, 555 0130, .com). Other European and US cities are fine.
- Prices in dollars ($).
- No invented reviews, awards, ratings or numbers. Reviews use the "add a real review" placeholder.
- Every page has an About (team or "me") section. Service pages have an FAQ with 5 descriptive questions in the niche's tone (`faqs.js`); resume and teacher portfolio are the exceptions.
- No photo used twice on one page. Keep photos few (they are baked in as base64): about 3 for photo-light styles.

Wireframes
- Wireframes open in black, white and grey (colour set 0, `sbaiPalettes` in `looks.js`); example pages keep their own colours (`p` + 1).
- Every wireframe hero uses "Your headline with one *key* word." The `*word*` gets a drawn underline (`.sb-hl` in `blocks.js`, `.sb-khl` in the class family).

Looks and colours (every look switch must look right)
- Never set a text colour that only works for one palette. Text on an accent fill uses `--accent-ink`; small accent-coloured text uses `--accent-text`; secondary text uses `--muted`. `looks.js` makes all three reach 4.5:1 on their ground.
- Text on a dark band or a coloured surface (Color Block tiles, footers, menu notes, featured cards) must follow the band's text colour (`color: inherit` / `currentColor`), including outline (ghost) buttons. Do not hard-code `var(--ink)` there.
- A new section family that sits on `--surface` must check Color Block (its surface is a strong colour, or dark grey in the grey set). The class family uses `--surface-tint` there.
- Boxed or pill menus float over full photo heroes (no page-colour strip).

Logo (Robert 2026-12-19: users replace the placeholder logo with their own; it must swap cleanly)
- Every header and footer brand element carries `data-sb-role="brand"` (that is what the extension's logo code looks for first).
- A placeholder badge next to the name (initials, a coloured square, an icon) sits INSIDE the brand element and has a class containing `sb-brand-mark` (or ends in `-mark` after a dash, like `sb-xbar-mark`). Then the user's logo replaces it. A class like `sb-jmark` is not recognized, and the badge stays next to the new logo.
- A page without a header (link in bio) still has `data-sb-role="brand"` on its footer brand. The extension adds its own logo spot at the top of such pages (centered, `[data-sbai-logo-top]`) and in headers with no brand; it never puts a logo on a menu link. `check-logo.js` checks this.
- No page CSS may draw a background on the logo image (`img[data-sbai-logo-img]`). Placeholder-image tints use `:not([data-sbai-logo-img])`.

Card grids (Robert 2026-12-19)
- A row with fewer cards than columns leaves an empty gap on the right. Use a fixed column count for the number of cards, or `auto-fit`, not `auto-fill`.
- Emails in cards break only at the `@` (`<wbr>@`), never in the middle of a word, and sit on their own line when the card is narrow.

Checks before every template PR (state the results in the PR)
1. `node scripts/starter/build.js`
2. `python3 scripts/check_templates.py`
3. `node scripts/starter/check-contrast.js`: every template in all 16 styles and every colour set, including grey. It must say "Contrast OK".
4. `node scripts/starter/check-logo.js`: puts a test logo into every page with the extension's own logo code (`logo-tools.js`, a copy of the extension's `js/logo-tools.js`: keep in sync). It must say "Logo OK".
5. Screenshots at 1280 and 390 of new or changed pages: no sideways scroll, menus OK, no photo repeats.
