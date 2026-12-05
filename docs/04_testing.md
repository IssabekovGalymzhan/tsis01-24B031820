# Testing, security and quality

## Automated checks

Static source checks verify the required language buttons, section markers, UTF-8 metadata, viewport metadata, meaningful title and HTTPS-only external link. The results are recorded in `docs/tests.csv`.

## Manual user testing

Required manual testing with at least one other person is still pending. The tester should use a desktop browser and a 375 px mobile viewport, switch through all three languages and follow every navigation link.

## Defects and corrections

The initial implementation was reviewed for missing language controls, inaccessible menu labeling, unsafe external assets and missing content sections. The current source uses semantic sections, a skip link, visible focus styling, an accessible menu button and a three-language dictionary. Remaining manual defects must be added after user testing.

## HTTPS, input validation, secrets, authentication, failure handling, backup

- HTTPS: final InfinityFree URL and all public links must use HTTPS.
- Input validation: there are no user-submitted fields in the static release.
- Secrets: no tokens, passwords or hosting credentials are present.
- Authentication: not implemented; `has_auth` remains false.
- Failure handling: missing external assets are avoided; the site works without a backend.
- Backup: keep the public Git repository and the local release archive.

