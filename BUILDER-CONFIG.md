# Online settings for SitesBuddy AI Builder

`builder-config.json` changes the AI Builder for every user without a Chrome Web Store update.
Edit it on GitHub. Users get the change within about 30 minutes.

SitesBuddy Writer has its own file, `writer-config.json`: see the last section.

## How to edit

1. Open `builder-config.json` on GitHub and click the pencil (Edit).
2. Change what you need (see the recipes below).
3. Click **Commit changes**.

Safety:

- A mistake can't break the extension. If the file is broken (for example, a missing comma), the extension
  ignores it and keeps the last good version.
- An empty value (`""`, `[]` or `{}`) means "use what is built into the extension".
- To undo every online change at once, set `"enabled": false`.
- Text must be inside straight double quotes `"like this"`. Put a comma between items, but not after the last one.
  Inside text, write `\"` for a quote and `\n` for a new line.

## What you can change

### 1. Feature switches (`features`)

Set a switch to `false` to turn a feature off for everyone. Set it back to `true` when the fix is out.

| Switch | What it controls |
|---|---|
| `stockPhotos` | Pexels photos in new pages. When off, pages keep their placeholder pictures. |
| `templateSuggestions` | Chat offers a matching Library template ("I have a Bakery template that fits"). |
| `logoOffer` | "Have a logo? Drop it here" after a result. |
| `chatgptSignIn` | "Sign in with ChatGPT" in the connect card and Settings. People who are already signed in still see it. |
| `imageUpload` | Picture button in the chat box. |
| `smallEdits` | Quick small edits. When off, every change rewrites the whole page (slower but simpler). |
| `textOnlyEdits` | Words-only rewrites (e.g. "Make it mine"). When off, these use a normal edit. |
| `pageAutoFix` | Built-in page checker that fixes Google Sites problems after each build. |
| `quickEditButton` | "Edit with SitesBuddy AI" button on embeds in the Google Sites editor. |
| `share` | Share screenshot button in the editor. |
| `saveToMyDesigns` | Save button in the editor top bar. |
| `eyedropper` | Color picker in the editor top bar. |
| `sitesButton` | Google Sites button in the side panel top bar (opens Google Sites). |
| `helpButton` | "?" Help & feedback button in the side panel top bar. |

### 2. A note in the chat (`news`)

A short message shown once in the chat, for example "Known issue with pictures, fix coming tomorrow".

```json
"news": {
  "id": "pictures-2026-12-10",
  "text": "Known issue: **pictures** sometimes load slowly. A fix is on the way.",
  "link": "https://groups.google.com/g/sitesbuddy",
  "linkText": "Beta group",
  "until": "2026-12-20",
  "showEveryTime": false
}
```

- Each `id` is shown once per user. Use a new `id` for a new message.
- `**word**` makes a word bold. `link` must start with `https://`. `until` is the last day it shows (optional).
- To remove the note, set `"text": ""`.

### 3. AI instructions (`prompts`)

Use this when testers say "the AI keeps doing X".

**Add a rule** (`prompts.add`). Where it applies:

- `all`: everything below
- `page`: new full pages (and chat answers)
- `widget`: new widgets in a regular embed box
- `edit`: changes to an existing page or widget
- `text`: rewriting the words on a page

```json
"add": {
  "all": "Never use the word 'elevate'.",
  "page": "Keep the page to 6 sections or fewer.",
  "widget": "",
  "edit": "",
  "text": ""
}
```

**Change a built-in rule** (`prompts.replace`). Copy the exact sentence from the extension's prompt files
(`js/prompts/…`) into `find`, and write the new version in `with`. If `find` doesn't match exactly, nothing happens.
`in` is optional (default `all`).

```json
"replace": [
  { "find": "exact old sentence from the prompt", "with": "new sentence", "in": "page" }
]
```

The built-in design rules always stay. These only add to them or change single lines.

### 4. Colors and look (`look`)

- `dark` / `light`: side panel colors for each theme. The main ones are `--accent` (buttons), `--bg`, `--surface`,
  `--text`, `--text-muted`, `--border`, `--radius`.
- `sidebarCss`: extra CSS for the side panel and Settings page.
- `editorCss`: extra CSS for the editor and Library on Google Sites. The editor uses inline styles,
  so add `!important`.

```json
"look": {
  "dark": { "--accent": "#3f6bd8" },
  "light": { "--accent": "#3557c5" },
  "sidebarCss": ".chat-input { font-size: 15px; }",
  "editorCss": "#sbai-ve-actionbar { border-radius: 14px !important; }"
}
```

For safety, links to outside files (`url(...)`, `@import`) are removed.

### Top bar links (`links`)

Where the side panel's top bar buttons go, in a new tab (must start with `https://`): `help` is the "?" Help & feedback button, `sites` the Google Sites button.

```json
"links": {
  "help": "https://groups.google.com/g/sitesbuddy",
  "sites": "https://sites.google.com/new"
}
```

### 5. Button words and tooltips (`labels`)

Each entry is an element name, then what to change: `text`, `title` (the tooltip) or `placeholder` (the grey hint in a box).

```json
"labels": {
  "chat-input": { "placeholder": "What should we build?" },
  "btn-send": { "title": "Send" },
  "menu-faq": { "text": "Help" },
  "sbai-copy-html-btn": { "title": "Copy the code" },
  "editor:dupe": { "title": "Duplicate" },
  "editor:replace-picture": { "text": "Change photo" }
}
```

