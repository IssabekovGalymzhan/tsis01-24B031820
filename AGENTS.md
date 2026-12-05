# Agent instructions

## Scope

Maintain the multilingual personal website for Galymzhan Issabekov. Keep the project static, responsive and safe to publish publicly.

## Commands

- Local preview: open `src/index.html` or serve `src/` with a static server.
- Static checks: verify HTML markers, links, UTF-8 metadata and language switching before deployment.

## Conventions

- Keep content in the translation dictionary in `src/script.js`.
- Use semantic HTML, visible focus states and accessible labels.
- Use HTTPS for every public URL and never commit credentials, private data or fabricated claims.
- Keep filenames and required IDs unchanged.

## Acceptance criteria

- Kazakh, Russian and English versions are complete for essential content.
- `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"` exist.
- Switching language changes `<html lang>` to `kk`, `ru` or `en`.
- Required `data-section` markers, UTF-8 metadata, viewport metadata, meaningful title and safe image/link handling are present.
- The layout has no horizontal overflow at 375 px.


- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
