# Design

## Sitemap and wireframes

The website uses one primary page with anchored sections: Intro, Education, Subjects, Interests, Projects, Plans and Contact. The wireframe source is `docs/diagrams/wireframes.md`.

## UML diagrams

Editable Mermaid and PlantUML sources are in `docs/diagrams/`: a sitemap, a use-case diagram and a component diagram.

## Architecture and page structure

The site is a static three-file application:

- `index.html` provides semantic structure, headings, navigation and content markers.
- `styles.css` provides the visual system and responsive layout.
- `script.js` provides the translation dictionary, language switching and mobile menu behavior.

Content is kept in the translation dictionary rather than duplicated across separate HTML pages. There is no server-side storage.

## Navigation

The sticky navigation links to section IDs. A skip link is provided for keyboard users. On mobile, a visible menu button expands the navigation.

## Language switching

The three buttons have required `data-testid` values. Selecting a language updates all elements marked `data-i18n`, updates `<html lang>` and stores the preference in `localStorage`.

## Storage

No personal data is stored. Only the selected language is stored locally in the browser.

## Design decisions and trade-offs

1. Single-page structure: it reduces navigation complexity and keeps the three translations aligned, but a larger future portfolio may benefit from separate project pages.
2. Buildless HTML/CSS/JavaScript: it keeps InfinityFree deployment simple and avoids unnecessary packages, but the code does not use a component framework or compile-time type checking.
3. No contact form: this minimizes privacy and security risk, but visitors must use the public GitHub profile instead of sending a message directly.

## Reused components

No external components, packages, fonts, photos or icons were reused.

