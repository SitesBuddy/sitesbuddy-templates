# Starter Templates

Complete pages built from blocks whose whole design runs on CSS variables, so the
AI Builder can switch the look (16 styles), colours (3 per style) and fonts
(3 per style) instantly, without AI.

- `templates.js`: the content of each template (sections + text).
- `blocks.js`: the HTML blocks and their CSS.
- `looks.js`: copy of the extension's `js/starter-looks.js` (keep in sync).
- `style-deck.js`: copy of the extension's `js/prompts/style-deck.js` (keep in sync).
- `photos/`: Pexels photos as WebP (credits in PHOTO-CREDITS-pexels.txt).

Build: `node scripts/starter/build.js` (writes `starter/<id>/` and `starter.json`),
make `preview.webp` (480x600, top of the page), then run
`python3 scripts/check_templates.py` and state the result in the PR.
No invented reviews, awards or numbers in template text.
