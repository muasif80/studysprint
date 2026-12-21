# 05: Deploy to Vercel

**What to build:** The app is live on a public Vercel URL as soon as ticket 1 works, and every
later push to `main` redeploys it. A Vercel project is linked to the GitHub repository with `main`
as the production branch. `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment
variables (production and preview), never in the repo. The first production deploy is verified by
creating a deck on the live URL and seeing it after a reload. The README records the live URL.

**Blocked by:** 01 (App skeleton, create a deck, list decks). Deliberately not blocked by 02 to 04
so that deploying early makes every later change redeploy itself.

**Status:** ready-for-agent

- [ ] Vercel project exists, framework preset Next.js, linked to the GitHub repo, production branch `main`.
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set in Vercel for production and preview; no value appears in git history.
- [ ] First production deployment is READY and the live URL loads the deck list.
- [ ] Creating a deck on the live URL works and survives a reload (AC-X5 part 1).
- [ ] README lists the live URL.
- [ ] A later push to `main` produces a new production deployment without manual steps.

## Comments

- If the build fails on Vercel but passes locally, run `npm run build` locally first and compare Node versions.
- After changing an environment variable on Vercel, redeploy; existing deployments do not pick it up.
