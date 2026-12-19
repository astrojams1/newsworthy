# Newsworthy

World news, rated by significance.

Newsworthy uses AI to assess world news with a score from 1 to 10, a brief
explanation and an update time.

[Open Newsworthy](https://newsworthy-indol.vercel.app/) ·
[Privacy](https://newsworthy-indol.vercel.app/privacy) ·
[Support](https://newsworthy-indol.vercel.app/support)

See [Product messaging](docs/product-messaging.md) for shared copy and claims.

A model checks the current top headlines every four hours by default, rates how
worthwhile it is to look at the news right now on a deliberately harsh 1–10 scale,
and writes one sentence explaining why. Higher scores mean more consequential
news; the displayed score fades as developments age. A sentence that is Newsworthy’s first coverage of a development starts with a bold “New:”,
or “Update:” when its story was already on record, for two hours. In the
timeline below, a story that moved on while another led shows its latest
update below the sentence it was rated for. Below it, in a fainter colour, the app names the story and how
long ago the sentence was first reported (“US Iran War · 5h ago”); the widgets
lead the sentence with the age instead (“5h ago:”). Ratings are AI judgments,
updated periodically, and can be wrong.

```
                             4 /10

           New: The Fed raised rates a quarter
           point, which makes loans cost more.

                     Fed Rates · 3m ago
```

Before opening a PR, use the repository’s
[copy accuracy review skill](.agents/skills/newsworthy-pr-copy-review/SKILL.md).
See [story age](docs/story-age.md) for the label’s meaning and caller workflow.

## Run it

For public complaint research and product discovery, use the repository's
[user research skill](.agents/skills/newsworthy-user-research/SKILL.md).
Its [run ledger](docs/user-research/runs.md) retains sources and search lessons;
the [opportunity ledger](docs/user-research/opportunities.md) tracks evidence for
adding, removing, changing or preserving functionality.

To grow downloads, use the [growth skill](.agents/skills/newsworthy-growth/SKILL.md):
every App Store surface and outside channel, with each activity and its results
in the [growth ledger](docs/growth/ledger.md).

To check the hourly caller's runs against what the server recorded, use the
[caller review skill](.agents/skills/newsworthy-caller-review/SKILL.md) with
`scripts/caller-review.mjs`; findings are appended to the
[caller review ledger](docs/caller-reviews/ledger.md). Candidate callers can
run beside the live one without reaching the page: the
[caller trial skill](.agents/skills/newsworthy-caller-trial/SKILL.md) runs a
trial end to end with `scripts/trial-compare.mjs` and records it in the
[caller trial ledger](docs/caller-trials/ledger.md); see also
[caller trials](docs/caller-trials.md).

A story can move on while another story leads, so no reading reports it. The
prototype [story update skill](.agents/skills/newsworthy-story-updates/SKILL.md)
finds the newest development in each recent story and writes it as an
"Update:" sentence. It is run by hand, nothing stores or shows updates yet, and
runs are recorded in the [story update ledger](docs/story-updates/runs.md).

Before any app build, store submission or EAS sandbox, use the
[app release skill](.agents/skills/newsworthy-app-release/SKILL.md). iOS store
builds are archived and uploaded on a Mac with Xcode and Android bundles are
built there with Gradle and uploaded to Play testing tracks through the Play
Developer API, by the shared app-release skill's scripts (`vendor/skills`,
configured by `app-release.config.json`); nothing builds in EAS, whose
free plan still caps sandbox minutes. Each build, sandbox and submission is
logged in the [build ledger](store/builds/ledger.md).

### iOS, Android and web

`apps/client` is the shared **Expo / React Native** interface. Mobile screens
use native views; web uses React Native Web. Vercel remains the backend and web
host. Admin pages stay web-only, outside the native bundle.

Run `npm run dev` for Expo Go or `npm run mobile:ios` for the installed iPhone
simulator. Codex also has Run, Run iOS and Run Web actions. The browser preview
shows the web renderer; iOS verification uses the actual simulator.

See [Mobile release guide](docs/mobile-release.md) for the local iOS release,
the local Android release, widget extensions, signing and the remaining store setup.
Expo Go can verify the core native interface; widgets require a custom
development build.

Settings, the gear in the header, choose the appearance (Follow device, Light
or Dark) and, in the mobile apps, an optional notification for readings at or above
a chosen score — off by default. The Privacy and Support links are there too,
so the reading screen carries nothing but the reading. The mobile apps open an
introduction once, on first launch: three short slides: the score and its scale,
the widget and optional notifications. Settings → Introduction replays
it. The website has no introduction. Native delivery needs
push credentials on EAS; see the
[mobile release guide](docs/mobile-release.md#push-notifications).

See [Accessibility verification](docs/accessibility-verification.md) for checks
performed and remaining device/assistive-technology release checks.

**Release status.** Newsworthy for iPhone and iPad has been
[on the App Store](https://apps.apple.com/app/id6812519450) since 21 October
2026. Apple released version 1.0.6 (build 37) on 8 December 2026. It adds
Pipsqueak to the More apps list and updates the English subtitle. Version 1.0.7
(build 38), which adds Moment to Meaning to that list and shows the score first
in the gallery, has been waiting for App Review since 19 December. Newsworthy
costs US$1 once, with local equivalents in all 175
territories. Android is not public: version 17 is on Google Play closed testing,
and production access has not been applied for. The
[store release hub](store/README.md) keeps listing copy, screenshots, editable
sources, upload scripts, verified status and account-owner instructions
together; the [release ledger](store/ledger.md) holds each gate.

### Web

```bash
npm install
cp .env.example .env      # add ANTHROPIC_API_KEY and DATABASE_URL
npm run build:web         # export the shared Expo website
npm start                 # http://localhost:3000
```

Readings live in Postgres. Locally, point `DATABASE_URL` at any Postgres — or run
`vercel env pull .env` to borrow the deployed one. The schema creates itself on
first use; `npm run migrate` does it explicitly.

Run as an ordinary server and it rates once on startup (if the last reading is
stale), then checks on the wall clock at :00, :15, :30 and :45. It only rates when
the configured interval is due. On Vercel there is no
long-lived process, so Vercel Cron calls `/api/cron` instead — see below.

`/healthz` reports whether the database, the API key and the cron secret are
actually wired up. Start there when a deploy misbehaves.

## What it looks like

| Route | What's there |
|---|---|
| `/` | The rating, explanation and update time, and Share and Settings controls in the header (on the web, also an App Store link to the iOS listing). The number is the loudest development still live — each carries its own level, aged from when it was first reported. Unless Show timeline is turned off in Settings (it is on by default), a quiet chevron below it leads to a timeline of the other live developments, each tagged with its story; the scroll snaps between the reading and the timeline, and tapping the header returns to the reading (prototype) |
| `/settings` | Settings overview: Appearance, on native Notifications, the Show timeline switch (on by default), the Privacy and Support links, a Publisher row, in the iPhone and iPad app a More apps row (the developer's other apps, each opening its App Store page; the shared app-release standard), and in the apps an Introduction row. A sheet in the apps, a page on the web |
| `/settings/more-apps` | iPhone and iPad app only: the developer's other live apps (icon, name, one line), each opening its App Store page; bundled, so it works offline |
| `/settings/publisher` | Who publishes and edits Newsworthy (James Thompson, operating as AstroJams), that a reading is written by Newsworthy and not republished from another outlet, and a contact email. Added for Google Play's News policy review |
| `/onboarding` | Apps only: the three-slide introduction, with Skip, Next and Done; on the web it redirects to the reading. Every title sits at the same height. Opens once on a phone's first launch (`onboarded` in `preferences.js`); Settings replays it |
| `/settings/appearance` | Follow device, Light or Dark (the app only; each widget has its own settings, see `design/widget-settings.json`) |
| `/settings/notifications` | Native only in the apps: optional high-score alerts and the threshold row |
| `/settings/threshold` | Native only in the apps: the alert threshold, 5 to 10 |
| `/privacy` | Privacy policy covering the website, apps and widgets |
| `/support` | Help and contact: astrojams1@gmail.com |
| `/today`, `/day/YYYY-MM-DD` | "How big is the news today?": the current rating, a 90-day chart of each day's high with its sentence, a page per day, an Embed this section and the method note (`src/today.js`; CDN-cached for ten minutes, past days for a day) |
| `/badge.svg`, `/embed` | Embeddable badge (SVG for an `<img>`, `?theme=dark`, `?tz=`) and iframe card; no script on the host page. Each request that reaches the function logs only the embedding site's host |
| `/today.json`, `/today.rss`, `/sitemap-days.xml` | Each day's high as JSON and RSS (CC BY 4.0, link back requested), and the day pages for search engines |
| `/llms.txt` | Public product facts and links for AI readers; rating instructions remain at `/api/instructions` |
| `/admin` | Web-only timeseries of the score, a Gantt chart of which story held the front page, run log, prompt versions, "rate now" |
| `/api/current` | `{ score, explanation, explanation_text, explanation_new, explanation_label, explanation_at, explanation_story, created_at, source, basis, level, story, since, fatigue, window }`. `basis` is `new` (the newest reading opened or escalated the development the number is about, at full value), `routine` (it did, but its story has been doing this for weeks and the score was discounted), `aged` (a decayed level) or `stale` (nothing recent). `explanation_text` is the sentence (for a re-report, the sentence its development already has, word for word, rather than the rewording) and `explanation_new` is true when its reading opened a development of its own, independently of the score; clients show a bold label before it for two hours from `created_at`: “New:”, or “Update:” when `explanation_label` is `Update` (its story already had developments on record). `explanation_at` is when that sentence was first reported (for a re-report, its development’s first report, even when the wording shown is the first reading at a newer prompt version); the app shows that age with `explanation_story`, the story of the sentence shown, on a muted line below it (“US Iran War · 5h ago”), and once “New:” is off the widgets lead the sentence with the age (“5h ago:”, then “1d ago:”, nothing under an hour). `explanation` is the same sentence, unlabelled, for older clients. `story` and `since` name the score’s development and when it broke; `fatigue` is the fraction of its score a routine development in that story keeps. No countdown: an external caller can post at any moment, so the next update is not predictable |
| `/api/timeline` | `{ developments: [{ root, story, since, score, displayed, leading, explanation, update }] }`. Every development first covered in the last week, from the same replay as `/api/current`, newest first by first coverage, one entry per development (never per reading) with the sentence it broke with. `update` is its newest story update (`{ explanation, at, kind }`) while no newer development has opened in its story, else null; the app draws it below the entry's sentence, and the entry keeps its place. The development the newest reading reports is left out, since the page already shows it. Reaches back one week by first coverage and ends there |
| `/api/updates` | `POST`, caller token. A story update from the caller's update check: `{ follows, story, explanation, at, kind, sources }`. `201` stored, `200` already stored, `422` with the reason. No score; never changes the number. See `docs/story-timeline.md` |
| `/api/admin/history?hours=168` | Points, stats, recent attempts, refused submissions, prompt versions, and `stories` — every story still live with the developments inside it, when each was first covered (`opened`, which an escalation does not move, unlike `since`), what each broke at, what that has decayed to, and which one the front page is about. Each story also says where it stands now: `age_days`, `routine` (the median its developments have scored), `fatigue` (the weight its next development would open at) and `breakthrough_at` (the score that would open whole). `stories` describes now, not the charted range. `front_page` lists, over the charted range, one row per story with the stretches the front page showed it (`from`, `to`) and its total `hours`: each reading counts until the next, for the story of the development it reported, most recently shown first |
| `/api/admin/prompts` | Every prompt version, full text |
| `/api/admin/trials?hours=168` | Each trial's readings, paired with the live caller's reading nearest in time, with agreement figures and run reports; `&cohort=` picks one trial ([caller trials](docs/caller-trials.md)) |
| `/api/admin/settings` | `GET` the model, cadence, development half-life, story half-life and judge model with the priced options; `POST` to change them |
| `/api/admin/merges` | `POST {stories: [a, b]}` records that two story names are one story (the name with more readings is kept); `POST /api/admin/merges/:id/undo` undoes one with a new row. Listed as `merges` in `/api/admin/history` and on `/admin` |
| `/api/admin/renames` | `POST {story, name}` gives a story an unused new name, for one that has outgrown its name; it covers the readings stored before it, so the old name is free afterwards. Undone like a merge, and listed with them (`kind: 'rename'`) |
| `/api/admin/splits` | `POST {reading}` records that a reading the judge filed as a re-report opened a development of its own; the readings filed after it under the same development, before the split, follow it. Stored judgements are not rewritten. `POST /api/admin/splits/:id/undo` undoes one with a new row. Listed as `splits` in `/api/admin/history` and on `/admin` |
| `/api/admin/judgements/next` | The oldest unjudged reading and the record as it stood when it arrived; `POST /api/admin/judgements` stores an answer for it, checked like a caller's and stamped `backfill`. Strictly oldest first |
| `/api/admin/judge` | `POST` to judge stored readings that carry no judgement, oldest first, in batches — for history from before the judge existed. Idempotent; `remaining` says whether to call again |
| `/api/admin/readings/:id/void` | `POST` to retire a reading — status becomes `error`, the slot is released, and `?reason=` is recorded |
| `/api/admin/readings/:id/usage` | `POST` corrected token counts to reprice a reading whose rating is sound but whose usage was not; omitted fields are cleared and the cost is recomputed from what survives |
| `/api/instructions` | The whole caller workflow, rating prompt embedded — hand an agent this URL |
| `/api/prompt` | Just the current versioned prompt, as JSON |
| `/api/developments` | The story names and developments on record, fetched by a caller after it has scored and written, to judge its reading against; read-only |
| `/api/readings` | `POST` a reading from an external caller agent, with its answer to the judge task; the server calls no model |
| `/api/runs` | `POST` the caller's report on its run, one per run, including runs that submitted nothing; shown under "Caller reports" at `/admin` |
| `/api/cron` | The scheduled job — runs only if nothing arrived within the interval. Vercel Cron `GET`s it; admin "Rate now" `POST`s with `?force=1` |
| `/healthz` | Liveness, plus whether the database, API key and cron secret are wired up |

Set `ADMIN_TOKEN` to lock the admin routes. Pass it as `?token=…` once (the page
remembers it) or as an `x-admin-token` header. **Unset, the admin view is open to
anyone** — the server warns about this on boot.

## What gets logged

Every attempt writes a Postgres row, including failures, so gaps in the chart are
visible rather than silent. Each row carries:

| Column | Why it's there |
|---|---|
| `score`, `explanation` | The reading |
| `prompt_version`, `prompt_hash`, `prompt_text` | Which prompt produced it — version, a SHA-256 of the exact text sent, and that text |
| `model`, `served_by` | The model requested, and the model that actually answered |
| `raw_output` | The model's verbatim final text, before parsing |
| `status`, `error`, `latency_ms`, `input_tokens`, `output_tokens` | Run health |
| `slot` | The interval window this reading claims — the dedup key (see Deploying) |
| `cost_usd` | Estimated cost, priced at write time from this run's own usage |
| `cache_read_tokens`, `cache_write_tokens`, `web_search_requests` | The rest of the billable usage |
| `story`, `development_of` | Which development the reading reports — a slug for the broader story, and the reading that first reported this development (null when this one did) |
| `judge_version`, `judge_model`, `judge_note`, `judge_cost_usd` | How that was decided, and what it cost. All null when no judgement was made, which the front page reads as "inherit a recent development whose words it shares" |

Storing the hash *and* the text means a historical reading stays traceable even if
`src/prompts.js` is later edited by mistake.

## What a run costs

Every run is priced from its own token usage and stored on the row, so a
historical reading keeps the price that actually applied. Web search is billed
on top of tokens at **$10 per 1,000 searches**; a typical run does 2–6.

A measured production run on Opus 5 — 40,163 input tokens, 863 output, 4
searches — cost **$0.2624**. Roughly:

| Model | Per run | Every 15 min | Every 4 hours |
|---|---|---|---|
| Opus 5 | ~$0.26 | ~$767/mo | **~$48/mo** |
| Sonnet 5 | ~$0.17 | ~$507/mo | ~$32/mo |
| Haiku 4.5 | ~$0.08 | ~$247/mo | ~$15/mo |

Input dominates, because search results land in the context window. **The
default is four-hourly** for that reason. The admin page shows spend for the
selected range, cost per run, and a projected monthly figure; these are
estimates, and your invoice is the source of truth.

## Letting another agent do the rating

A run costs real money, and the work is not specific to this app. Any agent can
do the rating with its own model and post the result. Hand it one URL:

```
Fetch https://newsworthy-indol.vercel.app/api/instructions with curl, sending the
header "x-newsworthy-token: <CALLER_TOKEN>", and follow it.
```

`/api/instructions` returns the whole workflow as plain text with the current
rating prompt embedded, so there is nothing to paste into the agent and nothing
to keep in sync. The origin generates it from the live prompt registry. The
caller API is read with `curl`, token in the header: a web-fetch tool that
passes pages through a model paraphrases and cuts what it returns. Replace the
angle-bracket placeholder; never publish a real token.

Submission is `POST /api/readings`.


A reading has two fields: `score` and `explanation`. A complete caller submission
also includes `prompt_sha256`, computed from the exact received prompt with a code
tool. The API accepts older submissions without that proof, but they remain
unattributable. The digest is provenance, not a third reading field.

`source` is set server-side
to `external`; a caller cannot name itself, and neither model, caller name nor
token counts are stored. All of those were asked for once and all were
self-reported, so all of it was recorded as fact without being checkable — an
agent inside a harness has no token counter and will estimate if asked, and a
guessed 85,000 input tokens is $0.48 of invented spend at Opus rates. Model,
usage and cost are recorded only for runs this app makes itself. Unrecognized fields
the request carries are ignored.

`/admin` still separates the two: `stats()` sums `spend_usd` over this app's own
runs only, and counts external readings alongside it as `external_runs`, shown
as an *External* count rather than a second spend figure — there is no external
spend to report, by the same design.

**And it suppresses the next cron run.** The scheduler only rates when nothing
has arrived within the configured interval, so a reading posted by an agent is
one this app does not pay for. `skills/newsworthy-rating/SKILL.md` is the
caller-side skill, ready to install in another agent.

Nothing in the request is trusted: the score is range-checked, strings are
trimmed and capped, and the prompt hash and text are taken from this app's own
registry rather than the payload.

## Changing the model and cadence

`/admin` → **Settings**. Both are stored in the database and take effect on the
next tick — no redeploy. The picker shows the cost of each pairing before you
commit to it.

Vercel Cron ticks hourly at :08 (`vercel.json`); the configured interval is
enforced by the slot, so ticks inside an interval find the slot already rated
and return without calling the model. Intervals are therefore whole hours,
from one up to a day. To rate *more* often than hourly, change the cron
schedule itself. Every tick reads the database and so wakes Neon, which bills
at least five idle minutes per wake; :08 falls just after the hourly caller's
posts, while the database is still awake.

Only models in `src/pricing.js` are selectable — an allowlist, so a typo in a
request body cannot point the job at an arbitrary or unpriced model.

## Changing the prompt

Prompts are append-only. Never edit a published version in place — add the next one:

```js
// src/prompts.js
const REGISTRY = {
  1: { version: 1, label: 'harsh-calibration-v1', added: '2026-08-23', instructions: …, outputContract: … },
  2: { version: 2, label: 'harsher-v2',           added: '2026-09-01', instructions: …, outputContract: … },
};
```

New readings use the highest version automatically; pin one with
`NEWSWORTHY_PROMPT_VERSION=1`. Old rows keep pointing at the prompt that made them,
so the admin chart can be read across a prompt change without lying to you.

### The v1 output contract

The rating instructions you supply end with *"output only the number and /10."*
Newsworthy also shows one line of reasoning, so each version pairs its instructions
with a short output contract that overrides that last sentence and asks for
`{"score", "explanation"}`. The contract is versioned and hashed alongside the
instructions — it is part of the prompt, not something bolted on at call time.

## Model

`claude-opus-5` with the server-side `web_search` tool, adaptive thinking, and
`effort: medium`. Server-side refusal fallbacks are on, and the call degrades to
the non-beta endpoint if that beta isn't enabled for the account. Override with
`NEWSWORTHY_MODEL`. The response parser is deliberately forgiving: it takes the
JSON contract, a fenced block, or a bare `7/10`.

## Deploying to Vercel

The app runs as a normal Node HTTP server; Vercel's Node runtime captures the
`listen()` call and serves `src/server.js` as the entrypoint. `vercel.json`
already sets the cron schedule, the function timeout and the static-file
bundling.

Set four environment variables in **Settings → Environment Variables**:

| Variable | |
|---|---|
| `ANTHROPIC_API_KEY` | Required for built-in rating and judgment calls. External agents submit through the caller API. |
| `DATABASE_URL` | Added for you by **Storage → Neon Postgres**. Nothing to type. |
| `CRON_SECRET` | Any random string ≥16 chars. Vercel sends it as `Authorization: Bearer …` on every cron call, and `/api/cron` rejects anything else. **Required on Vercel** — with neither this nor `ADMIN_TOKEN` set, `/api/cron` refuses to run rather than leave an unauthenticated endpoint spending your API budget. |
| `ADMIN_TOKEN` | Locks `/admin`. |

`DATABASE_URL` is not an ordinary variable you type — it comes from
**Storage → Create Database → Neon**. On its *Connect a Project* page:

| Field | Value | Why |
|---|---|---|
| Environments | Production ✓, Preview ✓, Development ✗ | Production runs the cron. Development would point a laptop at the live timeseries. |
| Create database branch → Production | unchecked | Production belongs on the main branch. |
| Create database branch → Preview | checked | Preview deploys get an isolated copy and cannot write junk scores into the real chart. |
| Custom Prefix | **leave empty** | Empty yields `DATABASE_URL`. Typing the placeholder `STORAGE` yields `STORAGE_URL`, which nothing reads. |
| Sensitive | on | Runtime is unaffected; it only stops `vercel env pull` from fetching the value. |

**Every one of these only takes effect on a deployment built after it is set.**
Vercel environment settings apply to new deployments. The Node server reads
its deployment’s environment at runtime; adding a variable or connecting a store
does not change an existing deployment. Redeploy to apply the new settings.

### Which branch deploys

Vercel picks the production branch when the project is imported: `main` first,
then `master`, then the repository default. A repo whose only branch is a
feature branch gets that one, and it does not follow along when `main` appears
later. Change it under **Settings → Environments → Production → Branch
Tracking** — not Settings → Git, where it used to live. This repository
currently skips preview builds through `vercel.json`’s `ignoreCommand`.

Branch off `main`, open a PR, run the tests, and merge into `main` to deploy.
Do not push directly to `main`. Verify production after the deployment succeeds.

`/healthz` reports `git_branch` and `git_commit`, so you can see which commit
is actually serving rather than inferring it from the deployment list.

Then confirm with `/healthz` — it names anything still missing, and lists the
Postgres variable names it can see, which distinguishes "no database" from
"database under a name we don't read". Watch the job under **Settings → Cron
Jobs → View Logs**.

### Why the cron endpoint, and not a timer

A serverless function is frozen between requests, so an in-process
`setInterval` would never fire. `vercel.json` schedules `8 * * * *` against
`/api/cron` instead. Per-minute schedules need a Pro plan — Hobby rejects
anything more frequent than daily *at deploy time*.

Vercel documents cron delivery as best-effort: a run can be **missed, or
delivered twice**. So each scheduled reading claims a `slot` at the configured interval, and a partial
unique index (`ratings (slot) WHERE status = 'ok'`) lets the database — not
optimism — enforce one reading per slot. A duplicate delivery short-circuits
before it spends an API call. Failures are written with `slot = NULL`, so a
failed run never blocks a retry of the same slot, and manual "Rate now" runs
also carry no slot and never collide.

### Self-hosting instead

`npm start` on Fly / Render / a VPS needs none of the above: the in-process
scheduler runs, and only `ANTHROPIC_API_KEY` and `DATABASE_URL` are required.

## Configuration

| Variable | Default | |
|---|---|---|
| `ANTHROPIC_API_KEY` | — | Required for built-in model calls |
| `PORT` | `3000` | |
| `DATABASE_URL` | — | Postgres connection string (`POSTGRES_URL` also accepted) |
| `NEWSWORTHY_MODEL` | `claude-opus-5` | Fallback only — the admin setting wins |
| `NEWSWORTHY_PROMPT_VERSION` | latest | Pin a prompt version |
| `NEWSWORTHY_INTERVAL_MINUTES` | `240` | Fallback only — the admin setting wins |
| `NEWSWORTHY_NO_SCHEDULER` | — | `1` to serve without the in-process scheduler (automatic on Vercel) |
| `CRON_SECRET` | — | Set this secret in Vercel; Vercel Cron sends it as the bearer token for `/api/cron` |
| `CALLER_TOKEN` | — | Lets an external agent use `/api/instructions`, `/api/prompt` and `/api/readings` without the admin token |
| `TRIAL_CALLERS` | — | Candidate callers under trial, as comma-separated `name=token` pairs (`haiku-5-5=…,sonnet-5-5=…`). Each token uses the same caller API; its readings and run reports are stored apart under the trial's name and never displayed ([caller trials](docs/caller-trials.md)) |
| `NEWSWORTHY_MOCK` | — | `1` to fake readings without calling the API |
| `ADMIN_TOKEN` | — | Locks `/admin` and `/api/admin/*` |
| `EXPO_ACCESS_TOKEN` | — | Optional. Sent to Expo's push service so it can enforce that only this server notifies this app's devices |
| `NEWSWORTHY_PUSH_URL` | Expo's push API | Tests point it at a stand-in |

## Tests

```bash
npm test
```

Covers score parsing (JSON, fenced, bare `N/10`, out-of-range, missing
explanation), prompt versioning and hash stability, slot arithmetic, and the
logging layer — including the duplicate-delivery guarantee. Database tests run
against PGlite, real Postgres in-process, so the SQL is exercised rather than
mocked. No cloud database needed to run them.

## Shared design tokens

Edit `design/palette.json` and run `npm run design:assets` to regenerate the Expo
backgrounds, web tokens, favicons, widget resources, and native icon assets.
Reading surfaces follow their displayed level; the app icon, splash and share
card use the fixed brand. `npm run design:preview` renders the result.
See [the design system guide](design/README.md) for integration and verification.
