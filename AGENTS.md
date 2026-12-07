# Newsworthy

World news, rated by significance: a score from 1 to 10, one sentence explaining it, and an update time. Expo app in apps/client (web, iOS, Android); API on Vercel (src/server.js). No feed, subscriptions, in-app purchases, ads, or engagement, addiction or growth-hacking tactics.

- Preserve the calm indicator: a number out of 10 and one sentence. Calm presentation never changes the rating
  calibration. Shared claims and copy rules: `docs/product-messaging.md`.
- This file is capped at 10,000 characters, enforced by `test/agents-md.test.js`. Tighten or remove stale text to
  fit additions. If that cannot make room, ask the owner to approve a raise, stating the addition, new length and
  limit.

## Build and test

```bash
npm ci && git submodule update --init vendor/skills
npm test                      # every test/*.test.js; databases run on PGlite, no cloud database needed
npm run test:design           # UI changes
npm run check:app             # TypeScript
```

## Workflow

- Start from a freshly fetched `origin/main`, preserving existing local work. Branch, run `npm test` before
  pushing, and open a PR into `main`; never push to `main`.
- Before creating every PR, run `.agents/skills/newsworthy-pr-copy-review/SKILL.md` and record its copy accuracy
  review in the PR description. Repeat affected checks if the PR's scope changes.
- A request to change this repository authorizes finishing it: PR, review comments answered, merge once checks
  pass, production verified. Do not stop at an open PR to ask; ask first only for a decision the request left
  open, or when only a proposal was asked for.
- A push to `main` deploys to production on Vercel. Verify production after merge.

## Product and design

- Keep admin views web-only, and keep the web app alongside the mobile apps.
- The shared interface is Expo / React Native in `apps/client`. A browser view is not an iOS preview: do not claim
  native builds or widgets are verified until tested on them.
- For UI changes, run `npm run test:design`, extend its regression cases for the reported defect, and follow
  `design/surfaces.json` across web, iOS, Android and both widgets. Passing builds and rendered-prop tests do not
  establish native visual parity: record native verification and untested states with
  `npm run ledger -- record --gate <id> --summary … [--state …] [--evidence …] [--next …]`.
- Colors: edit `design/palette.json` and follow "Changing colors" in `design/README.md`.

## Repository skills

Each skill in `.agents/skills/` keeps an append-only ledger, linked from its SKILL.md, read before a run and
updated after (`test/skill-ledgers.test.js`).

| Task | Skill |
|---|---|
| Any app build, store submission or EAS sandbox | `newsworthy-app-release` (on `vendor/skills`) |
| Copy accuracy before a PR | `newsworthy-pr-copy-review` |
| A prompt change | `newsworthy-prompt-update` |
| Checking the hourly caller's runs | `newsworthy-caller-review` |
| Trialling a new caller model | `newsworthy-caller-trial` |
| Story updates by hand | `newsworthy-story-updates` |
| Remaking the preview reel or trailer | `newsworthy-preview-reel` |
| Growing downloads | `newsworthy-growth` |
| News-app complaint research | `newsworthy-user-research` |

## Production

- **Admin data.** Stored readings, rejections and every prompt version sit behind the admin token at
  `/api/admin/history` and `/api/admin/prompts`. When a task needs production history, such as measuring a prompt
  change, read the token before starting rather than settling for fixtures or public endpoints:
  `op read "op://API Tokens/Newsworthy admin/password"` (in cloud sessions with
  `OP_SERVICE_ACCOUNT_TOKEN="$OP_KEY"`). Ask the owner only if that fails. Pass it in the `x-admin-token` header,
  never in a file, commit, log or PR.
- **The caller is the judge for its own readings.** The hourly caller is the "Update newsworthy" Routine, outside
  this app. It reads `/api/instructions` with `curl`, rates, judges its reading against `/api/developments`, and
  submits score, sentence, `prompt_sha256` and judgement together, then an unchecked report to `/api/runs`. The
  server stamps source, prompt version and judge version itself: what a caller says about itself is not evidence.
  Routine transcripts cannot be read from a session, so review it from stored records.

## Signatures and facts (shared rules, James 2026-11-30)

- **Anything that needs James's signature goes through Autograph**, never a "blocked on James" or "for James" line, an emailed PDF or another e-sign service. Fill the whole document as an unsigned PDF, then create a request: read <https://autograph-astrojams.vercel.app/skill.md>; the Bearer key is `AUTOGRAPH_AGENT_KEY` or `op://API Tokens/Autograph agent key/credential`; on the Mac, `/Volumes/ssd/code/autograph/scripts/autograph.mjs` (workflow: `/Volumes/ssd/code/autograph/docs/agent-workflow.md`). Put `Sign: [title](link)` in the chat or run report; the link goes nowhere else, and ledgers carry only the request ID. Later runs check the request by ID, download the signed PDF and finish the job themselves.
- **Facts are on file, not dug up.** Read `docs/facts.md` before searching mail, Drive or old documents. Any fact a run has to search for (legal name, EIN, address, tax classification, account IDs, prices, form answers, who someone is) goes into `docs/facts.md` in the same run, with its source and date. Secrets go in 1Password, never there.
