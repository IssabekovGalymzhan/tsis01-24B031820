# Deployment and launch

## Hosting platforms (all must use HTTPS)
InfinityFree free hosting with a free subdomain. Files from `src/` are uploaded to `htdocs` with the InfinityFree File Manager. GitHub hosts the public repository.

## Public URL
https://galymzhan24b031820.xo.je

(InfinityFree's bot protection may append `?i=1` to the address on the first visit; this is normal.)

## Release tag
`v1.0`, created after the last commit. The full 40-character SHA of the tagged commit is the one entered in the Microsoft Forms response (`git rev-parse v1.0`).

## Launch date
6 December 2026 (final upload of the three files `index.html`, `styles.css`, `script.js`).

## Screenshots
`docs/evidence/` holds screenshots of the local render (`preview_*.png`: Kazakh desktop and 375 px, subjects, education, plans). `t12_*.png` are phone screenshots of the hosted site taken by the tester.

## Checks on hosted site
- After the final upload (6 December 2026, 15:52 local time) the InfinityFree File Manager showed `index.html` 15.69 KB, `script.js` 22.79 KB and `styles.css` 11.72 KB, which match, at the 0.01 KB precision the File Manager shows, the sizes of `src/index.html` (16065 bytes), `src/script.js` (23338 bytes) and `src/styles.css` (12006 bytes).
- The student opened the hosted site over HTTPS and on a phone and saw the page in the three languages.
- The tester Adilkhan used the site on 6 December 2026 at 15:57 (T-12).
- The automated script was run on the local copy of the same source, not on the hosted URL, because the sandbox cannot pass the host's bot protection.

## Hosting limitations
Free hosting: no backend, no database, and the first visit may show a bot-check redirect. The site has no authentication.
