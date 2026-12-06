# AI workflow and agentic review

## Context given to the agent
Codex received the assignment text, the course template and the student's profile. Claude received the Submission Guide, the template, the Codex output, screenshots of the live site and of the KBTU schedule, and facts typed by the student (schools, interests, plans, team projects).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Language buttons with `data-testid` and `html lang` update (Codex) | accepted | Required by the autograder, works in all 3 languages | `src/script.js`, T-01 |
| R-02 | One translation dictionary (Codex) | accepted | Keeps kk/ru/en aligned | `src/script.js`, T-02 |
| R-03 | No contact form, GitHub link instead (Codex) | accepted | No personal data collected | `docs/02_content_privacy.md`, T-08, T-11 |
| R-04 | Codex layout and statement that overflow was fixed | corrected | Measured scrollWidth 397 px at 375 px; fixed with CSS rules and re-tested | `src/styles.css`, T-09, commit faf7923 |
| R-05 | Literal Kazakh text and slogans (Codex) | corrected | Sounded unnatural and claimed more than the facts; rewritten in plain sentences | `src/script.js`, exchange 05 |
| R-06 | Add Cyrillic-capable fonts to the PDFs and rebuild them from the Markdown and CSV sources (Claude) | accepted | Original PDFs showed squares | `submission/01_Report.pdf`, `submission/03_AI_Evidence.pdf` |
| R-07 | Create extra public repositories (for example a history timeline) to lengthen the project list | rejected | Would be padding with work that was not done | `src/index.html` links only the three real projects |
| R-08 | Codex claim that files were fixed and uploaded for the student | rejected | Could not be verified and Codex cannot upload to InfinityFree | exchange 03, file sizes checked in File Manager |
| R-09 | Audit finding: the exchange stages lack testing and refactoring, and the NFRs lack privacy and usability (Claude) | accepted | Both are real gaps against the template; stages were relabelled to match the real content and two NFRs were added | `ai/exchange-08.md`, `docs/requirements.csv` |

## Where AI was wrong
Codex wrote placeholders and unverifiable statements; both AIs can produce wording the student cannot check, especially Kazakh. I verified behaviour by running the browser checks and by reading the result myself.
