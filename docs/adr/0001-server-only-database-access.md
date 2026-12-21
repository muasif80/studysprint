# ADR 0001: Database access only from server code with the secret key

Status: accepted, 2026-12-21

## Context

StudySprint has no login. Supabase tables are reachable from the public internet, so shipping the anon key to the browser together with permissive row level security policies would let anyone read or write the tables from any script, not just from our pages.

## Decision

- Row level security is enabled on every table and no policies are added. The anon and authenticated roles can therefore do nothing.
- All reads and writes go through Next.js server code (server components and server actions) using SUPABASE_URL and SUPABASE_SECRET_KEY read from process.env.
- The Supabase client module is server-only and is never imported from a client component.
- Input is validated in server code before any write. Database check constraints are the last line of defence, not the first.

## Consequences

- No client-side queries and no realtime. Acceptable for the MVP.
- Every data path is a server action, which is also the seam the tests sit behind.
- Rotating the key is a Vercel environment variable change plus a redeploy. Nothing in the repo changes.