Side panel: `btn-sites`, `btn-help`, `chat-input`, `btn-send`, `btn-stop`, `btn-new`, `btn-settings`, `btn-more`, `menu-faq`, `btn-pro`,
`menu-billing`, `model-picker-btn`, `btn-text-size`.

Editor top bar: `sbai-copy-html-btn`, `sbai-topbar-gallery` (Library), `sbai-topbar-save`, `sbai-edit-toggle`,
`sbai-share-btn`, `sbai-eyedrop-btn`, `sbai-inject-btn` (Add), `sbai-close-btn`, `sbai-topbar-sidebar`.

Editor toolbar (shown when something is selected), tooltips: `editor:edit`, `editor:dupe`, `editor:move-up`,
`editor:move-down`, `editor:ai`, `editor:link-nav`, `editor:delete`.
Picture button words: `editor:replace-picture`, `editor:replace-background`, `editor:replace-logo`, `editor:add-logo`,
`editor:adjust-position`, `editor:adjust-background`.

Words that change by themselves (for example "Sign in" / "Signed in") may switch back. Ask Claude to add those if needed.

### 6. Editor toolbar and top bar (`editorToolbar`, `topBar`)

Toolbar button names: `replace-img`, `pos-img`, `edit`, `dupe`, `move-up`, `move-down`, `ai`, `link-nav`, `delete`.

```json
"editorToolbar": { "hide": ["delete"], "order": ["ai", "edit", "dupe"] },
"topBar": { "hide": ["share"] }
```

- `hide`: these buttons disappear.
- `order`: these come first, in this order. The rest follow.
- Top bar names: `copyHtml`, `library`, `save`, `editToggle`, `share`, `eyedropper`, `panel`.

### 7. Library categories (`library`)

Categories come from each template's `category` in `templates.json` and `widgets.json`. To move a template
to another category, change it there. Here you can also:

```json
"library": {
  "order": ["Services", "Food, shops and stays", "Retro and fun"],
  "rename": { "Retro and fun": "Retro" },
  "hide": ["Launches and events"],
  "add": [
    { "name": "Christmas picks", "items": ["emergency-electrician"], "shelf": "pages" }
  ],
  "shelfNames": { "pages": "Pages", "widgets": "Widgets", "saved": "My designs" }
}
```

- `order`: categories listed first, in this order. The rest follow.
- `rename`: old name, then new name. Use the original name everywhere else in the file.
- `hide`: hides the category and its templates (they also stop being suggested in the chat).
- `add`: an extra category built from template ids. A template stays in its own category too.
  `shelf` is `pages` or `widgets`.

### 8. One extension version only (`versions`)

For a problem in one store version only, put any of the sections above under that version number:

```json
"versions": {
  "1.0.2": { "features": { "smallEdits": false } }
}
```

## What still needs a store update

Anything that changes how the extension works, such as bug fixes in its code, new buttons or tools, changed click
behavior or new permissions. Chrome doesn't allow extensions to download new code.

---

# SitesBuddy Writer: `writer-config.json`

Writer reads its own file, `writer-config.json`, in this same folder. You edit it the same way, and the same safety rules apply. Users get changes when they next open Writer or load a Google Sites page (about 5 to 15 minutes).

What it can change:

**Feature switches (`features`)**

| Switch | What it controls |
|---|---|
| `pageButton` | "Rewrite" button next to text on the Google Sites page, and its on/off toggle in the panel. |
| `quickActions` | The row of quick action buttons above the chat. |
| `sitesButton` | Google Sites button in the top bar. |
| `helpButton` | "?" Help & feedback button in the top bar. |

**Chat note (`news`)**: same as the Builder's (shown once per `id`).

**AI instructions (`prompts`)**

- `add.all`: every request. `add.rewrite`: rewriting text on the page. `add.chat`: advice answers (reviews, SEO ideas).
- `replace`: fix one exact sentence of the built-in instructions, same as the Builder (`in` can be `rewrite` or `chat`).
- `modes`: new wording for a rewrite style. Empty = built in.
  Styles: `improve`, `shorten`, `grammar`, `friendly`, `professional`, `seo`, `humanize`.

```json
"modes": { "grammar": "Fix grammar, spelling and punctuation. Keep British spelling." }
```

**Quick action buttons (`quickActions`)**: a list replaces the whole built-in row (empty `[]` = built in).
`label` is the button text, `prompt` is what it sends to the chat.

```json
"quickActions": [
  { "label": "Fix grammar", "prompt": "Fix grammar, spelling and punctuation on this page without changing the meaning." },
  { "label": "Make shorter", "prompt": "Shorten this page while keeping the key points." }
]
```

**Look (`look`)**: `dark` / `light` colors (`--accent`, `--bg`, `--surface`, `--text`, `--border`…), `sidebarCss` for the panel,
`editorCss` for the Rewrite button on the Google Sites page (its id is `sitesbuddywriter-rewrite-button`).

**Links (`links`)**: `help` and `sites`, where the two top bar buttons go (must start with `https://`).

**Words (`labels`)**: by element name, same as the Builder. Useful names: `chat-input` (placeholder), `send-chat`,
`clear-chat`, `btn-sites`, `btn-help`, `settings-toggle`, `refresh-page`, `rewrite-button-toggle`.

**One version only (`versions`)**: same as the Builder (Writer's current version is `1.0.1`).
