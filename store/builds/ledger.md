# Build and sandbox ledger

Every EAS cloud build, local iOS store archive, EAS sandbox and TestFlight or
Play submission, what it was for, what it cost against the Expo free plan's
monthly caps, and what came of it. Since 14 October iOS store builds are local
and cost no credits; the caps now bound Android builds and sandboxes. Use the [app release skill](../../.agents/skills/newsworthy-app-release/SKILL.md)
before spending either cap. Entries are append-only, oldest first: a later
entry that corrects an earlier one says so in its own words. Both caps reset on
the 1st at 00:00 UTC, so the month's rows in the table are what is left to
plan with.

Verification results belong to their gates in the [release ledger](../ledger.md);
record them there too. This file is about cost.

| Month | Builds started (credits) | Sandbox minutes (of 60) | Wasted | Notes |
|---|---|---|---|---|
| [2026-09](#2026-09) | 36 (19 iOS, 17 Android); refused from the 26th | about 87, cap reached on the 26th | 7 cancelled or errored builds; 3 duplicate Android builds; two sandboxes at once | Credits gone in ten days |
| [2026-10](#2026-10) | 6 so far (iOS 22, 24, 25, 26, 27; simulator-release 78c0ccc8); none after 12 October | about 57.3 | Build 22 (stalled upload, 45-minute limit); build 25 (Swift needing iOS 26, skipped compile check) | TestFlight builds 24 and 26 of #155; build 27 resubmitted for review; iOS local from the 14th (build 28 in TestFlight, no credit); Android local from the 15th (13 built, not uploaded; 14 by hand, 15 and 16 through the Play API, all on internal testing) |

## Lessons

What past runs cost to learn. Read before spending either cap, and add to it
when a run teaches something new; date each item. The skill states the
resulting rules; this is the evidence behind them.

- **Credits go fast** (2026-09). 36 builds between 15 and 24 September used the
  month's build credits; `eas build` was refused from the 26th until the 1st.
- **Cancelled and errored builds are waste** (2026-09). 5 cancelled and 2
  errored in September. The errors were a provisioning profile without the
  push entitlement (iOS 16, 22 Sep) and a Gradle failure (Android 3, 15 Sep);
  both could have shown up before a cloud build.
- **One commit, one Android build** (2026-09). 6c19cb9, b5571c5 and 3b0a2e0 were
  each built as a `production` AAB and a `preview` APK.
- **One sandbox at a time** (2026-09-26). A macOS and a Linux sandbox started
  four minutes apart used the 60 minutes together within about 45; the Linux one
  then hung in a Gradle build and returned nothing.
- **A focused sandbox is enough** (2026-10-01). One prepared macOS sandbox
  compiled the app, ran iOS 26.5, 18.6 and 16.4 simulators and an upgrade test
  in 22 minutes.
- **Large images do not survive the trip out** (2026-10-01). A 20 KB contact
  sheet copied out of a sandbox through command output failed its checksum.
  Text measurements arrived intact.
- **A build can stall after compiling** (2026-10-01). iOS build 22 compiled in
  six minutes, then sat in "Uploading application archive" until the
  45-minute limit cancelled it, with no Expo incident posted. The rebuild
  uploaded normally.
- **Submission needs the key in the profile** (2026-10-01). `--auto-submit`,
  plain `eas submit --non-interactive`, the `EXPO_ASC_*` variables and the Expo
  MCP's `build_submit` all failed; naming the vault key in a temporary copy of
  the submit profile worked.
- **Submitted is not available to testers** (2026-10-01). Build 24 processed
  (`VALID`, `READY_FOR_BETA_TESTING`) but showed no update on the owner's
  iPhone: the internal group "Release QA" does not get every build, and builds
  6 to 21 had each been added to it by hand. Add the build to the group
  through the API as part of every submission.
- **A skipped compile check cost a credit** (2026-10-01). Build 25 errored
  in four minutes: `@Parameter(title:default:optionsProvider:)` on a String is
  iOS 26-only and the widget targets iOS 17. The owner chose to build straight
  rather than spend about 10 sandbox minutes compiling first. Swift API
  availability is not checked by anything in the cloud container; a test now
  rejects that initializer.
- **An iOS 27 SDK build of this app does not launch on iOS 27** (2026-10-11).
  A local Xcode 27 Release simulator build crashed at launch in
  `_UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption` (UIScene
  lifecycle not adopted) and ran on iOS 18.4; its widget extension worked on
  iOS 27. Build 26 used EAS image `macos-tahoe-26.5-xcode-26.6`, now pinned
  in `eas.json` so a changed EAS default cannot ship a build that crashes.
- **EAS credits are shared** (2026-10-14). The account's 15 monthly build
  credits also pay for Space Worms; 12 were used by the 14th. iOS store
  builds moved to the owner's Mac (`apps/client/script/ios-release.mjs`).
- **UIScene was the fix, not an older Xcode** (2026-10-14). The iOS 27 launch
  crash reproduced with Xcode 27 (27A266a); adopting UIScene through Expo 57's
  own `ExpoAppSceneDelegate` (a config plugin, no native code kept in Git)
  made the same build launch on iOS 27.0 and 18.4, so the Xcode 26.6 pin went.
- **Local archive and export take about seven minutes** (2026-10-14). With
  pods already downloaded, `ios-release.mjs archive` (clean prebuild, pods,
  archive, export, checks) finished build 28 in 6m57s. Xcode-managed signing
  with the API key needed no Xcode account sign-in.
- **The first local upload hit a dropped connection** (2026-10-14). Upload
  and processing of build 28 succeeded; adding it to Release QA then failed
  once on `fetch failed`, and again on the group lookup below. The shared
  app-release skill's `asc.mjs` now retries a dropped connection on reads up
  to three times and never retries a write. Nothing was re-uploaded.
- **Local Xcode verification is free** (2026-10-11). With Xcode 27 installed,
  prebuild, `pod install` (with `LANG=en_US.UTF-8`) and a Release simulator
  build took about 15 minutes and no credits or sandbox minutes.
- **The group lookup broke without a code change** (2026-10-14).
  `GET /v1/apps/{app}/betaGroups?filter[name]=` now answers 400
  `PARAMETER_ERROR.ILLEGAL`, so `ios-release.mjs testers` would have failed
  after the next upload. `GET /v1/betaGroups?filter[app]=…&filter[name]=…`
  returns Release QA; the script uses it.
- **Credits are counted per platform** (2026-10-15). `eas account:usage
  astrojams1` reported iOS 13 of 15 and Android 0 of 15 for October: the
  "15 shared credits" above were iOS's alone. Moot for this app, which now
  builds both platforms locally.
- **Android builds locally too** (2026-10-15). The owner stopped EAS builds;
  `apps/client/script/android-release.mjs` builds and signs the `.aab` with
  Gradle on the Mac, and `eas.json` and the EAS build workflow were removed.
  EAS kept the old upload key and `google-services.json` (a secret readable
  only inside EAS builds), so a new upload key was made (nothing had reached
  Play) and the Firebase file was downloaded from the Firebase console.
- **The vault service account is read-only** (2026-10-15). `op item create`
  answered "You do not have permission"; the owner adds new vault items.
- **A returned edit skipped the readback** (2026-10-15). `upload()` returned
  its `withEdit(…)`, so the track readback after it never ran: versions 15
  and 16 committed but logged nothing past "Uploading". It now awaits the
  edit, and a test pins that.
- **An API commit replaces console drafts** (2026-10-15). Listing text saved
  in Play Console as a draft vanished when the artwork upload's API edit
  committed; it was re-entered and saved with Save. The skill states the rule.

## 2026-09

**Builds.** 36 started between 15 and 24 September: 19 iOS, 17 Android.
Finished 29, cancelled 5, errored 2. iOS: `production` builds 5 to 21 for App
Review and TestFlight, plus `simulator` and `simulator-release` builds 1, 2,
3, 6 and 21. Android: `production` AABs 2 to 12 and `preview` APKs 4 to 12.
From the 26th `eas build` answered "You've reached your included build
credits"; a local Android build in a cloud session failed on Maven HTTP 429.

**Sandboxes, 26 September.** macOS `01a0dcc8` (08:15 to 09:00 UTC) compiled the
#152 widget, ran iOS 26.5 and 18.6 simulators and found the Appearance defect;
it stopped before screenshots were copied out. Linux `01a0dccc` (08:19 to 09:01)
was for an Android APK; Gradle hung and nothing came back. The next sandbox was
refused: "Free plan CI/CD 60 minute limit reached".

**Submissions.** Earlier TestFlight uploads went through a direct Apple
`altool` upload after an EAS submission stalled; see the release ledger.

## 2026-10

**Sandbox, 1 October.** macOS `01a0f4df` (00:31 to 00:53 UTC, about 22 minutes)
for PR #155: compiled the String Appearance fix, verified it on iOS 26.5, 18.6
and 16.4 simulators with an upgrade from build 21, and copied measurements
out as text. Evidence: `store/source/widget-settings/ios-simulator-2026-10-01.md`.

**Build 22** (`3270d610`, iOS `production`, commit 3a4a67a). Compiled by 01:32,
then stalled uploading its archive; cancelled at the 45-minute limit at 02:12.
Wasted: one credit. Its `--auto-submit` had also failed to set up.

**Build 24** (`3221b8a2`, iOS `production`, same commit). Finished in six
minutes. A first `eas build` call failed before creating a build but used
build number 23. Submitted to App Store Connect with the vault API key
(submission `320a4482`); for the owner's iPhone check of #155. Processed
by Apple, but not in the "Release QA" group, so not offered to testers; see
Lessons. Added to the group through the API at the owner's request (204);
`IN_BETA_TESTING` from about 03:30 UTC.

**Remaining this month** after 1 October: about 38 sandbox minutes. Android
builds are paused until the owner has a device.

**Build 25** (`ac89a682`, iOS `production`, commit bf78444). Errored at 06:01
UTC: `XCODE_BUILD_ERROR`, "init(title:description:default:requestValueDialog:
inputConnectionBehavior:optionsProvider:) is only available in iOS 26.0 or
newer". Wasted: one credit. The widget parameter went back to build 24's form.

**Build 26** (`6df1f5b0`, iOS `production`, commit 51826ed). Finished in about
seven minutes; submitted with the vault key (submission `949246a0`), processed
by Apple by 06:15 UTC and added to "Release QA" through the API (204). Carries
the native header buttons for the owner's iPhone check.

**Local Mac preparation, 1 October (PR #155 resubmission).** Reused production
build 26 (`6df1f5b0`, source `51826ed`); Apple freshly reports `VALID` and
`IN_BETA_TESTING`. No new cloud build, TestFlight upload or sandbox was started;
October's counts remain four builds and about 22 sandbox minutes. Installed
Xcode 26.6 over the older 16.2, and the owner completed its license/setup.
Dependencies, native prebuild and Pods are installed in the local release
worktree. The matching iOS 26.5 arm64 runtime (8.52 GB) is still downloading.
The full workspace build cannot find an eligible destination; a target build
reached the asset compiler, which requires the matching runtime and rejected
installed iOS 17.5/18.3 runtimes. This is an environment prerequisite, not proof
of an application compile defect. Native captures and App Review resubmission
remain pending. Alternate vendor-CDN addresses did not improve the transfer.

**Local-host lesson (2026-10-01).** Check the actual host rather than inheriting
cloud-container assumptions. A usable Mac avoids Expo credits/minutes, but an
Xcode update may require owner license/admin setup and a large matching runtime
download before asset catalogs compile. Do not spend a cloud build merely to
refresh screenshots, or call an old simulator capture current release evidence.

**Expo capture batch, 1 October (owner authorized).** macOS MEDIUM
`01a0f6f5-659d-7261-b085-5c7aa6723f1d` ran from 10:14:50 to
10:50:03 UTC (35m13s). Compiled release source `51826ed` with Xcode 26.6
and captured seven native iPhone 17 Pro Max/iPad Pro 13-inch app screens on
iOS 26.5. Actual simulator bundle: 1.0.0 (1). Full originals transferred
with byte counts and SHA256 checked; provenance is in
`store/source/ios-gallery-v26-provenance.json`. Widget rendering failed as
a skeleton: Siri AppIntent service rejected the unsigned extension with
empty entitlements. Ad-hoc incremental rebuild was started but its result
was not observed. MCP reached its 500/500 tool request limit during transfers.
The official Expo GraphQL stop mutation succeeded; STOPPED and finish time
were read back. No second sandbox was started. About 2.7 of 60 CI/CD minutes
remain, assuming the earlier 22-minute run. A current simulator-release cloud
build `78c0ccc8-d1ac-4e04-a789-b33d4bf0c570` was started through EAS CLI
for the local widget capture fallback; it uses one build credit and no sandbox
minutes. Current worktree application sources match `51826ed` byte-for-byte.
Local computer control reports the Mac locked; owner unlock requested.

**Capture lessons (2026-10-01).** Full originals through many small MCP output
chunks can exhaust the separate tool cap even before CI/CD minutes run out.
Budget transfer requests and keep an independent cleanup route. Preserve
normal simulator signing for AppIntent widgets; a successful unsigned app
launch does not verify the extension. The ad-hoc-signing hypothesis is still
unverified. Never publish skeleton widgets as actual gallery captures.

**Remote Simulator alternative, 1 October.** EAS CLI 24.8.0
`simulator:availability --non-interactive --json` reports `available: false`
for `astrojams1`; remote device sessions are not enabled for this account.
No remote session, paid upgrade or account switch was started.

**Simulator fallback result, 1 October.** Build `78c0ccc8` finished at
11:01:30 UTC, about 7m12s after creation. Full source commit `e9d16c0`;
application sources match production `51826ed`. At 11:02 UTC, CUA could access
Simulator again: the local lock blocker is cleared. Artifact download and
current widget capture now continue.

**Gallery and review completed, 1 October.** EAS simulator artifact `78c0ccc8`
was downloaded (26,971,268 bytes; SHA256
`a527cf6d78432328dc7f2e257648fb5deebcb96dd7d5ffc6f9eba8be2320c34a`)
and its original signature preserved. Actual bundle is 1.0.0 (1), with app files
matching production `51826ed`. Both real widgets and their independent appearance
settings worked on iPhone 16 Pro Max / iOS 18.3.1. Small Light and Medium Dark
full Home Screen captures are retained; only their measured container silhouettes
are placed on the neutral artwork at one common scale. App-name hiding was not
reverified in this batch. The owner's requested Notifications root page was
captured from this same artifact and replaces the threshold-selector screenshot.

**Signing hypothesis correction.** The original EAS extension also has empty
entitlements, yet worked on iOS 18.3.1. The sandbox iOS 26.5 AppIntent privilege
errors remain observations; signing alone is not an established root cause or
fix. Runtime/artifact combinations need actual verification. Preserve the failed
placeholder separately and never include it in the listing. When masking native
widget corners, mirror the measured left silhouette across the symmetric
container; independent right-edge brightness thresholds can cut off text because
light/dark gradients converge. Inspect the entire widget after composing it.

**Provider result.** All five iPhone and three iPad images are COMPLETE, ordered
and checksum-verified; timeline leads both families. Historical gallery images
are retired. Build 26's rejected review item was resolved and the submission
accepted. Apple independently reports WAITING_FOR_REVIEW for the version and
review submission at 11:37:37 UTC. Evidence:
`store/apple-gallery26-verification.json` and
`store/apple-review-resubmission-2026-10-01-build26.json`.
The existing physical recording remains labeled historical build 21. Simulator
captures do not claim physical build-26 certification or public availability.
October usage is five cloud builds, about 57.3/60 sandbox minutes and MCP
500/500 requests. No second capture sandbox or paid upgrade was started.

**Build 27, 12 October.** iOS production `6913b8c7-2074-42ee-a603-1ce7a7dca59a`
from `f9ffa29` (#199, #200, #202), image `macos-tahoe-26.5-xcode-26.6` (Xcode
26.6, 17F113) as pinned; finished in about six minutes. Submitted with the
temporary-profile key method (EAS submission `3881ec36`); Apple processed it
VALID with `usesNonExemptEncryption` false, it was added to Release QA, selected
for 1.0.0 and resubmitted: version and review submission WAITING_FOR_REVIEW.
Before building, the widget was compiled and checked on a local Xcode 27
simulator build at no cost. No sandbox minutes were used. The Expo MCP stayed
at 500/500, so build state was read with EAS CLI instead.

**Local iOS release, 14 October.** No EAS build, submission or sandbox. The
UIScene launch crash reproduced with Xcode 27 (27A266a) on the iOS 27.0
simulator; `plugins/with-scene-lifecycle.js` fixed it (launch checked on iOS
27.0 and 18.4), and `ios.image` and every iOS profile and submission left
`eas.json`. Build number 28 came from App Store Connect (highest 27). Local
build 28: archived and exported from 975aff8 plus this change (dirty tree),
Apple Distribution CWQ9AWJF8T with Xcode-managed store profiles for app and
widget, `.ipa` SHA-256
`9410b6c51e37bc4b1dfb61ca8ca028c37146578c0f60e56e8284258411b3bc5f`;
`altool --validate-app` succeeded. Not uploaded: the first upload waits for
the owner and should come from the merged commit. EAS credits used: none.

**Build 28 to TestFlight, 14 October** (owner's request; recorded 20 October
from #210, closed unmerged once its script change was superseded). Local
`ios-release.mjs release` from clean `8c8fafb` (#208 merged): Xcode 27
(27A266a), iphoneos27.0, Apple-managed signing; `.ipa` SHA-256
`94f55e44f906cbc930371c31a355a5380c55bf62068e6adee1f506635dc2a8fa`. altool
upload succeeded (Apple build `2d2662e5-7386-4903-9164-d823ce46fb70`) and
processed VALID. The testers step failed twice (see Lessons) and, rerun with
the fix, added it to Release QA: `IN_BETA_TESTING`. The earlier dirty-tree
build 28 archive was discarded, never uploaded. EAS credits and sandbox
minutes used: none. Build 27 stays the one selected for App Review.

**Local Android release, 15 October.** No EAS build, submission or sandbox:
the owner stopped EAS builds, and `account:usage` showed October at iOS 13/15,
Android 0/15. On the Mac, Homebrew `openjdk@17` (17.0.20.1), `bundletool`
1.18.3 and `android-commandlinetools`; SDK platform 36, build-tools 36.0.0 and
NDK 27.1.12297006 under `/Volumes/ssd/toolchains`, with Gradle's and Android's
user caches there too. A new upload key (PKCS12, alias `upload`, certificate
SHA-256 `EB:1E:5F:25:…:F4:33:E4`) was made because EAS's could only be
downloaded from EAS, and `google-services.json` came from the Firebase console;
both wait in a private folder for the owner to add to the vault (the service
account cannot write). Version code 13 from 099cd5e plus this change (dirty
tree): Gradle `bundleRelease` 12m04s on a cold cache, `.aab` SHA-256
`4022cc8c5a043ea6b3e700d3fb31f606255617878be9100a49ed94f634a3d25f`,
target SDK 36, release JavaScript, `google_app_id` and the upload signature
checked; universal APK SHA-256
`e8e1513a5cf7c265a0f9b5922889b8458eeb3adc0d9796a9e44ada3484f63839`, same
signer. The first verify used `bundletool dump resources --resource=`, which
answered nothing for a resource that is present; the script reads the full
table. Not uploaded: Play Console still has no app, and the first upload should
come from the merged commit. EAS credits used: none.

**Vault item, 15 October.** The owner added `op://API Tokens/Newsworthy Android`
(attachments `upload.jks` and `google-services.json`, field `keystore
password`). Each matched the generated files byte for byte (compared by
SHA-256, values not printed). `android-release.mjs verify --version-code 13`
with no environment overrides read all three from the vault, confirmed the
bundle's signer (`EB:1E:5F:25:…:F4:33:E4`) and removed its temporary copies.

**Play app created, 15 October.** With the owner's approval, Newsworthy was
created in Play Console (app ID 4974473553901574528, package
`com.astrojams.newsworthy`, Paid, English US) after device and contact-phone
verification. No bundle uploaded yet. Android developer verification lists the
package as not registered; check again after the first upload.

**Play internal testing, 15 October.** PR #212 merged as 9ad04fb (production
`/healthz` reported it). Version code 14 built from clean 9ad04fb with the
vault credentials in 5m55s on a warm Gradle cache: `.aab` SHA-256
`ec503e03e9170a8e674259cf2b1252c0911d3dbc446b72804abd217143554aa5`, signer
`EB:1E:5F:25:…:F4:33:E4`, target SDK 36; universal APK SHA-256
`b1e80c0bce0a0b4e425c38860200d21a2956d368df31971de4393ca2c331ec14`. Uploaded
by hand in Play Console (the owner dragged the file in: the console page cannot
fetch a local file, and the first bundle cannot go through the API), release
"14 (1.0.0)" saved and published to internal testing at 09:36 PDT: "Available
to internal testers", 26.5 MB for new installs. Two warnings: no testers yet
(track Inactive) and no deobfuscation file (R8 is off). After the upload,
Android developer verification shows the package Registered with 3 keys. Version
code 13 was never uploaded. EAS credits used: none.
Afterwards, at the owner's request, an internal tester list "Owner" (their own
Google account) was created and selected; the track became Active. Opt-in:
https://play.google.com/apps/internaltest/4700283919647153170.

**Play Developer API, 15 October.** Version code 14 went to internal testing
by hand in Play Console, since Play takes a new app's first bundle only there.
For later uploads `android-release.mjs` gained `next-version-code` and
`upload`, and `release --track` uploads after building. In the built-in
browser, with the owner's approval: the Google Play Android Developer API was
enabled on Google Cloud project `newsworthy-cad27`; service account
`play-release@newsworthy-cad27.iam.gserviceaccount.com` was created with no
project roles; Play Console invited it to Newsworthy only, with Release apps to
testing tracks and read-only View app information (Active at once). The owner
created its JSON key and attached it to `op://API Tokens/Newsworthy Android` as
`play-service-account.json`; it reads back as that service account (values
not printed). `next-version-code` read Play live in 3.5 s and returned 15. No
API upload yet. EAS credits used: none.

**Version code 15 through the Play API, 15 October.** At the owner's request
the Play uploads session stopped its own build of 15 (killed in Gradle, before
any bundle or upload) so 15 would carry PR #216. #216 merged as 254686f
(production `/healthz` reported it). `release --version-code 15 --track
internal` from clean 254686f with the vault credentials took 24m18s in all,
Gradle on a cache partly shared with the stopped build: `.aab` SHA-256
`e35cfca85325b78967eb67f4472b5c9515a81ace9ab9d851e2550ef375982a5a`, signer
`EB:1E:5F:25:…:F4:33:E4`, target SDK 36; universal APK SHA-256
`25c6cb8eeb79e2a5a5e648c4b1357d92a8e7a948a4688806541e80325dfb9e4e`. The first
upload through the API. Its log ends at "Uploading … to Play" without the
script's "committed to internal" line (the run's output was cut short when the
session ended), so it was checked afterwards: `next-version-code` returns 16,
and Play Console shows the internal track Active, latest release 1.0.0,
"Available to internal testers", 1 version code, released Oct 15 10:45 AM. The
release takes the API's default name, 1.0.0, not "15 (1.0.0)". EAS credits
used: none.

**Play listing artwork, 15 October.** No build. The September Play gallery
(mint palette, reading with Privacy/Support links, no timeline) was replaced
from versionCode 15's universal APK (`254686f`, SHA-256 `25c6cb8e…`) on a
new API 35 Pixel 7 emulator under `/Volumes/ssd/toolchains` (emulator and
`google_apis` arm64 image installed there with `sdkmanager`). Eleven
original captures and their hashes are in
`store/source/android-phone/provenance-v15.json`; five screenshots, the
feature graphic and the 512 px Stone icon were uploaded through the Play API
by `store/scripts/google-play-images.mjs`. With the owner's approval the
service account gained Manage store presence and, after two edits failed
`validate` with 403 and were deleted, Edit and delete draft apps; the third
edit committed. Receipt: `store/google-play-artwork-15-upload.json`. Another
local session installed and launched its own app on the shared emulator
during capture; none of its screens are in the captures. EAS credits used:
none.

**Version code 16, 15 October.** PR #222 blocks `SYSTEM_ALERT_WINDOW` and
external storage (Expo template permissions the app never uses) and makes the
release script refuse a bundle that still requests them. Built from clean
122463c with the vault credentials and uploaded through the Play API to
internal testing in 6m56s: `.aab` SHA-256
`c92582cb884964519744f867f4bce99aeab5a96a37b849a6d4bdc8cb63e6f212`, signer
`EB:1E:5F:25:…:F4:33:E4`, target SDK 36, no blocked permission in the merged
manifest; universal APK SHA-256
`b0c7476813562bd937fa715d106e6565f3bd7dacc3dbcbbfb9aacb88034615ae`. Like 15,
its log stopped at "Uploading" (the readback bug above); `next-version-code`
returning 17 confirms the commit. Listing text, found empty after the artwork
commit, was re-entered from `store/listing.json` (description SHA-256
matches) and saved; the review step's new AI asset declaration was answered
"Don't label assets" (captures and rendered artwork, no AI-generated images).
EAS credits used: none.

**Closed test submitted, 16 October.** No build: version 16 (already on
internal testing) was promoted to Closed testing - Alpha in Play Console as
"16 (1.0.0)", for 173 countries / regions (Play disables China, Cuba, Iran,
Sudan and Rest of World) and the tester group
newsworthy-testers@googlegroups.com. The owner created the payments profile;
the price was set from USD 1.00 for all 177 regions (Play's charm pricing: USD
0.99 in the US). Publishing overview then listed 14 changes; the owner sent them
for review (auto mode blocked the agent's click on the final confirmation) and
Play's quick checks passed and it read "Your changes are now in review." EAS credits
used: none.

**Status check, 19 October.** No build, no EAS credits. Apple still reads
version 1.0.0 and review submission WAITING_FOR_REVIEW (submitted 12 October)
with build 27 selected, read through the vault API key; the built-in browser
could not sign in to App Store Connect, so the key recipe is now in the
newsworthy-app-release skill. Google Play rejected the closed test on 19 October
under the News and Magazines policy (publisher/author ownership information).

**Version 17, 19 October.** Built locally from main 2796737 (clean tree,
openjdk 17.0.20.1, targetSdk 36, sha256 c1cf39e9…30b8d5) for the Play News
policy rejection: it adds Settings > Publisher, whose copy was found in the
Hermes bundle. The first build attempt stopped before starting because
JAVA_HOME was unset; the documented SSD toolchain fixed it. Uploaded to internal
testing and promoted to Closed testing - Alpha through the Play Developer API
with changes held from review (`changesNotSentForReview=true`, after Play
refused a plain validate and commit); 173 countries and the tester group were
kept. Not sent for review, no appeal filed. EAS credits used: none.

**Shared release skill, 19 October.** The release scripts moved to the shared
app-release skill (v2.0.0, the `vendor/skills` submodule), which Space Worms
runs too, configured by `app-release.config.json`: `ios-release.mjs`,
`android-release.mjs` (every Play commit still held: `android.holdForReview`),
`asc.mjs` (replacing `store/scripts/apple.mjs`), `play.mjs` (replacing
`google-play-images.mjs`) and `ledger.mjs`. `store/listing.json` and
`store/apple-age-rating.json` became `store/store.json`. Builds now go to
`/Volumes/ssd/builds/{xcode,android}/newsworthy/` (builds made before this, under
`apps/client/build/`, are not found by `upload` or `verify`: rebuild), and `ledger.mjs record`
also appends to the owner's agent activity ledger. Read-only checks through
the shared scripts: App Store Connect 1.0.0 WAITING_FOR_REVIEW in 4f28761f
with build 27 selected, builds up to 28, next build 29; Play version code 17
completed on internal and alpha, next 18; the Play listing text, icon, feature
graphic and five phone screenshots match the repository byte for byte. No
builds, uploads, sandboxes or EAS credits used.


## 2026-10-25 — shared app-release 2.5.2 propagation (UTC)

This consumer PR pins `vendor/skills` to merged [skills#98](https://github.com/astrojams1/skills/pull/98), commit `413fac5f62fcfac44bcaaadba7f81e07256bc383`, from a fresh SSD worktree based on `origin/main` `b47d22a`. It adopts the optional authenticated App Privacy CLI guidance and the intervening shared-tool fixes. Newsworthy's repository-owned release skill continues to read the source directly from `vendor/skills`; no shared discovery mirrors are introduced. App code, configuration, store data, pricing and provider state are unchanged.

Read-only `ledger.mjs status`, `check` and `validate` pass with the existing inferred-evidence warning for `google.disclosures`; no provider evidence is refreshed by this maintenance run. The exact shared source passes its release-tool tests. README, product messaging and the release boundary remain accurate. The preview stale command cannot start in this dependency-free worktree because `sharp` is absent; its inputs are unchanged and no fresh video/native verification is claimed. No builds, uploads or provider writes occurred. Next: review and merge this consumer PR before relying on version 2.5.2.

Bug-fix table: no Newsworthy application defect or application fix in this run.

## 2026-10-25 — shared app-release 2.6.1 follow-up (UTC)

PR #243 now pins `vendor/skills` to [skills#101](https://github.com/astrojams1/skills/pull/101), merged commit `516cc11e0c7f441349823920087bba3cf8cdc115`. This carries Apple launcher identity/entitlement preflight, supported native-QA recovery, parent-bound IAP review screenshot upload/readback and the guard that keeps image-only review submissions from sending unrelated app or purchase versions. The repository release skill still reads the shared source directly; no shared mirrors or hooks are rewritten.

Node 22 `ledger.mjs status`, `check`, `validate`, the pinned shared release-tool suite and `npm test` pass. The npm suite's opt-in native Swift widget-store case also passes separately with `NEWSWORTHY_NATIVE_TESTS=1`. The existing inferred-evidence warning for `google.disclosures` is preserved. The preview stale command runs: earlier input drift remains, while every on-screen line still matches its source. This tooling update changes no preview input, application behavior, rating/caller contract, listing copy, configuration or store availability. No build upload, provider mutation, fresh native UI or physical-device verification is claimed.

Copy accuracy: reviewed README, AGENTS.md, product messaging, repository release guidance, public/caller and store boundaries, and the preview stale report. No public-copy correction is needed because the optional shared IAP tools add no Newsworthy purchases or runtime behavior. Bug-fix table: no Newsworthy application fix in this run.


### 2026-10-25: shared app-release 2.7.0 issue reconciliation

This follow-up pins `vendor/skills` to shared app-release `344aa0f9028c87f6e00567e45d5dfa08235f4ec2` ([skills#102](https://github.com/astrojams1/skills/pull/102)). It adds the read-only `ledger.mjs issues` completion check with the existing schema/default commands, preserving Newsworthy's direct source integration. App source, config, copy, listing data and current privacy/device/provider gates are unchanged.

| Issue | Original result and cause | Recovery / observed verification | Final state |
| --- | --- | --- | --- |
| `issue.legacy-push-signing` | The new closure check exposed historical failed build 16 and canceled retry 17 requirements; the profile lacked Push Notifications and production `aps-environment`. | Existing observed `apple.push-signing` records verify exact replacement profile bytes. `store/testflight-18.json` ties the same application source to production signing, a finished replacement build, successful upload and Apple `VALID`. The original failed/canceled events and EAS IDs remain; only the obsolete attempt requirements are explicitly superseded. | Verified closed; neither 16 nor 17 is claimed successful. Current external gates are preserved. |
| `issue.completed-worktree-cleanup` | Ordinary removal of the completed prior task worktree refused because it contained a submodule. | After checking merged/clean source, generated-only ignored files and no active cwd users, supported forced removal completed. The task branch, merged source and useful external validation evidence remain, and the worktree inventory confirms cleanup. | Verified closed; canonical checkout and other worktrees preserved. |

No additional unexpected failure was observed. Final read-only compatibility, issue closure and tests are recorded in the PR description. Public copy and caller/release boundaries remain accurate; no new native UI, notification delivery, device or store-readiness claim is made, and no provider mutation occurs.

Validation: final Node 22 status/check/validate/issues and shared release-tool suite pass. The required application suite and separately enabled native widget-store check pass; the preview staleness check confirms no changed on-screen line. Independent review is clean.

Inherited preview limit: the staleness report names nine render inputs changed before this tooling follow-up. Every on-screen line still matches its source, and this diff changes none of those inputs. The preview source manifest remains out of date; the film was not rerendered or freshly checked for visual parity in this maintenance run. This qualification does not change any release gate or claim the film is current.


### 2026-10-26: shared app-release 2.7.1 session continuity

This maintenance update pins `vendor/skills` to `ec8729401fdfad46d15a20ebde2a79e96f36f2b9` ([skills#103](https://github.com/astrojams1/skills/pull/103)). Shared guidance now carries the known working app/profile/tab across release turns, distinguishes connector, authentication and account state, and records a precise dependency before requesting owner involvement. Newsworthy continues reading shared source directly; app-owned thin skills and hooks are preserved.

| Issue | Symptom and root cause | Correction | Observed verification and final state |
| --- | --- | --- | --- |
| `issue.consumer-command-cwd` | A chained setup command initialized the clean submodule working directory in canonical instead of the newly created worktree; a metadata read likewise used shared-source cwd. Canonical app source and HEAD were never changed. | Retained the newly initialized clean clone on SSD as a rollback artifact, restored canonical's empty submodule directory without changing preexisting config, then initialized the isolated submodule and repeated metadata reads in the app root. | Canonical HEAD `87b2d3f` and clean tracked source are preserved, its submodule is uninitialized, and the isolated worktree is pinned to exact `ec87294`. Corrected metadata read passes. Verified closed; both failure and recovery events remain. |
| `issue.copy-review-table` | Independent review caught a blank line detaching the new copy-review row in an intermediate working diff. | Removed the separating blank line before the first committed head. | Current committed table continuity is independently verified; the formatting finding is resolved. Original finding and verified closure are recorded. |

The existing inferred-evidence warning for `google.disclosures` and current release, privacy, device and provider gates retain their original evidence. No app source, configuration, listing, rating/caller contract or provider state changes. No native build, upload or device claim is made. Compatibility, source tests and required application tests are recorded in the PR description and external delivery record.

Copy accuracy: reviewed README, AGENTS.md, product messaging, app-release guidance, release records and the preview staleness report. This integration-only change reaches no public copy or preview input. The inherited preview source manifest is out of date for nine earlier inputs; every on-screen line still matches source. The film was not rerendered or freshly checked for visual parity. Current availability and native verification boundaries are preserved.

Validation: Node 22 `ledger.mjs status`, `validate`, `check`, `issues` and the exact pinned shared release-tool suite pass. The repository-required `npm test` passes after an exact locked dependency install; the opt-in native case remains skipped in this integration-only run. Preview staleness readback confirms the inherited qualification above.

## 2026-11-07: build 29, version 1.0.1 (daily review run app-review-daily-20261107T170559Z)

Local Xcode archive from clean merge commit `2c3641daa9ba52062725cd2bb3147b7215053861`, Xcode 27A9275, iphoneos27.1,
`.ipa` SHA-256 `eceed69bd85bf81715adf3b56a647349fd155484232bba9106033d1b0478490c`. Validated, uploaded, VALID, in
Release QA. Submitted to App Review as d983c20a, AFTER_APPROVAL; WAITING_FOR_REVIEW read back on version and submission.
Screenshots rechecked and kept. No cloud build. The nomination was not sent; its wording needs the owner's approval.

Lesson: store data with `screenshots.manifest` crashes `asc.mjs status` and the submit gate in `promotionReport`, so
the groups are listed inline for now. The shared fix belongs in the skills repository.

## 2026-11-12: build 30, version 1.0.2 (daily review run app-review-daily-20261112T222445Z)

Metadata-only version: ships the merged subtitle "World news, scored 1 to 10" (#263), which Apple takes only with a new
version. Version raised to 1.0.2 in #264; app code identical to build 29. Local Xcode archive from clean merge commit
`d21a359c1e2264409a1006b7fc927b563e62bd95`, Xcode 27A9275, iphoneos27.1, `.ipa` SHA-256
`f27d4ac1dc31b2dc81bd688d0a91056adba5f97560f2535f7f12b843c9e3e5ea`. Validated, uploaded, VALID, in Release QA.
Listing (subtitle, What's New "Updated App Store subtitle. No changes to the app.") and review notes saved and read
back. Screenshots, previews, header and search creative kept: the build is the live app's code. Submitted to App Review
as f81c3a0d, AFTER_APPROVAL; WAITING_FOR_REVIEW read back on version and submission. Nomination still waived (it is a
message to Apple's editors, outside the unattended run). No cloud build, no spend.

## 2026-11-14: build 31, version 1.0.3 to TestFlight (run newsworthy-testflight-20261114-story-updates)

Story updates and the "Update:" label (#268). Apple had approved and released 1.0.2 (READY_FOR_DISTRIBUTION), which
closed its train, so #269 raised the version to 1.0.3 with What's New and Review Notes for the feature. Local Xcode
archive from clean merge commit `7315b51d598dcfd687041df8eeffff6d94d8ceb8`, Xcode 27A9275, iphoneos27.1, `.ipa`
SHA-256 `351c742a0b937defaae59e19b75e2a655589dfe4f27bce0ffe6a84d7bc84b6a8`. Validated, then uploaded with altool; App
Store Connect finished processing; VALID, `USESNONEXEMPTENCRYPTION` 0; in Release QA, internal `IN_BETA_TESTING`, one
tester; `asc.mjs status` read back build 31 in the group. Not attached to a version or submitted for review: the
request was a TestFlight build. `vendor/skills` moved to app-release 2.29.1 in #268 first. Before the archive, a
Release simulator build of #268's code ran on iOS 27.0 and 27.1 simulators against production. It showed the
reading and a timeline with the real FAA and AI Stocks updates in design B; that is simulator evidence, not device
evidence. No cloud build, no spend.

## 2026-11-14: build 32, version 1.0.3 to TestFlight (run newsworthy-testflight-20261114-build32)

The owner changed the timeline design after build 31: keep entries in order of first coverage and put the update below
the rated sentence (#272). Local Xcode archive from clean merge commit `742b7401e38c71df7c1403ec5960806112db41db`, Xcode
27A9275, iphoneos27.1, `.ipa` SHA-256 `dc51fdbd794e14a5fcf18e09a5a4c2351eaec7f0f2edab022c39a65e47961fde`.
Validated, uploaded, processed VALID; in Release QA, internal `IN_BETA_TESTING`, one tester. It replaces build 31,
which shows the superseded design, for testing. Not attached to a version or submitted for review. No cloud build, no
spend.

## 2026-11-14: build 33, version 1.0.3 to TestFlight (run newsworthy-testflight-20261114-build33)

The owner asked for visual hierarchy for the timeline's update (#274). It is now its own block below the rated
sentence, indented behind a thin muted rule, with an "Update · 7h ago" caption. Local Xcode archive from clean merge
commit `aea5a9b19d4e88d4973a2460ac88cee7b5794407`, Xcode 27A9275, iphoneos27.1, `.ipa` SHA-256
`db1653a0feafb8756f6754d368f169435b1b9930a03f9bc81e5b24b4b3a8401b`. Validated, uploaded, processed VALID; in Release
QA, internal `IN_BETA_TESTING`, one tester. It supersedes builds 31 and 32 for testing. Not attached to a version or
submitted for review. No cloud build, no spend.

## 2026-11-14: version 1.0.3, build 33 to App Review (daily review run app-review-daily-20261114T170544Z)

The live 1.0.2 build was 30, from d21a359c. Story updates and the "Update:" label (#268, #272, #274) change the installed
app, so the change is material. No hold in this repository kept 1.0.3 at TestFlight only. The owner removed device checks
before release on 2026-11-07. Build 33 was reused, not rebuilt: its `summary.json` gives clean commit `aea5a9b`, `.ipa`
SHA-256 `db1653a0…401b`. The commits after it change no app source; #276 changed only store data and a test. Version
1.0.3 was created with the listing (description, What's New) and read back. Screenshots, both 1.0.1 previews, header
and search creative carried over and were kept: nothing they show changed. Review Notes went over Apple's 4,000
characters (4,216; 409 refusal, nothing written); #276 cut them to 3,893 and made `npm test` run the store validator.
Before submitting, a Release simulator build of 17d017b on iPhone 17 Pro Max iOS 27.0 passed an XCUITest tour: the
FAA Outage entry showed its update below the sentence with the "Update · 16h ago" caption
(`/Volumes/ssd/projects/newsworthy/builds/qa-1.0.3-review-20261114/`). Build 33 was attached and submitted as `784b3986`,
AFTER_APPROVAL. WAITING_FOR_REVIEW was read back on the version and the submission. No cloud build, sandbox or spend.

| Issue | Symptom and cause | Fix | Verified |
| --- | --- | --- | --- |
| `issue.review-notes-length` | `review-details` got 409 TOO_LONG: the 1.0.3 notes were 4,216 characters. `store/scripts/validate.mjs` checks the limit, but nothing ran it | #276: notes cut to 3,893; `test/store-validate.test.js` runs the validator in `npm test` (it fails on the old notes) | CI passed on #276; `review-details` saved and read back |

Not run: `npm run check:android-widget`, which needs the cloud toolchain (`/opt/newsworthy-tools`) that this Mac does
not have; it covers Android only. Lesson: run `node store/scripts/validate.mjs` (now part of `npm test`) before any
`asc.mjs review-details`.

## 2026-11-19: version 1.0.4, build 34 to App Review (daily review run app-review-daily-20261119T170559Z)

1.0.3 (build 33, from `aea5a9b`) is live. Since then #283 added the App Store's rating prompt after a completed share
(iOS, `apps/client/lib/rating.ts`, `rating-moment.ts`, `expo-store-review`), which changes the installed app; the
other changes were server, prompt, docs and ledgers. #287 raised the version to 1.0.4, set What's New in en-US and
rewrote it in all 24 listing languages (their 2026-11-18 drafts said the app had not changed), and led the Review
Notes with the rating prompt (3,933 characters). Local Xcode archive from clean merge commit
`4c81e64b5f77fa4ac0fbdc9f434a57d9312d12d8`, Xcode 27A9275, iphoneos27.1, `.ipa` SHA-256
`04e0175b6e0fccbe8ce634e6f78acc41bf3fbf2b07d4ce4ed427fd48d606246e`. Validated, uploaded, processed VALID; in Release
QA, internal `IN_BETA_TESTING`, one tester. The app has no external TestFlight group. Before submitting, a Release
simulator build of the same commit on an iOS 27.0 iPhone (a clone of the pool's phone-secondary, deleted after) passed
an XCUITest tour with the rating state seeded one share from due: a completed share showed the App Store's own
"Enjoying Newsworthy?" sheet once and a second share showed nothing
(`/Volumes/ssd/projects/newsworthy/builds/qa-1.0.4-review-20261119/`). `asc.mjs listing` created the 24 languages (App Info and
version localizations) and read each back; screenshots, previews, header and search creative carried over unchanged.
Build 34 attached and submitted as `13d98e06-7b11-49a1-b40a-1c77da90c672`, AFTER_APPROVAL; WAITING_FOR_REVIEW read back
on the version and the submission, build 34 attached. Nomination still waived. No cloud build, sandbox or spend.

| Issue | Symptom and cause | Fix | Verified |
| --- | --- | --- | --- |
| `issue.localized-whatsnew-1.0.4` | The 24 languages' What's New said the app had not changed, false for a version with the rating prompt | #287 rewrote each in its language | `listing` saved and read back all 24; `status` reads "all 24 match store data" |

No unexpected command, test or provider failures in this run. The first `listing` with languages worked on the first try
for all 24 locales.


## 2026-11-24: version 1.0.5, build 35 prepared for App Review (daily review run app-review-daily-20261124T021053Z)

1.0.4 (build 34, from `4c81e64`) is live. Since then #289 and #290 added the shared More apps row in Settings and
the anonymous first-launch count, which change the installed app; #291 to #294 changed store data (App Privacy
answers, keywords in every language, the English subtitle, a featuring nomination). #295 raised the version to 1.0.5,
set What's New in en-US and all 24 listing languages to name the row and the count, led the Review Notes with both
(3,977 characters) and corrected the privacy page's install-channel line. Local Xcode archive from clean merge commit
`ae5de53b6c59f8d8f86bf83a933f0295e362e196`, Xcode 27A9275, iphoneos27.1, `.ipa` SHA-256
`3e38846a4761c6a389e8abfc829cc15070cd5e365d17b1e658cdbe111f59970b`. Validated, uploaded, processed VALID; in Release QA,
internal `IN_BETA_TESTING`, one tester, What to Test set; no external group exists. A Release simulator build of the
same commit on the pool's phone-primary (iOS 27.0, lock taken and released, app uninstalled after) passed an XCUITest
tour: More apps after Send Feedback, nine apps and not Newsworthy, a tap opening the Füd App Store page; a
`-firstLaunchSend` launch was counted once as `debug` and not again
(`/Volumes/ssd/projects/newsworthy/builds/qa-1.0.5-review-20261124/`). `asc.mjs listing` created 1.0.5 and read back all 24
languages; review details saved; screenshots kept; build 35 attached; GET readback PREPARE_FOR_SUBMISSION,
AFTER_APPROVAL, build 35. Not submitted yet: `privacy-label.mjs check` fails until App Store Connect's App Privacy adds
Usage Data > Product Interaction (Analytics, not linked, not tracking), which the parent run publishes. No cloud
build, sandbox or spend.

| Issue | Symptom and cause | Fix | Verified |
| --- | --- | --- | --- |
| `issue.privacy-copy-channel` | `public/privacy.html` said the first-open message tells whether the app "came from the App Store"; the Expo app sends only `debug` or `unknown` | #295: "whether it is a development copy" | Production served the new line after merge (`/healthz` `ae5de53`) |
| `issue.simctl-screenshot-path` | `simctl io screenshot` to the QA folder or the scratchpad failed with "Operation not permitted" in this session's sandbox | Wrote into the device's own `data/tmp` and moved the file; the tour's shots came from its `.xcresult` | Screenshots saved in the QA folder |

Not run: `npm run check:android-widget` (needs the cloud toolchain this Mac lacks; Android only).


## 2026-11-26: version 1.0.5, build 36 to App Review (daily review run app-review-daily-20261126T170553Z)

The run's parent published App Privacy (Usage Data > Product Interaction, Analytics, not linked, not tracking);
`privacy-label.mjs check` then passed against the public page. `submit --confirm` and `standards.mjs audit` still
refused on one gap: the bundled More apps list lacked Giraffe Stretch (Ouro, live 1.0). #298 regenerated
`apps/client/lib/moreAppsCatalog.ts` with `more-apps.mjs write --ts` from astrojams1/app-sites `6efcd0f` (ten apps);
`npm test` (498 tests), `npm run test:design` and `npm run check:app` passed locally and in CI; production served the
merge commit (Vercel success, site 200). Local Xcode archive from clean merge commit
`59702fb7123c2c6fe53f0b6fbdd111487c5a696e`, Xcode 27A9275, iphoneos27.1, `.ipa` SHA-256
`5adc313b682af3ff4ee9b240018f59b4d69bed20d3d31a930ab5bd907ee46465`; its `main.jsbundle` carries Giraffe Stretch, its
line and App Store id. Validated, uploaded, processed VALID; in Release QA, internal `IN_BETA_TESTING`, one tester,
What to Test "Adds Giraffe Stretch to the More apps list." plus the 1.0.5 notes; no external group exists. Listing and
all 24 languages unchanged since the draft and still matching; screenshots COMPLETE; no events in store data. Build 36
attached in place of 35 and read back VALID. `submit --confirm`: submission `039b8432-72fa-4ca0-adaa-7ac11b23037a`;
version and submission read `WAITING_FOR_REVIEW`, build 36, `AFTER_APPROVAL`. The row itself was not toured on a
simulator again: the change is one more entry in the generated list, and 2026-11-24's XCUITest tour covered the row.
No cloud build, sandbox or spend.

| Issue | Symptom and cause | Fix | Verified |
| --- | --- | --- | --- |
| `issue.standard.more-apps` | `standards.mjs audit` and `submit --confirm` refused: the list lacked Giraffe Stretch, which went live on the Ouro team after build 35 | #298 regenerated the list | Audit passes at `59702fb`; build 36's bundle carries it |

Not run: `npm run check:android-widget` (needs the cloud toolchain this Mac lacks; Android only).


## 2026-12-06: version 1.0.6, build 37 to App Review (daily review run app-review-daily-20261206T170518Z)

1.0.5 (build 36, from `59702fb`) is live. The sweep offered Newsworthy as a `listing` candidate: #305 changed the
en-US subtitle to "How big is the news right now?", which Apple takes only with a new version. `standards.mjs audit`
then refused on the More apps list, which lacked Pipsqueak (Ouro, live), so the version is not metadata-only. #306
regenerated `apps/client/lib/moreAppsCatalog.ts` with `more-apps.mjs write --ts` from astrojams1/app-sites `8ae266b`
(eleven apps: Pipsqueak added, four apps' lines refreshed), raised the version to 1.0.6, set What's New in en-US and all
24 languages to name the list change, led the Review Notes with 1.0.6's changes and the subtitle (3,995 of 4,000
characters) and moved `vendor/skills` to `c04fd63`. `npm test` (497 pass, 1 skipped), `npm run test:design` (114),
`npm run check:app` and CI passed; production served the merge commit (`/healthz` `4d11e87`). Local Xcode archive from
clean merge commit `4d11e87e577a4e5d78d2777a0e8055bc69493442`, Xcode 27A9275, iphoneos27.1, `.ipa` SHA-256
`300e90de86ae54cce07c6303bdb8b09107da85c33099d0f2f882e8b4425a798c`; its `main.jsbundle` carries Pipsqueak and its App
Store id. Validated, uploaded, processed VALID; in Release QA, internal `IN_BETA_TESTING`, one tester, What to Test set;
no external group exists. `asc.mjs listing` created 1.0.6 and read back all 24 languages; review details saved;
screenshots kept (COMPLETE; none shows More apps) and the preview kept (no scene shows More apps; every on-screen line
still in its source); App Privacy `check` passed against the public page; no events in store data. Build 37 attached;
`submit --confirm`: submission `2d53e871-e00e-4821-bda1-426bd8746990`; version and submission read
`WAITING_FOR_REVIEW`, build 37, `AFTER_APPROVAL`. The row was not toured on a simulator again: the change is entries in
the generated list, and 2026-11-24's XCUITest tour covered the row. No cloud build, sandbox or spend.

| Issue | Symptom and cause | Fix | Verified |
| --- | --- | --- | --- |
| `issue.standard.more-apps` | `standards.mjs audit` refused: the list lacked Pipsqueak, live on the Ouro team since build 36 | #306 regenerated the list | Audit passes at `4d11e87`; build 37's bundle carries it |
| (review notes length) | Adding 1.0.6's paragraph took the notes to 4,240 characters, over Apple's 4,000 | Tightened the 1.0.4/1.0.5 paragraphs and two setup lines in #306 | `review-details` saved and verified 3,995 characters |

Not run: `npm run check:android-widget` (needs the cloud toolchain this Mac lacks; Android only).


## 2026-12-19: version 1.0.7, build 38 to App Review (daily review run app-review-daily-20261219T093520Z)

1.0.6 (build 37, from `4d11e87`) is live. The sweep offered Newsworthy as a `listing` candidate: #313 put the score
first in both App Store galleries, which Apple takes only with a new version. It ships app-marketing's screenshots
`listingTests` entry prepared 2026-12-17. `standards.mjs audit` then refused on the More apps list, which lacked Moment
to Meaning (Ouro, live), so the version is not metadata-only. #314 regenerated the list from astrojams1/app-sites
`610cfaf` (twelve apps), raised the version to 1.0.7, named the list change in What's New in en-US and all 24 languages,
and led the Review Notes with it (3,982 of 4,000 characters). `npm test` (516 pass, 1 skipped), `npm run test:design`
(114), `npm run check:app` and CI passed; production served the merge commit (`/healthz` `7c6526d`). Local Xcode archive
from clean merge commit `7c6526d0816a52d9ed86f6f08b4355c808a14faa`, Xcode 27A9275, iphoneos27.1, `.ipa` SHA-256
`5564139be85efb7b490cb9da0da39cd9fddcfcc79ac9cb92fd67e9d486542d91`; its `main.jsbundle` carries Moment to Meaning and its App
Store id. Validated, uploaded, processed VALID; in Release QA, internal `IN_BETA_TESTING`, one tester, What to Test set.
`asc.mjs listing` created 1.0.7 and read back all 24 languages; screenshots COMPLETE and their order read back from Apple,
reading first; the preview stays (no scene shows More apps; every on-screen line is still in its source); App Privacy
`check` passed; no events. `submit --confirm`: submission `b76adffa-5a47-43e9-bbf9-4355d95b1a84`; version and submission
read `WAITING_FOR_REVIEW`, build 38, `AFTER_APPROVAL`. The row was not toured on a simulator again: only entries in the
generated list changed. No cloud build, sandbox or spend.

| Issue | Symptom and cause | Fix | Verified |
| --- | --- | --- | --- |
| `issue.standard.more-apps` | `standards.mjs audit` refused: the list lacked Moment to Meaning | #314 regenerated the list | Audit passes at `7c6526d`; build 38's bundle carries it |
| `issue.workspace-npm-ci` | 41 local test failures, packages not found: `npm ci` run again inside `apps/client` pruned the root packages | One `npm ci` at the repository root | Full suites pass |

Not run: `npm run check:android-widget` (needs the cloud toolchain this Mac lacks; Android only).
