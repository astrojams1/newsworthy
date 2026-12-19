# Copy review ledger

Every copy accuracy review made with the
[PR copy review skill](../../.agents/skills/newsworthy-pr-copy-review/SKILL.md),
one row per PR, newest last. The full note stays in the PR description; this
is the index across PRs, so a claim corrected once is not reintroduced and a
limit left open is not forgotten. Entries are append-only. Read the Lessons
and the open limits before reviewing; add a row in the PR being reviewed.
Reviews before 2026-10-01 were recorded only in their PR descriptions.

| PR | Date | Surfaces reviewed | Corrected | Open limits |
|---|---|---|---|---|
| #155 | 2026-10-01 | README, product messaging, store listing, mobile release, design README, AGENTS.md | Mobile release: hiding the app name does not enlarge the rating; Appearance is a String parameter | Widget fix not yet seen on a device; Android unverified |
| #155 | 2026-10-01 | README, design README, mobile release, story timeline | Design README and story timeline: iOS header controls are native bar buttons; mobile release: Appearance declares its default | Header and widget default fixes not yet compiled or seen on a device |
| #155 | 2026-10-01 | store/listing.json, docs/product-messaging.md | Store description: "uses AI" and "AI assessments can be wrong" removed; timeline, New: label and per-widget settings added | Not yet pushed to App Store Connect; screenshots still show the old design |
| #201 | 2026-10-12 | README, AGENTS.md, product messaging, llms.txt, caller contract, rating skill, privacy and support | README documents `TRIAL_CALLER_TOKEN`, `/api/admin/trials` and caller trials; nothing user-facing changed | Trial cost figures are list-price estimates from one live run until measured session costs replace them |
| #204 | 2026-10-12 | README, AGENTS.md, caller trials, product messaging, llms.txt, caller contract, rating skill | README documents `TRIAL_CALLERS` and `&cohort=` in place of `TRIAL_CALLER_TOKEN`; trial doc adds cohorts and the Sonnet trial | Sonnet cost is estimated from other models' runs; its effort default differs at the API and is not observed in runs |
| #200 | 2026-10-11 | README, product messaging, llms.txt, caller instructions | None needed: no external copy states the judge's rules; caller instructions embed v5 themselves | Per-reading judgements not read (no admin token on this Mac) |
| #202 | 2026-10-11 | README, story timeline, AGENTS.md, support page, store listing and Review Notes, product messaging, llms.txt | Every "off by default" / "turn on the timeline" claim now says on by default | Listing and Review Notes not pushed to App Store Connect; build number 27 assumed |
| #199 | 2026-10-11 | README, product messaging, store listing, llms.txt, story age, design README | Design README: the iOS sentence steps down to 12.5 pt before truncating, and the line limit counts line spacing | Not compiled for iOS or seen in WidgetKit |
| #203 | 2026-10-12 | User actions, release and build ledgers, store listing | Listing description and Review Notes now live in App Store Connect, read back identical | No device verification of build 27; public availability not claimed |
| #205 | 2026-10-12 | App release skill | None needed: agent guidance only, claims taken from the build 27 records | None |
| #206 | 2026-10-14 | README, product messaging, llms.txt, caller instructions, rating skill, caller-review skill, AGENTS.md | Caller-review skill checks that a preview says what it will settle; no external copy states prompt wording | v23 adoption awaits verified readings; the judge still marks a preview "New:" |
| #207 | 2026-10-14 | README, product messaging, llms.txt, caller instructions, rating skill, caller-review skill, AGENTS.md | Caller-review skill checks for relative days; no external copy states prompt wording | v24 adoption awaits verified readings; pre-v24 sentences keep their "today" until replaced |
| #208 | 2026-10-14 | README, AGENTS.md, product messaging, mobile release, store README, store listing Review Notes, app release skill, preview video | README, product messaging, store README and mobile release: iOS builds locally with Xcode, Android in EAS; the Xcode 26.6 pin and the iOS 27 crash claim are replaced by UIScene adoption | Review Notes still say EAS builds the app, true of build 27 under review; correct at the next resubmission. UIScene build seen on simulators only; preview video already stale, nothing visible changed |
| #209 | 2026-10-14 | README, AGENTS.md, product messaging, mobile release, store listing and Review Notes, support and privacy, llms.txt, onboarding, story age | README, AGENTS.md and mobile release: the cron ticks hourly at :08 and intervals are whole hours; no external copy states a check frequency | Native apps keep the 60 s poll until their next build; Neon saving estimated, not yet measured |
| #211 | 2026-10-14 | README, product messaging, mobile release, llms.txt, app release skill, build ledger | App release skill names the top-level `/v1/betaGroups` lookup; mobile release's "add the VALID build to Release QA" stays true | `testers` not yet run end to end after the change; the next upload is its first run |
| Local Android release | 2026-10-15 | README, AGENTS.md, product messaging, mobile release, store README, user actions, llms.txt, app release skill, build and release ledgers | README, product messaging, store README, mobile release and the skill: Android builds locally with Gradle, not EAS; README's "Android EAS signing" is now the upload key | No Android build seen on a device; nothing uploaded to Play; public availability not claimed (llms.txt still says in preparation) |
| Play API uploads | 2026-10-15 | README, AGENTS.md, product messaging, llms.txt, mobile release, store README, user actions, app release skill, build and release ledgers | README: Android bundles are uploaded to Play testing tracks through the API; mobile release and the skill: version code 14 was the first upload, by hand, and the next comes from `next-version-code`; user actions: the Play key step | No upload yet made through the API; internal testing is not store availability, and none is claimed |
| Android onboarding widget and widget age | 2026-10-15 | README, product messaging, story age, onboarding copy, support page, store listing, preview video | Story age: the Android age layer was seen on a device and was broken, now fixed in source | Neither fix seen on a device yet; preview video already out of date and not re-rendered |
| #213 | 2026-10-15 | README, AGENTS.md, caller trials, product messaging, llms.txt | Caller trials: both trials stopped, Opus kept, live Routine is `trig_016SyC1SeVmdenHGg9gPRymC` without connectors; Sonnet's $0.61 estimate corrected to the measured $0.22–0.23. README's trial pointer and `TRIAL_CALLERS` row stay true: the mechanism remains | Trial costs are `cost_usd` list prices from Routine sessions, not billed amounts |
| Play listing and App content | 2026-10-15 | README, product messaging, store listing, privacy and support pages, llms.txt, disclosures, user actions | store/listing.json gains an Android description (one resizable widget, "home screen" lower case); App content answers recorded with their evidence and differences | Play artwork is out of date (separate session); Data safety deletion URL unanswered until the privacy page has a deletion section; nothing public on Play |
| Privacy deletion section | 2026-10-15 | Privacy page, support page, README, product messaging, llms.txt, store disclosures, push deletion code | Privacy page gains Delete your data with the steps; store disclosures record why it names no log retention period | Play Data safety answer not yet saved; Settings path not seen on a device for this change |
| Play deletion record | 2026-10-15 | Google Play app content record, release ledger, privacy page | App content record: the deletion question is answered Yes with the privacy anchor, no longer left blank | Saved App content changes not yet sent for review |
| Play internal release 14 | 2026-10-15 | README, product messaging, llms.txt, store listing, user actions | None needed: ledgers only; llms.txt's "in preparation" stays true because internal testing is not public availability | No tester has installed 14; listing not entered in Play |
| Play artwork v15 | 2026-10-15 | README, product messaging, store listing and googleDescription, store README, user actions, llms.txt, mobile release, app release skill, gallery captions, build and release ledgers | Store README: Play artwork is current from versionCode 15 and the listing is saved, not sent for review; the stale "Create app is disabled" status replaced. Mobile release and the skill: the service account also manages store presence and edits the draft app. Captions use listing wording ("resizable", "home screen") and never mention AI; the timeline frame skips an entry naming an AI company | Emulator captures only; live sentences of 15 October; listing not sent for review, no store availability claimed |
| Block unused Android permissions | 2026-10-15 | Mobile release, Play App content record, privacy page, store listing | Mobile release lists the new bundle check; no user-facing copy states permissions | Takes effect from versionCode 16; Play's permissions list updates when 16 reaches a track |
| Play upload readback, version 16 | 2026-10-15 | App release skill, build and release ledgers, store listing | Skill: save Play console listing edits with Save before an API commit | No user-facing copy changed; nothing public on Play |
| Play closed test submitted | 2026-10-16 | Store listing, release notes, product messaging, README, llms.txt | Closed-test release notes kept neutral (an "open it daily" draft was dropped as an engagement prompt) | In Google's review; not available to anyone yet; no store availability claimed |
| #226 | 2026-10-19 | README, AGENTS.md, caller trials, product messaging, llms.txt | README and AGENTS.md point to the new caller trial skill; caller trials' promotion steps now change the live Routine's model, as the skill does. No external copy names the caller's model | The skill's Routine steps are written from the October trials, not yet run as written |
| Story name casing | 2026-10-23 | README, product messaging, llms.txt, story age, story timeline, store listing, preview video | None needed: every copy example ("US Iran War") still renders the same; no copy states how story names are capitalised | Not seen on a device; a name whose word its sentences never capitalise still falls back to title case; preview video already stale, nothing it shows changed |
| Build 28 TestFlight record | 2026-10-20 | README, mobile release, store README, store listing and Review Notes, app release skill, build and release ledgers | Release and build ledgers: build 28 uploaded to TestFlight on 14 October (`IN_BETA_TESTING`), no longer "archived, not uploaded"; carried from #210, closed unmerged. Mobile release already says UIScene was checked on simulators only | Build 28 not yet seen on a physical iPhone; TestFlight state is as observed on 14 October, not re-read; build 27 stays the App Review build |
| YouTube trailer | 2026-10-21 | Product messaging, store listing price and Review Notes, onboarding copy, push title, widget copy, release ledger, AGENTS.md | Product messaging records the owner's trailer exception (doomscrolling, the price and what it excludes) and where the trailer's script lives | "On the App Store" and $1 hold only once the listing is public at that price (`apple.release` waits on the Paid Apps Agreement); the sound was measured, not heard; the phone is a reconstruction, not a capture |
| Growth skill and ledger | 2026-10-21 | README, AGENTS.md, product messaging, llms.txt, store listing, release ledger | None in this change: the skill and ledger are internal, and the YouTube post copy in the ledger follows product messaging and the trailer's exception | Found stale since launch: `llms.txt` (iOS "in preparation", pricing "not yet confirmed"), README (build 26 "Waiting for Review", "planned store release") and product messaging ("planned iOS and Android release"); queued as the growth ledger's first quick win, for their own PR |
| YouTube Shorts framing | 2026-10-21 | README, AGENTS.md, product messaging, llms.txt, store listing, the trailer and its README, growth and reel skills | None needed: ledgers and agent guidance only. The trailer's copy is unchanged; what changed is where it is known to sit on a phone | The posted Short is framed badly until the owner decides on a re-framed upload; only the owner's iPhone view is measured |
| Trailer re-frame | 2026-10-21 | The trailer's script and README, product messaging, store listing price, growth and reel skills, AGENTS.md | None needed: no line on screen changed, only where and how large it is set; the README now says the film keeps to the Shorts safe zone | The new cut is not yet posted or seen on a phone; the price and "On the App Store" stay true while the listing is public at $1 |
| Trailer restage | 2026-10-21 | The trailer's script and README, product messaging, growth and reel skills | None needed: the same lines, now set as one-line headlines; the README describes the new staging | The new cut is not yet posted or seen on a phone |
| Trailer thumbnail | 2026-10-21 | The trailer's script and README, product messaging, growth ledger's pinned comment | None needed: the thumbnail quotes the script's line; the pinned comment repeats the description's claims ($1, no ads, no subscription) | Shelf rendering at real size not seen |
| iOS availability | 2026-10-22 | README, product messaging, llms.txt, support and privacy pages, web head, onboarding, store listing, store README, user actions, mobile release, store listing doc, release ledger, preview video, trailer | README, product messaging, llms.txt, support page, store README, user actions, mobile release and store listing doc: iOS is on the App Store at $1 since 21 October, no longer pending; Android stays closed testing only. Web gains an App Store link (Smart App Banner, support page, llms.txt); `apple.bank` closed. A test now holds these surfaces to it | Smart App Banner not yet seen in iOS Safari after deploy; preview video already stale from earlier source changes, no line changed; Apple Business not re-read for the bank gate |
| Widget sentence behind its age | 2026-10-24 | README, AGENTS.md, product messaging, story age, design README, store listing, support page, llms.txt, preview video | Product messaging, story age and AGENTS.md: the age prefix no longer counts against the sentence's 135 characters. Design README's "truncates only below that" was false whenever an age showed, and is now true for prompt-length sentences | Not seen on a device; reaches phones only with the next iOS and Android builds; preview video already stale, no line changed |
| Shared app-release 2.5.2 consumer PR | 2026-10-25 | README, AGENTS.md, product messaging, repository release skill, shared release guidance and build/release ledgers | None needed: this changes shared release tooling/guidance only; app behavior, configuration, listing copy and availability evidence stay unchanged | Read-only ledger commands pass with an existing inferred-evidence warning; video stale command cannot load missing sharp in the isolated worktree, and preview inputs are unchanged; no fresh provider, UI or native evidence claimed |
| #243 scope update — shared app-release 2.6.1 | 2026-10-25 | README, AGENTS.md, product messaging, repository/shared release guidance, public/caller and store boundaries, build/release ledgers and preview stale report | None needed: the shared native-QA, IAP review screenshot and image-only submission guards change tooling only; no Newsworthy purchases or runtime behavior are added | Earlier preview input drift remains, with displayed lines matching source; provider state and native UI are not re-verified. npm suite and the separate opt-in Swift widget-store test pass |
| This PR — shared app-release 2.7.0 | 2026-10-25 | README, product messaging, caller/release boundaries, store records and preview staleness | No public copy change: additive issue-closure tooling; historical 16/17 attempts explicitly superseded by observed replacement18 recovery | Preview source manifest remains out of date for nine inherited inputs; this tooling diff changes none. On-screen text matches, but film visual parity was not freshly verified. Current external gates are preserved. |
| This PR — shared app-release 2.7.1 | 2026-10-26 | README, AGENTS.md, product messaging, app-release guidance, release records and preview staleness report | None needed: session-continuity wording and gitlink change no public behavior, contract or availability | Inherited preview manifest is out of date for nine inputs; on-screen lines match source; no rerender, fresh visual parity or native/device claim |
| #247 | 2026-10-30 | README, AGENTS.md, product messaging, llms.txt, caller instructions, rating skill, story age, story timeline, preview video | README documents `POST /api/admin/renames`; the rating skill's naming step now says a listed name is reused only for a reading about what it names, as v6 does. Caller instructions embed v6 themselves | Rename not yet applied in production; v6 adoption awaits judged readings stamped 6; preview video already stale, nothing on screen changed |
| Judge v7 (`claude/funny-hypatia-bz4gdi`) | 2026-11-05 | README, AGENTS.md, product messaging, llms.txt, caller instructions, rating skill, story age | None needed: the caller instructions embed the judge prompt from the registry, and no surface quotes v4's restating sentence or names a judge version. AGENTS.md records v7 | v7 adoption awaits judged readings stamped 7; caller notifications still report the raw score, not the page's number |
| Merge authority (`claude/funny-hypatia-bz4gdi`) | 2026-11-05 | AGENTS.md, prompt-update skill, copy-review skill, the other repository skills, README | AGENTS.md and the prompt-update skill now say a change request covers merging once checks pass and verifying production; the video-only authorization folded into it. No product copy describes this workflow | None |
| Development splits (`claude/sleepy-faraday-fyrie9`) | 2026-11-05 | README, AGENTS.md, product messaging, llms.txt, caller instructions, story age, story timeline | README documents `/api/admin/splits`; AGENTS.md notes the split beside judge v7. No external copy describes how readings are grouped into developments | Admin-only; the front page changes only once a split is applied in production |
| Keywords (`marketing/keywords-20261107`) | 2026-11-07 | store/store.json keywords, product messaging, README, support page, listing description | None needed: keywords only. "news" and "world" dropped because the name and subtitle already index them; every added word is a plain search term for what the app shows, and none names markets, emergencies or a rival | Not live until the next listing push, which rides the next version; effect on search not yet measured |
| Subtitle (`marketing/funnel-subtitle-2026-11-12`) | 2026-11-12 | store/store.json subtitle, product messaging, README, onboarding, listing description | None needed: "World news, scored 1 to 10" keeps "world" and "news" indexed and states the shipped score range directly, as README, AGENTS.md and onboarding ("News, rated 1 to 10") already do. No market, price or feature-absence claim | Chosen by app-marketing because App Store tap-through was 1.1% (5 search and browse page views from 463 impressions, 2026-11-05 to 11-10), under the 6% floor. Not live until the next version ships; effect read 8 days after it goes live |

