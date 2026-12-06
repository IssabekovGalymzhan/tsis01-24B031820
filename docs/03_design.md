# Design

## Sitemap and wireframes
One page with anchored sections: Intro, Education, Subjects, Interests (activities), Projects, Plans, Contact (with the privacy note). Sources: `docs/diagrams/sitemap.mmd` and `docs/diagrams/wireframes.md`.

## UML diagrams
`docs/diagrams/use-case.puml` and `docs/diagrams/component.mmd` are the editable sources.

## Architecture and page structure
Three static files: `index.html` (semantic structure and markers), `styles.css` (layout, `clamp()` type sizes, overflow rules) and `script.js` (dictionary, `setLanguage()`, mobile menu). All visible text is looked up through `data-i18n` keys; `setLanguage()` also updates `<html lang>`, the page title and the meta description.

## Navigation
Sticky header with section links, a skip link and, below 860 px, a menu button (`data-testid="menu"`) that opens the links and the language buttons.

## Language switching
Buttons `lang-kk`, `lang-ru`, `lang-en` with `aria-pressed`. The choice is saved in `localStorage` inside try/catch, so the site works if storage is blocked.

## Storage
Only the chosen language code is stored in the browser. Nothing is sent anywhere.

## Design decisions and trade-offs
1. Single page: simple and fast, but a large portfolio would need separate pages.
2. Buildless HTML/CSS/JS: easy upload to InfinityFree, but no type checking or components.
3. No contact form: lowest privacy risk, but visitors must use GitHub to reach the student.
4. Text wraps with `overflow-wrap:anywhere`: nothing leaves its frame, but very long words may break in odd places.

## Reused components
None.
