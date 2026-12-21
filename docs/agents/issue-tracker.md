# Issue tracker: Local Markdown

Issues and specs for this repo live as markdown files inside the repo. This was chosen with
/setup-matt-pocock-skills (option: local markdown files). The paths are customised from the
skill's default `.scratch/` layout so that the PRD and tickets are visible to anyone browsing
the repository.

## Conventions

- The product spec (PRD) is `docs/PRD.md`. StudySprint is one feature area, so there is one spec.
- The grilling record that fed the PRD is `docs/grill-me.md`.
- Implementation tickets are one file per ticket at `docs/tickets/<NN>-<slug>.md`, numbered from
  `01` in dependency order (blockers first). Never a single combined tickets file.
- Triage state is recorded as a `**Status:**` line near the top of each ticket. Values are the
  label strings in `triage-labels.md`, plus `in-progress` and `done` for execution state.
- Blocking edges are a `**Blocked by:**` line in each ticket naming the tickets that gate it.
- Comments and history append to the bottom of a ticket under a `## Comments` heading.

## When a skill says "publish to the issue tracker"

Create a new file under `docs/tickets/` (or write `docs/PRD.md` for a spec).

## When a skill says "fetch the relevant ticket"

Read the file at the referenced path. The user will normally pass the path or the ticket number.
