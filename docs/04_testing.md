# Testing, security and quality

## Automated checks
`docs/evidence/run_checks.js` (Playwright, Chromium) opens `src/index.html` and runs 37 checks: language buttons and `html lang` in kk/ru/en, empty translations, all `data-section` markers, anchors, meta tags, alt attributes, HTTPS-only links, overflow at 375, 768 and 1440 px in each language, mobile menu, privacy text, console errors and required content. The log is `docs/evidence/automated_check_log.txt`: 37 of 37 pass. The checks ran on the local file, not on the hosted URL.

## Manual user testing
Tester: Adilkhan, a friend of the student, on 6 December 2026 at 15:57. He did three actions: (1) switched the language between Kazakh, Russian and English, (2) opened the "Projects" section, (3) found the GitHub link. He completed all three and had no remarks (T-12). There was one tester. His phone screenshots (taken 15:57-15:59 on the hosted site galymzhan24b031820.xo.je) are saved as `docs/evidence/t12_*.png`.

## Defects and corrections
| Defect | How found | Fix |
| --- | --- | --- |
| Horizontal overflow, scrollWidth 397 px at 375 px; text leaving frames | Measured in Chromium | `overflow-wrap`, `min-width:0`, `clamp()` sizes, `max-width:100%` (exchange 05); now scrollWidth equals the viewport in all 9 combinations |
| Unnatural, literal Kazakh text and invented slogans | Student's complaint and my review | Dictionary rewritten in simple factual sentences; native review still advised |
| My check script expected the words "private identifiers" in the privacy note, first run showed 1 FAIL | Automated run | The script was wrong, the site text was correct; script corrected |
| PDFs showed squares instead of Cyrillic | Student's report | Rebuilt with a font that has Cyrillic |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- HTTPS: the hosted site and every link use HTTPS (check https-only).
- Input validation: the site has no input fields.
- Secrets: none in the repository.
- Authentication: none; `has_auth` is false.
- Failure handling: no external assets; `localStorage` access is wrapped in try/catch.
- Backup: public GitHub repository and tag v1.0.
