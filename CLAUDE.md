# CLAUDE.md

Personal Hebrew links page (`lang="he"`, `dir="rtl"`).

## Rules

- **Plain files only**: HTML, CSS and JavaScript. No framework, no build step, no new npm packages.
- **Relative paths only** (`./style.css`, `./src/app.js`), because the site is published under a sub-path on GitHub Pages. Never use paths starting with `/`.
- **Data only through `getLinks()`** from `src/data/links.js`. No other code reads `mockLinks` or fetches links directly. The data is mock; in a real app `getLinks()` will fetch from a server that reads a database.
- All styles live in `style.css`; the main color is the `--accent` variable, with light and dark themes.
- The page must not scroll sideways at 360px width: long text and URLs must wrap.
- Keep the visible "נתוני דמה" label next to the page title while data is mock.
- Run with `npm start`.
