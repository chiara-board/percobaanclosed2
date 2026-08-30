
# Welcome Sweetheart — Masterlist Zine

A 3-page interactive, mobile-first zine/RP masterlist prototype in a soft/vintage
aesthetic (dusty rose & terracotta tones, pastel yellow cards, italic serif
paired with handwriting script). Built as plain static HTML/CSS/JS — no
build step required.

## Pages

- `index.html` — "Welcome Sweetheart." Clicking the profile photo card goes to page 2.
- `page2.html` — "A Letter You Wrote." One numbered rule in the yellow card is
  clickable and goes to page 3.
- `page3.html` — "Meet the Archivist." Clicking the yellow "Before (You) Write!"
  card loops back to page 1.

Every page has a "back" button (hidden on page 1, since there's nothing before it).

## Structure

- `styles.css` — shared design tokens (colors, fonts, shadows) and base card/button styles.
- `page1.css`, `page2.css`, `page3.css` — per-page styles.
- `nav.js` — shared page-transition + back-button helper (`goToPage`).
- `assets/*.svg` — placeholder photos (profile + 3 archivists). Swap these files
  for real images without touching any markup.

## Customizing

- Colors: edit the CSS variables at the top of `styles.css` (`--color-*`).
- Fonts: `Playfair Display` (display/serif italic) + `Caveat` (handwriting
  script) + `Cormorant Garamond` (body), loaded from Google Fonts in `styles.css`.
- Text: every heading/paragraph/list item lives directly in the HTML as its
  own element — edit freely.

## Running locally

No build tooling is needed. Serve the folder with any static server, e.g.:

```bash
npx serve .
```

or open `index.html` directly in a browser.