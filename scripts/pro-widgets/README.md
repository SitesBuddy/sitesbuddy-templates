# PRO widgets -> Builder Widgets shelf

The Widgets shelf (widgets.json) is made from the published SitesBuddyPRO extension's own widgets.
The code is NOT rewritten: each base.html is exactly what PRO's "Copy Widget" button produces for that preset,
so it keeps PRO's fit-the-embed-frame behavior and author note.

How it was made (Dec 2026):
1. Serve a copy of the sitesbuddy-pro folder on http://localhost:8765 (python3 -m http.server).
2. `node export.js` opens every PRO widget page in headless Chrome (chrome.* APIs stubbed, plan = active),
   clicks each preset, fills sample links (example.com, a sample form/YouTube/Spotify/SoundCloud link,
   +15550100), presses Copy Widget and saves the clipboard to out/<widget>__<preset>.html.
3. `node shoot.js` screenshots each one at a typical embed size (video/audio players shown as placeholders).
4. `picks.py` lists the presets we ship (name, category, tags); `python3 build.py` writes widgets/<id>/
   (base.html + thumbnail.webp 800x500) and widgets.json.

Paths inside the scripts point at the container they ran in; adjust before re-running.
Run scripts/check_templates.py before every PR.
