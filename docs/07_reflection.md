# Reflection (400-600 words)

## From first prompt to launch

This reflection is a draft and must be updated after the final deployment. The project began as a short personal website brief. The first implementation focused on a clear identity, the student's education, interests, current project and future direction. The design then became a single-page layout with a dark navy and bright cyan visual system, because the site needed to feel professional while remaining simple enough to understand quickly. The content was kept personal but limited to information that is comfortable to publish.

The most important engineering change was treating language support as part of the structure rather than as an afterthought. English, Russian and Kazakh strings are stored in one dictionary, and each language button updates both visible text and the document language. The source also includes stable markers for automated checks and semantic sections for the required content. The implementation uses static HTML, CSS and JavaScript so it can be uploaded directly to a simple hosting account without a build step or unnecessary dependencies.

The process also made the boundary between a public portfolio and private information clearer. The site can introduce a student without trying to publish every detail of a personal life. That choice influenced the decision to use a GitHub profile as the contact method, to avoid a database and to avoid images whose ownership would need additional research. It also made the implementation easier to explain during a demonstration because each visible feature has a clear reason and a corresponding requirement.

## What I verified

Static source checks verified the required metadata, markers, public GitHub link and absence of external insecure assets. I also reviewed the privacy boundaries and kept the public page free of a phone number, address, grades, documents and private photographs. Final verification must include a browser test at desktop width, a 375 px mobile width, all three languages and the hosted HTTPS URL.

## Remaining limitations

At the time of this draft, InfinityFree deployment, final manual user testing and the teacher supervision checkpoints have not yet been recorded. The site is intentionally not authenticated and does not provide a direct contact form. The public GitHub profile is the contact method, which reduces privacy risk but gives visitors fewer ways to reach the student.

## Next improvement

The next improvement would be a small project portfolio with one page per finished project, each containing a concise problem statement, technologies, screenshots and a safe public link. Before adding that content, I would repeat the privacy and license review and test the pages in all three languages.

