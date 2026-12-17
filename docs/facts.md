# Facts

Facts a run had to look up, each with its source and the date it was checked. Secrets never go here; they are in
1Password.

## Hosting and the hourly caller

- **Vercel plan:** the team `astrojams1s-projects` is on Pro. Source: Vercel API `GET /v2/teams/{teamId}`,
  checked 2026-12-03.
- **Where the hourly caller connects from:** the "Update newsworthy" routine runs in Claude cloud sessions, whose
  traffic leaves from Anthropic's fixed outbound ranges `160.79.104.0/21` and `153.61.208.0/20`. Anthropic says these
  will not change without notice. Vercel's request logs label this network "Google LLC" (AS396982), because the
  addresses sit on Google Cloud. Sources: <https://platform.claude.com/docs/en/api/ip-addresses> ("Outbound IP
  addresses"), and the routine's own run report of 2026-12-03 14:03 UTC (egress IP `160.79.106.152`). Checked
  2026-12-03.
- **Vercel Security Checkpoint and the caller:** Vercel's automatic system mitigations sometimes answer the caller with
  a 403 "Vercel Security Checkpoint" page, mostly around 09:00–10:00 UTC, since late November 2026. The project has two
  System Bypass Rules, one for each Anthropic range above, scoped to all of the project's domains, with no expiry.
  They were added 2026-12-03 through `POST /v1/security/firewall/bypass`. If Anthropic changes its outbound ranges,
  update both rules. Source: Vercel API `GET /v1/security/firewall/bypass`, checked 2026-12-03.
- **What Vercel offers on Pro:** System Bypass Rules (IP or CIDR, up to 10 per project) and Pause System Mitigations
  (24 hours). A custom WAF rule with `bypassSystem` (matching on a header, for example) is a beta that needs access
  requested in the Vercel Community; without it the API answers 402 "System Bypass is not available for this plan".
  A plain WAF bypass rule skips only custom rules, not system mitigations. Sources:
  <https://vercel.com/docs/vercel-firewall/ddos-mitigation>,
  <https://vercel.com/docs/vercel-firewall/vercel-waf/system-bypass-rules>,
  <https://vercel.com/docs/vercel-firewall/vercel-waf/rule-configuration>,
  <https://vercel.com/docs/rest-api/sdk/examples/firewall-management>. Checked 2026-12-03.

## App Store gallery

On 17 December 2026, the [US Apple lookup for Newsworthy](https://itunes.apple.com/lookup?id=6812519450&country=us)
showed version 1.0.6 released on 8 December. Both galleries opened with the
timeline. The score appeared third on iPhone and second on iPad.
