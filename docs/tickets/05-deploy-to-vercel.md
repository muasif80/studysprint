# 05: Deploy to Vercel

**What to build:** The app is live on a public Vercel URL as soon as ticket 1 works, and every
later push to `main` redeploys it. A Vercel project is linked to the GitHub repository with `main`
as the production branch. `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set as Vercel environment
variables (production and preview), never in the repo. The first production deploy is verified by
creating a deck on the live URL and seeing it after a reload. The README records the live URL.

**Blocked by:** 01 (App skeleton, create a deck, list decks). Deliberately not blocked by 02 to 04
so that deploying early makes every later change redeploy itself.

**Status:** done (one item waits on the owner, see comments)

- [x] Vercel project exists, framework preset Next.js, production branch `main`. Not yet linked to the GitHub repo: see comments.
- [x] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set in Vercel for production and preview; no value appears in git history.
- [x] First production deployment is READY and the live URL loads the deck list.
- [x] Creating a deck on the live URL works and survives a reload (AC-X5 part 1).
- [x] README lists the live URL.
- [ ] A later push to `main` produces a new production deployment without manual steps.

## Comments

- If the build fails on Vercel but passes locally, run `npm run build` locally first and compare Node versions.
- After changing an environment variable on Vercel, redeploy; existing deployments do not pick it up.
- 2026-12-21: live at https://studysprint-livid.vercel.app (the team-scoped
  `studysprint-muasif80-4600s-projects.vercel.app` alias sits behind Vercel's deployment
  protection and is not the public link). The project was created and linked with the Vercel CLI;
  env vars were set from the CLI for production, preview and development; the first deploy was
  verified in a real browser with the same Playwright checks as tickets 1 to 4 (create deck, add
  cards, study, reload) against the live URL.
- The GitHub link could not be made from the CLI: the Vercel account has no GitHub login
  connection ("You need to add a Login Connection to your GitHub account first"). Until the owner
  adds it in Vercel account settings and runs `vercel git connect`, production deploys are made
  from `main` with `vercel deploy --prod --yes`. The last checkbox stays open for that reason.
- Gotcha: the very first CLI deploy of a new project is treated as production even without
  `--prod`.
