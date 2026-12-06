---
id: 7
date: 2026-12-06
tool: Claude (claude.ai, Claude Code harness)
model: claude-sonnet-5-5
stage: testing
---
## Prompt summary
Run the automated tests and write the test table and all remaining TSIS documents, using real facts only.

## Exact prompt
"друг Адильхан 6 декабря 15:57 , он протестировал три действия: ... замечаний не было ; не было ; сам напишешь (the middle of the message listed the three actions; they are quoted in docs/04_testing.md)"

## Complete response
The full chat text was not saved word for word; the tool outputs were not exported. This is a faithful summary of what the response contained: Claude ran an automated check script (37 checks, all pass after correcting one wrong expectation in the script), then rewrote requirements.csv, tests.csv, docs 01 to 08, these exchange records, submission.json, 02_Source.txt, 04_Demo.txt, and rebuilt both PDFs and the presentation with a Cyrillic font.

## Output used
All files in `docs/`, `ai/`, `submission/`, `submission.json`.

## Problems found
No teacher checkpoints took place and the manual test has one tester; both are reported as they are. Live-site screenshots must be made by the student.

## Changes made
Documents regenerated from the same Markdown and CSV sources, so the PDFs match the repository.

## Verification sources
`docs/evidence/automated_check_log.txt`, `docs/tests.csv`.
