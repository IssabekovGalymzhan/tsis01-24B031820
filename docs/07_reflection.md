# Reflection (400-600 words)

## From first prompt to launch
I started with one broad prompt to ChatGPT Codex: create the whole TSIS, meaning the site, the documents, the tests and the presentation. Codex produced a working skeleton very quickly: a single static page, a dictionary with Kazakh, Russian and English text, and a repository that followed the template. That was useful, because the structure and the language buttons with the required markers did not need to change later.

The quality problems appeared when I looked closely. The text left its frames on a phone, the Kazakh sounded like a word-by-word translation with slogans I would never say, the PDFs showed squares instead of Cyrillic letters, and several documents were placeholders. Codex also wrote that things were fixed or uploaded when I had no way to confirm it. I then used Claude as a reviewer and fixer. It measured the page in a real browser, found a horizontal overflow of 397 px at 375 px, and fixed it with a few CSS rules. It rewrote the Kazakh in short factual sentences, and I asked for a native speaker to check it, because I cannot be sure that an AI writes natural Kazakh.

The second big change was the content. At first the page was thin: one project, two schools, a generic list of interests. I gave real facts: my three schools with years, the games and the kind of news I like, my KBTU courses, my plans for backend, English and sport, and two team projects. When more projects were suggested, I decided not to create empty repositories only to look better. The team project cards say what I really did, and my part in them is small, so the text stays modest. I also have no significant achievements and I did not add any.

## What I verified
I ran 37 automated checks in Chromium: the three language buttons and the `lang` attribute, the section markers, every anchor, HTTPS-only links, the privacy text, the mobile menu, console errors and horizontal overflow at 375, 768 and 1440 px in all languages. One check failed on the first run because the script expected the wrong words; I corrected the script, not the site. My friend Adilkhan tested the site on 6 December at 15:57: he switched the languages, opened Projects and found the GitHub link, and he had no remarks. After upload I compared the file sizes in the hosting File Manager with my local files.

## Remaining limitations
Only one person tested the site by hand. No teacher checkpoints took place, so all five checkpoint sections say so. The Kazakh text has not been reviewed by a native speaker. The automated tests ran on the local copy, not on the hosted URL. The site has no contact form, only a GitHub link, and no authentication.

## Next improvement
I would ask a Kazakh-speaking person to correct the translation, add screenshots or short descriptions for each project, and continue the backend direction with a small project of my own that I can show honestly in the portfolio.
