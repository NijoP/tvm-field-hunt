# Field hunt dashboard

A static React site (Vite, TypeScript, Tailwind, Leaflet) for the field day, plus two small serverless functions in `../api` that sync the hunt log between devices.

Business data is never typed here. `scripts/sync-data.mjs` copies it from the repository root into `public/data` and `public/decks` before every `dev` and `build`; both folders are generated and ignored by git. The sync leaves out the legacy offer columns and hides ratings, review counts and revenue figures (`scripts/withhold.mjs`).

## Commands

Run these in `dashboard/`. Node 22.12 or later.

```
npm install
npm run build
DASHBOARD_PIN=<pin> SESSION_SECRET=<secret> npm run serve
```

`npm run serve` runs `scripts/local-server.mjs`: the built site, the rewrites from `../vercel.json` and both API functions, on http://localhost:4173. Add `-- 5000` for another port, or `-- --no-api` to test the site without a server. In PowerShell, set the variables first: `$env:DASHBOARD_PIN = '...'`.

The local hunt log goes to `dashboard/.local/hunt-log.json`. Set `LOG_STORE=github` and the GitHub variables below to use the real log.

`npm run dev` serves the pages with live reload, without the API, so the app says "Local only: not syncing".

## Deployment

The Vercel project root is the repository root. `vercel.json` builds this folder and publishes `api/`. Set these environment variables in Vercel, never in a file:

| Variable | Needed | What it is |
|---|---|---|
| `DASHBOARD_PIN` | no | The PIN for the hunt log. Leave it unset to open the log with no sign-in (only do this locally: on a public URL anyone could then read and change your notes). Use at least 8 digits: wrong guesses are slowed down, not locked out. Changing it signs every device out. |
| `SESSION_SECRET` | yes | A long random string that signs the session cookie, for example from `openssl rand -hex 32`. |
| `GITHUB_TOKEN` | yes | A fine-grained token for the log repository only, with Contents: read and write. |
| `GITHUB_REPO` | yes | `NijoP/tvm-field-hunt-log` |
| `GITHUB_LOG_PATH` | no | Defaults to `field_log.json`. |
| `GITHUB_BRANCH` | no | Defaults to `main`. |

Without the first two, every API request is refused with a 503.

The log lives in a separate private repository because this repository is public, and visits contain people's names, phone numbers and deal amounts. Deleted visits stay in that file as tombstones, and in its git history.

## How the hunt log syncs

Each visit is saved in the browser first and queued, then sent on save, on reconnecting, on returning to the tab and every 60 seconds. Entries merge by id and the latest change wins. If the session ends, the queue is kept and sent after the next sign-in.
