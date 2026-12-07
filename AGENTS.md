# Newsworthy

World news, rated by significance: a score from 1 to 10, one sentence explaining it, and an update time. Expo app in apps/client (web, iOS, Android); API on Vercel (src/server.js). No feed, subscriptions, in-app purchases, ads, or engagement, addiction or growth-hacking tactics.

This file is capped at 10,000 characters, enforced by `test/agents-md.test.js`. Tighten or remove stale text to
fit additions. If that cannot make room, ask the owner to approve a raise, stating the addition, new length and
limit.

## Build and test

```bash
npm ci && git submodule update --init vendor/skills
npm test                      # every test/*.test.js; databases run on PGlite, no cloud database needed
npm run test:design           # UI changes
npm run check:app             # TypeScript
```

Branch, PR into `main`; a push to `main` deploys production.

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

## Signatures and facts (shared rules, James 2026-11-30)

- **Anything that needs James's signature goes through Autograph**, never a "blocked on James" or "for James" line, an emailed PDF or another e-sign service. Fill the whole document as an unsigned PDF, then create a request: read <https://autograph-astrojams.vercel.app/skill.md>; the Bearer key is `AUTOGRAPH_AGENT_KEY` or `op://API Tokens/Autograph agent key/credential`; on the Mac, `/Volumes/ssd/code/autograph/scripts/autograph.mjs` (workflow: `/Volumes/ssd/code/autograph/docs/agent-workflow.md`). Put `Sign: [title](link)` in the chat or run report; the link goes nowhere else, and ledgers carry only the request ID. Later runs check the request by ID, download the signed PDF and finish the job themselves.
- **Facts are on file, not dug up.** Read `docs/facts.md` before searching mail, Drive or old documents. Any fact a run has to search for (legal name, EIN, address, tax classification, account IDs, prices, form answers, who someone is) goes into `docs/facts.md` in the same run, with its source and date. Secrets go in 1Password, never there.
