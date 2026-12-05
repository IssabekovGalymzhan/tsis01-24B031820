---
id: 4
date: 2026-12-05
tool: ChatGPT Codex
model: GPT-5
stage: debugging
---
## Prompt summary
Review privacy, accessibility and automated-check risks.

## Exact prompt
"Сам TSIS ещё не выполнен. Осталось создать сайт, заполнить документацию, диаграммы, AI-доказательства, тесты, презентацию, разместить сайт. так начинай"

## Complete response
The transcript for this exchange must be copied here before final submission. The response reviewed the static source and added privacy and accessibility safeguards.

## Output used
`docs/02_content_privacy.md`, `docs/04_testing.md`, `AGENTS.md`.

## Problems found
Direct contact forms and third-party assets would increase privacy or HTTPS risk.

## Changes made
Used a public GitHub link, omitted sensitive information, added skip-link/focus behavior and avoided external assets.

## Verification sources
`src/index.html`, `src/styles.css`, `docs/02_content_privacy.md`.
