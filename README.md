# ab-tests

Built A/B test scripts for Conversion Rate Store clients, served from GitHub Pages. The A/B testing tool loads them from:

```
https://conversion-rate-store.github.io/ab-tests/<client>/<test-name>/index.js
```

**Do not edit this repository by hand.** The source code lives in the private [ab-tests-src](https://github.com/Conversion-Rate-Store/ab-tests-src) repository. When a PR is merged there, its CI builds the changed tests and commits the output here; the [Deploy to GitHub Pages](.github/workflows/pages.yml) workflow then publishes it.

Changes reach live sites within about 10 minutes of the deployment finishing, because GitHub Pages caches files.

## Rules

- This repository is **public**: everything in it is served to anyone.
- Folders are never renamed, moved or deleted: a running test may still load them.
