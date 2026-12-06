---
id: 8
date: 2026-12-06
tool: Claude (claude.ai, Claude Code harness)
model: claude-sonnet-5-5
stage: review
---
## Prompt summary
Strict audit of the finished work against the TSIS #01 Submission Guide, Lesson 14 and the template, answering YES / NO / PARTIAL for each requirement.

## Exact prompt
"Проведи жёсткий аудит всей выполненной работы по TSIS #01 (Software Engineering, дедлайн 06.12.2026 23:59 GMT+5) на соответствие требованиям `TSIS #01 Submission Guide`, `Lesson 14 - Software Engineering - TSIS 01.pdf` и структуре `tsis01-template`.

Не хвали работу и не делай допущений «наверное, ок». По каждому вопросу ниже дай прямой ответ (**ДА / НЕТ / ЧАСТИЧНО**), укажи конкретный файл/код/строку, где это найдено или отсутствует, и напиши, что именно нужно исправить, если есть хоть малейшее несоответствие.

(The prompt then listed 17 numbered questions in three groups: 1. repository structure, files and formats; 2. website content and automated-check requirements; 3. requirements T1 to T8, data and security. It ended with:) В конце выведи краткий приоритетный чеклист исправлений (от критичного к косметическому) и скажи, готова ли работа к коммиту, тегу `v1.0` и отправке формы."

The student then added: "перепроверь но пока ничего не трогай" (re-check, but do not change anything yet).

## Complete response
The full chat text was not saved word for word. This is a summary of the response: Claude checked the committed repository against the template and answered the 17 questions. Findings: structure, encodings, submission.json, markers, tests, diagrams, reflection length and privacy were correct. Two real defects: (1) the `stage` values of the AI exchanges lacked `testing` and `refactoring` and contained `documentation`; (2) the NFR list had no explicit privacy and usability requirements. Partial items: the Kazakh text was not reviewed by a native speaker, and the exchange files contain summaries instead of word-for-word responses.

## Output used
The priority checklist: fix the exchange stages, add NFR-07 (privacy) and NFR-08 (usability), update the mobile wireframe, compare the hosted file sizes with `src/`.

## Problems found
The audit relied on the files of the committed repository; it could not run tests on the hosted site.

## Changes made
Stages of exchanges 06 and 07 set to `refactoring` and `testing`; NFR-07 and NFR-08 added; wireframe updated; PDFs rebuilt; release tag v1.0 recreated on the final commit. Hosted file sizes were then compared (see docs/06_deployment.md).

## Verification sources
`ai/*.md` front matter, `docs/requirements.csv`, `docs/06_deployment.md`.
