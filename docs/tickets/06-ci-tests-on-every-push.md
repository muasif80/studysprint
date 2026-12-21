# 06: CI runs the tests on every push (stretch goal)

**What to build:** Every push and pull request on GitHub runs the quality gates automatically:
install, lint, test and build. A red check on the commit tells the author before merge that
something broke; a green check on `main` means the deployed code passed the same tests that run
locally. The README shows the workflow status badge.

**Blocked by:** 01 (App skeleton, create a deck, list decks).

**Status:** done

- [x] A GitHub Actions workflow runs on push and pull_request for all branches.
- [x] Steps: checkout, Node 22 with npm cache, `npm ci`, `npm run lint`, `npm test`, `npm run build`.
- [x] The build step needs no secrets (the Supabase client is created lazily, so `next build` passes without env vars).
- [x] The workflow is green on `main` after merge (run 50730481335, 42 s, 55 tests).
- [x] README shows the status badge.

## Comments

- Stretch goal from the brief. Do it only once tickets 1 to 5 are done and live.
- 2026-12-21: `.github/workflows/ci.yml` on branch `ticket-6`, branched from `main` after tickets 1
  to 3 were merged. The workflow has no secrets at all: the build step relies on the request-time
  Supabase client from ticket 1's review fix. The first run on this branch is the proof that the
  steps work before the merge; the `main` checkbox is ticked when the merge commit is green.
