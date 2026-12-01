# ab-tests

A/B test scripts for Conversion Rate Store clients. Every push to `main` is deployed to GitHub Pages, and the A/B testing tool loads the scripts from there:

```
https://conversion-rate-store.github.io/ab-tests/<client>/<test-name>/index.js
```

**Merging to `main` is a production release**: scripts that are already connected to a running test change on the client's live site within minutes (GitHub Pages caches files for about 10 minutes).

## Workflow

- Always work in a separate branch and open a PR into main; never push to main directly.
- A human merges after the PR is approved. Do not merge or approve PRs yourself.
- Do not force-push.
- Use English for everything in this repository: files, code comments, commit messages, branch names, PR titles and descriptions.
- Reply to people in the language they write in (e.g. Ukrainian in Slack); everything committed to the repository stays in English.

## Structure

```
<client>/                 # one folder per client, e.g. petalsandkeepsakes
  <test-name>/            # one folder per test
    index.js              # the script the A/B tool loads
    ...                   # images and other assets used by the test
```

- Client and test folder names are lowercase and hyphenated (`kebab-case`), e.g. `petalsandkeepsakes/cart-loyalty-offer/`.
- A new iteration of a test gets its own folder with a version suffix (`cart-loyalty-offer-v2/`) instead of overwriting the previous one.
- Do not rename, move or delete existing folders: a running test may still load them, and its URL would break. Edit an existing `index.js` only to fix a bug in that test, and say so in the PR.
- Reference assets with absolute URLs on `https://conversion-rate-store.github.io/ab-tests/...`, because the script runs on the client's domain.

## Rules for scripts

- This repository is public and everything in it is publicly served. Never commit API keys, tokens, passwords, client data or internal notes.
- Scripts must be self-contained plain JavaScript that runs in the browser as-is; there is no build step.
- Scope DOM changes to the test: prefix added CSS classes and IDs with the test name to avoid clashes with the client's site.
- In the PR description, include the script URL(s) to paste into the A/B tool.
