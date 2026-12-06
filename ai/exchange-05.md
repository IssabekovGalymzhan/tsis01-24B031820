---
id: 5
date: 2026-12-06
tool: Claude (claude.ai, Claude Code harness)
model: claude-sonnet-5-5
stage: debugging
---
## Prompt summary
Fix text overflowing its frames and replace unnatural Kazakh text.

## Exact prompt
"почему тексты так вываливаются из рамок и замени корявые и неесственные тексты на казахском"

## Complete response
The full chat text was not saved word for word; the tool outputs were not exported. This is a faithful summary of what the response contained: Claude measured the layout in Chromium (scrollWidth 397 px at 375 px), added overflow-wrap, hyphens, min-width:0 for grid children, clamp() font sizes and a max-width rule, and rewrote the Kazakh dictionary in short, factual sentences.

## Output used
CSS fixes in `src/styles.css` and the new translations in `src/script.js`.

## Problems found
Claude is not a native Kazakh speaker; a native speaker should still read the Kazakh text. The student pushed the result in commit faf7923.

## Changes made
Re-measured: no horizontal overflow at 375, 768 and 1440 px in kk, ru and en (T-09).

## Verification sources
Playwright measurements; docs/evidence/run_checks.js.
