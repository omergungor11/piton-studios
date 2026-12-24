# Issue tracker: Local Markdown (`piton-tasks/`)

Tasks for this repo live in `piton-tasks/task-index.md`; specs live in `piton-plans/`. Both are committed.
`.scratch/` is gitignored and holds temporary files only (screenshots, drafts), never tasks or specs.

## Conventions

- A task is one table row under its phase in `piton-tasks/task-index.md`: `| TASK-NNN | description | S/M/L | STATUS |`. Use the next free number; open a new phase when none fits.
- Status is `PENDING`, `IN_PROGRESS`, `BLOCKED` or `COMPLETED`. When it changes, update the dashboard table too.
- A spec, when the work needs one, is `piton-plans/<feature-slug>-plan.md`; link it from the task row.
- Triage role (see `triage-labels.md`), blockers and comments go in the spec, under `Status:`, `Blocked by:` and `## Comments`. For a task without a spec, add the triage role in parentheses at the end of its description.
- Commits reference the task: `feat(TASK-NNN): açıklama`. The full workflow is `piton-config/workflow.md`.

## When a skill says "publish to the issue tracker"

Add the row(s) to `piton-tasks/task-index.md`, and create the spec in `piton-plans/` if there is one.

## When a skill says "fetch the relevant ticket"

Find the `TASK-NNN` row in `piton-tasks/task-index.md`, then read the spec it links to. The user will normally pass the task number.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a file with one **child** file per ticket.

- **Map**: `piton-plans/<effort>/map.md` (the Notes / Decisions-so-far / Fog body).
- **Child ticket**: `piton-plans/<effort>/issues/NN-<slug>.md`, numbered from `01`, with the question in the body. A `Type:` line records the ticket type (`research`/`prototype`/`grilling`/`task`); a `Status:` line records `claimed`/`resolved`.
- **Blocking**: a `Blocked by: NN, NN` line near the top. A ticket is unblocked when every file it lists is `resolved`.
- **Frontier**: scan `piton-plans/<effort>/issues/` for files that are open, unblocked, and unclaimed; first by number wins.
- **Claim**: set `Status: claimed` and save before any work.
- **Resolve**: append the answer under an `## Answer` heading, set `Status: resolved`, then append a context pointer (gist + link) to the map's Decisions-so-far in `map.md`.
