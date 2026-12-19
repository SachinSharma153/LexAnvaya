# LexAnvaya

An Indian law atlas: a static HTML/JS site for exploring statutes, amendments and judgments as connected records. Official text is always kept apart from editorial notes and case commentary, and every record shows its source status.

- `index.html`: home page with search and the list of collections.
- `constitution.html`: the constitutional atlas (Map, Reader, "Ask the atlas") and the IPC ↔ BNS murder-exceptions finder (`#compare`).
- `extortion.html`: the BNS section 308 (extortion) collection.
- `atlas.css`: the design system (colour tokens for light and dark, type, layout). `collection.css` adds collection components.
- `site.js`: the shared search palette (Ctrl K or `/`). Its index is a short static list at the top of the file; add new records there.

Deep links open a record directly, for example `extortion.html#reader:308-3` or `constitution.html#reader:0`.

No build step, server, web fonts or images. Open `index.html` in a browser.
