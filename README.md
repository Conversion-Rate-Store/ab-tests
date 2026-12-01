# ab-tests

A/B test scripts for Conversion Rate Store clients, served from GitHub Pages.

## How it works

1. Add a test in `<client>/<test-name>/index.js` in a branch and open a PR.
2. After the PR is approved and merged into `main`, the [Deploy to GitHub Pages](.github/workflows/pages.yml) workflow publishes the repository (check the **Actions** tab).
3. Connect the script in the A/B testing tool by its URL:

```
https://conversion-rate-store.github.io/ab-tests/<client>/<test-name>/index.js
```

Changes reach live sites within about 10 minutes of the deployment finishing, because GitHub Pages caches files.

## Rules

- This repository is **public**: never commit keys, tokens, passwords or client data.
- A new iteration of a test goes into a new folder (`<test-name>-v2/`); do not rename, move or delete folders that a running test may still load.

See [CLAUDE.md](CLAUDE.md) for the full conventions.
