# LexAnvaya

An Indian law atlas: a static HTML/JS site for exploring statutes, amendments and judgments as connected records. Official text is always kept apart from editorial notes and case commentary, and every record shows its source status.

- `index.html`: home page with search and the list of collections.
- `constitution.html`: the constitutional atlas (Map, Reader, "Ask the atlas") and the IPC ↔ BNS murder-exceptions finder (`#compare`).
- `extortion.html`: the BNS section 308 (extortion) collection. Its content lives in `collections/bns-308.js`.
- `collection.js`: draws any statute collection (Intro, Map, Reader, IPC ↔ BNS table, Practice) from its data file, with tick-off progress, a legal-review line and a "Report an error" link on every record.
- `intro.js`: the opening cards every topic starts with (see "Topic introductions").
- `atlas.css`: the design system (colour tokens for light and dark, type, layout). `collection.css` adds collection components.
- `map3d.js`: the 3D map used by every collection: a force layout in three dimensions, drag to turn, scroll or pinch to zoom, particles flowing along the selected links, and World, Focus and Path modes. No library.
- `404.html`, `robots.txt`, `sitemap.xml`: site basics for GitHub Pages and search engines.
- `site.js`: the shared search palette (Ctrl K or `/`). Collection records are added to search from their data files; the constitution pages still use the short hand-written list at the top of the file.

## Topic introductions

Every topic opens with introduction cards in one fixed format. Do not write a plain introductory paragraph instead. Each card has, in order:

1. a title with one accent phrase, such as "3 Tests of **Extortion**", and a line icon;
2. exactly three flagged points, each a short bold heading and one or two plain sentences;
3. a "twist" box: the exception or trap a student would miss;
4. a quote copied word for word from official text or a judgment, labelled as such, with a one-line meaning and a source link;
5. a prompt for the reader, and a teaser for the next card.

Use three cards per topic. The fields are listed at the top of `intro.js`; `collections/bns-308.js` is a full example. The points are editorial, so keep statute wording in the quote.

## Adding a collection

1. Copy `collections/bns-308.js` to `collections/<id>.js` and replace the `intro` cards, records, links, path chooser, word-by-word text, concordance rows and practice problems. Leave out `path`, `words`, `concordance` or `practice` if the collection does not need them; their tabs then hide.
2. Copy `extortion.html` to a new page, set `<body data-collection="<id>">`, point its scripts at the new data file, and update the title, description and heading.
3. Add the id to `COLLECTIONS` in `site.js`, a card on `index.html` (with `data-progress="<id>"`), and the page to `sitemap.xml`.
4. When a lawyer checks a case record, add `review:{by:'Name', date:'YYYY-MM-DD'}` to it. Statute records carry `checked:'YYYY-MM-DD'` once the wording is compared with India Code.

Deep links open a record directly, for example `extortion.html#reader:308-3` or `constitution.html#reader:0`.

No build step, server, web fonts or images. Open `index.html` in a browser.
