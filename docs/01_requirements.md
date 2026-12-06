# Requirements baseline

## Target audience
Classmates, teachers, university applicants and early professional contacts who want a short public introduction to Galymzhan Issabekov, a third-year Information Systems student at KBTU.

## User goals
- Understand who Galymzhan is and what he studies.
- Read the essential content in Kazakh, Russian or English.
- See his subjects, courses, interests, projects and plans.
- Open his public GitHub profile and the repositories of his projects.
- Use the site on a phone and on a desktop.

## Scope
One responsive page with sections: intro, education, subjects (with courses), activities (interests), projects, plans, contact and privacy. A client-side dictionary switches the language. The site collects no data.

## Constraints
- Public information only: no phone, address, grades, documents, private photos, passwords or tokens.
- Languages: Kazakh (`kk`), Russian (`ru`), English (`en`).
- Static HTML, CSS and JavaScript; free InfinityFree hosting with HTTPS.
- Public repository with the prescribed file names.

## Risks
- Kazakh text may sound unnatural (AI-generated; no native review yet).
- Overflowing text on a 375 px screen.
- Overstating the student's role in team projects.
- Oversharing personal information.

## Exclusions
- No login, database or contact form.
- No invented achievements; the student has no significant achievements to list.
- No extra repositories created only to fill the project list.

## Backlog and iterations
Full list: `docs/requirements.csv` (8 FR, 8 NFR covering responsiveness, accessibility, security, performance, maintainability, privacy and usability, 6 US with 6 AC).

### Iteration 1 - baseline
1. Page structure, navigation, language buttons, dictionary.
2. Education, subjects, interests, plans content.
3. Test markers and accessibility basics.

### Iteration 2 - quality and release
1. Fix text overflow and rewrite unnatural Kazakh (exchange 05).
2. Add courses, schools with years, interests, plans and the two team-project cards (exchange 06).
3. Automated checks and a manual test by another person.
4. Deployment to InfinityFree and tag v1.0.
