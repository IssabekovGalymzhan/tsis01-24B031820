# AI workflow and agentic review

## Context given to the agent

The agent received the assignment requirements, the repository template, the student's public profile data, privacy boundaries and the required language/testing markers.

## Review findings

The table is a working record. The final submission must replace draft evidence with the actual final commit SHA and executed test IDs.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Add language buttons with stable test IDs and update `<html lang>`. | accepted | Required by the automated checks and improves accessibility. | `src/index.html`, `src/script.js`, T-01/T-02 |
| R-02 | Keep all translations in one dictionary. | accepted | Reduces drift between the three language versions. | `src/script.js`, T-02 |
| R-03 | Use third-party images and web fonts for visual impact. | rejected | Adds copyright, availability and HTTPS risks without being necessary. | `LICENSES.md`, T-08 |
| R-04 | Add a direct contact form. | corrected | Replaced with a public GitHub link to avoid collecting personal data. | `docs/02_content_privacy.md`, T-11 |
| R-05 | Add client-side authentication. | rejected | Authentication is outside scope and a cosmetic login would receive no credit. | `docs/01_requirements.md` |
