# 06: CI runs the tests on every push (stretch goal)

**What to build:** Every push and pull request on GitHub runs the quality gates automatically:
install, lint, test and build. A red check on the commit tells the author before merge that
something broke; a green check on `main` means the deployed code passed the same tests that run
locally. The README shows the workflow status badge.

**Blocked by:** 01 (App skeleton, create a deck, list decks).

**Status:** ready-for-agent

- [ ] A GitHub Actions workflow runs on push and pull_request for all branches.
- [ ] Steps: checkout, Node 22 with npm cache, `npm ci`, `npm run lint`, `npm test`, `npm run build`.
- [ ] The build step needs no secrets (the Supabase client is created lazily, so `next build` passes without env vars).
- [ ] The workflow is green on `main` after merge.
- [ ] README shows the status badge.

## Comments

- Stretch goal from the brief. Do it only once tickets 1 to 5 are done and live.
