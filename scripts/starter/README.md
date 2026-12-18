# Starter Templates

Complete pages built from blocks whose whole design runs on CSS variables, so the
AI Builder can switch the look (16 styles), colours (3 per style) and fonts
(3 per style) instantly, without AI.

- `templates.js`: the content of each template (sections + text).
- `blocks.js`: the HTML blocks and their CSS.
- `looks.js`: copy of the extension's `js/starter-looks.js` (keep in sync).
- `style-deck.js`: copy of the extension's `js/prompts/style-deck.js` (keep in sync).
- `photos/`: Pexels photos as WebP (credits in PHOTO-CREDITS-pexels.txt). Files named
  `<old-template>--N.webp` are the photos already baked into that existing template, reused.
- `templates2.js`: the second batch of example pages (12, about two per Library category).

Build: `node scripts/starter/build.js` (writes `starter/<id>/` and `starter.json`),
make `preview.webp` (480x600, top of the page), then run
`python3 scripts/check_templates.py` and state the result in the PR.
No invented reviews, awards or numbers in template text.

## Style Starter Templates (wireframes.js)

One page per style in the style deck (`style-<id>`), not tied to any business. Placeholder text says what goes where; photo slots are SVG placeholders (`data:image/svg+xml`) that the page CSS tints in the page colours. They appear in starter.json with `"kind": "style"`. The card shows preview.webp at once (800x500, top of the page at 1280x800, palette 1 + fonts 1), then the live page fades in over it (colours + fonts switch on the card, "Use this" opens the page with that look). The yoga, gym and golf pages keep their own Library categories.