| Shared app-release 2.17.1 (this PR) | 2026-11-05 | README, product messaging, support, caller contract, mobile release guide, store records and preview staleness report | The pin updates release procedure. Product copy, shipped behavior and Play’s explicit approval hold remain accurate. | The preview has nine inherited changed inputs. Its on-screen wording still matches the source. |

## Lessons

Claims that were wrong once. Check for them again; date each item.

- **"Enlarges the rating"** (2026-10-01, #155). Hiding the widget's app name
  gives its row to the rating and sentence at the same size; the numeral is a
  fixed 69 pt. `docs/mobile-release.md` had said otherwise.
- **A default lives in stored state too** (2026-10-11, #202). Changing a
  preference's default changes nothing for installs that already saved the
  old default; say whether upgraded installs see the change.
- **Simulator is not device** (2026-10-01, #155). A widget verified on iOS
  simulators is described as such; claim a device only once one has shown it.
- **A release does not update the copy written before it** (2026-10-22). On
  launch day `llms.txt`, README and product messaging still called iOS
  pending. When a store gate turns done, update every surface in product
  messaging's "Where copy lives"; `test/copy.test.js` checks the main ones.
- **A character guard can cut before the layout does** (2026-10-24). The
  design README said the iOS sentence truncates only below 12.5 pt, while the
  shared 140-character guard had already cut it whenever an age prefix showed.
  A claim about layout truncation holds only if no text guard runs first.
- **A paraphrase of a prompt goes stale with it** (2026-10-30). The rating
  skill restated judge v2's reuse rule in its own words, which v6 narrowed.
  When a judge or rating prompt changes, reread every caller-facing summary of
  it, not only the text that embeds it.

## Resubmission preparation, 1 October 2026

- **PR #155 follow-up:** reviewed the final source, TestFlight readback,
  listing, generated palette, renderer, release instructions and PR description.
  Corrected the PR description's withdrawn declared-default fix and its stale
  claim that the final header controls had never compiled; build 26 compiled in
  EAS. Current public listing fields and six-part Notes are saved with Apple.
  The physical recording is explicitly historical build 21. The new Apple
  gallery renderer uses the current generated Stone palette, rather than the
  earlier mint gallery. Store README now leads with rejected build 21 and valid
  TestFlight build 26, retaining September states as history.
- **Open limits:** current native screenshots, native header interaction checks,
  screenshot upload, build-26 selection and resubmission remain pending the
  local iOS runtime download. The full Mac test run has two unchanged web
  Settings failures; design and type checks pass. Android still requires its
  separate device/release gates.

## Build 26 selection follow-up — 1 October 2026

| PR | Date | Surfaces reviewed | Corrected | Open limits |
|---|---|---|---|---|
| Build-26 release follow-up (`codex/app-store-resubmit-155`) | 2026-10-01 | Store release identifiers, README, owner actions, mobile release, product messaging, provider receipts, release ledger | Current selected build is 26 with Prepare for Submission; old builds, physical QA and September review states remain historical. Local Mac/Xcode verification is supported, with current runtime prerequisite explicit | Gallery capture/upload and resubmission pending runtime download/unlocked Mac. Physical build-26 and Android checks remain separate. Mac web test failures remain recorded |

The build-26 selection follow-up above is [PR #192](https://github.com/astrojams1/newsworthy/pull/192), opened as a draft while native capture and resubmission remain pending.

## Expo capture follow-up — 1 October 2026, PR #192

Reviewed current app captures, generated Stone artwork/captions, metadata,
store README, owner actions, mobile release, release receipts and skill guidance.
Seven actual app images are uploaded with provider COMPLETE/checksum readback;
old reading screenshots are replaced. Claims distinguish source 51826ed, actual
simulator bundle 1.0.0 (1), production build 26, and historical widget/physical
recording evidence. Public screenshots omit About and retain factual finite-week
list, reading, appearance and threshold claims. Caller/rating contract and
product behavior are unchanged. No public App Store preview video is planned.
The default renderer still requires both verified native widget frames; its
explicit --app-only mode prepares the seven app assets while that gate waits.
Open limits: actual current widget image, local unlock, final resubmission and
physical build-26 QA. Design checks pass 111/111; full Mac tests retain the two
unchanged web Settings failures (386 pass, 2 fail, 1 skip).

## Completed gallery and resubmission — 1 October 2026, PR #192

Reviewed final native artwork, source hashes/runtime provenance, listing and
six-part Notes, root/store READMEs, owner actions, mobile release, release JSON,
canonical ledger and repository release skill. The five iPhone/three iPad images
are COMPLETE with checksum/order readback. Both families lead with the actual
finite-week timeline; iPhone includes the owner-requested Notifications root
page and actual Small Light/Medium Dark widgets without other apps/wallpaper.
All previous gallery images are retired. The selected VALID production build26
and review submission independently report WAITING_FOR_REVIEW at11:37:37UTC.
Mac-unlock, pending-widget/build and unsubmitted claims were corrected.

Claims distinguish source51826ed, simulator bundles1.0.0(1), cloud iOS26.5 app
screens, local iOS18.3.1 Notifications/widgets, production build26 and historical
build21 physical video. No public App Store preview is included. Public product
copy, caller/rating contracts and application behavior are unchanged. Previous
widget settings evidence remains separate; name-hiding and physical build26
certification were not reverified. Banking/address and Android owner-only gates
remain dated September24 observations, not fresh account checks.

**Lesson:** an AppIntent privilege log suggests an investigation; it does not
prove signing is the sole failure cause. The original EAS extension also had
empty entitlements and worked on iOS18.3.1. Final masking must preserve all native
text; brightness thresholds can misidentify a gradient edge, so measure and
mirror a symmetric container silhouette and inspect the result.

Validation: all13 manifest image formats/sizes and listing lengths pass; design
111/111 passes; canonical ledger and whitespace checks pass. Full Mac tests:
386 pass,2 unchanged web Settings failures,1 skip. An initial concurrent run also
hit a transient local-server connection refusal; the standalone rerun passed
that landscape test and retained only the same two Settings failures. No test
was weakened. Linux CI is checked separately before merge.

## Unpadded widget hours — 1 October 2026, fix/widget-hour-format

Reviewed README, product messaging, story-age documentation, widget picker and
checked-time copy, Support, llms.txt, store listing, release claims, existing
native captures and the preview video's stale-input report. Updated story-age
documentation to specify “Checked at 7:04”, an unpadded hour and two-digit
minutes in either device hour cycle. Existing “Checked at 10:21” examples remain
accurate; no caller, rating, API or availability contract changes.

Open limits: native compilation and visual verification of this formatting
change were not performed here. Build 26 and historical screenshots retain their
original behavior; a replacement native build is needed. The preview video is
out of date (the checked line and widget scene report changed Swift input); it
was not re-rendered, and no public App Store preview is included in the current
submission. Existing source/geometry evidence was reviewed without changing
captures or claiming new native verification.

## Settings → Publisher — 19 October 2026, claude/play-news-publisher-page

Google Play rejected closed-test version 16 under its News and Magazines policy
(publisher and author ownership information). Added Settings → Publisher: who
publishes and edits (James Thompson, operating as AstroJams, as in the store
listing's copyright line), that a reading is written by Newsworthy and does not
republish articles, and a tappable contact email. Reviewed README (settings
table and route list), product messaging (Settings contents, no-AI and no-outlet
rules), Support (the Settings sentence now mentions Publisher), llms.txt, store
listing and the preview video's stale report (no scene shows Settings' About
list). No date, timestamp or rating-contract change; the owner chose to leave
dates out. The page says nothing about AI, models or outlets.

Open limits: the owner confirmed the named publisher and editor on 19 October.
Native iOS and Android rendering of the new page and row was not verified; the
web page was checked in a 390-pixel viewport only. The Google appeal and the
new Play build are separate gates. The web Settings trailing-mark test fails on
this Mac with and without this change ("Support: trailing ink 10.7pt against
13.0pt"), as the 1 October entry records for local runs.

## Guideline 2.3 "New and Ongoing" — 20 October 2026, claude/apple-metadata-new-ongoing

Apple rejected build 27 under Guideline 2.3: the reviewer (iPad Air 11-inch M3)
could not find "New and Ongoing". That was the description's "NEW AND ONGOING"
heading, read as two features. It is now "STORY AND AGE", and the copy says what
is always on screen: the muted line that first shows "Checked … ago", then the
story and its age, tap to switch; and that "New:" appears only for a
development's first two hours. Checked against build 27's source (f9ffa29:
`storyLine`, `checkedLine`, `NEW_LABEL`). Review Notes lead with the same
explanation, trimmed to 3,984 of Apple's 4,000 characters. The Google
description changed in source alike; it is not pushed to Play while version
17 is in review.

**Lesson:** a description heading reads to App Review as a feature name. Name a
section after what the reader sees, and qualify anything shown only some of the
time.

## User research 2026-10-01-01 — 1 October 2026

PR branch: `research/news-needs-2026-10-01`. Reviewed the research/opportunity
diff against `0a31d00`, README, product messaging, current reading/Settings,
mobile introduction, Support, llms.txt, caller/submission contract, store listing,
build-21 notification evidence, Android build-12 verification, build-26 submission
and the preview-video stale report. Research adds no product capability, changes
no rating/prompt/API contract and does not alter public positioning.

Corrected current research coverage: age/check labels, optional alerts and the
finite-week optional timeline are implemented; Support is in Settings; a mobile
introduction exists; the removed OpenAPI file is no longer a current contract
link. Preserved dated older findings, reused evidence IDs and uncertainty about
comprehension. Support no longer promises a widget date on older readings or
says notification delivery is categorically unavailable in TestFlight; it now
states the compatible-build/permission requirement without claiming physical
delivery verification or public availability.

Open limits: no Newsworthy usability session, production-citation audit, fresh
store-status readback or native rebuild/device verification in this run. Reddit
and vendor support were inaccessible; the convenience sample is not prevalence
or willingness-to-pay evidence. The preview video is already out of date under
its stale-input check; this research does not change its inputs or re-render it.
No public App Store preview is included in the current submission.

**Lesson:** a help statement saying a capability is unavailable can become stale
after credentials and receipt checks land. Replace it using the specific evidence
boundary; provider acceptance still does not establish physical presentation.
Widget-date wording must follow the current formatter, not historical captures.

Merged with main on 20 October 2026. Support keeps main's Settings sentence
(timeline on by default, Publisher) and takes this entry's notification and
widget "Checked at" sentences, which still match main's formatters. Nothing on
main since claims or denies TestFlight delivery.

## Social advertisements and B opening tests — 28 October 2026

PR branch: `codex/newsworthy-three-films`. Reviewed README, AGENTS.md, product
messaging, store pricing/release records, historical native-capture provenance,
the campaign's exact scripts, product evidence, delivery notes and growth/video
ledgers against `origin/main`. The change adds six finished social-ad MP4s and
their production workspace; it changes no app, caller, prompt, API, settings,
purchase model or release status. The score/sentence, finite week-long timeline,
one-time US$1 download, no ads and no subscription claims match repository
evidence. The films label their retained native screenshots as recorded on
1 October 2026; they do not present them as current news or a newly tested build.

Product messaging now records the owner's explicit campaign exception for
attention/anti-doomscrolling and price positioning. B is the lead based on the
owner's reported result; no metric, numerical lift or outcome for its three new
hooks is inferred. AGENTS.md records the owner's standing instruction to commit
and merge finished video work through the normal checked PR workflow.

Open limits: no new live App Store query, native capture or physical-device
verification; audio measured but not auditioned by ear. The existing store
preview remains out of date: its stale-input report identifies nine changed
inputs, while every on-screen line still matches its source. It is not one of
these six social ads and was not re-rendered. Repository delivery is distinct
from posting to social channels or buying advertising; neither is claimed here.

**Lesson:** record an owner-authorized campaign exception in the shared copy
guide as well as campaign notes, so later reviews retain its exact scope.

## Growth ledger pointer — 9 November 2026, marketing/growth-ledger-pointer

| PR | Date | Surfaces reviewed | Corrected | Open limits |
|---|---|---|---|---|
| Growth ledger pointer (`marketing/growth-ledger-pointer`) | 2026-11-09 | `docs/growth/ledger.md`, `.agents/skills/newsworthy-growth/SKILL.md`, README, `docs/product-messaging.md` | None needed: internal process notes only, no user-visible, store, help or release copy changed | None |

## Short "This news app has an ending" — 10 November 2026, shorts/newsworthy-week-01

| PR | Date | Surfaces reviewed | Corrected | Open limits |
|---|---|---|---|---|
| Short newsworthy-week-01 (`shorts/newsworthy-week-01`) | 2026-11-10 | The Short's captions, title, description and pinned comment (`store/source/shorts/newsworthy-week-01/upload-notes.md`) against the take's `state.jsonl`, `docs/product-messaging.md`, `docs/story-timeline.md` and README | None needed in existing copy; added the Shorts folder to "Where copy lives". The Short says no AI, rank, coverage, health or time-saving claim, uses the full store name in its search prompt, and names the US$1 price only in the description under the video price exception | Recorded from the web version in headless Chromium, and the description says so: it is not native iPhone footage and claims no native verification. The phone frame is drawn by the renderer. The reading shown is dated Nov 10, 2026 on screen. Not posted by this PR |


## 1.0.2 metadata-only version — 12 November 2026, release/1.0.2-subtitle

| PR | Date | Surfaces reviewed | Corrected | Open limits |
|---|---|---|---|---|
| 1.0.2 subtitle release (`release/1.0.2-subtitle`) | 2026-11-12 | `store/store.json` (version, What's New, review notes), `apps/client/app.config.js` version, README release status, `docs/product-messaging.md`, preview video staleness report | What's New and the review notes' opening now say 1.0.2 is a metadata update (new subtitle) with the same app code and features as 1.0.1, instead of repeating 1.0.1's notes | The preview film's inherited staleness (nine render inputs changed before 1.0.1) is unchanged; the app code is the live 1.0.1 build's, so the film shows the same app. README keeps saying 1.0.1 is live until Apple approves 1.0.2 |

## 1.0.2 submission record — 12 November 2026, ledger/1.0.2-submission

| PR | Date | Surfaces reviewed | Corrected | Open limits |
|---|---|---|---|---|
| 1.0.2 submission record (`ledger/1.0.2-submission`) | 2026-11-12 | `store/builds/ledger.md`, `store/ledger.json`/`.md`, README release status | None needed: ledger records only; README keeps 1.0.1 as live until Apple approves 1.0.2 | None |

## Web App Store link — 13 November 2026, web-app-store-link

| PR | Date | Surfaces reviewed | Corrected | Open limits |
|---|---|---|---|---|
| Web header App Store link (`web-app-store-link`) | 2026-11-13 | README routes table, `docs/product-messaging.md`, `public/llms.txt`, `public/support.html`, `AGENTS.md` settings note | README `/` row now names the web-only App Store link; the link text is "App Store" with no tagline or price, so no messaging rule applies | Native apps unchanged (link is web-only); no native verification needed |
| Public today page, day archive, badge and feeds (`web/today-page`) | 2026-11-13 | README routes table, `docs/product-messaging.md`, `public/llms.txt`, `public/privacy.html`, `public/sitemap.xml`, `public/robots.txt`, `public/support.html`, the new `src/today.js` copy | README lists the new routes; product messaging gains "The public today page" (what is public and why); llms.txt links the page and data; privacy says the embed log keeps the embedding site's address only. Method note checked against the rules: no AI, no markets, says what the score is not | Native apps unchanged. Store preview video unaffected (no app screen changed). The day's high is a new derived figure; earlier days were rated under earlier prompt versions, as the method note says |
| Story update prototype (`claude/story-updates-skill`) | 2026-11-14 | README skill list, `AGENTS.md`, `docs/product-messaging.md`, `public/llms.txt`, caller instructions, rating skill, privacy and support | README points to the new prototype skill (AGENTS.md is at its length limit, and its ledger rule already covers the skill) and say it runs by hand and that nothing stores or shows updates. No external copy changed: the app, API and caller contract are untouched, and the skill lives in `.agents/skills/`, not the public `skills/` | Design B is not built; the update sentences exist only in the run file and on a design canvas. One run so far, so the update rules are tested on six stories only |
| Story updates end to end (#268) | 2026-11-14 | README (intro, `/api/current`, `/api/timeline`, `/api/updates` rows), `AGENTS.md`, `docs/product-messaging.md`, `public/llms.txt`, `public/support.html`, `store/store.json` (App Store and Play descriptions, Review Notes), caller instructions, rating skill, `docs/story-age.md`, `docs/story-timeline.md`, onboarding, preview video | Every surface that described "New:" now describes "New:" and "Update:", and the timeline's updates and new order: README, AGENTS.md, product messaging, llms.txt, support page, both store descriptions, caller instructions (132 characters, section 5) and rating skill. Product messaging no longer says "New:" isn't a claim that the story is new, because now it is | The web app changes at deploy. Installed native builds show "New:" for both labels and the old timeline until replaced; the store descriptions go live with the next version's submission, since 1.0.2's text is locked in review. Review Notes still describe 1.0.2. The preview video shows "New:" and the old timeline order, and wasn't re-rendered |
| Newsworthy 1.0.3 for TestFlight (`release/1.0.3-story-updates`) | 2026-11-14 | `store/store.json` (version, What's New, Review Notes), README release status, `docs/mobile-release.md` status | 1.0.2 is live in App Store Connect (READY_FOR_DISTRIBUTION), so README and mobile release no longer give 1.0.0 (build 27) as the current release. What's New and the Review Notes' version paragraph describe story updates and both labels | 1.0.3 is not submitted for review; its listing text goes up with that submission. The preview video still shows "New:" and the old timeline order |
| Build 31 ledgers (`ledger/1.0.3-build-31`) | 2026-11-14 | README release status, `docs/mobile-release.md`, `store/store.json`, `public/llms.txt` | None needed: ledgers only. README and mobile release already say 1.0.3 goes to TestFlight first, which is now true; nothing claims it is public | 1.0.3 is in TestFlight only; no device check yet (gate `story-updates.native`) |
| Web build empty-export guard (`fix/build-web-empty-export`) | 2026-11-14 | README build and test steps, `AGENTS.md` testing notes | None needed: the build and test commands are unchanged, and the guard only refuses a broken site | None |
| Timeline: update below, order by first coverage (`timeline/update-below`) | 2026-11-14 | README, `AGENTS.md`, product messaging, `llms.txt`, support page, `store/store.json` (both descriptions, What's New, Review Notes), caller instructions, rating skill, story-updates skill, `docs/story-timeline.md` | Every surface that said an update leads its entry, sits above the rated sentence or moves the entry up now says it sits below and the entry keeps its place | Installed TestFlight build 31 shows the superseded design until build 32 replaces it |
| Build 32 ledgers (`ledger/1.0.3-build-32`) | 2026-11-14 | README release status, `docs/mobile-release.md` | None needed: ledgers only, and nothing claims 1.0.3 is public | No device check yet (gate `story-updates.native`) |
| Timeline: update set apart (`timeline/update-hierarchy`) | 2026-11-14 | `docs/story-timeline.md`, product messaging, `store/store.json` Review Notes, `llms.txt`, support page, README | The timeline doc, product messaging and Review Notes describe the captioned block in place of the bold "Update:" prefix and the tag line's "updated" | Installed TestFlight builds 31 and 32 show earlier designs until build 33 replaces them |
| Build 33 ledgers (`ledger/1.0.3-build-33`) | 2026-11-14 | README release status, `docs/mobile-release.md` | None needed: ledgers only, and nothing claims 1.0.3 is public | No device check yet (gate `story-updates.native`) |
| Review Notes under Apple's limit (`release/1.0.3-review-notes-length`) | 2026-11-14 | `store/store.json` Review Notes against the build 33 code (timeline, labels, Settings, notifications, widgets), README release status, `docs/mobile-release.md` | Review Notes cut from 4,216 to 3,893 characters: the timeline sentence said twice is said once, and the build-tool list, the widget tap, the alerts-off line, the share-sheet line and a delivery caveat already stated go; every remaining claim is unchanged | None |
| 1.0.3 submission ledgers (`ledger/1.0.3-submission`) | 2026-11-14 | README release status, `docs/mobile-release.md`, `store/store.json` listing against build 33 | README and the mobile release doc say 1.0.3 (build 33) is waiting for App Review in place of "TestFlight first"; nothing claims it is public | No device check (gate `story-updates.native`, simulator only) |
| Judge v8, filed by the lead (`judge/v8-lead-occurrence`) | 2026-11-16 | README API table, `docs/product-messaging.md`, `src/caller.js`, `skills/newsworthy-rating/SKILL.md`, `public/llms.txt`, `docs/story-timeline.md` | None needed: no surface names a judge version or the filing rules; the caller instructions embed the current judge prompt from the registry | Caller adoption pending until a reading arrives judged under v8 |
| Unjudged readings inherit only a matching development (`fix/unjudged-inherit-match`) | 2026-11-16 | README `ratings` columns, `src/caller.js` caller instructions, `docs/story-age.md`, `docs/story-timeline.md`, `docs/product-messaging.md`, `public/llms.txt`, AGENTS.md | README, the caller instructions, `docs/story-age.md` and AGENTS.md said an unjudged reading continues the one before it; each now says it continues a recent development its sentence matches, or its own | Callers see the new sentence at their next `/api/instructions` fetch; nothing they send changes |
| The newer event leads (`caller/newer-event-leads`) | 2026-11-16 | `src/caller.js` section 2, `skills/newsworthy-rating/SKILL.md`, `docs/story-age.md`, `docs/story-timeline.md`, README, AGENTS.md | The caller instructions and the rating skill said only "report where it stands now"; both now say the newer event leads the sentence and is never an "as…" clause on the older development or a preview. `docs/story-age.md` and the rest stay true as written | Takes effect at the caller's next `/api/instructions` fetch; not yet observed in a reading |
| Rating v26, the preview leads on the last day (`prompt/v26-scheduled-within-a-day`) | 2026-11-16 | README, `docs/product-messaging.md`, `public/llms.txt`, `src/caller.js`, `skills/newsworthy-rating/SKILL.md`, caller-review skill, AGENTS.md, `PROMPT-RULES.md` | The caller-review skill now treats a preview lead more than a day out as a breach from v26; AGENTS.md and rule 11 name the window. No external copy quotes the clause; the caller instructions embed the current prompt from the registry | Adoption pending until a verified v26 reading arrives |
| Store listing in 24 more languages (`store/listing-languages`) | 2026-11-18 | `store/store.json` `listing.localizations` (24 locales) against the en-US listing, `docs/product-messaging.md` (calm voice, no AI, not an alert service, not a complete briefing) | Draft keywords dropped: breaking-news terms (tr, ar-SA, he, th, ja), "briefing" (ja, ko, zh-Hans, zh-Hant; the listing says "not a complete briefing"), "politics" (ja, ko, zh-Hans, zh-Hant; not in the en-US listing) and English keywords already in the en-US fields (ar-SA, ko, zh); ms description rewritten from leftover Indonesian into Malay; nl and pt-PT wording fixed. Every description says the app and its readings are in English | Translations not read by native speakers; not yet live in App Store Connect (the daily app-release run ships them) |
| Rating prompt after a completed share (`claude/rating-prompt`) | 2026-11-18 | README, `docs/product-messaging.md` (product constraints, features), `public/privacy.html` (device storage), `public/support.html`, `public/llms.txt`, store listing and Review Notes, preview video | None needed: the share counts stay in the apps' local device storage, which the privacy page already names; no surface lists in-app prompts; the App Store's own sheet, at most after three shares on two days, offers nothing and is not a feed, streak or engagement mechanic, and the owner approved it for every app on 2026-11-18. Preview video unaffected (no share shown) | Seen on an iOS simulator Debug build only; not in a TestFlight or App Store build, where Apple decides whether the sheet appears |
| Secondary App Store category (`claude/secondary-category`) | 2026-11-18 | `store/store.json` `listing.secondaryCategory` against `docs/product-messaging.md` (what the app is and is not) and the en-US listing | None needed: News stays the primary category; Lifestyle as the second describes a calm way to keep up, makes no health claim and names no feature. No listing text, page or app copy changes | What a secondary category does for discovery: Apple does not say, so it is recorded as an experiment in the marketing profile, judged 2026-12-23 |
| TestFlight never waits on the owner (`claude/testflight-no-wait`) | 2026-11-19 | `docs/mobile-release.md`, README, AGENTS.md, `docs/product-messaging.md`, store README, user actions, app release skill | Mobile release: an iOS upload no longer waits for the owner; a validated build whose checks pass goes to Release QA and any external group (`beta-group`); App Review and resubmission keep their approval. Store README and user actions keep Play uploads confirmed with the owner, which is still the rule | No upload made; Newsworthy's external groups were not read from App Store Connect |
| Newsworthy 1.0.4 for App Review (`release/1.0.4-app-review-daily-20261119T170559Z`) | 2026-11-19 | `store/store.json` (version, What's New in en-US and the 24 listing languages, Review Notes), README release status, `docs/mobile-release.md` status, `docs/product-messaging.md`, `public/privacy.html` against the rating-prompt code (`apps/client/lib/rating.ts`, `rating-moment.ts`) | The 24 languages' What's New said "the app has not changed", false for 1.0.4: each now says, like en-US, that the app may ask for a rating through the App Store's own prompt after a few shares on different days, never twice in a version or more than once in 90 days, and that the page is now in that language. Review Notes lead with the rating prompt (3,933 characters). README and mobile release name 1.0.3 as the App Store release | Translations not read by native speakers. The prompt is seen only on a simulator Debug build; Apple decides whether it appears in a store build. Preview video unaffected (no share shown) |
| 1.0.4 submission ledgers (`ledger/1.0.4-submission`) | 2026-11-19 | README release status, `docs/mobile-release.md`, `store/store.json` listing against build 34 | README and mobile release say 1.0.4 (build 34) is waiting for App Review; nothing claims it is public | Rating prompt seen on a simulator only |
| More apps row and first-launch count (`standards/more-apps-first-launch`) | 2026-11-19 | README routes table, `docs/product-messaging.md`, `public/privacy.html`, `public/llms.txt`, `store/store.json` listing and Review Notes, `store/disclosures.md`, `app.config.js` privacy manifest, preview video | README lists the new `/settings/more-apps` page and the row; product messaging records the row (plain list, owner-approved) and the first-open count; the privacy page adds "First-open count" and says that apart from it the app measures no use; disclosures record the App Privacy change owed. Listing and llms.txt make no claim the change contradicts; Review Notes are at 3,933 of 4,000 characters, so they are not extended. Preview video unaffected (Settings not shown) | App Privacy in App Store Connect must add Product Interaction (Analytics, not linked, not tracking) before a build with this is submitted; the row and the event were checked by tests and the web render only, not on a simulator |
| First launch: a forced send is always debug (`claude/first-launch-forced-debug`) | 2026-11-19 | `public/privacy.html` First-open count, `docs/product-messaging.md`, `store/disclosures.md` | None needed: no surface describes forced sends, and a forced send now never counts as an install | None |
| #292 | 2026-11-20 | `store/store.json` keywords in en-US and the 24 other languages, against `docs/product-messaging.md` and the live description | None needed: keywords add headline, widget, current events, daily, today, top story, alert (notifications at a chosen score), international, politics; none says breaking, summary, briefing, unbiased or AI, and none names an outlet | Ships with the version after 1.0.4 (waiting for review); search effect read 14 days after it is live |
| Store widget subtitle (`marketing/store-widget-subtitle-20261121`) | 2026-11-21 | English store subtitle, widget picker, README and product messaging | The next subtitle names the Home Screen widget that shows the world news score. | App Store rollout follows version review. |
| Developing-story featuring nomination | 2026-11-22 | Product messaging, README, timeline implementation and tests, Apple release notes and live store metadata | The nomination describes the timeline and labels shipped in 1.0.3. | Editorial selection remains with Apple. |
| Newsworthy 1.0.5 release (`release/app-review-daily-20261124T021053Z`) | 2026-11-24 | `store/store.json` version, What's New in en-US and the 24 other languages, Review Notes; README and `docs/mobile-release.md` release status; `public/privacy.html` First-open count; `docs/product-messaging.md`; screenshots and preview video (`render-video.mjs --stale`) | Version 1.0.5; What's New in every language names the More apps row and the anonymous first-open count (the 1.0.4 rating-prompt notes would have been false for this version); Review Notes lead with both and stay at 3,977 of 4,000 characters; status copy names 1.0.4 live; the privacy page no longer says the count tells App Store installs apart, since the Expo app reports only development or not | No screenshot shows the Settings overview and the film does not show Settings, so neither is stale; the row and the count are checked on a simulator in this run's release ledger |
| #296 | 2026-11-24 | `store/ledger.json`, `store/ledger.md`, `store/builds/ledger.md`; README and `docs/mobile-release.md` status | None needed: ledger records only; the status copy from #295 (1.0.5 being prepared) is still true while submission waits on App Privacy | Status copy changes again once 1.0.5 is submitted or live |
| More apps list adds Giraffe Stretch (`claude/more-apps-giraffe-stretch-20261126`) | 2026-11-26 | `apps/client/lib/moreAppsCatalog.ts` (generated), README routes table and release status, `docs/product-messaging.md` More apps line, `store/store.json` What's New and Review Notes | None needed: every surface describes the row as the developer's other live apps without naming or counting them, and Giraffe Stretch (Ouro, live 1.0) is one; the 1.0.5 notes already name the More apps row | The row is checked by tests here and on a simulator in this run's release ledger |
| Ledger: 1.0.5 (build 36) submitted (`ledger/1.0.5-submitted-app-review-daily-20261126T170553Z`) | 2026-11-26 | README release status, `docs/mobile-release.md` current status, `store/ledger.json`, `store/builds/ledger.md` | README and mobile release now say 1.0.5 (build 36) is waiting for App Review instead of being prepared; nothing claims it is public | Status copy changes again once Apple decides |
| Publisher search in the hourly caller (`docs/publisher-site-search`) | 2026-11-29 | Live caller instructions, rating and judge prompts, README, shared messaging, public AI-reader facts and preview inputs | Caller research notes now explain how to locate an article with a publisher’s own search and verify its timestamps. | No production reading was generated for this review. The stale-reel check lists earlier visual changes. |
| This PR — November 30 evening reading Short | 2026-11-30 | README, shared product messaging, public reader and API, App Store name, video and growth ledger | The note distinguishes the 6:38 p.m. observation from the sentence’s 6:04 a.m. update. It presents the reported inquiry as an open question and uses the public significance scale. | The take shows the public web reader. Audience and download readings fall due after publication. |
| Signatures and facts rules (`fix/signatures-and-facts`) | 2026-11-30 | AGENTS.md, README, `docs/product-messaging.md`, `store/user-actions.md` | None needed: agent guidance only (Autograph for signatures, `docs/facts.md` for looked-up facts) plus four history paragraphs in AGENTS.md shortened to stay under its cap; no user-facing copy changes and the W-9 status in user actions stays true | None |
| Facts file: hosting and the hourly caller (`docs/firewall-facts`) | 2026-12-03 | README, AGENTS.md, `docs/product-messaging.md`, `public/llms.txt`, `src/caller.js` caller instructions | None needed: adds `docs/facts.md` (internal facts the AGENTS.md rule points to) with the Vercel plan, the caller's outbound ranges and the System Bypass Rules; no user-facing copy or caller contract changes, and no surface describes the firewall | None |
| Store subtitle question (`marketing/store-subtitle-20261206`) | 2026-12-06 | English store subtitle in `store/store.json`, against `docs/product-messaging.md` core copy, README and the live listing | None needed: the subtitle asks the question the 1 to 10 significance score answers; it names no outlet, AI, market, urgency or absent feature, and other languages keep their copy | Reaches customers with the next version after App Review; tap-through read 14 days after it is live |
| Newsworthy 1.0.6 (`app-release/app-review-daily-20261206T170518Z`) | 2026-12-06 | README, `docs/mobile-release.md`, `store/store.json` What's New (en-US and 24 languages) and Review Notes, `docs/product-messaging.md`, privacy page, store description and screenshots, preview video (`render-video.mjs --stale`) | README and mobile release named 1.0.5 as waiting for review; both now name it the App Store release and 1.0.6 as being prepared. What's New in every language names the More apps list's new entry (Pipsqueak) and refreshed descriptions instead of 1.0.5's notes; Review Notes lead with 1.0.6's changes, including the en-US subtitle, at 3,995 of 4,000 characters | The preview's inputs changed before this PR (no scene shows More apps; every on-screen line is still in its source), so the 1.0.5 preview stays; README's status changes again once 1.0.6 is with Apple |
| Ledger: 1.0.6 submitted (`ledger/1.0.6-submitted-app-review-daily-20261206T170518Z`) | 2026-12-06 | README, `docs/mobile-release.md`, release and build ledgers | README and mobile release now say 1.0.6 (build 37) is waiting for App Review, read back from App Store Connect | Apple's decision; the storefront shows 1.0.6 only after approval |
| Agent text prune (`agent-text/prune`) | 2026-12-06 | README, `docs/product-messaging.md`, `public/llms.txt`, store README and ledger pointers into the shrunk docs, PRODUCT-EVIDENCE and Short upload notes citing `docs/story-timeline.md`, preview video (`render-video.mjs --stale`) | None needed: agent guidance only; README's links to story age, mobile release (`#push-notifications`) and the design guide still land on what they describe, and the one-week timeline claim cited by marketing evidence is kept | `src/scheduler.js` and `test/scheduler.test.js` comments still say AGENTS.md records the cron-default bug; that history is now in git |
| Reddit closed (`no-reddit`) | 2026-12-06 | README, AGENTS.md, `docs/product-messaging.md`, `public/llms.txt`, growth skill channels and the growth ledger's owner decisions | None needed in user-facing copy: no README, messaging, listing or `llms.txt` line names Reddit. The growth channels no longer plan Reddit posts; user-research reading of Reddit is unchanged | None |
| Agent text ablation apply (`agent-text/ablation-apply`) | 2026-12-07 | README, `docs/product-messaging.md` ("Where copy lives"), `public/llms.txt`, the repository skills that point into AGENTS.md, preview video (`render-video.mjs --stale`) | None needed: agent guidance only. Every AGENTS.md section a kept skill names (workflow, design and native verification, admin token, "The caller is the judge for its own readings") stays, and the README's skill and doc links all still resolve | None new: `--stale` lists nine film inputs changed by earlier commits; every on-screen line is still in its source word for word |
| Harness audit (`claude/harness-antipatterns`) | 2026-12-09 | Rating skill, growth skill, caller instructions, README, llms.txt, product messaging | Rating skill: "INCLUDING" in plain case; growth skill description no longer lists Reddit as a channel (channels.md and the owner's 2026-12-06 rule rule it out) | None: agent guidance only, no caller contract or public copy changed |
| Judge limit lifted (`claude/lift-judge-limit`) | 2026-12-09 | README (admin judgement endpoints), `docs/story-age.md`, `docs/product-messaging.md`, `public/llms.txt`, rating skill and caller-review skill lines on unjudged readings | None needed: server-side judge only. Every surface already says an unusable judge answer stores the reading unjudged with `judge_note` saying why; the new notes (`judge reply cut off at max_tokens`, `judge refused: …`) are more of the same | None |
| Score first (`marketing-run/mkt-mac-20261217T134928Z`) | 2026-12-17 | README, product messaging, store data and release history, Apple 1.0.6 gallery, help and preview | Corrected the README release status and distinguished the next gallery from the verified timeline-first upload. The same eight images and all captions remain. | Apple still shows the earlier order. Verify both device families after release. |
| Prepare 1.0.7 (`app-release-app-review-daily-20261219T093520Z`) | 2026-12-19 | README, `docs/mobile-release.md`, `docs/product-messaging.md`, `store/README.md`, store description, screenshots, What's New (all languages), Review Notes, preview video (`render-video.mjs --stale`) | What's New and Review Notes now describe 1.0.7: Moment to Meaning in More apps, other apps' lines refreshed, score-first gallery | README and the gallery note name 1.0.6 as the live release, which stays true until Apple releases 1.0.7. |
| Ledger: 1.0.7 submitted (`ledger/1.0.7-submitted-app-review-daily-20261219T093520Z`) | 2026-12-19 | README, `store/README.md`, release and build ledgers | README and the gallery note now say 1.0.7 (build 38) is waiting for App Review, read back from App Store Connect | Apple's decision; the storefront shows 1.0.7 only after approval |
