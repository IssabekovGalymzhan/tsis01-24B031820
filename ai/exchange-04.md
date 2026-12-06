---
id: 4
date: 2026-12-06
tool: Claude (claude.ai, Claude Code harness)
model: claude-sonnet-5-5
stage: review
---
## Prompt summary
Audit the files and the website produced by Codex against the TSIS requirements.

## Exact prompt
"https://galymzhan24b031820.xo.je мне это написал кодекс и перепроверь его файлы и сайт и ссылки все ли по требованию TSIS и что все правильно и корректно"

## Complete response
The full chat text was not saved word for word; the tool outputs were not exported. This is a faithful summary of what the response contained: Claude checked the files against the guide and listed defects: Cyrillic broken in both PDFs, outdated presentation, placeholder exchanges, unverifiable Codex claims, text overflowing frames, unnatural Kazakh. The hosted site could not be fetched by the tool because of the host's bot protection, so only the local source and the student's screenshots were checked.

## Output used
The list of defects used as the work plan.

## Problems found
Hosted-site behaviour could not be tested automatically by Claude.

## Changes made
Defects were fixed in exchanges 05 to 07.

## Verification sources
Template zip, Submission Guide, screenshots from the student.
