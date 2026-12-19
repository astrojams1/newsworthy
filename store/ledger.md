# Newsworthy release ledger

Updated: 2026-12-19T10:43:25+00:00

Repository: https://github.com/astrojams1/newsworthy

Objective: Release iOS and Android publicly as a one-time US$1 paid download with local equivalents, preserving the web app.

Generated from `ledger.json` by the app-release skill's `ledger.mjs`; never edit this view. Its event history is append-only.

## Release gates

| Gate | State | Owner | Evidence basis | Updated | Result | Next action |
|---|---|---|---|---|---|---|
| scope | done | agent | observed | 2026-09-16 | Owner requests autonomous paid iOS/Android submission, public web preservation, all release work saved in repo. | — |
| web.deploy | done | agent | observed | 2026-09-23 | PR127 merged as3a2f0e0; both GitHub checks passed. Vercel production alias now serves deploymentdpl_2d1c1kXXV4ej2Vp1r2znLRVW4DAT with receipt/retry fixes and updated privacy text. Home, Settings, current API, health and privacy return200. | — |
| apple.membership | done | agent | observed | 2026-09-16 | Renewed individual developer membership is recognized by App Store Connect. | — |
| apple.address | waiting_provider | provider | observed | 2026-09-24 | September24 Business still displays the obsolete legal address. Apple requested address proof September18; a September20 developer email acknowledges requested documents and promises review, without naming the specific case/document. Do not duplicate uploads or claim correction. | Await address-review response and verify the corrected legal record in Business. |
| apple.agreement | done | user | observed | 2026-10-21 | 2026-10-21: Paid Apps Agreement effective: the paid app went on sale once the owner added the payout bank account. | — |
| apple.tax | done | user | observed | 2026-09-16 | Apple Business lists U.S. Form W-9 submitted September 16 with status Active. | — |
| apple.bank | done | user | observed | 2026-10-22 | 2026-10-22: superseded by apple.agreement and apple.release. The paid app is on sale, which needs an active Paid Apps Agreement with a payout account: Apple's public lookup for id 6812519450 reads formattedPrice $1.00, version 1.0.0, released 2026-10-21T10:58:45Z. Apple Business not re-read. | — |
| apple.dsa | done | user | observed | 2026-09-16 | Digital Services Act compliance Active; Apple says current regulatory requirements completed. | — |
| apple.privacy | done | agent | observed | 2026-11-26 | App Privacy published with Usage Data > Product Interaction (Analytics, not linked, not tracking) | None |
| apple.review-contact | done | agent | observed | 2026-09-16 | Updated Apple review notes for the Privacy and Support footer and explicit no-login behavior; existing contact fields preserved. | — |
| apple.listing | done | agent | observed | 2026-12-19 | 1.0.7 listing: score-first gallery (#313); What's New in en-US and 24 languages names Moment to Meaning in More apps; Review Notes 3,982 characters; all saved and read back | — |
| apple.build | done | agent | observed | 2026-12-19 | Build 38, version 1.0.7, archived locally from clean merge commit 7c6526d0816a52d9ed86f6f08b4355c808a14faa (PR #314), Xcode 27A9275, iphoneos27.1, .ipa SHA-256 5564139be85efb7b490cb9da0da39cd9fddcfcc79ac9cb92fd67e9d486542d91 | — |
| apple.native | done | agent | observed | 2026-09-16 | Replacement native UI checked on iPhone 16 Pro Max and iPad Pro 13-inch iOS 18.3: light/dark, no About, footer links, iPad share popover, iPhone small/medium widgets and small tap-to-open. | — |
| apple.upload | done | agent | observed | 2026-12-19 | Build 38 validated, uploaded and processed VALID | — |
| apple.availability | done | agent | observed | 2026-09-16 | Created availability for all 175 Apple territories; all enabled, no preorder, new territories enabled. Automatic release after approval retained. | — |
| apple.review | waiting_provider | provider | observed | 2026-12-19 | 1.0.6 (37) is live (READY_FOR_DISTRIBUTION). 1.0.7 build 38 submitted: submission b76adffa-5a47-43e9-bbf9-4355d95b1a84 and version 70791ff6-9493-4c9e-b01f-d8ae568fcd48 read WAITING_FOR_REVIEW, AFTER_APPROVAL | Read Apple's review outcome for 1.0.7 (asc.mjs status) |
| apple.release | done | provider | observed | 2026-10-21 | 2026-10-21: Newsworthy 1.0.0 (build 27) is on sale in all 175 territories after the owner completed the Paid Apps Agreement banking; public US App Store page live. | — |
| google.identity | done | user | observed | 2026-09-16 | Registration fee paid and Play Console reports identity successfully verified. | — |
| google.device | done | user | observed | 2026-10-15 | 2026-10-15: after the owner verified the new phone in the Play Console mobile app, the 'Verify that you have access to an Android mobile device' task no longer appears on the AstroJams home page (checked in the built-in browser). | — |
| google.phone | done | user | observed | 2026-10-15 | 2026-10-15: owner verified the contact phone; the AstroJams home page no longer shows any verification task or 'Finish setting up your developer account'. | — |
| google.app | done | agent | observed | 2026-10-15 | 2026-10-15, with the owner's approval: created Newsworthy in Play Console (app ID 4974473553901574528), package com.astrojams.newsworthy (reported available), default language English (US), App, Paid; accepted the Developer Program Policies, Play App Signing Terms of Service and US export laws declarations. App list reads back Newsworthy / com.astrojams.newsworthy / Draft. Choosing Paid turned on Play's automatic protection (installer check), left on. Android developer verification lists the package as not registered. | — |
| google.build | done | agent | observed | 2026-10-19 | Built locally with apps/client/script/android-release.mjs (no EAS). 14 by hand, 15 and 16 through the Play API on internal testing (2026-10-15); 17 (2796737, Settings > Publisher) on 2026-10-19 to internal and promoted to Closed testing - Alpha, held from review. next-version-code returns 18. | — |
| google.native | in_progress | agent | observed | 2026-10-16 | Owner installed 14 from Play internal testing on their Android phone (2026-10-15) and reported two defects: the onboarding widget slide showed the iOS widget, and the widget sentence's first line looked indented. Both fixed in #216 and shipped in 15 (internal testing, opt-in https://play.google.com/apps/internaltest/4700283919647153170, tester list 'Owner'). 15 not yet checked on the phone. | On the owner's phone, update to 15 and check the onboarding widget slide against a real 2x2 widget and the medium widget's age prefix; then launch, reading, timeline, Settings, notifications (threshold, delivery, tap), both widgets in light and dark, large text and back navigation. |
| google.listing | done | agent | observed | 2026-10-16 | Default store listing, category and contact details complete (setup task ticked); sent to Google for review with the first closed-testing release on 2026-10-16. | — |
| google.disclosures | done | agent | inferred | 2026-10-15 | Owner-approved App content declarations entered in Play Console on 2026-10-15 and read back: 11 actioned declarations. IARC ratings: ESRB E10+, PEGI 3, USK 6+, ClassInd All ages, IARC 3+. Data safety preview: nothing shared; Diagnostics, Other actions, Device or other IDs collected; encrypted in transit; Data deletion answered Yes with https://newsworthy-indol.vercel.app/privacy#delete-your-data (PR #218), saved with the owner's approval and read back after a reload. Differences from the proposal are recorded in store/google-play-app-content.md. | Send the saved App content changes for review with the first closed-testing release. |
| google.closed-test | in_progress | user | observed | 2026-10-21 | 2026-10-21: Google approved the closed-testing release; Alpha Active with version 17 in 173 countries / regions, testers via newsworthy-testers@googlegroups.com. Tester count not read. | Recruit at least 12 testers (PR 221) and keep them opted in for 14 continuous days. |
| google.production-access | todo | agent | inferred | 2026-09-16 | No production-access application submitted. | Complete required closed test, collect actual feedback and apply; approval is separate from elapsed time. |
| google.review | waiting_provider | user | observed | 2026-10-19 | 2026-10-19: version 16 was rejected under the News and Magazines policy (see google.news-policy). Version 17 with Settings > Publisher was sent for review with the same 14 changes; Publishing overview reads 'Changes in review'. | Check Publishing overview and Policy status until Google decides; act on any finding. |
| google.release | todo | agent | observed | 2026-09-16 | No public Android store release. | Release only after review/access approval and verify the public paid listing. |
| apple.content-rights | done | agent | observed | 2026-09-16 | Saved DOES_NOT_USE_THIRD_PARTY_CONTENT: app presents its generated rating/sentence and original vector artwork, not third-party article/media feeds. | — |
| google.artwork | done | agent | observed | 2026-10-16 | 2026-10-15: September APK9 gallery (mint palette, pre-timeline reading) retired. Five 1080x1920 screenshots (timeline, widget 2x2 light/dark + 4x3, reading light, reading dark, Settings), a 1024x500 feature graphic and the 512 px Stone icon rendered by store/scripts/render-google-play.mjs from 11 hash-checked captures of Play internal versionCode 15 (254686f, universal APK sha256 25c6cb8e...) on an API 35 Pixel 7 emulator. Emulator only; live readings of 15 October; no AI mention in any frame or caption. | — |
| apple.gallery-order | done | agent | observed | 2026-12-19 | 1.0.7: both families lead with the reading, then the timeline; exact order read back from Apple, every image COMPLETE | — |
| apple.widget-gallery-revision | done | agent | observed | 2026-09-16 | Replaced clashing wallpaper and unrelated icons with actual small/medium widget viewports on a plain neutral artboard; remote gallery read back COMPLETE. | — |
| google.widget-fix | done | agent | observed | 2026-09-16 | APK9 compact 2x2 verified after owner resized and approved; existing expanded theme and APK8 periodic-refresh evidence retained | — |
| apple.review-access | done | agent | observed | 2026-09-17 | Mac UI access recovered; Android native checks can proceed, and signed-in Chrome review message was already read. | — |
| apple.review-notes | done | agent | observed | 2026-10-01 | Six-part Notes describe build26 purpose/setup/services/regions/rights and reference existing physical build21 recording with scope limitations. Existing private phone preserved; no secret/private contact values stored in repo. | — |
| apple.physical-recording | done | agent | observed | 2026-09-17 | Supplied physical build7 recording inspected, prepared and sent with the six-part App Review reply. Posted message and video Download control verified. | — |
| apple.testflight | done | agent | observed | 2026-12-19 | Build 38 in Release QA (internal IN_BETA_TESTING, 1 tester), What to Test set; no external group | — |
| google.large-text-build | done | agent | observed | 2026-09-17 | Corrective APK10 passed maximum-font and appearance-resume checks; original font scale restored. PR94 merged and productionAAB11 built and verified from its source. | — |
| google.offline | done | agent | observed | 2026-09-17 | Installed APK9 passed offline foreground reopen and online recovery at maximum fontScale2.0. Original timestamp retained; retry and saved labels appear offline and clear on recovery. | — |
| apple.header-background | done | agent | observed | 2026-09-17 | Owner physical build7 recording confirms plain title and Share icon in light appearance, resolving the reported unwanted glass backgrounds. | — |
| apple.widget-testflight | done | agent | observed | 2026-09-17 | iOS1.0.0(10) is VALID and IN_BETA_TESTING in existing Release QA group. PR100 merged; App Store version1.0.0 still selects build7 and original review remains WAITING_FOR_REVIEW. | — |
| apple.widget-refresh | done | agent | observed | 2026-09-18 | Centering and app-to-widget refresh fixes merged in PR103 and released to TestFlight1.0.0 build13. Original App Review build7 remains WAITING_FOR_REVIEW. Native simulator layout checks and signed IPA verification recorded; physical-device widget synchronization and Android launcher checks remain untested. | — |
| apple.widget-refresh-signing | done | agent | observed | 2026-09-18 | App Group registered and assigned to both targets; EAS regenerated both active provisioning profiles using the existing ASC API key. | — |
| apple.widget-refresh-build | done | agent | observed | 2026-09-18 | Production iOS1.0.0 build13 finished successfully. Signed IPA verified for app and widget identifiers, build number, matching App Group entitlements and embedded profiles. Native bridge and WidgetKit linkage present in app binary. | — |
| apple.widget-refresh-upload | done | agent | observed | 2026-09-18 | EAS cloud submission of build13 finished successfully with no error. Apple upload complete; TestFlight processing/availability remains a separate gate. | — |
| apple.widget-refresh-testflight | done | agent | observed | 2026-09-18 | Apple build13 processed VALID and internal state IN_BETA_TESTING. Beta notes saved; existing Release QA group assignment returned204. Physical widget checks remain pending user testing. | — |
| apple.quiet-reading-build | done | agent | observed | 2026-09-20 | iOS1.0.0 build14 finished. Downloaded IPA verified for both bundle IDs/build14, matching App Group entitlements and profiles. Compiled main app lacks old loading/saved copy; widget lacks old waiting/connection and saved accessibility copy. | — |
| apple.quiet-reading-upload | done | agent | observed | 2026-09-20 | EAS submission749e28ca-b0f6-47dc-8597-bbf7fb0a781c finished successfully. Apple processed iOS build14 VALID. | — |
| apple.quiet-reading-testflight | done | agent | observed | 2026-09-20 | iOS1.0.0 build14 is IN_BETA_TESTING. Existing Release QA group assignment accepted; test notes saved and read back. Build7 remains WAITING_FOR_REVIEW. Device installation and actual updated native UI still require verification. | — |
| apple.review-state | done | agent | observed | 2026-10-01 | Fresh API readback confirms selected VALID build 26, version WAITING_FOR_REVIEW and review submission WAITING_FOR_REVIEW. | — |
| apple.testflight-15 | done | agent | observed | 2026-09-22 | iOS1.0.0 build15 processed VALID and is IN_BETA_TESTING. Existing Release QA group contains it and beta notes are saved and verified. Physical-device installation and new native visual states remain unverified. | — |
| apple.testflight-15-build | done | agent | observed | 2026-09-22 | EAS finished signed iOS1.0.0 build15 at2026-09-22T11:57:52Z from merged main65cafc3. | — |
| apple.testflight-15-upload | done | agent | observed | 2026-09-22 | EAS submission12c4aa47 completed FINISHED with no error. Parallel Apple preflight validation found build15 already uploaded and returned redundant-binary409; no direct upload or second submission was attempted. | — |
| apple.testflight-16 | not_applicable | agent | observed | 2026-10-25 | Superseded attempt requirement: build16 itself failed because its profile lacked Push Notifications and aps-environment. Observed apple.push-signing repair and replacement build18 with the same application source supersede this failed attempt; its original failure event and EAS ID remain in history. | — |
| apple.testflight-17 | not_applicable | agent | observed | 2026-10-25 | Superseded retry requirement: build17 was canceled after reusing the deficient profile; it did not succeed or upload. The verified signing repair and successful replacement18 supersede the canceled retry while preserving the cancellation event and EAS ID. | — |
| apple.push-signing | done | agent | observed | 2026-09-22 | Direct Apple API enabled PUSH_NOTIFICATIONS after EAS reported a non-persisted capability change. Replacement profile G6W87MV6Y4 includes production aps-environment and the existing widgets App Group; exact profile bytes assigned and read back from EAS. Existing distribution certificate reused. | — |
| apple.testflight-18 | done | agent | observed | 2026-09-22 | iOS 1.0.0 build 18 is VALID and IN_BETA_TESTING in existing Release QA with one tester. Beta notes saved and verified. APNs delivery key remains absent and physical-device verification is pending. | — |
| apple.testflight-18-build | done | agent | observed | 2026-09-22 | EAS finished iOS 1.0.0 build 18 successfully after the signing repair. | — |
| apple.testflight-18-upload | done | agent | observed | 2026-09-22 | Apple direct upload succeeded for verified iOS 1.0.0 build 18. | — |
| apple.testflight-18-provenance | done | agent | observed | 2026-09-22 | Application source remains main 8bfea2d. Archive dirty-tree inventory also included an EAS-generated empty root app.json in addition to release records; nested apps/client app config was unchanged. The empty root scaffolding was removed after inspection. | — |
| apple.testflight-settings | done | agent | observed | 2026-09-22 | iOS1.0.0(19) is VALID and IN_BETA_TESTING in Release QA with Settings fixes. Beta notes were saved and read back. Signed IPA and bundled feedback marker verified; App Review remains selected build7 and REJECTED. | — |
| apple.notifications | done | agent | observed | 2026-09-24 | Production-only Newsworthy topic APNs key configured in Expo with owner confirmation. Test ticket and APNs receipt both OK. Physical build21 installation, launch, Settings and registration removal/restoration verified; visual notification presentation/tap unobserved because Mac notification mirroring is disabled. Original enabled threshold5 setting restored. | — |
| google.notifications | done | agent | observed | 2026-09-24 | Dedicated FCM sender configured in EAS. APK12 on API35 emulator passed permission/default8, server registration, Expo/FCM receipts, visible notification and cold-start tap to reading. Notifications turned off and test registration removed. Physical Android verification remains separate. | Repeat delivery and normal use on a physical Android device before Play testing; Google account device verification still requires the owner. |
| apple.gallery-current | done | agent | observed | 2026-10-01 | Eight native gallery images now current to production application source51826ed; actual simulator bundles1.0.0(1). Six app captures iOS26.5, Notifications/widgets iOS18.3.1. Physical QA separate. | — |
| apple.physical-recording-current | done | agent | observed | 2026-09-24 | Updated physical iPhone recording inspected; continuous launch, reading, widgets, notification threshold change and appearance flow prepared and posted with six-part reply. OS and build number are not shown in footage; no fresh verification of those is claimed. | — |
| apple.settings-transition | in_progress | agent | observed | 2026-09-24 | Owner review of PR134 at 9790b65 found Close needed two clicks after a redirected web deep link (/settings/threshold). Fixed with router.dismissTo('/'); a Chromium test against the real server covers gear/close, page/back/close and direct links to /settings, /settings/notifications and /settings/threshold, and fails on the old handler. Owner verified on iPhone 16 Pro Max iOS 18.3 in Expo Go at 9790b65: sheet close/reopen, nested navigation, appearance switching and threshold selection while alerts are off. | Verify on an iOS 26 build (glass X, swipe-down dismissal, Close via dismissTo), Android, enlarged text and real alert delivery. Update App Review notes' "Notify me about high readings" wording for the next submission. |
| web.settings-back-arrow | waiting_user | user | observed | 2026-09-24 | Owner report: on the web, choosing a theme on Settings > Appearance did not recolour the header back arrow. Cause: react-native-web tints the navigator's arrow with an SVG filter under one fixed id (#tint-0), which a browser can keep painting in its first colour. Fix: on the web the Settings stack draws the app's BackIcon in the theme accent, colour carried in the image. Native headers unchanged. | Owner: in the browser where it was seen, open Settings > Appearance, switch Light/Dark and confirm the back arrow follows. |
| web.settings-trailing-marks | waiting_user | user | observed | 2026-09-25 | Owner report: on the web, the Settings link arrow (Privacy, Support) looked too small and too high. Measured in Chromium: 8.7pt of ink beside 11.7pt capitals, ending above the baseline. Fix: every trailing mark (chevron, link arrow, check) sits in one 22pt slot, chevron drawn at 20 and arrow at 22, so each draws about 11pt of ink resting on the baseline. Icons consolidated into one glyph registry; sizes recorded in design/surfaces.json. iOS SF Symbol and Android rendering not measured on a device. | Owner: open Settings on the web after deploy and confirm the arrows sit level with the labels; check iOS and Android in the next native build. |
| web.home-load | waiting_verification | user | observed | 2026-09-28 | Owner reversed the scroll request 2026-09-28: the staggered fade (number, sentence, Checked time) is on initial load only. Scrolling to the timeline fades the reading as one block, as before. Observed in headless Chromium; iOS Safari and native still unverified. | Owner checks production in iOS Safari after merge; check native load in the next TestFlight build and APK |
| web.landscape-layout | waiting_verification | agent | observed | 2026-09-28 | Owner follow-ups 2026-09-28 after production 93e2c3f (#180): the sentence and the timeline share one column, scaled with text size: 320pt upright, 360pt in landscape, 414pt on larger screens (22pt sentence, three lines rather than four). The timeline grid is removed on every screen, and CSS text-wrap is dropped: in Chrome on iPhone, WebKit's pretty read as balance. Timeline code is back to its pre-#179 form. The landscape score stays 22% of height: measured in headless Chromium at 743x340 with a 21pt bottom inset, today's sentence takes three lines, the chevron is on screen, and the reading is 346pt tall, 6pt over the viewport (353pt at 24%). Verified in headless Chromium only. | Owner: check iPhone landscape and portrait and desktop after merge. Native apps untested in landscape. |
| apple.resubmit-26 | done | agent | observed | 2026-10-01 | Production 1.0.0 (26) resubmitted; Apple independently confirms version and review submission WAITING_FOR_REVIEW at 11:37:37 UTC. Eight gallery images COMPLETE, ordered and checksum-verified. | Await Apple review; save final evidence in PR #192. |
| apple.metadata-26 | done | agent | observed | 2026-10-01 | Build26 listing copy saved and read back through App Store Connect: updated description, promotional text, keywords and URLs; public fields do not mention AI. Six-part Review Notes now describe current timeline, High-score alerts/Threshold and independent widget settings, while labeling the September24 recording as historical build21. Existing private phone preserved in memory. App Preview sets are empty. | — |
| apple.local-capture-26 | done | agent | observed | 2026-10-01 | Mac unlock resolved. Capture completed using the Expo simulator artifact on installed iOS18.3.1; local Xcode26 runtime compilation/download was bypassed. This does not claim that optional Xcode26 runtime setup completed. | — |
| apple.source-155 | done | agent | observed | 2026-10-01 | PR #155 merged as 778a7f9 after both GitHub check jobs passed for 499f3f0. Production API health/current/timeline returned HTTP 200 after merge; public timeline returned seven developments. | Capture current native Apple gallery and complete build-26 resubmission. |
| apple.build-selection-26 | done | agent | observed | 2026-10-01 | Selected Apple build 26 and verified VALID, IN_BETA_TESTING and PREPARE_FOR_SUBMISSION. Previous review submission remains UNRESOLVED_ISSUES; no resubmission was sent. | Finish current screenshot capture/upload and then resolve the review item and submit; verify review state. |
| apple.cloud-capture-26 | done | agent | observed | 2026-10-01 | Expo sandbox supplied seven app captures, then stopped at 10:50:03 UTC after 35m13s. Widget placeholder excluded; EAS artifact fallback supplied actual local widgets and Notifications root. Tool cap500/500; no second sandbox. | — |
| apple.simulator-artifact-26 | done | agent | observed | 2026-10-01 | EAS simulator-release78c0ccc8 finished; artifact downloaded/hash-verified. Actual1.0.0(1), app source matches51826ed. Original empty-entitlement extension rendered actual widgets/settings on iOS18.3.1; signing alone is not an established sandbox failure cause. | — |
| apple.gallery-artwork-26 | done | agent | observed | 2026-10-01 | Eight final Apple images rendered and visually inspected. Timeline first both families; real Small Light/Medium Dark surfaces at one scale on neutral canvas; root Notifications page replaces threshold selector. Symmetric native corner masks preserve full text. | — |
| apple.gallery-upload-26 | done | agent | observed | 2026-10-01 | Five iPhone and three iPad images read back COMPLETE with exact MD5 and intended order; all previous draft/historical images retired before build26 resubmission. | — |
| apple.gallery-timeline-26 | done | agent | observed | 2026-10-01 | Actual finite-week timeline is first in both Apple screenshot sets. Current iPhone and iPad timeline images are COMPLETE; exact uploaded checksums and ordering were independently read back. | — |
| apple.gallery-capture-26 | done | agent | observed | 2026-10-01 | Native originals/hashes retained for timeline/readings on iPhone/iPad iOS26.5 and Notifications plus Small Light/Medium Dark widgets on iOS18.3.1. Actual bundles1.0.0(1), app source51826ed. Name-hiding not reverified; physical build26 separate. | — |
| apple.gallery-notifications-26 | done | agent | observed | 2026-10-01 | Owner-requested actual Notifications root page replaces the threshold-selector image. Final provider image COMPLETE and exact checksum verified. | — |
| apple.uiscene-ios27 | waiting_verification | agent | observed | 2026-10-20 | UIScene build reached TestFlight as build 28 (IN_BETA_TESTING, 2026-10-14). Simulator checks from 14 October stand: launch on iOS 27.0 and 18.4, cold-start deep link, Dark override. Physical-device, widget-on-iOS-27, notification and share-sheet checks not yet made. | Owner to install TestFlight build 28 on an iPhone: launch, widgets, notifications (permission, registration, tap), share sheet, deep link. |
| apple.local-release | done | agent | observed | 2026-10-20 | First local iOS release: build 28 from clean 8c8fafb (#208), Xcode 27 27A266a, Apple-managed signing, uploaded with altool on 2026-10-14 (Apple build 2d2662e5-7386-4903-9164-d823ce46fb70), processed VALID and added to Release QA: IN_BETA_TESTING. The testers step needed two fixes (betaGroups lookup, #211; dropped-connection retry, now in the shared app-release skill). Recorded 2026-10-20 from #210. No EAS credits used. | — |
| google.play-api | done | agent | observed | 2026-10-16 | First API upload: versionCode 15 via release --version-code 15 --track internal on 2026-10-15. Play Console reads back the internal track Active, release 1.0.0 available to internal testers, released 10:45 AM; next-version-code now returns 16. The run's log ended before the script's 'committed' line (session ended), so the commit was confirmed from Play instead. | — |
| google.pricing | done | agent | observed | 2026-10-16 | 2026-10-16: owner created the Google payments profile (Create a merchant account ticked). Price set from USD 1.00 for all 177 countries / regions; Play's charm pricing gives USD 0.99 in the US, EUR 1.09 in Germany, GBP 0.89, JPY 170, INR 110; read back after reload with no region unpriced. Apple's US price is USD 1.00. | Owner may ask for an exact USD 1.00 US price; otherwise none. |
| google.news-policy | done | agent | observed | 2026-10-21 | 2026-10-21: Play Policy status reads 'No issues found'; closed testing Alpha Active with release 1.0.0 (version 17) in 173 countries / regions. | — |
| apple.privacy-label | done | agent | observed | 2026-12-19 | Manifests, store data and the published label agree (5 data types); no change needed | — |
| apple.build-1.0.5 | done | agent | observed | 2026-11-26 | Build 36 (1.0.5) archived from 59702fb7, validated, uploaded, VALID, in Release QA | None |

## Run issues

| Gate | State | Owner | Evidence basis | Updated | Result | Next action |
|---|---|---|---|---|---|---|
| issue.legacy-push-signing | done | agent | observed | 2026-10-25 | Verified recovery from stored observed evidence: Apple capability/profile repair was read back byte-for-byte, replacement18 from the same application source finished, uploaded and processed VALID. Only obsolete16/17 requirements were explicitly superseded; their failed/canceled attempt history is intact. Current external release, privacy and device gates are unchanged. | — |
| issue.completed-worktree-cleanup | done | agent | observed | 2026-10-25 | Verified cleanup: after clean-tree, merged-branch, ignored-generated-files and no-active-cwd checks, supported forced removal completed. Git worktree inventory no longer lists that task tree; branch ad86371605f2ced2a218bdbcb0eff5637277dd61 and external validation evidence are preserved. Canonical checkout and other worktrees are unchanged. | — |
| issue.consumer-command-cwd | done | agent | observed | 2026-10-26 | Canonical empty submodule state and original clean source restored; corrected isolated initialization and app-root metadata read verified. | — |
| issue.copy-review-table | done | agent | observed | 2026-10-26 | Separating blank line removed before committed head; independent current-head readback confirms the new row is contiguous with its Markdown table. | — |
| issue.review-notes-length | done | agent | observed | 2026-11-14 | 1.0.3 Review Notes were 4,216 characters; App Store Connect refused review-details with 409 TOO_LONG (limit 4,000) before any write. Cut to 3,893 with no claim changed, and npm test now runs store/scripts/validate.mjs (#276). review-details then saved and read back. | — |
| issue.localized-whatsnew-1.0.4 | done | agent | observed | 2026-11-19 | The 24 listing languages' What's New drafts (2026-11-18) said the app had not changed, false for 1.0.4. #287 rewrote each to name the rating prompt and the new language page; listing saved and read back all 24 | — |
| issue.privacy-copy-channel | done | agent | observed | 2026-11-24 | The privacy page said the first-open message tells whether the app came from the App Store; the Expo app sends only debug or unknown. Fixed in #295 and served in production (healthz ae5de53). | — |
| issue.simctl-screenshot-path | done | agent | observed | 2026-11-24 | simctl io screenshot into the QA folder or scratchpad failed (Operation not permitted) under the session sandbox; writing into the device's data/tmp and moving the file worked, and the XCUITest tour's shots came from its xcresult. | — |
| issue.standard.more-apps | done | agent | observed | 2026-12-19 | 1.0.7: standards audit found the bundled More apps list missing Moment to Meaning (Ouro, live). #314 regenerated moreAppsCatalog.ts from app-sites 610cfaf (12 apps); audit passes at 7c6526d and build 38's main.jsbundle carries Moment to Meaning (App Store id 6823809894). | — |
| issue.workspace-npm-ci | done | agent | observed | 2026-12-19 | First local npm test and test:design failed (41 failures, packages not found): a second npm ci inside the apps/client workspace had pruned the root packages. A root npm ci alone restored them; 516 tests pass, 1 skipped, and 114 design tests pass. Run npm ci only from the repository root. | — |

## Product verification gates

| Gate | State | Owner | Evidence basis | Updated | Result | Next action |
|---|---|---|---|---|---|---|
| host.ui | done | agent | observed | 2026-09-16 | Native UI access restored after the Mac was unlocked. | — |
| design.reading-screen | in_progress | agent | observed | 2026-09-16 | Removed About route; refined score hierarchy, baseline alignment, sentence spacing, and compact Privacy / Support footer after owner feedback. | Verify the revised screen in replacement native builds, capture native listing images, and feature widgets in the gallery. |
| native.ui-access | done | agent | observed | 2026-09-16 | Mac is now unlocked; native Android Emulator and iOS Simulator accessibility/screenshot controls are available. | — |
| design.widget-gallery | done | agent | observed | 2026-09-16 | Both platform galleries feature actual widget size choices on neutral backgrounds | — |
| native.ios-widget-sizes | done | agent | observed | 2026-09-16 | Replacement small and medium iOS widgets verified on iPhone 16 Pro Max iOS 18.3; clean neutral artwork rendered from actual widget viewports. | — |
| native.ios-replacement-ui | done | agent | observed | 2026-09-16 | Replacement iPhone/iPad light and dark screens captured, About absent, iPhone Privacy/Support links load correct pages, iPad share popover opens. | — |
| design.regression | done | agent | observed | 2026-09-16 | CI passed the named cross-surface design gate and all 189 repository tests on f613a87; known regressions fail the gate | For future UI changes, extend regression cases and perform the separate native capture matrix; these tests do not execute native layout engines. |
| native.replacement-builds | done | agent | observed | 2026-09-17 | Both replacement builds completed. iOS7 uploaded, VALID and available in Release QA; production Android11 AAB downloaded and verified. | Owner confirms iOS7 header on physical device and supplies latest-OS review recording. Google owner device verification still blocks app creation and AAB upload. |
| design.denominator | in_progress | agent | observed | 2026-09-17 | Approved denominator is U+2215 DIVISION SLASH followed by a regular U+0020 space and 10, across Expo web/iOS/Android and both native widgets. Source updated for the next native release; the current iOS build 7 review remains untouched by explicit owner instruction. | Deploy the web change after PR checks. Include this source in the next iOS/Android builds, then verify actual compact/expanded widgets in light/dark, score 10, enlarged text, resizing and theme changes. Do not cancel or replace the current iOS submission. |
| design.widget-alignment-prototype | done | agent | observed | 2026-09-17 | Fixed-size iOS browser prototype now uses identical numeral metrics in small and medium widgets. App title toggle reclaims22pt in both (92→114pt body height) while preserving selected three-line size. Denominator remains baseline-aligned beside score. Native layouts unchanged. | Review the matching numerals and title toggle. Native implementation and full native verification remain separate if adopted. |
| design.widget-layout-feature | done | agent | observed | 2026-09-17 | Actual native widget feature merged in PR100, retaining latest share-icon fix. 207 tests and35 design checks passed; iOS and Android native test-host captures recorded with untested real-widget-host states explicit. | — |
| design.quiet-reading-status | done | agent | observed | 2026-09-20 | Removed remaining unsolicited widget saved/waiting copy. Approved-copy regression gate45 and full suite226 pass in clean CI, as do TypeScript, native exports and prebuild. Production WidgetKit source compiles; actual updated native visuals remain unverified. | — |
| story-age.native | todo | agent | observed | 2026-10-15 | Owner, Play internal build 14 on Android (2026-10-15): the medium widget's sentence first line looked indented. Cause: ageLayer built the muted layer with new SpannableString(sentence), copying the ink layer's transparent age, so '5h ago:' showed in neither layer. Fixed to build from sentence.toString(); widget Java compiles (npm run check:android-widget). Not yet seen on a device. The owner's earlier request (Checked for two seconds, crossfade to the story) is still unverified natively. | On iOS and Android: Checked at launch and on foregrounding, crossfading to the story after two seconds; a tap brings Checked back for two seconds. |
| ui.settings-feedback | waiting_user | user | observed | 2026-09-22 | Settings fixes are available in TestFlight1.0.0(19). Automated and native iOS18.3.1 Expo Go checks passed. iOS26 Liquid Glass and physical-device notification setting saves remain unverified; APNs delivery key remains absent. | Update to TestFlight1.0.0(19) and check Settings entry/exit, appearance changes and switch/threshold save feedback on iOS26; record observed results. |
| widget.appearance-choice | in_progress | agent | observed | 2026-10-01 | Build 25 (EAS ac89a682, commit bf78444) failed to compile: a String parameter with a declared default and an options provider is iOS 26-only, and the widget runs from iOS 17. The declared-default fix is withdrawn; the parameter is build 24's again, so an unset Appearance row can still read "Appearance" in Edit Widget while the widget follows the device. A test now rejects the iOS 26-only initializer. | Owner checks Light, Dark and Follow device on both sizes with the next TestFlight build; a fresh widget's Appearance row is worth noting too. |
| widget.same-day-timestamp | waiting_verification | agent | observed | 2026-09-26 | Widget timestamps drop the date for a reading saved today: iOS shows the time alone when the reading shares the timeline entry's day and adds a midnight entry so the date returns; Android uses DateFormat.getTimeInstance(SHORT) for today's reading and the date and time otherwise. Android widget Java compiled and resources linked (npm run check:android-widget). Swift not compiled (no toolchain); nothing seen on a device. Android redraws every 30 minutes, so after midnight the date can be missing for up to that interval. | On a device: iOS small and medium widgets and both Android widgets show time only for today's reading and date plus time for an earlier one, including across midnight. |
| ui.onboarding | waiting_verification | agent | observed | 2026-10-15 | Owner, Play internal build 14 on their Android phone (2026-10-15): the widget slide showed the iOS widget. Android now draws its own from rating_widget_compact.xml (12dp padding, 20dp corners, muted 10sp wordmark at 0.18em in an 18dp row, centred regular-weight numeral, 10sp Checked at in a 32dp bottom row); a test reads both platforms' widget sources. Not yet seen on a device. | In the next Android build, compare the widget slide with a real 2x2 Newsworthy widget on the owner's phone, light and dark; check iOS is unchanged. |
| copy.no-ai-listing | in_progress | agent | observed | 2026-10-01 | store/listing.json description no longer mentions AI ("Ratings can be wrong." replaces "AI assessments can be wrong."); promotional text and keywords updated for the timeline and widget settings. The live App Store listing still says "Newsworthy uses AI"; not pushed yet. Google Play listing not created. | Push the description, promotional text and keywords to App Store Connect with the resubmission, then read back that no public field mentions AI. |
| design.temperature-palette | waiting_verification | agent | observed | 2026-09-27 | Palette source is now OKLCH scale anchors plus brand.level in design/palette.json; generated tokens unchanged. design:generate warns on AA failures, the gradient pixel fixture is palette-independent, the share image cache key is a digest, npm run design:preview renders the result. Store native captures and gallery renderer still show the old mint palette. | Check reading screen, splash, icon and both widgets at scores 1, 5, 10 in light and dark on iOS and Android builds; refresh store captures before the next listing update. |
| store.preview-video | done | user | observed | 2026-11-07 | Owner removed preview approval on 2026-11-07. 1.0.1 ships real-footage iPhone and iPad previews instead of the drawn reel. | Owner reviews both cuts. Before uploading, remake them for the home screen changes from #171-#173. Decide whether to submit the iPhone cut as an app preview despite guideline 2.3.4, or pair its titles with a device screen recording; set the poster frame explicitly. Upload the 1080×1920 cut to YouTube, ads off and not age-restricted, once the Google app exists. |
| ui.header-icon-size | waiting_verification | user | observed | 2026-10-01 | TestFlight: iOS 1.0.0 build 26 (EAS 6df1f5b0, commit 51826ed) with native bar buttons for Share, Settings and the Settings X, and the iOS wordmark at its own width, built and uploaded on 2026-10-01 (submission 949246a0) and added to Release QA. Not yet seen on a device. | Owner installs build 26 and checks the header after closing Settings and after foregrounding, the X's circle, and the icons against a system app. |
| widget.unpadded-hour | waiting_verification | agent | observed | 2026-10-01 | Widget checked times now use an unpadded hour and two-digit minutes: Checked at 7:04. iOS retains its locale hour cycle and removes a leading zero only from a two-digit localized hour; Android uses H:mm/h:mm; the shared preview formatter agrees. Native compilation and visual checks were not performed in this Linux environment. The change requires a replacement native build; existing store build 26 and captures are unchanged. | Verify both widget sizes on iOS and Android in 12- and 24-hour modes: morning 7:04, midnight and afternoon. Include in the next native build. |
| ui.timeline-default | waiting_verification | agent | observed | 2026-10-12 | On by default since build 27 (EAS 6913b8c7, f9ffa29), submitted for review. Production web verified 2026-10-12: a fresh browser and one holding the old stored timeline:false both show the timeline. No native check of build 27. | Check a fresh install and an upgraded TestFlight install of build 27 on a device. |
| widget.sentence-fit | waiting_verification | agent | observed | 2026-10-24 | Owner's iPhone medium widget cut a 134-character sentence to 'since…' behind '1d ago:' with room for 'May.': the shared 140-character guard charged the age prefix to the body. The guard now keeps 135 for the body behind either prefix (JS, Swift, Java); unit tests and the Android compile pass. Not verified on a device. | In the next iOS and Android builds, check a 135-character body behind '23h ago:' on the medium widget at 338 and 364 points and on Android: shown whole, or stepped down, ellipsized only when it cannot fit. Then app name off, 321 x 148 and larger Dynamic Type. |
| ui.send-feedback | waiting_verification | agent | observed | 2026-11-07 | Send Feedback added to Settings on iOS and Android. Release simulator, iOS 27.0, iPhone 16 Pro Max and iPad Pro 13: UI test taps the row and sees the address with Copy. | Not exercised: the mail composer itself (simulator has no account) and Android. |
| story-updates.native | waiting_verification | agent | observed | 2026-11-14 | Release simulator build of 17d017b (app source identical to build 33's aea5a9b), iPhone 17 Pro Max iOS 27.0: XCUITest tour passed; the FAA Outage entry showed its update below the rated sentence behind a thin rule with an 'Update · 16h ago' caption, accessibility label 'Updated 16h ago: …'; reading and Settings (Send Feedback) present. Simulator evidence, not device. | Not exercised natively: Update: label on the reading and widgets (needs a live new development in a known story); Android needs its next build. |
| media.update-recheck | done | agent | observed | 2026-11-14 | 1.0.3 media recheck: screenshots (v26), the 1.0.1 iPhone and iPad previews, header and search creative kept. Build 33's timeline adds an optional update block below an entry and an optional Update: label; entries without an update and the reading render as in the captures, so nothing shown is gone or changed. Listing copy (description with story updates, What's New) saved and read back on 1.0.3; the preview and creative placements carried to 1.0.3 (assets place found none missing). | Optional: a timeline screenshot showing an update block, from the native capture in /Volumes/ssd/projects/newsworthy/builds/qa-1.0.3-review-20261114/shots, with the next gallery refresh. |
| rating.native | done | agent | observed | 2026-11-19 | Release simulator build of 4c81e64 (1.0.4) on iOS 27.0 iPhone clone, rating state seeded one share from due: completed share (Copy) showed the App Store's own 'Enjoying Newsworthy?' prompt once; a second share showed none; onboarding, reading and Settings > Send Feedback present. Simulator only; Apple decides whether the sheet appears in store builds | — |
| ui.more-apps | done | agent | observed | 2026-11-24 | Release simulator build of ae5de53 (1.0.5, 35) on iPhone 16 Pro iOS 27.0: Settings shows More apps after Send Feedback; the list shows Füd, Space Worms, Data Center, Hanzi Cards, Importron, LOB, Nametag, Plenty and Rhythm with icon, name and line, not Newsworthy; tapping Füd opened apps.apple.com/app/id6739075763 in Safari (no App Store app on the simulator). | Not exercised: iPad layout and a real App Store app on a device. |
| ui.first-launch | done | agent | observed | 2026-11-24 | Same build launched with -firstLaunchSend 1: /api/launch counted one event (newsworthy 1.0.5 ios debug, n=1, day 2026-11-23 Pacific); a second launch with the flag sent nothing more (still n=1). A simulator run reports debug. | — |
| listing.media-recheck | done | agent | observed | 2026-11-24 | 1.0.5 recheck against build 35: no screenshot shows the Settings overview (timeline, widgets, reading, Notifications, appearance), and render-video.mjs --stale finds every on-screen line of the preview still in its source; the changed inputs (app.config.js version and privacy manifest, a new Settings glyph) are not shown. Screenshots, previews, header and search creative kept. | — |

## Evidence and history

### 1. scope — done

2026-09-16T03:31:16+00:00 · observed · agent

Owner requests autonomous paid iOS/Android submission, public web preservation, all release work saved in repo.

- Owner instructions in release task; product rules in AGENTS.md and docs/product-messaging.md

### 2. web.deploy — done

2026-09-16T03:31:16+00:00 · observed · agent

Production commit f1ee64d deployed successfully; live release URLs checked.

- https://github.com/astrojams1/newsworthy/pull/85
- Vercel commit status success; npm run mobile:check -- --live passed

### 3. apple.membership — done

2026-09-16T03:31:16+00:00 · observed · agent

Renewed individual developer membership is recognized by App Store Connect.

- Live developer account and App Store Connect accepted signing/upload

### 4. apple.address — waiting_provider

2026-09-16T03:31:16+00:00 · observed · provider

Authorized membership and App Store Connect legal-address correction request submitted; Apple confirmed receipt. Business still showed obsolete address.

- Apple Developer Support page: Thanks for contacting us; request will be reviewed. No case number displayed.

Next: Read Apple response and Business legal-entity address; provide owner documents only if requested. Do not duplicate request or claim address changed.

### 5. apple.agreement — in_progress

2026-09-16T03:31:16+00:00 · observed · agent

Owner accepted Paid Apps Agreement; latest live status Pending User Info.

- Apple Business agreements table after acceptance

Next: Read status after W-9 processing and banking; require Active before paid release.

### 6. apple.tax — in_progress

2026-09-16T03:31:16+00:00 · user_reported · agent

Owner reports adding the W-9; final status not yet read back.

- Owner message: I added the W9.

Next: Read existing U.S. Form W-9 status before asking for further owner action. Add Tax Info edits the existing form; Add Tax Form is for other countries.

### 7. apple.bank — waiting_user

2026-09-16T03:31:16+00:00 · observed · user

Latest live Business page still requested Add Bank Account.

- Apple Business banking banner

Next: Owner enters payout details directly in Apple and completes any verification; agent then reads back status.

### 8. apple.dsa — done

2026-09-16T03:31:16+00:00 · observed · user

Digital Services Act compliance Active; Apple says current regulatory requirements completed.

- Live Apple Business compliance table. Selected trader classification not inspected.

### 9. apple.privacy — done

2026-09-16T03:31:16+00:00 · observed · user

Owner published diagnostics/performance collection for app functionality, linked to user, no tracking.

- App Privacy explicitly displayed Published by James Thompson
- store/disclosures.md

### 10. apple.review-contact — done

2026-09-16T03:31:16+00:00 · observed · agent

Review contact including phone, no-login requirement and notes saved and all supplied fields read back.

- App Store Connect API success; store/scripts/apple.mjs review-notes. Private contact fields excluded.

### 11. apple.listing — done

2026-09-16T03:31:16+00:00 · observed · agent

English copy, category, US$1 pricing and five native iPhone/iPad screenshots saved; screenshots COMPLETE.

- store/listing.json
- store/assets/manifest.json
- https://appstoreconnect.apple.com/apps/6812519450/distribution

### 12. apple.build — done

2026-09-16T03:31:16+00:00 · observed · agent

Signed production IPA build 5 completed and validated; simulator capture build recorded separately.

- EAS production 34e8a094-c122-4770-9bf6-611f70f671ab
- EAS simulator 1a4edab8-6c4c-4133-ab32-62c45fd0a7f9
- Archive and signing checks; Apple altool validation succeeded

### 13. apple.native — in_progress

2026-09-16T03:31:16+00:00 · observed · agent

Actual iPhone/iPad simulator reading, light/dark UI, sharing and iPhone medium widget checked. Physical-device release checklist remains.

- store/source/iphone-6.9/
- store/source/ipad-13/
- docs/mobile-release.md

Next: Finish applicable physical-device, offline/recovery, accessibility and widget checks; do not treat web or Expo Go as signed-device proof.

### 14. apple.upload — done

2026-09-16T03:31:16+00:00 · observed · agent

Direct altool upload processed VALID and APP_STORE_ELIGIBLE; Apple build 5 selected for version 1.0.0.

- Apple build 805f70f3-09a4-4111-afd2-bf04bb99e30d
- Queued EAS submission 4a6398aa-658c-49c0-a909-c09209dd5021 canceled before direct upload

### 15. apple.availability — todo

2026-09-16T03:31:16+00:00 · inferred · agent

Final territory/release settings still require inspection.

- Prior submission checklist

Next: Inspect desired territories and release behavior against current DSA and owner scope; configure and read back.

### 16. apple.review — todo

2026-09-16T03:31:16+00:00 · observed · agent

Version remains Prepare for Submission; no App Review submitted.

- Last App Store Connect version readback

Next: Finish commercial/account, availability and release checks, then submit under original owner authorization.

### 17. apple.release — todo

2026-09-16T03:31:16+00:00 · observed · agent

App is not publicly released.

- No App Review submission yet

Next: Track review only within active user-requested work; resolve feedback and release according to approved behavior. Do not schedule monitoring unless requested.

### 18. google.identity — done

2026-09-16T03:31:16+00:00 · observed · user

Registration fee paid and Play Console reports identity successfully verified.

- Live Play Console identity-success notice

### 19. google.device — waiting_user

2026-09-16T03:31:16+00:00 · observed · user

Play Console requires a real Android device; only the account owner can complete it.

- Live device-verification details; emulator/API cannot replace owner device check

Next: On a real Android phone, sign into Play Console as the owner and complete device verification.

### 20. google.phone — waiting_user

2026-09-16T03:31:16+00:00 · observed · user

Phone-verification link disabled while earlier verification task remains.

- Live account phone-verification page

Next: Complete owner real-device verification, then use Account details contact phone Verify and enter SMS/voice code directly in Google.

### 21. google.app — waiting_user

2026-09-16T03:31:16+00:00 · observed · user

Create app disabled; no Google app record, saved price, listing or release exists.

- Live Play Console account restrictions

Next: Owner completes verification; agent then creates the app as paid, sets US$1 local equivalents and configures release.

### 22. google.build — done

2026-09-16T03:31:16+00:00 · observed · agent

Corrected production AAB and preview APK version 6 finished, downloaded and passed archive checks; preview APK installed.

- EAS AAB 615799c2-7fb9-4342-b2f4-9a073d308884
- EAS APK f3dddec5-23f3-4a41-8fd6-e0d4f79ee366
- adb streamed install Success. Version 4 and canceled intermediate version 5 are superseded.

### 23. google.native — in_progress

2026-09-16T03:31:16+00:00 · observed · agent

Earlier APK exposed missing gradient/share icon from non-base64 SVG URLs. Fixed source and replacement build exist; final visual check pending.

- PR #85 Android base64 fix
- Old native log: ExpoImage IllegalArgumentException bad base-64

Next: Open installed corrected APK in native emulator, verify gradient/share, light/dark/offline/navigation and applicable widget behavior. Mac is unlocked again.

### 24. google.listing — in_progress

2026-09-16T03:31:16+00:00 · observed · agent

Shared English copy, icon and feature graphic ready. Android-specific screenshots still pending.

- store/assets/google-play/
- store/scripts/render.mjs

Next: Capture native Android light/dark/About images from version 6; render, visually inspect and validate Google images. Never substitute iOS captures.

### 25. google.disclosures — todo

2026-09-16T03:31:16+00:00 · inferred · agent

Google app-content/privacy/rating questionnaires not yet available without app record.

- store/disclosures.md contains implementation/hosting evidence

Next: After app creation, answer current questionnaires using code and actual service logging evidence.

### 26. google.closed-test — waiting_user

2026-09-16T03:31:16+00:00 · observed · user

New personal account testing path needs genuine testers and elapsed testing time.

- Google requirements checked September 16, 2026; store/user-actions.md

Next: Owner recruits at least 12 eligible real testers; agent configures closed track and opt-in flow once account setup permits. Verify 14 continuous days before access application.

### 27. google.production-access — todo

2026-09-16T03:31:16+00:00 · inferred · agent

No production-access application submitted.

- Account/app/testing gates unfinished

Next: Complete required closed test, collect actual feedback and apply; approval is separate from elapsed time.

### 28. google.review — todo

2026-09-16T03:31:16+00:00 · observed · agent

No Google release submitted for review.

- No app record exists at last live check

Next: Complete account, app, privacy/listing and testing gates; submit permitted release and record provider state.

### 29. google.release — todo

2026-09-16T03:31:16+00:00 · observed · agent

No public Android store release.

- No Google app record or production access yet

Next: Release only after review/access approval and verify the public paid listing.

### 30. apple.availability — done

2026-09-16T04:55:59+00:00 · observed · agent

Created availability for all 175 Apple territories; all enabled, no preorder, new territories enabled. Automatic release after approval retained.

- App Store Connect GET /v2/appAvailabilities/6812519450/territoryAvailabilities returned 175 enabled records; version releaseType AFTER_APPROVAL. CANNOT_SELL remains on all records; configuration does not prove sale eligibility.

### 31. apple.content-rights — done

2026-09-16T04:55:59+00:00 · observed · agent

Saved DOES_NOT_USE_THIRD_PARTY_CONTENT: app presents its generated rating/sentence and original vector artwork, not third-party article/media feeds.

- Source review of shared native UI and generated reading contract; GET /v1/apps/6812519450 readback confirmed declaration. Initial immediate readback lagged; later GET matched without repeating mutation.

### 32. apple.review — done

2026-09-16T04:55:59+00:00 · observed · agent

Version 1.0.0 build 5 submitted; both version and review submission report WAITING_FOR_REVIEW.

- App Store Connect review submission 54c8b17c-868f-47fe-bb27-c2af1e0b6d48, submittedDate 2026-09-16T04:53:38.974Z; independent GET of version and submission confirmed WAITING_FOR_REVIEW.

### 33. apple.release — waiting_provider

2026-09-16T04:55:59+00:00 · observed · provider

Apple review is pending; AFTER_APPROVAL release configured. No public availability verified. Commercial account requirements remain separately unverified.

- Submission 54c8b17c-868f-47fe-bb27-c2af1e0b6d48 WAITING_FOR_REVIEW; availability contentStatuses CANNOT_SELL and AVAILABLE_FOR_SALE_UNRELEASED_APP.

Next: Read review outcome and resolve feedback; check tax/banking/agreement and address response; verify paid public listing after approval. Do not resubmit the existing review.

### 34. apple.address — waiting_provider

2026-09-16T04:55:59+00:00 · observed · provider

Apple support email confirms receipt of the authorized address-correction request; no correction approval observed.

- Apple Developer Program Support acknowledgment received 2026-09-16 03:15 UTC. Case reference remains in private email, not this public ledger.

Next: Read support response and Business legal-entity address; do not duplicate request or reuse obsolete address.

### 35. host.ui — waiting_user

2026-09-16T04:55:59+00:00 · observed · user

Native UI tool reports Mac locked; automatic unlock failed. In-app browser works for Google but is signed out of Apple.

- CUA getState returned locked-host error; Apple Business redirected to login authResult=FAILED.

Next: Owner unlocks Mac; then agent resumes signed-in Apple Business readback and native Android verification/capture. API work does not require unlock.

### 36. google.device — waiting_user

2026-09-16T04:55:59+00:00 · observed · user

Google still requires access to a real Android mobile device; page explicitly says only the account owner can do this.

- Live Play Console device-verification page on September 16: owner signs into current Play Console mobile app with developer-owner account and chooses AstroJams.

Next: Owner opens Play Console on real Android device, signs into developer-owner account, selects AstroJams and completes device verification.

### 37. google.app — waiting_user

2026-09-16T04:55:59+00:00 · observed · user

Create app remains disabled; live account home lists Android-device and contact-phone verification as required.

- Live Play Console app-list on September 16 says Complete account verifications to create new apps.

Next: After owner device and phone verification, create paid app, configure US$1 and local equivalents, upload version 6 and prepare required closed test.

### 38. apple.tax — done

2026-09-16T05:26:39+00:00 · observed · user

Apple Business lists U.S. Form W-9 submitted September 16 with status Active.

- Live signed-in Chrome Business Tax Forms table on September 16: U.S. Form W-9, Sep 16 2026, Active.

### 39. host.ui — done

2026-09-16T05:26:39+00:00 · observed · user

Mac unlocked; native Android emulator and signed-in Chrome are accessible.

- CUA app inventory and native screenshot succeeded; Apple Business table read in Chrome.

### 40. apple.agreement — waiting_user

2026-09-16T05:39:49+00:00 · observed · user

W-9 now Active; Paid Apps Agreement still Pending User Info and Business requests a bank account.

- Live signed-in Apple Business page September 16: W-9 Active, no bank account, Paid Apps Agreement Pending User Info.

Next: Owner adds payout bank account in Apple Business and completes verification; agent reads agreement status afterward.

### 41. apple.bank — waiting_user

2026-09-16T05:39:49+00:00 · observed · user

Apple Business still requests Add Bank Account; owner entry requested with direct instructions.

- Live Bank Accounts section contains Add Bank Account and no listed payout account.

Next: Owner enters payout details privately in Apple Business; agent verifies saved bank and Active paid agreement.

### 42. google.native — in_progress

2026-09-16T05:39:50+00:00 · observed · agent

Version 6 launch, light/dark gradients and share icon, native share sheet, About navigation, cached offline reading, and online recovery verified on API 35 ARM64 emulator.

- Installed package reports versionCode 6/versionName 1.0.0. Native UI shows gradient/icon, share payload with original timestamp, offline Saved reading/Try again, and recovery with saved warning removed. Source screenshots stored under store/source/android-phone/.

Next: Verify Android widget installation/rendering/resize and large text, then physical-device behavior during real closed testing. Launcher widget picker was not reachable through available CUA controls; no widget success claim.

### 43. google.artwork — done

2026-09-16T05:39:50+00:00 · observed · agent

Three Android store screenshots rendered from version 6 native captures: light reading, dark reading, About.

- 1080x2400 originals captured via emulator screenshot shortcut through CUA; rendered 1080x1920 RGB PNGs. Gallery visually reviewed and store/scripts/validate.mjs passed; store/preview-android.png.

### 44. google.listing — in_progress

2026-09-16T05:39:50+00:00 · observed · agent

Copy, icon, feature graphic and three real Android screenshots ready in repo; upload still blocked by disabled app creation.

- store/assets/google-play/phone/, store/assets/manifest.json and store/preview-android.png; Play Console account verification remains incomplete.

Next: After owner device/phone verification enables Create app, save paid listing and upload all prepared assets.

### 45. host.ui — waiting_user

2026-09-16T05:43:11+00:00 · observed · user

Mac relocked after Android captures and offline/recovery verification; native UI could not open Settings for large-text check.

- CUA native click returned Mac locked and automatic unlock failed after successful app captures.

Next: Owner unlocks Mac; agent continues Android large-text and widget UI checks, with completed captures preserved.

### 46. design.reading-screen — in_progress

2026-09-16T06:11:23+00:00 · observed · agent

Removed About route; refined score hierarchy, baseline alignment, sentence spacing, and compact Privacy / Support footer after owner feedback.

- Phone-size web-rendered light/dark previews inspected; npm test: 175 passed; npm run check:app passed. Native replacement build and screenshots remain pending.

Next: Verify the revised screen in replacement native builds, capture native listing images, and feature widgets in the gallery.

### 47. apple.review — in_progress

2026-09-16T06:14:03+00:00 · observed · agent

Developer withdrew build 5 to replace About with the approved reading-screen design. This is a developer withdrawal, not an Apple reviewer rejection.

- 2026-09-16 App Store Connect readback: version DEVELOPER_REJECTED; review submission 54c8b17c-868f-47fe-bb27-c2af1e0b6d48 COMPLETE.

Next: Build and verify replacement native packages, update screenshots/review notes, select the new iOS build and resubmit.

### 48. apple.listing — in_progress

2026-09-16T06:39:09+00:00 · observed · agent

Apple iPhone gallery now leads with the actual Home Screen widget; remote order verified. Replacement reading-screen captures still required.

- App Store Connect screenshot-set 7e5eeec0-cde4-48b9-9cd4-d8cf96e42162 readback order: widget, reading, dark. Original screenshot delivery remains COMPLETE.

Next: Capture updated native reading screens, replace the outdated reading images, and retain the verified widget-first ordering.

### 49. apple.build — waiting_provider

2026-09-16T06:40:14+00:00 · observed · provider

Replacement iOS production build 6 and matching simulator build queued from clean merged commit b5571c5.

- EAS production 461def41-d59d-4c9e-9f91-d8f2c9bdc95c IN_PROGRESS; simulator e02851c0-0cae-4f95-b854-2d57e32cc0b2 NEW. Both source b5571c5983a128e007bb0e166e39697c188242d9.

Next: Poll these build IDs; download completed IPA and simulator archive, verify native UI, upload the replacement IPA.

### 50. google.build — waiting_provider

2026-09-16T06:40:14+00:00 · observed · provider

Replacement Android production AAB and preview APK version 7 are building from clean merged commit b5571c5.

- EAS production 96385f7c-2d30-4771-bfc7-6b91cc291c1d and preview 6a3cb29a-51c2-46e0-94db-0bd425fa83a7 IN_PROGRESS.

Next: Poll these build IDs, download and inspect completed packages, install the APK for native checks.

### 51. google.listing — in_progress

2026-09-16T06:40:14+00:00 · observed · agent

Removed About from Android artwork and contact sheet; renderer now reserves first place for a real Android widget capture.

- store/scripts/render.mjs and store/preview-android.png; two old-build reading images remain. No synthetic widget or cross-platform substitution. Image dimensions and listing length validation passed.

Next: Capture Android widget and revised reading screen on version 7, regenerate and inspect the final gallery.

### 52. native.ui-access — waiting_user

2026-09-16T06:40:14+00:00 · observed · user

Mac locked again; native app-control tool could not unlock it.

- CUA getApp(com.astrojams.newsworthy.emulator) returned locked Mac. Owner unlock requested while cloud work continues.

Next: Owner unlocks Mac; resume native UI checks and captures.

### 53. web.deploy — done

2026-09-16T06:40:14+00:00 · observed · agent

Approved reading-screen design merged and deployed to production.

- PR89; Vercel success for b5571c5983a128e007bb0e166e39697c188242d9; live browser shows score, share, Privacy and Support with no About route; 175 tests and CI passed.

### 54. google.app — waiting_user

2026-09-16T06:42:40+00:00 · observed · user

Live Play Console still disables Create app until real-device and contact-phone verification finish.

- 2026-09-16 live Home page for developer 8388544157780149515: real Android device Action required, contact phone Action required, Create app disabled.

Next: Owner verifies a real Android device in the Play Console mobile app, then completes contact-phone verification; agent can then create the paid app.

### 55. apple.review-contact — done

2026-09-16T06:42:40+00:00 · observed · agent

Updated Apple review notes for the Privacy and Support footer and explicit no-login behavior; existing contact fields preserved.

- App Store Connect review-notes PATCH and readback passed for version 267c6f52-d22d-4cb0-bb4c-d22f280b4499; demoAccountRequired=false. Private contact information stays outside Git.

### 56. design.widget-gallery — in_progress

2026-09-16T06:46:32+00:00 · observed · agent

Owner rejected unrelated icons in widget imagery and requested the available size options. Capture brief now requires clean Home Screens with iOS small/medium and Android compact/expanded layouts.

- Owner correction; iOS supportedFamilies=[systemSmall,systemMedium]; Android horizontal/vertical resizing with height-dependent explanation. store/design/widget-gallery-brief.md.

Next: After Mac unlock, verify both native layouts per platform and capture clean Home Screen images; replace the old cluttered iPhone widget image before resubmission.

### 57. apple.listing — in_progress

2026-09-16T06:46:32+00:00 · observed · agent

Widget-first order is saved remotely, but owner rejected the existing cluttered Home Screen image. It is superseded for final listing use.

- Remote widget-first order verified; owner requested no unrelated icons and multiple widget size options. Capture brief in store/design/widget-gallery-brief.md.

Next: Replace old widget image with verified clean small/medium native captures, refresh reading images, then validate the final gallery before resubmitting.

### 58. design.widget-gallery — in_progress

2026-09-16T06:48:13+00:00 · observed · agent

Owner requests clean widget imagery: no unrelated icons, show supported size options, and use plain neutral wallpaper that does not compete with widget colors.

- Owner correction includes stock-wallpaper color clash. Capture brief updated; renderer now omits the old cluttered widget asset from local gallery previews until clean native captures exist.

Next: After unlock, set neutral wallpaper on capture devices and verify/capture iOS small and medium plus Android compact and expanded layouts; replace remote old widget screenshot before resubmitting.

### 59. apple.upload — in_progress

2026-09-16T06:48:34+00:00 · observed · agent

Replacement iOS build 6 downloaded and passed official Apple archive validation; direct altool upload started.

- EAS 461def41-d59d-4c9e-9f91-d8f2c9bdc95c FINISHED; archive bundle com.astrojams.newsworthy version 1.0.0 build 6; SHA256 032ebc9efaeb1546cd8c96cc83194a45842a57d500f7db802deaac743407ecf5; altool VERIFY SUCCEEDED. App Store Connect had no build 6 before this upload.

Next: Observe current altool upload, then poll Apple processing for build 6. Native verification and final clean widget gallery remain required before review submission.

### 60. apple.build — done

2026-09-16T06:52:37+00:00 · observed · agent

Replacement production iOS build 6 and matching simulator build finished from clean merged commit b5571c5.

- EAS 461def41-d59d-4c9e-9f91-d8f2c9bdc95c and e02851c0-0cae-4f95-b854-2d57e32cc0b2 FINISHED. IPA archive validation passed; simulator download in progress. Native/UI verification remains a separate gate.

### 61. apple.upload — waiting_provider

2026-09-16T06:54:20+00:00 · observed · provider

Apple acknowledged replacement iOS build 6 upload; processing is pending.

- altool UPLOAD SUCCEEDED; delivery b62a9dc5-1b0c-4200-8830-68db021bb0cd; 19,258,964 bytes. First App Store Connect build-6 query returned no processed build yet.

Next: Poll build 6 processing before selecting it. Do not upload again while this accepted delivery is processing.

### 62. google.build — done

2026-09-16T06:54:20+00:00 · observed · agent

Replacement Android production AAB and preview APK version 7 both finished from clean merged commit b5571c5.

- EAS production 96385f7c-2d30-4771-bfc7-6b91cc291c1d and preview 6a3cb29a-51c2-46e0-94db-0bd425fa83a7 FINISHED; downloads underway. Native verification and Play account eligibility remain separate gates.

### 63. apple.upload — done

2026-09-16T06:59:34+00:00 · observed · agent

Replacement Apple build 6 uploaded, processed VALID, and selected for version 1.0.0.

- Delivery/build b62a9dc5-1b0c-4200-8830-68db021bb0cd; App Store Connect VALID readback and build-selection readback passed. No replacement review submission yet.

### 64. apple.native — in_progress

2026-09-16T06:59:34+00:00 · observed · agent

Replacement simulator artifact downloaded and installed on the booted iPhone simulator; visual checks and new captures await Mac unlock.

- EAS simulator e02851c0-0cae-4f95-b854-2d57e32cc0b2, source b5571c5, SHA256 f6f446b7f04513e9d5d01c50755ae5d4c9b430daa71bcf9ec873dc4a1d34ded9. Actual simulator Info.plist is version 1.0.0 / CFBundleVersion 1 despite EAS remote-version label 6; xcrun simctl install succeeded. Production IPA independently confirms build 6. Earlier screenshots verify only the older artifact.

Next: After unlock, verify revised reading screen, privacy/support links, share, offline recovery, large text, and both widget sizes; capture clean neutral Home Screen images and updated iPhone/iPad reading screens.

### 65. google.native — in_progress

2026-09-16T06:59:34+00:00 · observed · agent

Android version 7 production AAB download verified; matching preview APK download is running. Version 6 UI checks do not verify the revised screen.

- AAB 72,473,181 bytes; SHA256 28393339165f9085535926b55b87953d410667db1561923d758025729d9549b8. Preview EAS 6a3cb29a-51c2-46e0-94db-0bd425fa83a7 FINISHED; active APK transfer and partial file observed.

Next: Finish the current APK download and archive validation, install version 7, then perform native checks and clean neutral-background widget captures after Mac unlock.

### 66. google.native — in_progress

2026-09-16T07:03:19+00:00 · observed · agent

Android version 7 APK downloaded, archive checked and installed successfully on the emulator. Revised UI and widgets still need native verification.

- APK 104,436,147 bytes; SHA256 bc3412d60962c5b205bb61f34ae0d98f3dbfa84a8119a8bed7163016b1234194. adb install Success; installed package versionName 1.0.0/versionCode 7. This proves installation, not visual behavior.

Next: After Mac unlock, verify revised app UI, share, Privacy/Support, offline recovery and large text; capture compact and expanded widgets on a clean Home Screen with plain neutral wallpaper. Physical-device checks remain separate.

### 67. apple.review — in_progress

2026-09-16T07:11:08+00:00 · observed · agent

Replacement build 6 is valid and selected; current version is PREPARE_FOR_SUBMISSION. The withdrawn old review is complete; no replacement review has been submitted.

- Live App Store Connect version 267c6f52-d22d-4cb0-bb4c-d22f280b4499 readback includes selected build b62a9dc5-1b0c-4200-8830-68db021bb0cd, version 6, VALID, with appStoreState PREPARE_FOR_SUBMISSION.

Next: After Mac unlock, finish native checks and the clean neutral-background widget-size gallery, verify uploaded replacements, then create and submit the replacement review.

### 68. apple.release — in_progress

2026-09-16T07:11:08+00:00 · observed · agent

Public release is not achieved. The replacement version is being prepared; no active review is awaiting Apple.

- Current version PREPARE_FOR_SUBMISSION, selected build 6 VALID. Earlier review was withdrawn; banking/agreement and address correction remain separately tracked.

Next: Complete and submit the replacement review, resolve owner/provider commercial-readiness gates, then verify approved paid public availability.

### 69. google.artwork — in_progress

2026-09-16T07:11:08+00:00 · observed · agent

The old version-6 artwork set is superseded. About art is removed, and clean widget-size captures plus version-7 reading captures are pending.

- PR90 retired About and cluttered iPhone widget artwork. Current manifest contains only older reading-screen captures; widget-gallery-brief.md defines required clean neutral backgrounds and size variants.

Next: Capture version-7 Android reading screens and compact/expanded widgets after Mac unlock, render and inspect the replacement gallery, then mark this gate done.

### 70. native.ui-access — done

2026-09-16T07:19:02+00:00 · observed · agent

Mac is now unlocked; native Android Emulator and iOS Simulator accessibility/screenshot controls are available.

- CUA opened Android Emulator window and rendered a live Newsworthy widget; Simulator exposes Home Screen controls and widget edit-mode accessibility actions.

### 71. host.ui — done

2026-09-16T07:19:02+00:00 · observed · agent

Native UI access restored after the Mac was unlocked.

- Live Android and iOS simulator state returned through CUA.

### 72. native.ios-widget-sizes — done

2026-09-16T07:41:18+00:00 · observed · agent

Replacement small and medium iOS widgets verified on iPhone 16 Pro Max iOS 18.3; clean neutral artwork rendered from actual widget viewports.

- store/source/iphone-6.9/provenance.json; store/assets/apple/iphone-6.9/02-widget-sizes-v2.png. Small tap opens app. Medium preserves native two-line truncation.

### 73. native.ios-replacement-ui — in_progress

2026-09-16T07:41:18+00:00 · observed · agent

Replacement iPhone light/dark reading screens captured; About absent; Privacy and Support links open correct published pages.

- store/source/iphone-6.9/provenance.json

Next: Finish iPad/Android captures and remaining native checks; replace remote Apple gallery before resubmission.

### 74. apple.gallery-order — done

2026-09-16T07:48:41+00:00 · observed · agent

Apple gallery now leads with neutral small/medium actual-widget composition; all five replacement iPhone/iPad images COMPLETE and old gallery images removed.

- store/apple-gallery-verification.json

### 75. apple.widget-gallery-revision — done

2026-09-16T07:48:41+00:00 · observed · agent

Replaced clashing wallpaper and unrelated icons with actual small/medium widget viewports on a plain neutral artboard; remote gallery read back COMPLETE.

- store/apple-gallery-verification.json; store/source/iphone-6.9/provenance.json

### 76. apple.listing — done

2026-09-16T07:50:27+00:00 · observed · agent

All five replacement Apple screenshots are COMPLETE: clean neutral small/medium widget composition first, revised iPhone light/dark and iPad light/dark reading screens. Old gallery removed.

- store/apple-gallery-verification.json; capture provenance in store/source/iphone-6.9 and ipad-13

### 77. apple.native — done

2026-09-16T07:50:27+00:00 · observed · agent

Replacement native UI checked on iPhone 16 Pro Max and iPad Pro 13-inch iOS 18.3: light/dark, no About, footer links, iPad share popover, iPhone small/medium widgets and small tap-to-open.

- store/source/iphone-6.9/provenance.json; store/source/ipad-13/provenance.json. Verification is simulator-scoped; physical-device, replacement offline and large-text checks are not claimed.

### 78. design.widget-gallery — in_progress

2026-09-16T07:50:27+00:00 · observed · agent

Apple neutral small/medium gallery completed and uploaded; Android compact/expanded composition remains pending native resizing.

- store/apple-gallery-verification.json; store/design/widget-gallery-brief.md

Next: When Android launcher resize handles are available, capture compact and expanded native widgets and replace Android artwork.

### 79. apple.review — in_progress

2026-09-16T07:50:58+00:00 · observed · agent

Created replacement review draft 4f28761f-3096-4f0d-aa37-df83332f818f with build 6 version item; submission request sent, awaiting provider readback.

- Apple draft READY_FOR_REVIEW and item NGYyODc2MWYtMzA5Ni00ZjBkLWFhMzctZGY4MzMzMmY4MThmfDZ8ODkxNDI4ODYw returned from API.

Next: Read back replacement submission and version state; do not retry uncertain submission.

### 80. apple.review — waiting_provider

2026-09-16T07:52:45+00:00 · observed · provider

Replacement build 6 submitted successfully with corrected widget-first gallery; both review submission and version are WAITING_FOR_REVIEW.

- Submission 4f28761f-3096-4f0d-aa37-df83332f818f submitted 2026-09-16T07:50:46.874Z; version 267c6f52-d22d-4cb0-bb4c-d22f280b4499 read back WAITING_FOR_REVIEW with build b62a9dc5-1b0c-4200-8830-68db021bb0cd.

Next: Wait for Apple review result; resolve banking/paid agreement and legal-address correction before paid public availability.

### 81. apple.release — waiting_provider

2026-09-16T07:52:45+00:00 · observed · provider

Replacement build 6 is waiting for Apple review; public release not yet achieved. Paid agreement/banking and address correction remain separate gates.

- Version and replacement submission WAITING_FOR_REVIEW on 2026-09-16; automatic release after approval configured.

Next: Verify Apple approval, paid-sale readiness and public availability; do not equate review submission with release.

### 82. native.ios-replacement-ui — done

2026-09-16T07:52:45+00:00 · observed · agent

Replacement iPhone/iPad light and dark screens captured, About absent, iPhone Privacy/Support links load correct pages, iPad share popover opens.

- Native capture provenance JSON files; physical-device, replacement offline and large-text checks remain unclaimed.

### 83. google.widget-fix — in_progress

2026-09-16T07:59:54+00:00 · observed · agent

Owner observed flicker, resize resets and oversized /10. Android logs confirm one-time WorkManager completion toggles RescheduleReceiver, PACKAGE_CHANGED recreates widget and starts another worker about every second.

- 2026-09-16 emulator log captured in private /tmp/newsworthy-android-widget-log.txt; package-change/onUpdate/worker loop reproduced. Fix source uses one persistent periodic job, persisted saved status, compact layout and smaller baseline denominator.

Next: Build and install corrected APK; verify idle logs stop looping, compact/expanded resizing persists, score styling matches iOS, then recapture Android gallery.

### 84. apple.bank — waiting_user

2026-09-16T08:05:54+00:00 · observed · user

Rechecked Apple Business after replacement submission: Add Bank Account still required; no bank is listed. W-9 and DSA remain Active.

- Native signed-in Apple Business readback 2026-09-16; Paid Apps Agreement remains Pending User Info.

Next: Owner enters payout bank in App Store Connect Business > Add Bank Account. Private bank details are not available to the agent.

### 85. apple.address — waiting_provider

2026-09-16T08:05:54+00:00 · observed · provider

Apple Business still shows the obsolete legal address; authorized correction request remains acknowledged but not completed.

- Native Apple Business rechecked 2026-09-16 after replacement review submission. No new address was submitted.

Next: Await Apple correction response, then verify legal entity and paid-contract records against the authorized current address.

### 86. google.widget-fix — in_progress

2026-09-16T08:07:01+00:00 · observed · agent

Corrected preview APK version 8 is IN_PROGRESS in EAS from clean commit 922a9b1. Source fixes periodic scheduling, compact sizing and baseline /10. Production upload attempt is still running; no production v8 build ID returned yet.

- EAS preview c18fb254-3145-4e69-b7f5-906b3c0621e1 readback IN_PROGRESS, appBuildVersion 8, source commit 922a9b19f26a750df0867d0c3e1bdf4b6672ceba. PR92 draft; 175 tests, typecheck, prebuild passed.

Next: Download/install corrected APK, verify idle no longer causes worker/package-change loop and actual compact/expanded resize; inspect production upload outcome before any retry.

### 87. google.widget-fix — in_progress

2026-09-16T08:12:15+00:00 · observed · agent

Corrected preview APK v8 and production AAB v9 are IN_PROGRESS. Initial production upload stalled before build creation; checked remote list, stopped that upload, then retried. Retry incremented production versionCode to 9.

- Preview c18fb254-3145-4e69-b7f5-906b3c0621e1 source922a9b1; production a55d6cc8-d3cf-41f3-ae88-6b2b29456151 source2bd1179. Source diff affects release docs only, no apps/client changes. store/android-widget-regression.json records 30 widget recreations in 34 seconds before fix.

Next: Install APK v8 and verify stable idle logs plus compact/expanded resizing and small /10; download and validate AAB v9. Then capture corrected Android gallery and finish PR92.

### 88. google.widget-fix — in_progress

2026-09-16T08:36:36+00:00 · observed · agent

Preview APK8 installed; production AAB9 finished, downloaded and ZIP validated. Corrected widget has small baseline /10. In a 65-second native log window, worker restarts, widget recreations, receiver toggles and fatal exceptions were all zero; old build recreated widget 30 times in 34 seconds. Fresh resize verification remains pending.

- store/android-widget-regression.json; store/release.json contains build IDs, source commits and artifact SHA256. Existing resize handles survived package upgrade; automated drags did not change settled dimensions. CUA sustained press unavailable; owner asked for fresh two-by-two resize while independent work continues.

Next: Verify fresh native compact/expanded resizing, capture both sizes and updated reading screens, render gallery, then complete PR92.

### 89. google.widget-fix — in_progress

2026-09-16T08:42:54+00:00 · observed · agent

Corrected worker completed SUCCESS at 16:28:57 and jobscheduler retains the next network-constrained refresh with a 30-minute delay. Existing launcher item still reports span/minSpan 3x3 while provider metadata reports 120dp minima; cached launcher sizing is a hypothesis, not verified root cause.

- store/android-widget-regression.json records sanitized worker completion, scheduler and launcher measurements. Both PR92 check workflows passed. Apple version remains WAITING_FOR_REVIEW; live Google Create app remains disabled pending device/contact-phone verification.

Next: Complete fresh resize test; if still constrained, remove/re-add the existing native widget via launcher before further code changes. Capture corrected Android gallery. Owner instructions now omit obsolete Mac-lock and Apple-resubmission requests.

### 90. google.widget-fix — in_progress

2026-09-16T08:51:20+00:00 · observed · agent

Native dark-to-light theme switch exposed pale /10 retaining dark-theme color. Replaced resolved inline color span with separate baseline-aligned TextView using XML theme color. 175 tests and Android prebuild pass; replacement native verification pending.

- source/android-phone/07-widget-theme-switch-v8.png and provenance-v8.json preserve actual capture; android-widget-regression.json records scope. Source fix applies to both compact and expanded layouts.

Next: Build preview APK from this fix, install and verify denominator in light/dark transitions, then finish compact/expanded checks and gallery before producing final AAB.

### 91. google.widget-fix — in_progress

2026-09-16T08:54:07+00:00 · observed · agent

Theme-fix preview APK9 accepted by EAS as bfb5310e-c8e1-41af-bc01-6037b17701b6 from clean commit 698071b. Existing production AAB9 predates this theme fix and must be replaced after preview verification.

- EAS build request returned NEW, appBuildVersion9, source commit698071b0a92da20f0647348464508425c8487b16. Build watcher downloads and ZIP-checks artifact; no duplicate production build started.

Next: Wait for this exact EAS build, install APK9, verify native theme switching and compact/expanded resizing, then capture final Android assets and build production bundle.

### 92. google.widget-fix — in_progress

2026-09-16T09:02:14+00:00 · observed · agent

Installed APK8 completed its next scheduled refresh at16:59:50.826. From16:29 through90 seconds after completion, native logs contain one worker start/success, one widget recreation at16:47 during the deliberate theme change, zero receiver-disable events and no fatal exception. No widget recreation followed the scheduled refresh. Periodic refresh remains functional without the old loop.

- store/android-widget-regression.json includes recurringExecution; full device log remains private. Theme-fix APK9 bfb5310e-c8e1-41af-bc01-6037b17701b6 is still IN_PROGRESS.

Next: Install and verify exact theme-fix APK9; finish fresh compact/expanded resizing and artwork before final AAB build.

### 93. google.widget-fix — waiting_user

2026-09-16T09:09:34+00:00 · observed · user

Theme-fix APK9 build finished successfully after12m36s. Artifact download is progressing. CUA reports the Mac is locked and automatic unlock unavailable, preventing native theme/resize checks and captures.

- EAS build bfb5310e-c8e1-41af-bc01-6037b17701b6 Finished in provider UI; existing download watcher remains live and partial file grew17MB to40MB. CUA lock response observed; owner unlock request sent.

Next: Finish downloading and installing APK9 through CLI. Owner unlocks Mac; then resume native theme switching, fresh widget resize and final Android gallery. Do not mark theme or compact size verified while locked.

### 94. google.widget-fix — waiting_user

2026-09-16T09:33:15+00:00 · observed · user

APK9 downloaded, ZIP-validated and installed. Native light/dark/light expanded-widget denominator checks passed with zero worker starts during transitions. Current reading light/dark captures are complete. Launcher existing widget now reports minSpan2x2. Actual compact rendering remains pending; Mac relocked.

- store/release.json artifact SHA25677d5c0c8da4ca6b33092949176cde4daa9677c079472379c9a191546741cc185; source/android-phone/provenance-v9.json and theme screenshots. Native launcher keyboard focus worked, but Ctrl+W/Menu/Ctrl+R did not open picker/resize popup. Store renderer/validator passed for current reading gallery.

Next: Owner unlocks Mac and leaves widget at2x2 using long-press resize handles; alternatively inspect emulator keyboard routing when available. Capture compact and expanded, finish gallery, then final production AAB and PR92.

### 95. google.artwork — in_progress

2026-09-16T09:33:15+00:00 · observed · agent

Replaced old reading gallery with actual APK9 light/dark captures and versioned assets. Widget-size comparison remains pending compact native capture.

- store/preview-android.png visually inspected; manifest points to12-reading-light-v9.png and13-reading-dark-v9.png. Renderer/metadata validator passed. About excluded.

Next: Add verified compact/expanded widget frames and regenerate first gallery image; keep actual widget surfaces on neutral canvas.

### 96. google.widget-fix — done

2026-09-16T10:09:18+00:00 · observed · agent

APK9 compact 2x2 verified after owner resized and approved; existing expanded theme and APK8 periodic-refresh evidence retained

- store/source/android-phone/14-widget-compact-dark-v9.png; provenance-v9.json; android-widget-regression.json; launcher span/minSpan 2x2

### 97. google.artwork — done

2026-09-16T10:09:19+00:00 · observed · agent

APK9 real compact and expanded widget gallery complete on neutral canvas at common scale; no wallpaper or unrelated apps

- store/assets/google-play/phone/03-widget-sizes-v9.png; widget-frames.json; image validation and visual inspection

### 98. design.widget-gallery — done

2026-09-16T10:09:19+00:00 · observed · agent

Both platform galleries feature actual widget size choices on neutral backgrounds

- Apple submitted five-image gallery; Android APK9 compact/expanded gallery in store/assets/manifest.json

### 99. design.regression — in_progress

2026-09-16T10:09:19+00:00 · observed · agent

Cross-surface design tests pass locally and reject historical APK7 and APK8 designs; full suite and CI pending

- test/surface-design.test.js; design/surfaces.json; 192 app rendered-prop combinations plus native XML/Swift/Java contracts and 12 deliberate regression checks

Next: Finish npm test, push PR92 and verify the named CI design gate

### 100. design.regression — in_progress

2026-09-16T10:11:05+00:00 · observed · agent

189 repository tests pass locally. New design gate rejects historical b5571c5 expanded XML and 922a9b1 inline theme override; 192 reading-render combinations and 12 deliberate regressions pass.

- npm test: 189/189; npm run test:design: 19/19; npm run check:app; test/surface-design.test.js; design/README.md

Next: Push PR92 and verify CI design gate; tests check design contracts/rendered props, not native screenshot layout

### 101. google.native — in_progress

2026-09-16T10:13:02+00:00 · observed · agent

APK9 native light/dark app and expanded widget theme transitions verified; owner-approved dark compact widget captured at actual 2x2

- store/source/android-phone/provenance-v9.json; android-widget-regression.json; new 2x2 native capture and launcher readback

Next: Verify compact light, score 10, enlarged text, replacement offline recovery and physical-device behavior. CI design contracts do not prove native layout.

### 102. google.build — in_progress

2026-09-16T10:13:03+00:00 · observed · agent

Preview APK9 contains the verified denominator theme fix. Existing production AAB9 predates that fix and must not be submitted as final.

- Preview bfb5310e-c8e1-41af-bc01-6037b17701b6 source 698071b; older production a55d6cc8-d3cf-41f3-ae88-6b2b29456151

Next: Create and verify the final production AAB after PR92 integration; retain build provenance.

### 103. design.regression — done

2026-09-16T10:18:37+00:00 · observed · agent

CI passed the named cross-surface design gate and all 189 repository tests on f613a87; known regressions fail the gate

- GitHub Actions 35083882871: design gate and npm test passed; 192 Expo rendered-prop combinations; 12 deliberate regression checks; historical XML b5571c5 and theme override 922a9b1 rejected; app-release skill v1.0.6 merged in skills PR65

Next: For future UI changes, extend regression cases and perform the separate native capture matrix; these tests do not execute native layout engines.

### 104. apple.review — failed

2026-09-17T01:47:08+00:00 · observed · agent

Apple rejected iOS1.0.0 build6; review submission has UNRESOLVED_ISSUES. Detailed feedback must be read before selecting a remedy.

- 2026-09-17 App Store Connect API: version REJECTED; reviewSubmission4f28761f-3096-4f0d-aa37-df83332f818f UNRESOLVED_ISSUES. Apple feedback email Sep16 17:37UTC directs to App Review page.

Next: Read App Review rejection message; browser sessions expired but API remains valid. Resolve the actual issue without guessing or resubmitting blindly.

### 105. google.build — in_progress

2026-09-17T01:47:08+00:00 · observed · provider

Final production Android versionCode10 submitted to EAS from clean merged source34f2570 with widget refresh, sizing and theme fixes.

- EAS8162d6a2-7980-4f48-9153-d325ffd55e68 production1.0.0(10), source34f2570b383d09c4ba4e5c16a641f739b98966e2; archive upload completed.

Next: Poll this build ID to terminal state, download and verify AAB checksum/archive; do not create another build because of a timeout.

### 106. google.app — waiting_user

2026-09-17T01:53:48+00:00 · observed · user

Play Console still disables Create app until real Android-device and contact-phone verification are complete.

- 2026-09-17 Play Console8388544157780149515 Home: both verifications Action required; Create app disabled.

Next: Owner completes Play Console mobile-app real-device verification then phone verification; agent creates paid app after readback.

### 107. apple.review-access — in_progress

2026-09-17T01:53:48+00:00 · user_reported · agent

Owner reports App Store Connect sign-in complete; native Chrome connection returns only window title and rejects controls as user-changed.

- Owner reply on2026-09-17; CUA Chrome AX/screenshot unavailable after sign-in; CUA reset and reconnect attempted. API key remains valid; Apple OpenAPI4.4.1 has no review-correspondence endpoint.

Next: Read restored Chrome review page once control is available, or use owner-pasted rejection text. Do not ask for the API key again.

### 108. google.native — in_progress

2026-09-17T01:58:02+00:00 · observed · agent

APK9 compact2x2 now verified in light as well as dark, with correct denominator theme change and widget tap opening the live native app.

- store/source/android-phone/15-widget-compact-light-v9.png and provenance-v9.json; native app opened to current score2 with Privacy/Support footer on2026-09-17.

Next: Complete score10, enlarged text, replacement offline recovery and physical-device checks without substituting CI props for native layout.

### 109. google.build — in_progress

2026-09-17T02:02:32+00:00 · observed · agent

Production Android1.0.0(10) finished successfully from clean34f2570; artifact download is running.

- EAS8162d6a2-7980-4f48-9153-d325ffd55e68 FINISHED2026-09-17T01:58:36.015Z; download process active

Next: Complete download and verify archive/hash before selecting AAB10 as the final upload artifact.

### 110. apple.review — in_progress

2026-09-17T02:12:04+00:00 · user_reported · agent

Owner supplied Guideline 2.1 request for new developer information, including physical-device video on latest OS. No specific code defect reported.

- store/apple-review-response.md; user-pasted Apple review message September 17; API independently confirms REJECTED and UNRESOLVED_ISSUES

Next: Complete physical-device QA/video; finish item 1 in Notes and reply to App Review; verify subsequent review state.

### 111. apple.review-notes — done

2026-09-17T02:12:04+00:00 · observed · agent

Six-part factual response saved and read back in App Review Notes; recording explicitly pending; existing phone and contact fields preserved.

- store/apple-testflight-qa.json records Notes SHA256; listing.json contains exact 3414-character Notes; API PATCH and GET matched all contact and Notes fields.

### 112. apple.physical-recording — waiting_user

2026-09-17T02:12:04+00:00 · observed · user

Paired iPhone is disconnected; iPhone Mirroring has not been set up. Physical video and device QA are not yet available.

- devicectl: paired, tunnel unavailable, last OS 26.6.2; CUA iPhone Mirroring first-time onboarding; Apple official releases list iOS/iPadOS 27.

Next: Owner connects/unlocks physical iPhone by USB and updates OS; agent then checks available install/testing/recording path. Test physical iPad too before claiming both supported platforms passed.

### 113. apple.testflight — in_progress

2026-09-17T02:12:04+00:00 · observed · agent

Build6 ready for internal beta testing; Release QA group created with build6 and testing instructions; zero testers, no invitations sent.

- store/apple-testflight-qa.json; betaBuildDetails READY_FOR_BETA_TESTING; betaGroups and builds API readback.

Next: Add existing account holder as internal tester through supported Apple path; obtain authorization before sending an invitation; install TestFlight build6 on physical devices.

### 114. apple.review-access — in_progress

2026-09-17T02:13:53+00:00 · observed · agent

Owner-pasted rejection text is available; browser control is still unavailable for sending the response. API Notes access works.

- store/apple-review-response.md contains the user-supplied requirement; Notes saved and read back via API; Chrome CUA reconnect/reset remained unavailable.

Next: Use existing rejection text; recover supported browser control or provide prepared response for owner to paste after recording is ready.

### 115. apple.release — in_progress

2026-09-17T02:13:53+00:00 · observed · agent

Build6 rejected with unresolved review issues; public release not achieved. Guideline2.1 response work is underway; banking/address gates remain separate.

- Apple API REJECTED / UNRESOLVED_ISSUES on September17; six-part Notes saved; physical recording pending.

Next: Resolve App Review request, confirm approval and paid-sale readiness, then verify public availability.

### 116. google.listing — in_progress

2026-09-17T02:13:53+00:00 · observed · agent

Android native APK9 gallery is complete, including neutral compact/expanded widgets and light/dark readings. Account verification still prevents app creation/upload.

- store/assets/manifest.json; source/android-phone/provenance-v9.json and widget-frames.json; store/scripts/validate.mjs passed September17.

Next: Once Create app is enabled, create paid Newsworthy and upload prepared listing, US$1 pricing and assets.

### 117. apple.review-notes — done

2026-09-17T02:15:17+00:00 · observed · agent

Six-part Notes saved with recording explicitly pending. Reusable uploader now retrieves and resends existing phone; verified live without ASC_REVIEW_PHONE.

- store/scripts/apple.mjs review-notes returned saved and verified; listing.json matches App Store Connect; store/apple-testflight-qa.json records Notes SHA256. Phone stayed private.

### 118. google.build — done

2026-09-17T02:17:29+00:00 · observed · agent

Final production AAB10 FINISHED from clean merged main34f2570; downloaded and verified. Supersedes production AAB9 that predates the denominator theme fix.

- EAS8162d6a2-7980-4f48-9153-d325ffd55e68; version1.0.0/versionCode10; 72474952 bytes; SHA2561e9ba320efb466011f12b19311ce5608281d3218e0a65aaceee9cc847fb27202; ZIP CRC and Android bundle structure valid. Download timed out with 838408 bytes remaining; verified HTTP206 resume completed.

### 119. google.native — in_progress

2026-09-17T02:33:13+00:00 · observed · agent

Native APK9 QA at fontScale2.0 found compact title/timestamp clipping and stale light app appearance despite system dark mode. Main reading contents remain legible. Source fixes are pending native verification.

- store/android-large-text-verification.json; actual screenshots16/17; adb read-only font_scale2.0 and UiMode mNightMode2.

Next: Build/install corrected APK, reproduce maximum-font and background theme transitions, verify fixes and offline recovery; then replace production AAB10. Physical-device and score10 checks remain separate.

### 120. apple.testflight — waiting_user

2026-09-17T02:36:01+00:00 · observed · user

Owner is now in Release QA, but tester state is NOT_INVITED. Build6 internal state is IN_BETA_TESTING. No email invitation sent by the agent.

- September17 fresh Apple betaGroups testers API returned one existing owner tester NOT_INVITED; buildBetaDetail IN_BETA_TESTING.

Next: Owner approves pending TestFlight email invitation, or sends it in App Store Connect; agent can call invitation API and verify state after authorization.

### 121. google.large-text-build — in_progress

2026-09-17T02:36:54+00:00 · observed · agent

Corrective Android preview APK build command is uploading the source archive; provider build ID is not yet returned.

- EAS CLI live session81220; source33ebd60; native fixes committed; 194 tests, typecheck and Android prebuild passed. Upload status110MB archive.

Next: Poll existing session81220, read /tmp/newsworthy-android-large-text-build.json, then follow returned provider build ID without starting a duplicate.

### 122. google.large-text-build — waiting_provider

2026-09-17T02:38:10+00:00 · observed · provider

Corrective Android preview APK10 accepted by EAS as NEW; production AAB10 remains held for replacement.

- EASc21ad449-7cef-4d4e-b602-031b0313c750; preview1.0.0(10); source metadata cab96c5c3cb34726d6ca43451559a7c4d31207b2. Native code is33ebd60; only release-record commits changed while upload ran. CLI81220 completed successfully.

Next: Read buildc21ad449-7cef-4d4e-b602-031b0313c750, download/install when finished, verify fontScale2.0 and background theme behavior. Emulator remains at2.0 for this test; restore original1.0 after verification.

### 123. google.offline — done

2026-09-17T02:48:31+00:00 · observed · agent

Installed APK9 passed offline foreground reopen and online recovery at maximum fontScale2.0. Original timestamp retained; retry and saved labels appear offline and clear on recovery.

- store/android-large-text-verification.json and native captures18/19; read-only settings verified airplane0/wifi1 after restoration. System UI status-bar ANR was recovered separately; no Newsworthy crash observed.

### 124. google.large-text-build — waiting_provider

2026-09-17T02:49:03+00:00 · observed · provider

Corrective Android preview APK10 is IN_PROGRESS at EAS; no provider error reported. CI checks for PR94 passed.

- Fresh EAS build:view readback c21ad449-7cef-4d4e-b602-031b0313c750 on September17 at02:48UTC; /tmp/newsworthy-android-large-text-status.json. GitHub PR94 both checks passed.

Next: Poll this same build, download/install when finished, verify clipping and appearance corrections at fontScale2.0, then restore original fontScale1.0 and verify default layout. No duplicate build needed.

### 125. google.large-text-build — in_progress

2026-09-17T02:52:09+00:00 · observed · agent

Corrective Android preview APK10 FINISHED at EAS; verified-range download is running before install and native QA.

- EASc21ad449-7cef-4d4e-b602-031b0313c750 completed2026-09-17T02:49:53.603Z. APK104437763 bytes; download session34142 validates four exact HTTP206 ranges before assembling the artifact.

Next: Poll session34142; verify complete APK CRC/SHA256 and install over existing APK9. Test max-font compact fields and app appearance on resume, then restore fontScale1.0. Never install the .partial file.

### 126. apple.review-access — waiting_user

2026-09-17T02:59:23+00:00 · observed · user

Chrome control recovered and full Guideline2.1 message was read directly, but the Mac then locked and automatic unlock failed.

- CUA read App Review details in signed-in Chrome, then TestFlight group; next CUA call explicitly reported Mac locked. User-supplied rejection text matches live message.

Next: Owner unlocks Mac; resume current Chrome tester page and native Android QA. No new sign-in or API key requested.

### 127. apple.testflight — in_progress

2026-09-17T03:01:24+00:00 · observed · agent

Live UI reveals build6 Testing in Release QA but existing owner tester No Builds Available / API NOT_INVITED. Tester-builds endpoint returns zero; tester-apps contains Newsworthy.

- Signed-in Chrome TestFlight group Builds and Testers views; fresh /betaTesters/id/builds and /apps readback200; store/apple-testflight-qa.json.

Next: Resolve tester-build assignment before claiming installation readiness. Pending explicit invitation approval still applies; Mac must be unlocked for UI controls. Do not instruct owner to use a nonexistent group Invite button.

### 128. apple.testflight — waiting_user

2026-09-17T03:07:56+00:00 · observed · user

Apple accepted owner TestFlight invitation with HTTP201; group tester readback changed from NOT_INVITED to INVITED.

- Invitation21fd5051-6930-4f07-a100-79c427afa6df; store/apple-testflight-qa.json. Email delivery and installation not verified. Direct tester-build list remains empty.

Next: Owner opens invitation on iPhone, accepts and installs build6; verify availability and physical-device QA. No duplicate invitation while delivery is pending.

### 129. google.large-text-build — waiting_user

2026-09-17T03:07:56+00:00 · observed · user

Corrective preview APK10 downloaded, ZIP CRC and SHA256 verified, installed over APK9; package versionCode10 read back.

- EASc21ad449-7cef-4d4e-b602-031b0313c750; store/android-large-text-verification.json. Artifact104437763 bytes. Native visual corrections remain unverified.

Next: Unlock Mac to verify max-font clipping and appearance-resume correction via CUA; restore original fontScale1.0 after QA.

### 130. apple.review-access — done

2026-09-17T03:18:12+00:00 · observed · agent

Mac UI access recovered; Android native checks can proceed, and signed-in Chrome review message was already read.

- CUA Android native UI successfully operated September17; AppReview text had been read directly before prior lock.

### 131. google.large-text-build — done

2026-09-17T03:18:12+00:00 · observed · agent

Corrective APK10 passed native emulator checks for compact title/timestamp at fontScale2.0 and both theme changes across font-size recreation.

- store/android-large-text-verification.json; native captures20-24. Original failing light-to-dark sequence reproduced and passed. npm test194passed.

Next: Restore fontScale1.0, merge PR94 after checks, then build replacement production AAB from merged source.

### 132. apple.header-background — in_progress

2026-09-17T03:23:33+00:00 · observed · agent

Owner physical TestFlight screenshot shows iOS glass backgrounds around brand/share; installed Expo native header defaults explain the mismatch.

- Owner screenshot September17; Expo57.0.21 useHeaderConfigProps forwards hidesSharedBackground only for custom header items. Source fix uses those items; design24tests and typecheck pass.

Next: Run full tests, merge PR, build/upload replacement iOS version and obtain physical verification before review recording.

### 133. apple.testflight — in_progress

2026-09-17T03:23:33+00:00 · user_reported · agent

Owner is testing Newsworthy in TestFlight on a physical iPhone; invitation/install handoff succeeded.

- Owner-provided iPhone screenshot of Newsworthy launched from TestFlight; header defect flagged during testing. This is not full QA or a recording.

Next: Deliver corrected header build through existing Release QA group and recheck on physical device.

### 134. native.replacement-builds — waiting_provider

2026-09-17T03:30:56+00:00 · observed · provider

EAS accepted production Android11 and iOS7 from clean source8055d61, merged as PR94/bbdfd25; app source matches merged commit.

- Android4dc57992-b1e5-4517-8197-215b66789963; iOSa151f9ee-9a5f-48b2-887a-f936bfe48db7; store/release.json. PR94 CIpassed; merged production Vercel deployment completed.

Next: Poll the same builds; upload iOS7 and add to Release QA for physical header recheck. Validate replacement Android11 AAB before any Play upload.

### 135. apple.testflight — in_progress

2026-09-17T03:30:56+00:00 · observed · agent

App Store Connect now shows Installed1.0.0(6) on iPhone17Pro/iOS26.6.2, confirming invitation acceptance and physical installation.

- Refreshed signed-in Chrome AllTesters table September17; owner screenshot independently shows app running.

Next: Deliver corrected build7 for header recheck; update physical device to latest OS before the review recording.

### 136. web.deploy — done

2026-09-17T03:33:19+00:00 · observed · agent

Merged PR94/bbdfd25 deployed successfully; production browser retains plain brand/share header and loads current score2 reading.

- GitHub Vercel status success for bbdfd257cb874cead165bc62baf9a283cc7d8af0; browser native AX/screenshot. Root/privacy/support/api-current all HTTP200.

### 137. apple.bank — waiting_user

2026-09-17T03:33:19+00:00 · observed · user

Fresh Apple Business readback still has Add Bank Account and no payout account listed; Paid Apps Agreement remains Pending User Info.

- Signed-in Chrome Business rows September17; W9 and Digital Services Act remain Active. No private banking details in repo.

Next: Owner adds payout account privately in App Store Connect Business; verify paid agreement becomes Active.

### 138. apple.address — waiting_provider

2026-09-17T03:33:19+00:00 · observed · provider

Apple Business still displays obsolete legal address on fresh September17 readback; prior submitted support correction remains unresolved.

- Signed-in Chrome Business page; existing support case retained privately. Obsolete address must not be reused.

Next: Await Apple correction or support response, then verify Business legal entity before paid release.

### 139. native.replacement-builds — waiting_provider

2026-09-17T03:34:51+00:00 · observed · provider

Both accepted replacement builds are IN_PROGRESS with no provider error. Same-build monitor session38867 is live.

- Fresh EAS readbacks: iOS7 a151f9ee-9a5f-48b2-887a-f936bfe48db7; Android11 4dc57992-b1e5-4517-8197-215b66789963. /tmp/newsworthy-wait-native-builds.py polls those IDs and saves sanitized status files.

Next: Resume live session38867. On iOS completion validate/download/upload build7, verify Apple processing and attach to Release QA. On Android completion validate AAB11. Do not start duplicate builds.

### 140. apple.header-background — in_progress

2026-09-17T03:41:47+00:00 · observed · agent

Replacement iOS7 FINISHED, downloaded intact, correct bundle/version verified; official Apple validation succeeded and altool upload is running.

- EASa151f9ee-9a5f-48b2-887a-f936bfe48db7; IPA19259065 bytes, SHA256ed7bc507575e8330391b76e2903411d149a188d4cfda4a50c8932d264e1b6f9a; /tmp/newsworthy-ios7-validate.log VERIFY SUCCEEDED. Apple had zero build7 records before upload.

Next: Resume upload session95466; verify receipt and Apple processing, attach build7 to Release QA and request physical header check.

### 141. apple.header-background — waiting_provider

2026-09-17T03:43:50+00:00 · observed · provider

Official Apple upload succeeded for iOS7; delivery receipt accepted. Processing and TestFlight assignment remain separate gates.

- altool UPLOAD SUCCEEDED; deliveryeff31b5d-6c18-492d-874c-d7a0e4392bf6; 19259065 bytes. /tmp/newsworthy-ios7-upload.log.

Next: Poll existing Apple build7 until VALID, then add it to Release QA with focused test instructions. No re-upload while accepted delivery processes.

### 142. apple.header-background — waiting_user

2026-09-17T03:48:29+00:00 · observed · user

Corrected iOS7 processed VALID and is IN_BETA_TESTING in the existing Release QA group; focused test instructions saved.

- Apple build eff31b5d-6c18-492d-874c-d7a0e4392bf6; group312a8585-2ca2-413e-bb5f-75d0ba487e13 readback contains build7. store/apple-testflight-qa.json.

Next: Owner updates TestFlight to1.0.0(7), checks plain header and Share on physical iPhone; update to latest public iOS before review recording. Async physical-check question is pending.

### 143. native.replacement-builds — done

2026-09-17T03:49:29+00:00 · observed · agent

Both replacement builds completed. iOS7 uploaded, VALID and available in Release QA; production Android11 AAB downloaded and verified.

- store/release.json; Android AAB72475175 bytes SHA256b19aa46afcf95e954586f8db1397a0b88113ed3b5460824a52a94f6ad0476bab with ZIP CRC valid. Apple build7 eff31b5d-6c18-492d-874c-d7a0e4392bf6 IN_BETA_TESTING.

Next: Owner confirms iOS7 header on physical device and supplies latest-OS review recording. Google owner device verification still blocks app creation and AAB upload.

### 144. apple.physical-recording — waiting_user

2026-09-17T03:55:44+00:00 · user_reported · user

Owner reports the review video is recorded. The file has not been provided, so build/OS, launch sequence and content remain unverified.

- Owner message: i have the video recorded. Narrow recent-video search found none in Downloads, Desktop or current task attachments. CUA Photos access reported Mac locked and automatic unlock unavailable.

Next: Owner attaches the video or AirDrops it and provides its filename. Review contents and current-OS/build provenance before App Review upload or claiming physical QA complete.

### 145. apple.physical-recording — waiting_user

2026-09-17T04:01:30+00:00 · observed · user

Owner reports copying the review recording to Mac Downloads, but the recording is not yet located. Downloads and subfolders contain one unrelated video; Finder confirms no newly added recording.

- September17: recursive video-name search of /Users/astro/Downloads and direct Finder Downloads inspection. The sole candidate was inspected locally and is not Newsworthy; no file uploaded to Apple.

Next: Owner supplies exact filename/path or attaches the recording. Inspect the actual video, verify physical device OS and build, then complete review evidence and upload.

### 146. apple.physical-recording — in_progress

2026-09-17T04:03:15+00:00 · observed · agent

Located the owner recording in iCloud Drive. Finder is downloading the 201.5 MB MP4; content, build and OS are not yet verified.

- ScreenRecording_09-17-2026 11-50-21_1.MP4, file size 201473391 bytes. Finder status: Downloading 1 item. Local AVFoundation inspection is waiting for file hydration.

Next: Finish download, inspect recording and provenance, record actual physical QA coverage, then attach review evidence and update Notes.

### 147. apple.physical-recording — in_progress

2026-09-17T04:05:10+00:00 · user_reported · agent

Owner confirms the iCloud recording uses Newsworthy1.0.0(7). The Mac has only the 201.5 MB placeholder; Finder Download Now requested, local media inspection still awaits bytes.

- Owner response: 1.0.0 (7). Filename ScreenRecording_09-17-2026 11-50-21_1.MP4. Native stat reports dataless and zero allocated blocks; no video contents or OS version verified.

Next: Complete iCloud download; inspect actual launch, reading, Share and widgets. Confirm recorded OS before finalizing latest-OS evidence and sending the App Review response.

### 148. apple.physical-recording — waiting_provider

2026-09-17T04:06:56+00:00 · observed · provider

The build7 recording is located in iCloud Drive, but Finder still shows zero of 201.5 MB downloaded after both local media access and Download Now. File contents remain unavailable for review.

- Native file flags remain compressed,dataless with zero allocated blocks. Recording filename and owner-reported build7 are saved in apple-testflight-qa.json. No review upload performed.

Next: Once iCloud supplies the file bytes, extract frames and inspect the unaltered recording. If the phone upload is incomplete, finish its transfer or AirDrop the original file to the Mac. Recorded OS remains unconfirmed.

### 149. apple.physical-recording — waiting_provider

2026-09-17T04:14:33+00:00 · observed · provider

iCloud metadata confirms the owner recording is uploaded, but the Mac download remains requested without local bytes. The media reader terminated with POSIX60 timeout; the source video has not been inspected.

- NSURL metadata: uploaded true, uploading false, downloadRequested true, downloading true, status NotDownloaded. Native stat: zero blocks, dataless. Finder Download Now requested. iCloud website reachable HTTP200; direct web access needs authentication. PR96 merged as76fc23b and production health reports that commit.

Next: Obtain the video through completed Mac iCloud download or authenticated iCloud Drive web download. Then inspect and hash it, verify recorded OS, complete Notes and App Review response. Do not restart media decoding until bytes are available.

### 150. apple.physical-recording — in_progress

2026-09-17T04:30:53+00:00 · observed · agent

Chrome download completed; source recording inspected and build7 confirmed on the TestFlight launch screen. Prepared continuous66-second silent review copy beginning just before app launch. Upload to App Review is in progress.

- store/apple-physical-review-video.json records hashes, sizes, observed launch/reading/widgets/plain light header and untested cases. User authorized submission of the supplied recording.

Next: Verify attachment upload, send prepared six-part reply, resubmit selected build7, and read back provider review state.

### 151. apple.upload — done

2026-09-17T04:30:55+00:00 · observed · agent

Apple build7 is VALID and selected for App Store version1.0.0; API relationship readback confirmed eff31b5d-6c18-492d-874c-d7a0e4392bf6.

- store/scripts/apple.mjs build succeeded and verified selection on September17. Separate App Review submission remains pending.

### 152. apple.header-background — done

2026-09-17T04:30:55+00:00 · observed · agent

Owner physical build7 recording confirms plain title and Share icon in light appearance, resolving the reported unwanted glass backgrounds.

- Source recording seconds48-95; TestFlight build7 visible at second45. Share action and dark appearance are outside this recording evidence.

### 153. apple.physical-recording — done

2026-09-17T04:34:59+00:00 · observed · agent

Supplied physical build7 recording inspected, prepared and sent with the six-part App Review reply. Posted message and video Download control verified.

- store/apple-physical-review-video.json. Core launch, live reading, small/medium widgets and plain light header observed; other QA cases are not claimed.

### 154. apple.review — waiting_provider

2026-09-17T04:34:59+00:00 · observed · provider

Build7 resubmitted after the six-part reply and video. App Store version and review submission both read back WAITING_FOR_REVIEW.

- store/apple-review-resubmission.json; submission4f28761f-3096-4f0d-aa37-df83332f818f; build eff31b5d-6c18-492d-874c-d7a0e4392bf6.

Next: Read Apple review result; address any new request. Approval and public availability remain unverified.

### 155. apple.review-notes — done

2026-09-17T04:34:59+00:00 · observed · agent

Final six-part Notes include the physical build7 demonstration filename and accurate product/setup/services/regions/rights information; API save and exact-value readback passed.

- store/listing.json reviewNotes matches posted reply;3485 characters; existing private review contact phone preserved in memory.

### 156. apple.release — waiting_provider

2026-09-17T04:35:00+00:00 · observed · provider

Build7 is Waiting for Review after response/video resubmission. No public Apple release yet; paid agreement banking and legal-address correction remain separate gates.

- Both App Store version and review-submission API readbacks WAITING_FOR_REVIEW September17. Business still requests a bank account.

Next: Obtain review approval, complete paid-sale account readiness, and verify public paid availability.

### 157. apple.build — done

2026-09-17T04:35:02+00:00 · observed · agent

Corrected production iOS7 finished from clean8055d61, matches merged PR94 app source, and passed Apple validation.

- EAS a151f9ee-9a5f-48b2-887a-f936bfe48db7; store/release.json nativeReplacementBuild. Simulator gallery remains separately identified by its build6 source.

### 158. google.build — done

2026-09-17T04:35:03+00:00 · observed · agent

Production Android11 AAB finished from clean8055d61; downloaded and verified, superseding AAB10.

- store/release.json finalProductionBuild4dc57992-b1e5-4517-8197-215b66789963, byte count and SHA256. Not uploaded while account verification blocks app creation.

### 159. google.native — in_progress

2026-09-17T04:35:03+00:00 · observed · agent

Corrective previewAPK10 passed native API35 emulator checks for maximum-font compact labels and both background appearance changes. PriorAPK9 offline/online checks passed. Physical Android and score10 checks remain unverified.

- store/android-large-text-verification.json and native captures20-24. Original fontScale1.0 restored; no source-only test is counted as native evidence.

Next: Complete physical Android testing when a device is available, and verify remaining score10 case. ProductionAAB11 is already built; do not rebuild merely because this native-coverage gate remains open.

### 160. apple.testflight — done

2026-09-17T04:35:04+00:00 · observed · agent

Build7 is available in Release QA and the physical recording visibly identifies installed1.0.0(7). The owner invitation and installation handoff are complete.

- Video source second45; Applebuild eff31b5d-6c18-492d-874c-d7a0e4392bf6 is VALID and attached to internal Release QA.

### 161. google.app — waiting_user

2026-09-17T04:37:40+00:00 · observed · user

Fresh Play Console readback still shows real Android-device verification and contact-phone tasks; Create app remains disabled.

- September17 Play Console Home: AstroJams personal account, Action required for real mobile device and phone, disabled Create app. No app record exists.

Next: Owner completes real-device verification in Play Console mobile app and then phone verification; agent creates paid Newsworthy and uploads AAB11 afterward.

### 162. web.deploy — done

2026-09-17T04:37:41+00:00 · observed · agent

Merged PR96 deployed successfully; production health reports main76fc23b with healthy database.

- GitHub Vercel status success and /healthz git_commit76fc23b on September17. App code unchanged from prior native/web fix.

### 163. google.large-text-build — done

2026-09-17T04:40:13+00:00 · observed · agent

Corrective APK10 passed maximum-font and appearance-resume checks; original font scale restored. PR94 merged and productionAAB11 built and verified from its source.

- store/android-large-text-verification.json; captures20-24; store/release.json finalProductionBuild4dc57992-b1e5-4517-8197-215b66789963.

### 164. design.denominator — in_progress

2026-09-17T11:47:11+00:00 · observed · agent

Approved denominator is U+2215 DIVISION SLASH followed by a regular U+0020 space and 10, across Expo web/iOS/Android and both native widgets. Source updated for the next native release; the current iOS build 7 review remains untouched by explicit owner instruction.

- Owner selected regular space on September 17 after reviewing browser comparisons. Design source guards cover glyph, spacing and single-line denominator. Browser comparisons are not native widget verification.

Next: Deploy the web change after PR checks. Include this source in the next iOS/Android builds, then verify actual compact/expanded widgets in light/dark, score 10, enlarged text, resizing and theme changes. Do not cancel or replace the current iOS submission.

### 165. design.widget-alignment-prototype — in_progress

2026-09-17T12:01:16+00:00 · observed · agent

Browser-only numeral alignment prototype; production native layouts unchanged. No native builds or device verification performed for this proposal.

- design/prototypes/widget-alignment/README.md; native matrix entirely unverified for this prototype: iOS and Android compact/expanded, light/dark, score 10, enlarged text, resizing, theme switches without refresh.

Next: Review the browser prototype, then implement and verify native surfaces only if adopted.

### 166. design.widget-alignment-prototype — done

2026-09-17T12:02:28+00:00 · observed · agent

Browser prototype complete: three-line optical numeral with adjacent left-aligned description, two/four-line alternatives and wrap comparison. Production native layouts unchanged; native verification for this proposal remains entirely unperformed.

- design/prototypes/widget-alignment/README.md; test:design 33 passed; npm test 205 passed including web export; 216 browser combinations at 1280/320 widths, two widgets each, passed. Native untested states: iOS/Android compact/expanded, light/dark, score 10, enlarged text, resizing and theme changes without refresh.

Next: Review the prototype. If adopted, implement native layouts and verify the full native matrix before release.

### 167. design.widget-alignment-prototype — done

2026-09-17T12:09:27+00:00 · observed · agent

Browser prototype revised: denominator beside the numeral on its baseline, description left-aligned in a separate column. Three-line optical numeral, two/four-line alternatives and wrap comparison retained. Production native layouts unchanged; no native verification for this proposal.

- design/prototypes/widget-alignment/README.md; test:design 33 passed; npm test 205 passed including web export. Browser checks include denominator position and shared baseline plus deliberate below-number regression; native matrix remains unverified.

Next: Review the prototype. If adopted, implement native layouts and verify the full native matrix before release.

### 168. design.widget-alignment-prototype — done

2026-09-17T12:15:40+00:00 · observed · agent

Browser prototype now uses fixed iPhone 16 Pro Max frames: medium 364×170pt and small 170×170pt, derived from the recorded iOS18.3 native capture. Long copy truncates with ellipsis; oversized numerals explicitly report non-fit. Denominator remains beside the numeral. No native layout changed or new native verification performed.

- design/prototypes/widget-alignment/README.md; native frame source store/source/iphone-6.9/04-widget-sizes-native.png and its provenance/crop SVG. Design tests34 passed; npm test206 passed including web export; 216 browser combinations passed at1280/320px. Revised native font metrics, margins, accessibility, resizing and theme transitions remain unverified.

Next: Review the fixed-size prototype. If adopted, implement native layouts and verify the full native matrix before release.

### 169. design.widget-alignment-prototype — done

2026-09-17T12:23:14+00:00 · observed · agent

Fixed-size iOS browser prototype now uses identical numeral metrics in small and medium widgets. App title toggle reclaims22pt in both (92→114pt body height) while preserving selected three-line size. Denominator remains baseline-aligned beside score. Native layouts unchanged.

- design/prototypes/widget-alignment/README.md; design tests35 passed; npm test207 passed including web export. Browser matrix includes equal numeral sizes, equal title-hidden space, fixed frames and non-fit notices. In-app title-on/off visuals inspected; native font metrics/margins, accessibility, resizing and theme transitions remain unverified.

Next: Review the matching numerals and title toggle. Native implementation and full native verification remain separate if adopted.

### 170. design.widget-layout-feature — in_progress

2026-09-17T12:45:18+00:00 · observed · agent

Production iOS and Android widget code now implements matching69-point numerals and side-by-side expanded descriptions. Browser-only study removed from final PR diff. Native iOS renderer verified, Android native renderer verification in progress; launcher/device matrix remains incomplete.

- store/widget-layout-verification.json; npm test205 passed; iOS widget executable compiled; native SwiftUI small/medium, score3/10, title on/off, light/dark and AX5 checked.

Next: Complete Android renderer verification and upload iOS TestFlight build, preserving App Review build7.

### 171. apple.widget-testflight — in_progress

2026-09-17T12:45:19+00:00 · observed · agent

Owner authorizes a new TestFlight build only. Baseline App Store version1.0.0 and submission4f28761f-3096-4f0d-aa37-df83332f818f remain WAITING_FOR_REVIEW with selected build7 eff31b5d-6c18-492d-874c-d7a0e4392bf6.

- App Store Connect readback2026-09-17; no version-build or review mutation authorized or planned.

Next: Build production-profile IPA from committed widget feature, upload and assign only to existing internal TestFlight group; verify build7 review relationship unchanged.

### 172. design.widget-layout-feature — in_progress

2026-09-17T12:53:50+00:00 · observed · agent

Actual native widget feature committed in PR100; 205 tests and 33 design checks passed. iOS SwiftUI and Android RemoteViews rendered in native test hosts.

- efdc1f6; store/widget-layout-verification.json; store/source/widget-layout/

Next: Finish TestFlight build upload; retain untested WidgetKit/launcher and physical-device states in verification record.

### 173. apple.widget-testflight — in_progress

2026-09-17T12:54:38+00:00 · observed · agent

Production iOS build request for native widget commit efdc1f6 is uploading its archive to EAS; existing App Review build7 and review submission unchanged.

- App Store version267c6f52-d22d-4cb0-bb4c-d22f280b4499 selects eff31b5d-6c18-492d-874c-d7a0e4392bf6; review4f28761f-3096-4f0d-aa37-df83332f818f WAITING_FOR_REVIEW; upload byte count advancing.

Next: Await EAS build ID and successful signed IPA; upload only to TestFlight and add existing Release QA group, then recheck App Review selection.

### 174. apple.widget-testflight — in_progress

2026-09-17T12:58:43+00:00 · observed · agent

Stopped only the oversized local source upload before EAS created a build; excluded store captures/artwork and Git history from the build archive. Native source unchanged, 205 tests passed.

- .easignore; EAS latest build remained a151f9ee-9a5f-48b2-887a-f936bfe48db7 (build7); existing App Review submission untouched.

Next: Submit the smaller archive, await signed IPA, then upload and enable it for the existing TestFlight group.

### 175. apple.widget-testflight — in_progress

2026-09-17T13:05:45+00:00 · observed · agent

EAS build9 c00512fb-db9f-4ec6-bebb-94614b360d5a was canceled before upload to Apple so the next TestFlight build can include merged main and the share-icon fix. User also authorized merging PR100.

- Build9 source06b6cd9, production iOS1.0.0; EAS confirms CANCELED. App Store version/build7 and review4f28761f-3096-4f0d-aa37-df83332f818f still WAITING_FOR_REVIEW, selected build eff31b5d-6c18-492d-874c-d7a0e4392bf6.

Next: Complete merged-source checks, merge PR100, build the merged commit, upload to TestFlight and retain review build7.

### 176. apple.widget-testflight — waiting_provider

2026-09-17T15:13:30+00:00 · observed · provider

Production iOS1.0.0 build10 accepted by EAS from clean merged commit6fe6374 (PR100 plus PR101). App Review remains on build7.

- https://expo.dev/accounts/astrojams1/projects/newsworthy/builds/7d89e403-472e-4698-bb32-59c5a55e788f; source6fe63746017004775ea057a1e9ed672707b31b31; archive1.6MB uploaded16s; build9 canceled before Apple upload.

Next: Wait for signed IPA, validate and upload through Apple, enable existing Release QA TestFlight group, then read back build7 review selection.

### 177. design.widget-layout-feature — done

2026-09-17T15:13:30+00:00 · observed · agent

Actual native widget feature merged in PR100, retaining latest share-icon fix. 207 tests and35 design checks passed; iOS and Android native test-host captures recorded with untested real-widget-host states explicit.

- https://github.com/astrojams1/newsworthy/pull/100; merge6fe63746017004775ea057a1e9ed672707b31b31; store/widget-layout-verification.json

### 178. apple.widget-testflight — in_progress

2026-09-17T15:15:37+00:00 · observed · agent

Signed production iOS1.0.0 build10 completed successfully from merged commit6fe6374; downloading for Apple validation and TestFlight-only upload.

- EAS7d89e403-472e-4698-bb32-59c5a55e788f FINISHED at2026-09-17T13:23:57.427Z; source6fe63746017004775ea057a1e9ed672707b31b31; clean tree when archived.

Next: Validate IPA version/bundle metadata, upload through Apple, wait for VALID and assign existing TestFlight group; leave App Review build7 selected.

### 179. apple.widget-testflight — in_progress

2026-09-17T15:27:51+00:00 · observed · agent

Apple altool validation passed with no errors for signed iOS1.0.0 build10. Direct upload of that IPA started; no EAS Submit job was created.

- VERIFY SUCCEEDED at2026-09-17T15:26:24.472Z; IPA SHA2569683fcc4f292bd0c9dcd6adece68c82ae32f13401db7a79e6c0dd1c84199834e; app and widget both1.0.0(10).

Next: Await upload receipt, then Apple VALID processing and existing Release QA group availability; preserve App Review build7.

### 180. apple.widget-testflight — waiting_provider

2026-09-17T15:32:25+00:00 · observed · provider

Apple accepted iOS1.0.0 build10 upload with no errors; TestFlight processing pending. App Review build7 has not been changed.

- Delivery UUIDc4806ea6-c3cb-4baf-a700-6c6f92706fd4; UPLOAD SUCCEEDED at2026-09-17T15:31:47.272Z; 19277637bytes; EAS7d89e403-472e-4698-bb32-59c5a55e788f from merged6fe6374.

Next: Wait for Apple build10 VALID, add notes and existing Release QA group, verify IN_BETA_TESTING and unchanged review build7.

### 181. apple.widget-testflight — done

2026-09-17T15:37:10+00:00 · observed · agent

iOS1.0.0(10) is VALID and IN_BETA_TESTING in existing Release QA group. PR100 merged; App Store version1.0.0 still selects build7 and original review remains WAITING_FOR_REVIEW.

- Apple build/delivery c4806ea6-c3cb-4baf-a700-6c6f92706fd4; EAS7d89e403-472e-4698-bb32-59c5a55e788f; source6fe63746017004775ea057a1e9ed672707b31b31; group312a8585-2ca2-413e-bb5f-75d0ba487e13 includes build10 and retains7/6; review4f28761f-3096-4f0d-aa37-df83332f818f submitted2026-09-17T04:33:40.475Z unchanged; store/widget-layout-verification.json.

### 182. apple.widget-refresh — in_progress

2026-09-17T22:24:21+00:00 · observed · agent

Implement centered widget content and foreground app-to-widget reading handoff; owner requested merge and replacement TestFlight build.

- Branch codex/widget-centering-refresh; design gate 39 passed; app TypeScript passed; widget Swift compiled for iOS simulator.

Next: Complete tests, merge PR, create signed production iOS build with App Groups and upload to TestFlight.

### 183. apple.widget-refresh — in_progress

2026-09-17T22:41:04+00:00 · observed · agent

PR 103 merged; 214 tests, design gate, TypeScript and WidgetKit simulator compilation passed.

- Merge 925e6de59a2bc354686cf6602c8e0bd005f748b7; GitHub checks passed; production iOS build/signing started from merged code.

Next: Refresh matching App Groups provisioning and finish signed iOS build, upload and verify TestFlight availability.

### 184. apple.widget-refresh-signing — waiting_user

2026-09-17T22:48:06+00:00 · observed · user

Apple Developer login required to register and assign the new App Group; API key cannot configure this capability assignment.

- PR103 merged; EAS reserved build11 but stopped at Apple password prompt before creating a cloud build. Chrome and Codex browser Developer sessions are signed out. No password or verification code requested in chat.

Next: Owner signs in to Apple Developer in the prepared Codex browser tab. Then register group.com.astrojams.newsworthy.widgets, assign it to both bundle IDs, refresh profiles with API credentials, rebuild and upload to TestFlight.

### 185. apple.widget-refresh — waiting_user

2026-09-17T22:51:27+00:00 · observed · user

Widget fixes merged in PR103. 214 tests passed; standalone native iOS content verified in light/dark, score3/10, hidden title and AX5 text. TestFlight waits for Apple Developer login to set up shared storage.

- store/widget-refresh-verification.json; source925e6de; EAS reserved11 but no cloud build/upload created. Existing App Review remains WAITING_FOR_REVIEW.

Next: Sign in to Apple Developer in the prepared Codex browser. Agent then assigns App Group, refreshes signing and completes TestFlight build/upload.

### 186. apple.widget-refresh-signing — in_progress

2026-09-17T23:05:35+00:00 · observed · agent

Owner reported Apple sign-in complete; authenticated Developer account for team CWQ9AWJF8T verified in browser. Registering widget App Group and updating profiles.

Next: Assign group to main app and widget, refresh provisioning, then build.

### 187. apple.widget-refresh-signing — in_progress

2026-09-17T23:10:52+00:00 · observed · agent

Registered group.com.astrojams.newsworthy.widgets and saved assignment to both app and widget bundle IDs in Apple Developer. Existing API credentials are now refreshing provisioning for production EAS build.

- Apple Developer UI confirmed one selected App Group on each identifier and returned to identifier list after save; group identifier YN5LD3TTQS.

Next: Verify regenerated profiles and signed archive contain the App Group.

### 188. apple.widget-refresh — in_progress

2026-09-17T23:21:38+00:00 · observed · agent

Widget centering and foreground refresh fixes are merged in PR103; current release branch is based on main 43fc2e2. App Group setup completed. Fresh npm test run passed all214 tests including web export; production EAS preparation underway.

- PR103; PR104; store/widget-refresh-verification.json; npm test passed 214/214 on 2026-09-18.

Next: Finish EAS build, verify both signed App Group entitlements, upload to TestFlight, then read back beta availability.

### 189. apple.widget-refresh-signing — done

2026-09-18T01:14:45+00:00 · observed · agent

App Group registered and assigned to both targets; EAS regenerated both active provisioning profiles using the existing ASC API key.

- Main profile8FF85X8C9R and widget profileV8KCVRBSMJ; main profile decoded with exact group.com.astrojams.newsworthy.widgets entitlement. EAS confirmed credentials ready.

### 190. apple.widget-refresh-build — failed

2026-09-18T01:14:46+00:00 · observed · agent

EAS reserved build12 and refreshed profiles, but local source archive upload failed with ENOTFOUND api.expo.dev before returning a cloud build ID.

- Production EAS command exited1; compressed archive1.6MB, metadata and tarball upload failed.

Next: Confirm restored DNS and no cloud build; retry production build with existing refreshed credentials.

### 191. apple.widget-refresh-build — in_progress

2026-09-18T01:18:45+00:00 · observed · agent

Connection restored; Expo build list still shows10 as latest, confirming failed build12 upload created no cloud build. Retried production build noninteractively with both refreshed profiles.

- EAS build list readback; profile8FF85X8C9R and profileV8KCVRBSMJ decoded with matching widget App Group entitlements.

Next: Wait for cloud build ID and completion; verify archive before Apple upload.

### 192. apple.widget-refresh-build — in_progress

2026-09-18T01:32:49+00:00 · observed · agent

Retry reserved build13 and passed both app and widget signing checks; source archive upload underway.

- EAS production noninteractive output; refreshed profiles8FF85X8C9R and V8KCVRBSMJ active.

Next: Capture cloud build ID and monitor through artifact completion.

### 193. apple.widget-refresh-build — waiting_provider

2026-09-18T20:02:45+00:00 · observed · provider

Production iOS build13 was created on EAS after source upload succeeded. Fingerprint upload reported ECONNRESET but cloud build creation succeeded.

- https://expo.dev/accounts/astrojams1/projects/newsworthy/builds/8b146213-5d8c-4aa8-8818-cbeb7bb02311

Next: Verify cloud build completion and signed artifact.

### 194. apple.widget-refresh-upload — in_progress

2026-09-18T20:02:46+00:00 · observed · agent

Queuing EAS cloud submission for exact build13 so Apple upload can continue with local computer off. Initial submission command failed at GraphQL access with ENOTFOUND; retry underway after DNS recovered.

- Build8b146213-5d8c-4aa8-8818-cbeb7bb02311; first EAS submit exited1 before scheduling.

Next: Confirm submission ID and server-side build dependency; then notify owner computer can be shut down.

### 195. apple.widget-refresh-build — done

2026-09-18T20:12:28+00:00 · observed · agent

Production iOS1.0.0 build13 finished successfully. Signed IPA verified for app and widget identifiers, build number, matching App Group entitlements and embedded profiles. Native bridge and WidgetKit linkage present in app binary.

- EAS build8b146213-5d8c-4aa8-8818-cbeb7bb02311; SHA256 d1d1f8ea7a3b6f2f41d0478dbd86ac3954292c8f33561f404d95784eccb47ca6; source548a13e74ea474013ae6e1da7215690ed397c73e (release-record changes only after merged code).

### 196. apple.widget-refresh-upload — waiting_provider

2026-09-18T20:12:29+00:00 · observed · provider

EAS accepted cloud submission of exact build13 to Apple using existing API key. Computer may shut down; upload and Apple processing continue remotely. TestFlight availability is not yet verified.

- https://expo.dev/accounts/astrojams1/projects/newsworthy/submissions/d3229050-7764-4051-a630-996b01670668

Next: Read submission completion and App Store Connect build13 processing; save beta notes and ensure Release QA group availability, preserving App Review build7.

### 197. apple.widget-refresh-upload — done

2026-09-18T20:14:42+00:00 · observed · agent

EAS cloud submission of build13 finished successfully with no error. Apple upload complete; TestFlight processing/availability remains a separate gate.

- Submissiond3229050-7764-4051-a630-996b01670668 statusFINISHED,error:null; original App Review version still WAITING_FOR_REVIEW with build7.

### 198. apple.widget-refresh-testflight — waiting_provider

2026-09-18T20:14:44+00:00 · observed · provider

Build13 upload complete; awaiting Apple processing and TestFlight availability readback.

- EAS submissiond3229050-7764-4051-a630-996b01670668 FINISHED; build13 not yet in initial Apple build-list readback.

Next: Read Apple build13 processing, add beta test notes and ensure Release QA availability.

### 199. apple.widget-refresh-testflight — done

2026-09-18T20:18:03+00:00 · observed · agent

Apple build13 processed VALID and internal state IN_BETA_TESTING. Beta notes saved; existing Release QA group assignment returned204. Physical widget checks remain pending user testing.

- Apple build0fe8e3e6-81cc-40a6-a539-38e70d97e9cd; beta localization27b6e9e7-662d-4e5f-9afd-945bfd6fe496; group312a8585-2ca2-413e-bb5f-75d0ba487e13.

### 200. apple.widget-refresh — done

2026-09-18T20:18:05+00:00 · observed · agent

Centering and app-to-widget refresh fixes merged in PR103 and released to TestFlight1.0.0 build13. Original App Review build7 remains WAITING_FOR_REVIEW. Native simulator layout checks and signed IPA verification recorded; physical-device widget synchronization and Android launcher checks remain untested.

- PR103; EAS build8b146213-5d8c-4aa8-8818-cbeb7bb02311; Apple build0fe8e3e6-81cc-40a6-a539-38e70d97e9cd IN_BETA_TESTING; store/widget-refresh-verification.json.

### 201. design.quiet-reading-status — in_progress

2026-09-20T09:41:10+00:00 · observed · agent

Main-screen Saved reading label originated in PR75; PR106 removed it after TestFlight build13. Remaining saved and waiting copy removed from both widget sources; approved-copy regression gate added.

- Fetched origin/main 02eb9e1; EAS latest finished iOS build13 from548a13e; 45 design checks pass.

Next: Complete npm test, PR and replacement TestFlight build. Native installed-app and actual WidgetKit/Android launcher verification remains untested.

### 202. design.quiet-reading-status — in_progress

2026-09-20T09:52:50+00:00 · observed · agent

Approved-copy design gate45 passed; TypeScript passed; production WidgetKit source compiled. First npm test run passed224 of226: local web export omitted index.html, causing two404 failures; re-exporting with correct workspace dependency links and cleared cache.

- store/quiet-copy-verification.json; full test log and native compile inspected locally.

Next: Verify web export includes home route, rerun npm test, push PR, finish replacement TestFlight build. Actual native UI remains untested.

### 203. design.quiet-reading-status — done

2026-09-20T10:21:51+00:00 · observed · agent

Removed remaining unsolicited widget saved/waiting copy. Approved-copy regression gate45 and full suite226 pass in clean CI, as do TypeScript, native exports and prebuild. Production WidgetKit source compiles; actual updated native visuals remain unverified.

- PR111; GitHub CI35504520827; store/quiet-copy-verification.json

### 204. apple.quiet-reading-build — waiting_provider

2026-09-20T10:21:58+00:00 · observed · provider

Replacement iOS build14 created on EAS from committed application source005bfe7, including the main-screen removal missing from TestFlight13.

- EAS build47548539-5a58-4e33-8e39-73ff6bbcf1a6; store/quiet-copy-verification.json

Next: Inspect completed IPA, upload exact build14 to TestFlight, verify availability. Actual physical-device and WidgetKit states remain untested.

### 205. apple.quiet-reading-build — done

2026-09-20T11:52:23+00:00 · observed · agent

iOS1.0.0 build14 finished. Downloaded IPA verified for both bundle IDs/build14, matching App Group entitlements and profiles. Compiled main app lacks old loading/saved copy; widget lacks old waiting/connection and saved accessibility copy.

- EAS47548539-5a58-4e33-8e39-73ff6bbcf1a6; SHA25636eaf6a8d8a1a239d4c4064f7304ff8475662655fcd67e4560d3bc29ddb04bbb; store/quiet-copy-verification.json

### 206. apple.quiet-reading-upload — in_progress

2026-09-20T11:52:27+00:00 · observed · agent

First noninteractive submit found no attached Expo submission key. Existing local Apple key recovered from earlier release setup; retrying exact build14 cloud submission. API confirms existing review build7 remains WAITING_FOR_REVIEW.

- Local submit log; fresh Apple API readback; existing release credential reference reused without creating a key.

Next: Read EAS submission result, then Apple processing state and existing Release QA availability.

### 207. apple.quiet-reading-upload — waiting_provider

2026-09-20T11:56:51+00:00 · observed · provider

EAS accepted submission of exact iOS build14 using the existing local Apple key. App source is identical to merged PR111; upload completion and Apple processing remain separate.

- Submission749e28ca-b0f6-47dc-8597-bbf7fb0a781c; build47548539-5a58-4e33-8e39-73ff6bbcf1a6

Next: Read submission completion, Apple build14 processing and existing Release QA group availability.

### 208. apple.quiet-reading-upload — done

2026-09-20T12:12:41+00:00 · observed · agent

EAS submission749e28ca-b0f6-47dc-8597-bbf7fb0a781c finished successfully. Apple processed iOS build14 VALID.

- EAS submission readback FINISHED/error null; Apple builda3547c29-b153-4571-851a-b29ff6ab701a VALID.

### 209. apple.quiet-reading-testflight — done

2026-09-20T12:12:44+00:00 · observed · agent

iOS1.0.0 build14 is IN_BETA_TESTING. Existing Release QA group assignment accepted; test notes saved and read back. Build7 remains WAITING_FOR_REVIEW. Device installation and actual updated native UI still require verification.

- Fresh Apple API readback; store/quiet-copy-verification.json; merged PR111.

### 210. apple.review — in_progress

2026-09-21T09:59:25+00:00 · user_reported · agent

Owner supplied September21 Guideline4.2 minimum-functionality rejection of build7. Earlier Waiting for Review state is superseded. Reconsideration reply authorized, unsent.

- store/apple-4.2-reconsideration.md; owner-pasted Apple message and SEND IT instruction

Next: Restore browser control, check conversation for existing reply, send authorized text once and verify readback.

### 211. apple.review — waiting_provider

2026-09-21T10:00:57+00:00 · user_reported · provider

Owner reports submitting the authorized Guideline4.2 reconsideration reply. Provider message and review-state readback remain pending; do not send a duplicate.

- store/apple-4.2-reconsideration.md; owner message: I submitted the reply.

Next: Read Apple response and exact review state when browser access returns. Continue separate account readiness gates.

### 212. apple.review-state — done

2026-09-21T10:07:25+00:00 · observed · agent

Fresh Apple API reads return version REJECTED and submission UNRESOLVED_ISSUES after the owner reported replying. A reply has not re-queued this submission.

- GET appStoreVersions/267c6f52-d22d-4cb0-bb4c-d22f280b4499 and reviewSubmissions/4f28761f-3096-4f0d-aa37-df83332f818f returned HTTP200; store/release.json

### 213. story-age.native — todo

2026-09-22T11:24:28+00:00 · observed · agent

Story-age source adds local age formatting to Expo and both widgets; replacement native package and visual parity remain unverified.

- docs/story-age.md; store/story-age-verification.json

Next: Build replacement native packages and verify both widget sizes, themes, score 10, enlarged text, resizing and offline age transitions.

### 214. apple.testflight-15 — in_progress

2026-09-22T11:50:51+00:00 · observed · agent

Owner requested updated TestFlight. Packaging clean origin/main 65cafc3 with merged widget alignment and story-age changes as next iOS production build. Existing latest TestFlight build is 14.

- User request 2026-09-22; EAS latest-build readback; source origin/main 65cafc3.

Next: Run release checks, build signed iOS package, upload exact build and verify existing Release QA availability; record native-device verification limits.

### 215. apple.testflight-15 — waiting_provider

2026-09-22T11:53:26+00:00 · observed · provider

EAS is compiling iOS 1.0.0 build15 from origin/main 65cafc3. Application source is clean; only ledger edits were present during archive preparation. Tests passed256, skipped1; design, TypeScript and mobile configuration checks passed.

- EAS build2f8440c5-571b-4aa7-bf6d-3569e0fff3b6; production profile; source65cafc3cd39855977c9ff4d03329a10114c266a8.

Next: Verify finished signed package, upload exact build15 and read back Apple processing and Release QA group status.

### 216. apple.testflight-15-build — done

2026-09-22T11:59:02+00:00 · observed · agent

EAS finished signed iOS1.0.0 build15 at2026-09-22T11:57:52Z from merged main65cafc3.

- EAS2f8440c5-571b-4aa7-bf6d-3569e0fff3b6 FINISHED; exact source65cafc3cd39855977c9ff4d03329a10114c266a8; production profile.

### 217. apple.testflight-15-upload — in_progress

2026-09-22T12:00:40+00:00 · observed · agent

Downloaded IPA passes ZIP integrity; main app and widget both1.0.0(15), expected bundle identifiers, matching signed App Groups and embedded provisioning entitlements. Submitting exact EAS build15.

- store/testflight-15.json; SHA256809403621664382a6d30192afcde7451b71f5e4c0a18d8e44d06f1c461acc1b8.

Next: Read submission receipt, Apple processing state and Release QA availability.

### 218. apple.testflight-15-upload — waiting_provider

2026-09-22T12:01:20+00:00 · observed · provider

EAS accepted upload submission of exact iOS1.0.0 build15 using the existing Apple key.

- Submission12c4aa47-2b07-4b04-801d-e4d3d1bed202; build2f8440c5-571b-4aa7-bf6d-3569e0fff3b6.

Next: Wait for upload completion and Apple VALID; add processed build15 to existing Release QA group and save beta notes.

### 219. apple.testflight-15-upload — done

2026-09-22T12:06:00+00:00 · observed · agent

EAS submission12c4aa47 completed FINISHED with no error. Parallel Apple preflight validation found build15 already uploaded and returned redundant-binary409; no direct upload or second submission was attempted.

- Fresh EAS submission readback; Apple altool validation result; store/testflight-15.json.

### 220. apple.testflight-15 — waiting_provider

2026-09-22T12:06:20+00:00 · observed · provider

Build15 upload finished successfully. Apple has received the binary, but the build15 API resource is not visible yet while processing. Existing Release QA group and membership confirmed.

- EAS submission12c4aa47 FINISHED; Apple redundant-build preflight response; build15 API list empty at2026-09-22T12:06Z.

Next: Read processed build15, save test notes and assign to Release QA; verify IN_BETA_TESTING.

### 221. apple.testflight-15 — done

2026-09-22T12:10:38+00:00 · observed · agent

iOS1.0.0 build15 processed VALID and is IN_BETA_TESTING. Existing Release QA group contains it and beta notes are saved and verified. Physical-device installation and new native visual states remain unverified.

- Apple buildcdc91a98-a0a3-4ce0-8958-7884c990da8d; group312a8585-2ca2-413e-bb5f-75d0ba487e13; readback2026-09-22T12:10:04Z; store/testflight-15.json.

### 222. apple.testflight-16 — in_progress

2026-09-22T16:24:24+00:00 · observed · agent

Owner requested fresh TestFlight. Preparing latest fetched main 8bfea2d with appearance settings, opt-in notification controls and sentence-age fix; existing latest build is 15.

- User request 2026-09-23; EAS build list; origin/main 8bfea2d.

Next: Finish checks, create signed iOS production build, upload exact artifact and verify availability in existing Release QA group.

### 223. apple.testflight-16 — waiting_provider

2026-09-22T16:25:47+00:00 · observed · provider

EAS accepted iOS 1.0.0 build 16 from latest main 8bfea2d. Tests passed 277 with one skipped, all 67 design checks, TypeScript, mobile configuration and live endpoints passed.

- EAS fdf9d5e5-54fd-4579-97fb-0a990c159ee3; production profile; clean application source, release-ledger edits in archive.

Next: Inspect finished signed IPA, upload exact build 16, verify Apple processing and Release QA group.

### 224. apple.testflight-16 — failed

2026-09-22T16:29:22+00:00 · observed · agent

EAS build 16 failed: existing app provisioning profile lacks Push Notifications capability and aps-environment entitlement required by the merged expo-notifications feature.

- EAS fdf9d5e5-54fd-4579-97fb-0a990c159ee3 XCODE_BUILD_ERROR; application source 8bfea2d.

Next: Enable required app capability and refresh existing signing profile, then rebuild and verify the replacement. EAS APNs delivery key is separately absent.

### 225. apple.testflight-17 — failed

2026-09-22T16:31:32+00:00 · observed · agent

Canceled retry build 17 because installed EAS skipped Apple authentication in non-interactive mode and reused the same profile. Cancellation confirmed.

- EAS 9fb326e4-37aa-4375-83a0-0e67548c790c cancellation succeeded; no upload.

Next: Complete explicit credential configuration using the existing ASC key, verify push capability and profile entitlements, then rebuild.

### 226. apple.push-signing — done

2026-09-22T16:36:25+00:00 · observed · agent

Direct Apple API enabled PUSH_NOTIFICATIONS after EAS reported a non-persisted capability change. Replacement profile G6W87MV6Y4 includes production aps-environment and the existing widgets App Group; exact profile bytes assigned and read back from EAS. Existing distribution certificate reused.

- Apple bundle TQHNQXNM9M capability readback; signed provisioning profile decoded and assertions passed; EAS assigned profile bytes matched Apple.

### 227. apple.testflight-18 — waiting_provider

2026-09-22T16:37:52+00:00 · observed · provider

Replacement iOS 1.0.0 build 18 accepted with the verified signing profile. Same clean application source main 8bfea2d; only release evidence changed.

- EAS a9d8b5be-4634-4df0-a4da-e5d90e5f2a56; profile G6W87MV6Y4 verified production APNs and widget App Group.

Next: Verify signed IPA, submit exact build 18 and read back TestFlight availability.

### 228. apple.testflight-18-build — done

2026-09-22T16:44:18+00:00 · observed · agent

EAS finished iOS 1.0.0 build 18 successfully after the signing repair.

- EAS a9d8b5be-4634-4df0-a4da-e5d90e5f2a56 FINISHED at 2026-09-22T16:43:23Z; main 8bfea2d.

### 229. apple.testflight-18-upload — in_progress

2026-09-22T16:46:21+00:00 · observed · agent

Downloaded IPA passes ZIP integrity; app and widget report 1.0.0 (18), expected bundle IDs and matching App Groups. Signed app and provisioning profile both include production APNs entitlement. Submitting exact EAS build 18.

- store/testflight-18.json; SHA256 5144e55ff0fe726cd994684a4dbdefa7aa804bbc4a181b34a9293b8d8110b3dd.

Next: Verify upload receipt, Apple processing and Release QA availability.

### 230. apple.testflight-18-upload — waiting_provider

2026-09-22T16:47:28+00:00 · observed · provider

EAS accepted exact build 18 submission using the existing Apple API key.

- Submission 801f9470-4d61-41a7-9299-5e6989823110; build a9d8b5be-4634-4df0-a4da-e5d90e5f2a56.

Next: Wait for upload completion and Apple VALID; save beta notes and attach to Release QA.

### 231. apple.testflight-18-provenance — done

2026-09-22T16:48:58+00:00 · observed · agent

Application source remains main 8bfea2d. Archive dirty-tree inventory also included an EAS-generated empty root app.json in addition to release records; nested apps/client app config was unchanged. The empty root scaffolding was removed after inspection.

- store/testflight-18.json; root scaffold content was an empty expo object; no diff to apps/client or mobile.release.json.

### 232. apple.testflight-18-upload — in_progress

2026-09-22T16:52:23+00:00 · observed · agent

Apple altool validation succeeded. EAS submission remained IN_QUEUE for over five minutes; canceled it and verified CANCELED before starting direct Apple upload of the verified IPA.

- EAS submission 801f9470-4d61-41a7-9299-5e6989823110 CANCELED; Apple VERIFY SUCCEEDED; store/testflight-18.json.

Next: Read direct upload receipt and Apple processing; assign build 18 to Release QA.

### 233. apple.testflight-18-upload — done

2026-09-22T16:55:14+00:00 · observed · agent

Apple direct upload succeeded for verified iOS 1.0.0 build 18.

- Delivery UUID 83b11cd7-1828-4859-9fb4-40b6a9e6f938; 19596640 bytes; Apple UPLOAD SUCCEEDED at 2026-09-22T16:54:25Z.

### 234. apple.testflight-18 — waiting_provider

2026-09-22T16:55:14+00:00 · observed · provider

Apple accepted build 18 upload; waiting for processing before assigning to existing Release QA.

- Delivery UUID 83b11cd7-1828-4859-9fb4-40b6a9e6f938; upload succeeded; build API resource not visible yet.

Next: Read build 18 VALID, save beta notes, attach to Release QA and verify IN_BETA_TESTING.

### 235. apple.testflight-18 — done

2026-09-22T16:59:22+00:00 · observed · agent

iOS 1.0.0 build 18 is VALID and IN_BETA_TESTING in existing Release QA with one tester. Beta notes saved and verified. APNs delivery key remains absent and physical-device verification is pending.

- Apple build 83b11cd7-1828-4859-9fb4-40b6a9e6f938; group 312a8585-2ca2-413e-bb5f-75d0ba487e13; readback 2026-09-22T16:58:52Z; store/testflight-18.json.

### 236. ui.settings-feedback — waiting_verification

2026-09-22T20:15:37.499Z · observed · agent

Settings source fix: navigation materials follow app appearance, stale deep-link back override cleared, and notification saves use stable text below controls. 282 tests and 70 design checks passed, TypeScript and web export passed. Native Expo Go iOS 18.3.1 settings/navigation/permission-denial checks passed; iOS 26 glass, successful real push saves, Android and replacement release build remain unverified.

- store/settings-feedback-verification.json
- store/source/settings-feedback/

Next: Ship a replacement native build and verify iOS 26 transitions plus successful notification toggle/threshold saves on device; verify Android and enlarged native text.

### 237. ui.settings-feedback — in_progress

2026-09-22T22:24:58+00:00 · observed · agent

Settings source fix: navigation materials follow app appearance, stale deep-link back override cleared, and notification saves use stable text below controls. 282 tests and 70 design checks passed, TypeScript and web export passed. Native Expo Go iOS 18.3.1 settings/navigation/permission-denial checks passed; iOS 26 glass, successful real push saves, Android and replacement release build remain unverified. Owner now requests a TestFlight replacement; using the supported ledger state while retaining the earlier event.

- store/settings-feedback-verification.json
- store/source/settings-feedback/

Next: Ship a replacement native build and verify iOS 26 transitions plus successful notification toggle/threshold saves on device; verify Android and enlarged native text.

### 238. apple.testflight-settings — in_progress

2026-09-22T22:24:58+00:00 · observed · agent

Owner requests Settings fixes in TestFlight. PR123 passed CI; preparing the merged source and a signed production iOS build for existing Release QA.

- User request: add to testflight; PR123 checks passed; Apple latest build18 VALID and IN_BETA_TESTING.

Next: Complete copy review, merge PR123, build exact merged source, verify signed archive and upload to Apple.

### 239. apple.testflight-settings — waiting_provider

2026-09-22T22:30:51+00:00 · observed · provider

PR123 merged as a694734. EAS accepted iOS production build19 from clean application source; credentials and archive upload succeeded.

- store/testflight-19.json; /tmp/newsworthy-settings/build.json

Next: Wait for build19 to finish, download and verify IPA and entitlements, then upload and attach to existing Release QA.

### 240. web.deploy — done

2026-09-22T22:34:07+00:00 · observed · agent

Merged Settings fixes a694734 are deployed on production. Health and database checks passed; current reading, Settings, privacy and support responded successfully. Browser check passed dark appearance, back navigation and reopening Settings.

- Production /healthz git_commit a694734; supported in-app browser inspected /settings and / on September23.

### 241. apple.testflight-settings — in_progress

2026-09-22T22:36:58+00:00 · observed · agent

EAS finished signed iOS1.0.0 build19 successfully from merged Settings source a694734. Downloading the IPA for archive and Apple validation.

- EAS ab4371dd-b34f-419f-a652-22a91e5a5773 FINISHED; store/testflight-19.json.

Next: Verify the downloaded archive, app/widget signing and bundled Settings marker, then upload with the existing Apple API credential.

### 242. apple.testflight-settings — in_progress

2026-09-22T22:38:40+00:00 · observed · agent

Build19 IPA passed ZIP integrity, app/widget 1.0.0(19) metadata, matching App Groups and production push-entitlement checks. New Settings save-feedback marker is present in the release JavaScript bundle.

- store/testflight-19.json artifact SHA256 and verified bundle identifiers.

Next: Complete Apple preflight, upload the verified IPA, then wait for processing and attach Release QA.

### 243. apple.testflight-settings — in_progress

2026-09-22T22:40:15+00:00 · observed · agent

Apple preflight for build19 returned VERIFY SUCCEEDED; deep strict codesign verification passed. Uploading this exact verified IPA using the existing Apple API key.

- store/testflight-19.json; Apple altool preflight succeeded September23.

Next: Read upload receipt, wait for VALID processing, attach build19 to Release QA and verify availability.

### 244. apple.testflight-settings — waiting_provider

2026-09-22T22:41:53+00:00 · observed · provider

Apple accepted the verified iOS1.0.0(19) upload. Waiting for processing before Release QA assignment.

- Delivery UUID 07b4c611-13c5-4830-b018-fe861223d395; altool UPLOAD SUCCEEDED; store/testflight-19.json.

Next: Read build19 VALID, save beta notes, attach existing Release QA group and verify IN_BETA_TESTING.

### 245. apple.testflight-settings — in_progress

2026-09-22T22:46:25+00:00 · observed · agent

Apple processed build19 as VALID. Saving Settings test notes and attaching the existing Release QA group.

- Apple build07b4c611-13c5-4830-b018-fe861223d395, version19, processingState VALID readback.

Next: Verify group membership, saved notes and IN_BETA_TESTING; record final evidence and merge release-record PR.

### 246. apple.testflight-settings — done

2026-09-22T22:47:12+00:00 · observed · agent

iOS1.0.0(19) is VALID and IN_BETA_TESTING in Release QA with Settings fixes. Beta notes were saved and read back. Signed IPA and bundled feedback marker verified; App Review remains selected build7 and REJECTED.

- store/testflight-19.json; Apple build07b4c611-13c5-4830-b018-fe861223d395; EAS ab4371dd-b34f-419f-a652-22a91e5a5773.

### 247. ui.settings-feedback — waiting_user

2026-09-22T22:47:12+00:00 · observed · user

Settings fixes are available in TestFlight1.0.0(19). Automated and native iOS18.3.1 Expo Go checks passed. iOS26 Liquid Glass and physical-device notification setting saves remain unverified; APNs delivery key remains absent.

- store/settings-feedback-verification.json; store/testflight-19.json.

Next: Update to TestFlight1.0.0(19) and check Settings entry/exit, appearance changes and switch/threshold save feedback on iOS26; record observed results.

### 248. apple.notifications — in_progress

2026-09-23T23:06:34+00:00 · observed · agent

Owner authorized finishing notifications and resubmission after Apple upheld 4.2. Receipt checks, explicit rejection retries and notification-tap routing are implemented; 291 automated tests pass with one existing skip, and all 70 design checks pass. Apple and EAS have no existing push key. Browser registration is prepared for a production-only Newsworthy topic key and awaits security confirmation.

- September 24 Apple Developer and EAS key lists; local automated tests; branch codex/notification-release

Next: Configure approved APNs key, deploy tested backend, build and verify replacement on TestFlight, update privacy/metadata, then resubmit the changed build.

### 249. apple.privacy — done

2026-09-23T23:11:46+00:00 · observed · agent

Published notification disclosures: Device ID and Other Data Types for app functionality, linked to the user, not tracking. Existing Performance Data and Other Diagnostic Data remain. Apple readback shows all four published categories.

- App Store Connect App Privacy page, September 24; store/disclosures.md

### 250. apple.build — waiting_provider

2026-09-23T23:11:46+00:00 · observed · provider

EAS accepted production iOS build20 from application commit f0bfde4. Existing app/widget signing profiles were reused. Receipt and tap-routing fixes are included; APNs delivery key and physical-device testing are separate pending gates.

- https://expo.dev/accounts/astrojams1/projects/newsworthy/builds/7f4d8921-30c6-4db0-8461-1a90a53bcfcc

Next: Download finished IPA, verify signing/entitlements and upload to App Store Connect.

### 251. apple.build — in_progress

2026-09-23T23:13:29+00:00 · observed · agent

Build20 was canceled before upload to Apple because packaged privacy declarations also need the notification identifiers/settings and existing diagnostics. App Store Connect labels are already published. A replacement build will include the synchronized native manifest.

- EAS confirmed canceled build7f4d8921-30c6-4db0-8461-1a90a53bcfcc; app.config.js privacy manifest

Next: Finish checks for manifest alignment and start build21; never upload canceled build20.

### 252. apple.build — waiting_provider

2026-09-23T23:16:15+00:00 · observed · provider

EAS accepted replacement production iOS build21 from source2d7f56d, including notification tap routing and the corrected privacy manifest. Build20 remains canceled and must not be uploaded.

- https://expo.dev/accounts/astrojams1/projects/newsworthy/builds/150a6415-299a-4af3-995d-cb501703073a

Next: Verify finished IPA, upload to Apple, then verify TestFlight processing; configure push key and complete physical-device test before review.

### 253. web.deploy — done

2026-09-23T23:21:59+00:00 · observed · agent

PR127 merged as3a2f0e0; both GitHub checks passed. Vercel production alias now serves deploymentdpl_2d1c1kXXV4ej2Vp1r2znLRVW4DAT with receipt/retry fixes and updated privacy text. Home, Settings, current API, health and privacy return200.

- https://github.com/astrojams1/newsworthy/pull/127; Vercel Ready readback; production HTTP smoke checks September24

### 254. apple.build — done

2026-09-23T23:29:06+00:00 · observed · agent

Production iOS build 21 finished from 2d7f56d, matching merged PR127 application source. App and widget versions, production push entitlement, provisioning profiles, App Groups, privacy manifest, ZIP integrity and code signatures verified. Build 20 is canceled.

- store/testflight-21.json

### 255. apple.review — in_progress

2026-09-23T23:29:07+00:00 · observed · agent

App Review correspondence read back: the owner reconsideration was received, and Apple upheld Guideline 4.2 on September 23. Version remains REJECTED; build 7 is still selected. User authorized finishing notifications and resubmitting a changed build.

- September 24 signed-in App Store Connect correspondence; store/testflight-21.json

Next: Complete push-key configuration and physical delivery/tap verification, save revised review notes and listing, select valid build 21, then resubmit and verify Waiting for Review.

### 256. apple.notifications — waiting_user

2026-09-23T23:31:06+00:00 · observed · user

Notification code merged and deployed; 292 tests and 70 design checks passed. One iOS device is registered at threshold 5. No APNs delivery key exists in Apple or Expo; the production Newsworthy-specific key is prepared and awaits action-time security confirmation. Physical receipt and tap verification remain pending.

- store/testflight-21.json; store/user-actions.md

Next: Owner confirms the pending push-key question; agent creates/configures the key, sends a labeled test, and owner confirms physical receipt and opening on build 21.

### 257. apple.upload — waiting_provider

2026-09-23T23:32:46+00:00 · observed · provider

Apple validation and direct upload succeeded for build 21. Delivery UUID 6ce55c01-2cbf-4d35-b29f-b010df9502cb. Awaiting API build processing; selected App Review build remains 7.

- store/testflight-21.json

Next: Read Apple processing state, attach valid build 21 to Release QA, and verify beta notes/group membership.

### 258. apple.upload — done

2026-09-23T23:36:30+00:00 · observed · agent

Build 21 passed Apple validation and upload, then processed VALID as 6ce55c01-2cbf-4d35-b29f-b010df9502cb. App Review still selects rejected build 7; upload does not establish resubmission.

- store/testflight-21.json

### 259. apple.testflight — done

2026-09-23T23:36:30+00:00 · observed · agent

Build 21 is VALID and IN_BETA_TESTING in existing Release QA. Group association and beta notes read back successfully. Notes identify pending push-key configuration and request physical delivery/tap checks; no new invitation is required.

- store/testflight-21.json

### 260. apple.notifications — waiting_user

2026-09-23T23:36:30+00:00 · observed · user

Build 21 is ready in TestFlight and server fixes are live. Apple push-key creation/configuration awaits the pending security confirmation. One iOS device is registered; no real notification has been sent. iPhone Mirroring is available but currently reports the phone is in use.

- store/testflight-21.json; store/user-actions.md

Next: Confirm the prepared production Newsworthy push key. Agent configures Expo and tests using iPhone Mirroring once the phone is locked, or owner confirms labeled test receipt and opening.

### 261. apple.notifications — waiting_user

2026-09-23T23:37:29+00:00 · observed · user

Build 21 is in TestFlight and the server fixes are live. Push-key registration awaits action-time security confirmation; one iOS registration exists but no real push test has been sent. iPhone Mirroring first reported the phone in use, then computer control reported the Mac locked and automatic unlock unavailable.

- store/testflight-21.json; store/user-actions.md

Next: Confirm the prepared production Newsworthy push key and unlock the Mac. Agent configures Expo and tests through iPhone Mirroring with the phone locked, or owner confirms labeled test receipt/opening.

### 262. apple.notifications — in_progress

2026-09-23T23:47:45+00:00 · observed · agent

Owner confirmed creating and storing the Newsworthy production push key with Expo. Apple key M46ZV25ZUP created for production, topic com.astrojams.newsworthy only; EAS assigned it to Newsworthy. Key material is secured outside Git. iPhone Mirroring now works and build 21 installation is underway.

- Apple Developer registration and EAS credential assignment readback; physical TestFlight shows build 21 update

Next: Verify build 21 installation, send labeled push test, confirm provider receipt and physical notification opening, then update metadata and resubmit.

### 263. apple.notifications — done

2026-09-24T00:02:17+00:00 · observed · agent

Production-only Newsworthy topic APNs key configured in Expo with owner confirmation. Test ticket and APNs receipt both OK. Physical build21 installation, launch, Settings and registration removal/restoration verified; visual notification presentation/tap unobserved because Mac notification mirroring is disabled. Original enabled threshold5 setting restored.

- store/testflight-21.json

### 264. apple.review — waiting_provider

2026-09-24T00:02:17+00:00 · observed · provider

Build21 resubmitted with updated listing and review notes addressing4.2. Existing rejected item resolved then existing submission submitted. Apple independently reports version and submission WAITING_FOR_REVIEW; selected build21 verified.

- store/apple-review-build21.json

Next: Await Apple review; preserve this submission. Verify paid-sale readiness/public availability separately after approval.

### 265. apple.listing — done

2026-09-24T00:02:17+00:00 · observed · agent

EnglishUS description, subtitle, promotional text, keywords and URLs saved and read back. Review Notes describe optional notifications, setup, widgets, services, regions and historical build7 video; contact phone retained privately.

- store/listing.json; store/scripts/apple.mjs metadata and review-notes readback

### 266. apple.upload — done

2026-09-24T00:06:23+00:00 · observed · agent

Build 21 passed Apple validation/upload and processed VALID. It is now selected in the resubmitted review; both version and submission are WAITING_FOR_REVIEW.

- store/testflight-21.json; store/apple-review-build21.json

### 267. apple.testflight — done

2026-09-24T00:06:23+00:00 · observed · agent

Build 21 is VALID and IN_BETA_TESTING in Release QA. Updated notes document configured push credentials, provider acceptance and physical app/registration checks, with visual notification/tap unobserved. No new invitation is required.

- store/testflight-21.json

### 268. apple.review-state — done

2026-09-24T00:06:23+00:00 · observed · agent

Independent Apple API readbacks confirm version and existing review submission WAITING_FOR_REVIEW, with build 21 selected. The earlier rejected/unresolved state is historical.

- store/apple-review-build21.json

### 269. apple.release — waiting_provider

2026-09-24T00:06:23+00:00 · observed · provider

Build 21 is Waiting for Review. No public Apple release yet; paid agreement banking and legal-address correction remain separate gates.

- store/apple-review-build21.json; store/user-actions.md

Next: Obtain review approval, verify paid-sale account readiness, and verify public paid availability.

### 270. apple.address — waiting_provider

2026-09-24T00:14:58+00:00 · observed · provider

September24 Business still displays the obsolete legal address. Apple requested address proof September18; a September20 developer email acknowledges requested documents and promises review, without naming the specific case/document. Do not duplicate uploads or claim correction.

- Apple Business and signed-in Gmail support/receipt readbacks; private values excluded

Next: Await address-review response and verify the corrected legal record in Business.

### 271. apple.bank — waiting_user

2026-09-24T00:14:58+00:00 · observed · user

September24 Business still requests Add Bank Account, lists no payout account, and shows Paid Apps Agreement Pending User Info. W-9 and DSA remain Active.

- Signed-in Apple Business Agreements readback

Next: Owner adds and verifies payout details in Apple Business; agent then reads back Active status.

### 272. google.app — waiting_user

2026-09-24T00:14:58+00:00 · observed · user

September24 Play Console still disables Create app. Real Android-device and contact-phone verification tasks remain. Device details explicitly require the account owner.

- Play Console account8388544157780149515 Home/device-details readback

Next: Owner verifies a physical Android device using Play Console mobile app, then contact phone; agent creates the paid app once enabled.

### 273. google.build — in_progress

2026-09-24T00:14:58+00:00 · observed · agent

Previously verified AAB11 is historical. Its source predates Settings, notifications and subsequent native changes; it is not the current release candidate.

- git diff 8055d614e53f0665c3919b40a23d9fbaedcee90a..f4cdb7364a7639b8ed973f63619841d135b78114 -- apps/client; store/release.json

Next: Configure Firebase/FCM, build current source, verify AAB and native behavior before upload.

### 274. google.notifications — waiting_user

2026-09-24T00:14:58+00:00 · observed · user

Firebase account inventory has no Newsworthy project. Current app config has no googleServicesFile. Project creation is prepared at the Firebase terms checkbox, awaiting required legal-agreement confirmation; no project or credential was created.

- Signed-in Firebase inventory/create-project form; apps/client/app.config.js; https://docs.expo.dev/push-notifications/fcm-credentials/

Next: Confirm Firebase terms; agent completes project and Android registration, securely configures FCM delivery, then verifies the replacement app.

### 275. google.notifications — in_progress

2026-09-24T00:26:07+00:00 · observed · agent

Owner approved Firebase terms and scoped Android push access. Newsworthy Firebase project/app created on Spark with optional Analytics/Gemini disabled during setup. Dedicated FCM sender assigned in EAS; production/preview secret configuration file verified. Expo prebuild copies the correct Firebase package/project and enables the Google services Gradle plugin. No device delivery verified yet.

- Firebase Console project newsworthy-cad27; EAS credentials and environment readbacks; actual generated Android prebuild

Next: Build the current source, verify the Android app and notification registration/delivery on an available supported device.

### 276. google.build — in_progress

2026-09-24T00:32:09+00:00 · observed · provider

Current Android12 production AAB and matching preview APK are IN_PROGRESS in EAS from clean6c19cb9. Firebase config is supplied through EAS secret file; scoped FCM V1 credential assignment and enabled API were verified. AAB11 is historical.

- store/android-notifications-12.json; EAS3048aa1e-7330-42a1-bbdd-8fcc32448f3f and40920bd4-d852-47a1-9dc4-4d98fcf74871

Next: Wait on these build IDs, verify downloaded AAB/APK, then install/test the preview.

### 277. google.build — done

2026-09-24T05:05:44+00:00 · observed · agent

Android production AAB12 and matching preview APK12 finished from clean source 6c19cb9. Production artifact downloaded and SHA-256/ZIP integrity verified; matching APK installation and delivery QA continue separately.

- store/android-notifications-12.json

Next: Complete Android native notification verification, then upload AAB12 when Google allows app creation.

### 278. apple.review — waiting_user

2026-09-24T05:15:02+00:00 · observed · user

Build21 is REJECTED / UNRESOLVED_ISSUES. New September24 message requests Guideline2.1 physical-device demonstration on latest OS and six-part information. Existing video is build7; connected phone unavailable and last metadata is iOS26.6.2.

- store/apple-review-build21-followup.md

Next: Make a current physical iPhone available on the latest OS and capture build21 launch, reading, Settings/notifications and widgets; agent can prepare reply/Notes and resume review afterward.

### 279. google.notifications — done

2026-09-24T05:27:50+00:00 · observed · agent

Dedicated FCM sender configured in EAS. APK12 on API35 emulator passed permission/default8, server registration, Expo/FCM receipts, visible notification and cold-start tap to reading. Notifications turned off and test registration removed. Physical Android verification remains separate.

- store/android-notifications-12.json

Next: Repeat delivery and normal use on a physical Android device before Play testing; Google account device verification still requires the owner.

### 280. google.build — done

2026-09-24T05:28:12+00:00 · observed · agent

Android production AAB12 and matching preview APK12 finished from clean source 6c19cb9. Both artifacts downloaded and SHA-256/ZIP verified; APK installed as versionCode12 and native notification checks completed in emulator scope.

- store/android-notifications-12.json

Next: Upload AAB12 when Google allows app creation; complete physical Android testing separately.

### 281. apple.review-state — done

2026-09-24T05:30:32+00:00 · observed · agent

Latest Apple API and browser readbacks confirm build21 selected, version REJECTED and submission UNRESOLVED_ISSUES. September24 message requests Guideline2.1 current physical-device video and six-part information. Earlier Waiting for Review receipt is historical.

- store/apple-review-build21-followup.md

### 282. apple.upload — done

2026-09-24T05:30:32+00:00 · observed · agent

Build21 passed Apple validation/upload and processed VALID; it remains selected. The successful submission was subsequently rejected under Guideline2.1; see the separate current review gate.

- store/apple-review-build21.json
- store/apple-review-build21-followup.md

### 283. apple.gallery-current — in_progress

2026-09-24T05:41:58+00:00 · observed · agent

Current listing still uses historical build6 reading/footer screenshots. Fresh simulator-release build d182c9bd-fea2-4908-bf73-33d9eac5c1f1 is IN_PROGRESS from clean4f519f0 for current reading, Settings/notification and widget captures.

- store/design/current-gallery-brief.md

Next: Install finished simulator package, capture actual iPhone/iPad screens, render and verify replacement gallery, then upload and verify Apple assets.

### 284. apple.review — in_progress

2026-09-24T05:55:10+00:00 · user_reported · agent

Owner reports an updated physical-device recording in iCloud Drive. The September17 build7 video remains attached in the current review thread; the generic September24 rejection does not explain whether it was overlooked or insufficient.

- Owner message September24; App Review September17 message attachment Download control verified; fresh API readback confirms six-part Notes.

Next: Locate and inspect updated recording, verify its demonstrated build and flows, prepare matching reply and Notes, then resubmit and verify state.

### 285. apple.physical-recording-current — waiting_provider

2026-09-24T06:06:24+00:00 · observed · provider

Updated September24 recording located in iCloud Drive, 38951259 bytes advertised. Finder download and local copy remain at zero transferred bytes. Alternate iCloud web sign-in with the existing vault credential reports the Apple Account locked for security reasons; no recovery or credential change attempted.

- Finder Download Now status Zero KB of39.0MB; source remains dataless; iCloud web locked-account notice. Original September17 Apple attachment downloaded and SHA256 matches its posted manifest.

Next: Allow iCloud transfer to complete or use an owner-provided local copy; inspect actual footage before upload. Pending owner question asks whether phone upload is complete. Account recovery, if needed, remains owner-only.

### 286. apple.physical-recording-current — done

2026-09-24T06:20:53+00:00 · observed · agent

Updated physical iPhone recording inspected; continuous launch, reading, widgets, notification threshold change and appearance flow prepared and posted with six-part reply. OS and build number are not shown in footage; no fresh verification of those is claimed.

- store/apple-physical-review-video-2026-09-24.json; App Review message7, September24 2:17PM, one video attachment and Download control.

### 287. apple.review — waiting_provider

2026-09-24T06:20:53+00:00 · observed · provider

Build21 resubmitted after updated physical video and six-part response. Matching Notes saved/read back; Apple API confirms version and submission WAITING_FOR_REVIEW at06:19UTC.

- store/apple-review-resubmission-2026-09-24-video.json; store/apple-review-response-2026-09-24.md

Next: Await Apple review outcome; inspect its actual next message before assigning further owner actions. Paid agreement and Google device gates remain separate.

### 288. apple.review-state — done

2026-09-24T06:20:53+00:00 · observed · agent

Fresh Apple API confirms selected build21 and both version/submission WAITING_FOR_REVIEW after September24 video response; earlier rejected state is historical.

- store/apple-review-resubmission-2026-09-24-video.json

### 289. apple.settings-transition — in_progress

2026-09-24T07:55:54+00:00 · observed · agent

Owner iPhone recording of Settings push/pop shows four defects: flat header band snapping on push, square plate around the wordmark morphing into Back, wordmark enlarging then snapping after pop, and dark canvas wedges at iOS 26 rounded screen corners. Source fix: Settings on the reading gradient under a transparent bar, gradient transition canvas, iOS wordmark drawn by the page.

- Owner screen recording September24 (frames 13, 112, 129 matched to owner screenshots). design72 checks and npm test294 passed (one existing skip); web export Settings checked in Chromium. Not verified on a native build: iOS 26 and earlier-iOS transitions, scroll-edge blur under the Settings bar, wordmark alignment, Android.

Next: Verify push, pop and interactive back-swipe on a physical iOS 26 build (and earlier iOS if available) plus Android before claiming the transition fixed.

### 290. apple.settings-transition — in_progress

2026-09-24T08:46:29+00:00 · observed · agent

Owner iPhone recording of Settings push/pop shows four defects: flat header band snapping on push, square plate around the wordmark morphing into Back, wordmark enlarging then snapping after pop, and dark canvas wedges at iOS 26 rounded screen corners. Source fix: neutral Settings page under a transparent bar (owner removed the Settings gradient), gradient transition canvas, iOS wordmark drawn by the page.

- PR134. Owner screen recording September24 (frames 13, 112, 129 matched to owner screenshots). design72 checks passed; web export Settings checked in Chromium on the earlier gradient revision. Not verified on a native build: iOS 26 and earlier-iOS transitions, scroll-edge blur under the Settings bar, wordmark alignment, Android.

Next: Verify push, pop and interactive back-swipe on a physical iOS 26 build (and earlier iOS if available) plus Android before claiming the transition fixed.

### 291. apple.settings-transition — in_progress

2026-09-24T08:54:02+00:00 · observed · agent

Owner simulator test of PR134 showed no glass on the share/settings capsule or the back button. The transparent navigator canvas (corner-wedge fix) was the only change reaching both bars and is reverted; corner wedges are open again. Remaining fixes: transparent Settings bar over a neutral page, iOS wordmark drawn by the page.

- PR134; owner simulator report September24. design72 checks passed after revert. Glass restoration after the revert is not yet observed.

Next: Owner re-tests the reverted build in the simulator for glass, then push/pop and back-swipe on iOS 26; choose another approach for the corner wedges.

### 292. apple.settings-transition — in_progress

2026-09-24T09:33:42+00:00 · observed · agent

PR134 reduced at owner request to one fix: on iOS the wordmark is drawn by the reading screen instead of as a bar item, so no square plate morphs into Settings' Back button (and it no longer re-animates after the pop). Settings bar, Settings background and navigator canvas are back to main. The other defects from the September24 recording (header band on push, corner wedges on pop) remain open. Missing glass in the owner's simulator was not explained by this PR's diff and is unresolved.

- PR134; owner screen recording and simulator report September24. design70 checks passed. Not verified on a native build.

Next: Owner checks main and this branch in the same simulator for glass; verify the push to Settings on a physical iOS 26 build shows no plate around the wordmark.

### 293. apple.settings-transition — in_progress

2026-09-24T10:22:56+00:00 · observed · agent

PR134 now redesigns Settings at owner request, after a ChatGPT-style reference: a sheet on iOS/Android closed by an X with no title, sentence-case section titles, a leading icon on every row, Appearance and Notifications as pages inside the sheet, and link arrows on Privacy and Support. Opening Settings no longer pushes beside the reading, so the wordmark cannot morph into a back button; the page-drawn wordmark change is withdrawn. Missing glass in the owner's simulator is attributed by the owner to an older simulator without glass.

- PR134. design70 checks and npm test293 passed (one existing skip); web export overview, Appearance page, close, reload and deep link checked in Chromium in light and dark. Not verified on a native build: sheet presentation, glass close button, subpage navigation, icons, Android.

Next: Verify the Settings sheet on an iOS 26 build (glass X, swipe-down dismiss, Appearance and Notifications pages, notification save) and on Android before release.

### 294. apple.settings-transition — in_progress

2026-09-24T10:32:49+00:00 · observed · agent

PR134 Notifications page reworked at owner request: the switch is "High-score alerts" in its own section with an explanatory line, and the score picker is a separate "Threshold" section with the saved state beneath it. On the web the page redirects to the Settings overview.

- PR134. design70 checks and npm test passed. Not verified on a native build.

Next: Verify the Settings sheet on an iOS 26 build (glass X, swipe-down dismiss, Appearance and Notifications pages, alert switch and threshold saving) and on Android before release. Update App Review notes' "Notify me about high readings" wording for the next submission.

### 295. apple.settings-transition — in_progress

2026-09-24T10:39:58+00:00 · observed · agent

PR134 Notifications page revised at owner request: one group with the High-score alerts switch and a Threshold row that opens its own page of choices (5 to 10); the explanatory line stays below; the idle on/off status line is removed, leaving only Saving… while a change is in flight.

- PR134. design70 checks and preferences tests passed. Not verified on a native build.

Next: Verify the Settings sheet on an iOS 26 build (glass X, swipe-down dismiss, Appearance and Notifications pages, alert switch and threshold saving) and on Android before release. Update App Review notes' "Notify me about high readings" wording for the next submission.

### 296. apple.settings-transition — in_progress

2026-09-24T11:00:54+00:00 · observed · agent

Owner review of PR134 at 9790b65 found Close needed two clicks after a redirected web deep link (/settings/threshold). Fixed with router.dismissTo('/'); a Chromium test against the real server covers gear/close, page/back/close and direct links to /settings, /settings/notifications and /settings/threshold, and fails on the old handler. Owner verified on iPhone 16 Pro Max iOS 18.3 in Expo Go at 9790b65: sheet close/reopen, nested navigation, appearance switching and threshold selection while alerts are off.

- PR134 owner review comment 2026-09-24T10:55Z. npm test295 passed (one existing skip), design70 passed. dismissTo on native not re-verified after the change.

Next: Verify on an iOS 26 build (glass X, swipe-down dismissal, Close via dismissTo), Android, enlarged text and real alert delivery. Update App Review notes' "Notify me about high readings" wording for the next submission.

### 297. story-age.native — todo

2026-09-24T12:12:26+00:00 · observed · agent

PR137 replaces the story-age prefix with a bold "New:" on a sentence that opened its own development, for two hours after its reading was saved, in the app, the iOS widget (bold Text, timeline entry at expiry) and the Android widget (bold StyleSpan, 30-minute redraw). Prompt v16 raises the body budget to 135. Web export verified in Chromium; the Swift and Android widget sources were not compiled here (no Swift toolchain or Android SDK) and no native build has shown the label.

- PR137; store/story-age-verification.json; store/source/story-age/web-new-label.png; npm test 297 passed (Swift native test skipped without xcrun), design 71 passed.

Next: Build replacement native packages and verify on both widget sizes, light and dark, score 10 and enlarged text: bold "New:" on a new development, none on a re-report, and the label dropping at two hours (up to 30 minutes later on Android). Compile the Swift native test with xcrun.

### 298. web.settings-back-arrow — waiting_user

2026-09-24T15:26:01+00:00 · observed · user

Owner report: on the web, choosing a theme on Settings > Appearance did not recolour the header back arrow. Cause: react-native-web tints the navigator's arrow with an SVG filter under one fixed id (#tint-0), which a browser can keep painting in its first colour. Fix: on the web the Settings stack draws the app's BackIcon in the theme accent, colour carried in the image. Native headers unchanged.

- test/web-settings.test.js drives /settings/appearance in Chromium through Dark, Light, Dark and asserts the arrow's own stroke follows the theme with no fixed-id tint filter; it fails on the old header. test/surface-design.test.js pins the web headerLeft. Headless Chromium repainted the old arrow correctly in screenshots, so the stale paint itself was not reproduced here.

Next: Owner: in the browser where it was seen, open Settings > Appearance, switch Light/Dark and confirm the back arrow follows.

### 299. web.settings-trailing-marks — waiting_user

2026-09-25T08:25:21+00:00 · observed · user

Owner report: on the web, the Settings link arrow (Privacy, Support) looked too small and too high. Measured in Chromium: 8.7pt of ink beside 11.7pt capitals, ending above the baseline. Fix: every trailing mark (chevron, link arrow, check) sits in one 22pt slot, chevron drawn at 20 and arrow at 22, so each draws about 11pt of ink resting on the baseline. Icons consolidated into one glyph registry; sizes recorded in design/surfaces.json. iOS SF Symbol and Android rendering not measured on a device.

- test/web-settings.test.js measures rendered ink against the label's first capital and fails at the old 16/18 sizes
- test/surface-design.test.js checks recorded sizes and the shared slot on web, iOS and Android props

Next: Owner: open Settings on the web after deploy and confirm the arrows sit level with the labels; check iOS and Android in the next native build.

### 300. widget.appearance-choice — waiting_verification

2026-09-26T03:48:43+00:00 · observed · agent

Settings > Appearance in the apps gains a separate Widgets choice (Follow device, Light, Dark; Follow device by default). iOS stores it in the App Group and forces colorScheme on widget content and container background; Android stores it via a broadcast to RatingWidget and, only for a chosen Light or Dark, uses generated literal-colour gradients and text colours. Follow device keeps theme resources. Rendered-prop, design-contract and pixel-geometry tests pass; the Swift and Android sources were not compiled here (no Swift toolchain or Android SDK) and no native build has shown a forced widget.

- Branch claude/widget-appearance-control-pfap1k; test/preferences.test.js, test/widget-sync.test.js, test/surface-design.test.js mutations, test/widget-alignment.test.js geometry hash unchanged; store/story-age-verification.json

Next: Build native packages; on iOS and Android, both widget sizes: Light held with system Dark, Dark held with system Light, Follow device switching with the system, a change applied without reopening the widget picker, and an unset store (upgrade) following the device.

### 301. widget.appearance-choice — waiting_verification

2026-09-26T03:51:33+00:00 · observed · agent

Moved per owner: the widget appearance is no longer an app setting. On iOS 17+ it is the widget's own Appearance setting (Follow device, Light, Dark) under Edit Widget, beside Show app name, forcing colorScheme on content and container background. The app-side choice, native module functions and Android literal-colour resources were removed; Android widgets have no settings screen and still follow the system. Swift not compiled here; no device has shown a forced widget.

- Branch claude/widget-appearance-control-pfap1k; test/helpers/widget-contract.js and surface-design mutations; widget-alignment geometry hash unchanged

Next: Build iOS; on both widget sizes, Edit Widget > Appearance: Light held with system Dark, Dark held with system Light, Follow device switching; existing widgets default to Follow device. Decide whether Android gets a widget configuration screen.

### 302. widget.appearance-choice — waiting_verification

2026-09-26T04:09:44+00:00 · observed · agent

Widget settings are now one definition (design/widget-settings.json: Show app name, Appearance) offered on both platforms per widget: iOS 17+ Edit Widget, and a new Android settings screen (RatingWidgetConfigure) opened by the launcher on add (optional) and on reconfigure (Android 12+), styled like the app's Settings. Android hides the heading per widget and, only for a chosen Light or Dark, uses literal-colour gradients and text. Android resources linked with aapt2 (minSdk 24, android-35) and all four widget Java classes compiled with javac against android-35 and WorkManager 2.11.2; expo prebuild produced the manifest activity and provider configure entry with the real package. Swift not compiled (no toolchain); no emulator (no KVM); nothing seen on a device.

- test/widget-settings.test.js with nine rejection cases; design gate 85 passed; aapt2 link and javac in the session scratchpad; expo prebuild -p android

Next: On a device: iOS Edit Widget and Android widget settings for both sizes; Show app name off/on; Light held with system Dark and Dark with system Light; Follow device switching; Android 11 add flow keeps the widget when the screen is closed without Done; TalkBack reads switch and radio states.

### 303. widget.same-day-timestamp — waiting_verification

2026-09-26T13:07:53+00:00 · observed · agent

Widget timestamps drop the date for a reading saved today: iOS shows the time alone when the reading shares the timeline entry's day and adds a midnight entry so the date returns; Android uses DateFormat.getTimeInstance(SHORT) for today's reading and the date and time otherwise. Android widget Java compiled and resources linked (npm run check:android-widget). Swift not compiled (no toolchain); nothing seen on a device. Android redraws every 30 minutes, so after midnight the date can be missing for up to that interval.

- Branch claude/widget-date-time-logic-2ikz4z; test/surface-design.test.js same-day case; test/widget-alignment.test.js geometry hash unchanged; store/story-age-verification.json

Next: On a device: iOS small and medium widgets and both Android widgets show time only for today's reading and date plus time for an earlier one, including across midnight.

### 304. ui.onboarding — waiting_verification

2026-09-26T23:27:28+00:00 · observed · agent

Four-slide introduction (what a reading is, the scale, fading and New:, Settings) opens once on the first native launch and replays from Settings > About > Introduction; the website never opens it itself. Verified in the web export in Chromium at 390x844, light and dark (test/web-settings.test.js steps it through Next, Done and Skip). TypeScript passes. Not run on iOS or Android: first-launch push timing, fullScreenModal presentation, horizontal paging and the Notifications row on the last slide are unseen on a device.

- Branch claude/mobile-onboarding-slideshow-lcppcu; test/web-settings.test.js introduction case; test/preferences.test.js introduction row

Next: On iOS and Android: a fresh install opens the introduction over the reading once; Skip, Done and Android back return to the reading and it does not reopen on relaunch; Settings > Introduction replays it and returns to Settings; swipe paging and large text.

### 305. ui.onboarding — waiting_verification

2026-09-26T23:40:28+00:00 · observed · agent

Introduction now has six slides in the apps: score, scale, fading, a platform-specific widget slide (iOS: Edit > Add Widget; Android: Widgets) and an optional-alerts slide, then Settings; the web keeps four. Titles are 18-24 characters and every title sits at one height (y=441 at 390x844 on all slides, iOS, Android and web variants, light and dark, in Chromium). iOS and Android variants were rendered in the web export with a temporary platform override, not on a device; SF Symbols and native fonts are unseen.

- test/onboarding.test.js; test/web-settings.test.js title-position case

Next: On iOS and Android: a fresh install opens the introduction over the reading once; Skip, Done and Android back return to the reading and it does not reopen on relaunch; Settings > Introduction replays it and returns to Settings; swipe paging and large text.

### 306. ui.onboarding — waiting_verification

2026-09-26T23:42:05+00:00 · observed · agent

Introduction now has six slides in the apps: score, scale, fading, a platform-specific widget slide (iOS: Edit > Add Widget; Android: Widgets) and an optional-alerts slide, then Settings; the web keeps four. Titles are 18-24 characters and every title sits at one height (y=441 at 390x844 on all slides, iOS, Android and web variants, light and dark, in Chromium). iOS and Android variants were rendered in the web export with a temporary platform override, not on a device; SF Symbols and native fonts are unseen.

- test/onboarding.test.js; test/web-settings.test.js title-position case

Next: On iOS and Android: a fresh install opens the introduction over the reading once; Skip, Done and Android back return to the reading and it does not reopen on relaunch; Settings > Introduction replays it and returns to Settings; swipe paging and large text.

### 307. ui.onboarding — waiting_verification

2026-09-27T00:21:23+00:00 · observed · agent

Introduction rewritten to plain statements (2026-09-27 owner review: copy read as emotional and taught the device). Apps: five slides (score, scale, fading, widget, optional notifications); web: three. No Settings slide, no widget or permission how-to. Titles 18-24 characters at one height (y=441 at 390x844 on every slide, iOS/Android/web variants, light and dark, Chromium with a temporary platform override). Not seen on a device.

- test/onboarding.test.js copy regression; test/web-settings.test.js

Next: On iOS and Android: a fresh install opens the introduction over the reading once; Skip, Done and Android back return to the reading and it does not reopen on relaunch; Settings > Introduction replays it and returns to Settings; swipe paging and large text.

### 308. ui.onboarding — waiting_verification

2026-09-27T00:24:25+00:00 · observed · agent

Introduction no longer mentions AI or warns that ratings can be wrong (owner decision 2026-09-27); support page still carries both. Otherwise as before: apps five slides, web three, titles at one height. Not seen on a device.

- test/onboarding.test.js no-AI regression

Next: On iOS and Android: a fresh install opens the introduction over the reading once; Skip, Done and Android back return to the reading and it does not reopen on relaunch; Settings > Introduction replays it and returns to Settings; swipe paging and large text.

### 309. ui.onboarding — waiting_verification

2026-09-27T00:57:45+00:00 · observed · agent

Descriptions evened to 75-83 characters, two lines each on every slide (iOS, Android and web variants at 390x844 in Chromium); the fade slide shows a bold New with no colon instead of describing 'a bold New:'. The app's own reading label is unchanged ('New:'). Not seen on a device.

- test/onboarding.test.js length and New cases; test/web-settings.test.js line-count and bold checks

Next: On iOS and Android: a fresh install opens the introduction over the reading once; Skip, Done and Android back return to the reading and it does not reopen on relaunch; Settings > Introduction replays it and returns to Settings; swipe paging and large text.

### 310. ui.onboarding — waiting_verification

2026-09-27T01:13:08+00:00 · observed · agent

Introduction is phone-only (owner decision 2026-09-27): the web Settings has no Introduction row and /onboarding on the web redirects to the reading, checked in Chromium. Five slides on iOS and Android. Title/description heights and bold New are now checked on rendered props (test/onboarding.test.js); pixel positions were last measured in Chromium with a platform override, and nothing has been seen on a device.

- test/web-settings.test.js no-introduction case; test/onboarding.test.js; test/preferences.test.js

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 311. ui.onboarding — waiting_verification

2026-09-27T01:22:14+00:00 · observed · agent

Illustrations redrawn from what the app and widgets show (owner report 2026-09-27: colors and widget did not match). Slides sit on the current reading's canvas (ReadingGradient); each level bar and the pictured small widget use that level's three stops, top-left to bottom-right, as both widgets draw them; the widget shows the current score and the platform's own timestamp form; the notification carries the server's title. Rendered in Chromium with a platform override and a monospace stand-in for iOS's ui-monospace. Not seen on a device: SF Mono numerals, widget corner radius and scale against the real widget.

- test/onboarding.test.js color and widget cases; store/source/widget-consistency-mono/ios-homescreen-light.png and store/source/android-phone/22-widget-default-light-v10.png as reference

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 312. ui.onboarding — waiting_verification

2026-09-27T02:13:43+00:00 · observed · agent

Illustrations redesigned after owner review of the dark levels slide (muddy bars, stripe artifacts, tiny labels). Level and fade tiles now draw the reading screen's own canvas (readingGradientSvg) per level with that level's ink; slide 1 is the reading screen in a card on its canvas; widget and notification lifted with a shadow; art and text grouped at fixed heights; descriptions shortened to two lines. Inspected all 20 screens (5 slides x iOS/Android x light/dark) at 393x852@2x in Chromium with Inter/JetBrains Mono (iOS) and Roboto/Roboto Mono (Android) as font stand-ins. Not seen on a device: SF Pro/SF Mono metrics, iOS widget corner radius, shadow rendering on Android.

- test/onboarding.test.js tile and card canvas cases

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 313. ui.onboarding — waiting_verification

2026-09-27T02:16:49+00:00 · observed · agent

Fade slide removed (owner decision 2026-09-27); the introduction is four slides: the reading, the scale, the widget, optional notifications. All 16 screens (iOS/Android x light/dark) inspected at 393x852@2x in Chromium with stand-in fonts. Not seen on a device.

- test/onboarding.test.js

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 314. ui.onboarding — waiting_verification

2026-09-27T02:34:01+00:00 · observed · agent

Slides 1 and 2 combined (owner request 2026-09-27): three slides now. The first shows the reading card on its canvas above the ten level tiles, the current score ringed; the card fits a full 135-character sentence in four lines. All 12 screens (iOS/Android x light/dark) inspected at 393x852@2x in Chromium with stand-in fonts. Not seen on a device.

- test/onboarding.test.js (current tile ringed)

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 315. ui.onboarding — waiting_verification

2026-09-27T02:36:47+00:00 · observed · agent

First slide's graphic reduced to the current score and its denominator on the reading's canvas (owner request 2026-09-27); the reading card and level tiles are removed. Inspected on iOS and Android, light and dark, in Chromium with stand-in fonts. Not seen on a device.

- test/onboarding.test.js

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 316. ui.onboarding — waiting_verification

2026-09-27T04:30:02+00:00 · observed · agent

First slide shows the current score with the current sentence under it, as the reading screen sets them (bold New label included), so the description's number and sentence both have an example; soft placeholder lines stand in before any reading. Inspected with a full-length sentence on iOS and Android, light and dark, in Chromium with stand-in fonts. Not seen on a device.

- test/onboarding.test.js

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 317. ui.onboarding — waiting_verification

2026-09-27T04:34:38+00:00 · observed · agent

First slide draws the sentence as three abstract lines under the current score (owner request 2026-09-27), matching the notification slide; no literal news text appears in the introduction's pictures. Inspected on iOS and Android, light and dark, in Chromium with stand-in fonts. Not seen on a device.

- test/onboarding.test.js

Next: On iOS and Android: fresh install opens the introduction once over the reading; Skip, Done and Android back return to it; Settings > Introduction replays it; swipe paging, titles at one height, bold New, large text.

### 318. copy.no-ai-listing — todo

2026-09-27T05:03:02+00:00 · observed · agent

Owner decision 2026-09-27: user-facing copy never mentions AI. Web support, privacy and llms.txt are scrubbed and deploy on merge. store/listing.json description is updated in the repository only; the live App Store and Google Play listings still say 'uses AI'. Build 21 is Waiting for Review, so live metadata was left unchanged. Current store screenshots and the feature graphic were inspected and contain no AI mention. App Review notes stay accurate and are not user-facing.

- test/copy.test.js 'user-facing copy does not mention AI'; store/assets images inspected 2026-09-27

Next: Before the next store update, push the listing.json description (and any new promotional text or screenshots) to App Store Connect and Google Play, and confirm no public field mentions AI.

### 319. story-age.native — todo

2026-09-27T09:10:21+00:00 · observed · agent

The sentence now leads with a muted age once "New:" is off ("5h —", then "1d —", from the new explanation_at field), and the timestamp reads "Checked" instead of "Updated", in the app and both widgets. iOS: muted Text in NewsworthyGradientMuted plus hourly timeline entries; Swift not compiled here (no toolchain). Android: a second TextView stacked on the sentence with transparent spans, so colours stay theme resources; resources link and Java compiles against android-35, but no device has shown it. Web export verified in Chromium, light and dark.

- store/source/story-age/web-sentence-age.png; store/story-age-verification.json; npm run check:android-widget; npm test 345 passed

Next: On both widget sizes, light and dark, score 10 and enlarged text: muted age aligned exactly at the start of the sentence on Android (stacked layer), the age advancing hourly on iOS, "New:" still bold for two hours, and "Checked" in the timestamp. Compile the Swift native test with xcrun.

### 320. design.temperature-palette — waiting_verification

2026-09-27T13:49:55+00:00 · observed · agent

Level palette replaced with refined Temperature (fog blue 1, stone middle, terracotta ember 10), evenly spaced in OKLab (step 3.2-3.4 vs 2.6-8.1 before). Tokens, iOS color sets and Android drawables regenerated; AA contrast, CSS-vs-SVG reference pixels and full npm test pass. Browser renders only; no native app, widget or device check yet.

- store/design/gradient-iterations/shots/6-temperature-refined.png
- test/fixtures/reading-gradient.json re-captured by scripts/capture-reading-gradient.mjs

Next: Check reading screen and both widgets at scores 1, 5, 10 in light and dark on iOS and Android builds.

### 321. design.temperature-palette — waiting_verification

2026-09-27T14:07:38+00:00 · observed · agent

Brand palette moved from Mint to Stone (level 4, #95928A/#D7D7D1): support/privacy pages, favicon, manifest, splash marks, share card and Android widget backgrounds regenerated; share image cache key v=3 and alt text updated. Level palette as recorded before. Full npm test passes. Browser renders only; no native build, splash or widget checked on a device.

- store/design/gradient-iterations/shots/7-brand-stone.png

Next: Check reading screen, splash and both widgets at scores 1, 5, 10 in light and dark on iOS and Android builds. store/scripts/render.mjs still hardcodes green-tinted gallery ink for the next store gallery refresh.

### 322. design.temperature-palette — waiting_verification

2026-09-27T14:11:45+00:00 · observed · agent

App icon now uses the Stone brand gradient with the brand accent dash (was deliberately uncolored white/charcoal): iOS light/dark icons, web install icons, Android legacy/round icons and a gradient adaptive launcher_background. Android resources link and compile; full npm test passes. Rendered files only; no icon seen on a home screen.

- store/design/gradient-iterations/shots/8-app-icon-stone.png

Next: Check reading screen, splash and both widgets at scores 1, 5, 10 in light and dark on iOS and Android builds. store/scripts/render.mjs still hardcodes green-tinted gallery ink for the next store gallery refresh.

### 323. design.temperature-palette — waiting_verification

2026-09-27T14:21:23+00:00 · observed · agent

Onboarding follows the new palette through shared tokens (background, sample widget, button, dots); its drawn launcher icon on the notification slide now matches the Stone app icon instead of the old uncolored mark. Photographed from a local web export with the web redirect disabled (Android variant, scores 3 and 8, light and dark); iOS variant and native devices not seen.

- store/design/gradient-iterations/shots/9-onboarding.png

Next: Check reading screen, splash and both widgets at scores 1, 5, 10 in light and dark on iOS and Android builds. store/scripts/render.mjs still hardcodes green-tinted gallery ink for the next store gallery refresh.

### 324. design.temperature-palette — waiting_verification

2026-09-27T14:36:54+00:00 · observed · agent

Palette source is now OKLCH scale anchors plus brand.level in design/palette.json; generated tokens unchanged. design:generate warns on AA failures, the gradient pixel fixture is palette-independent, the share image cache key is a digest, npm run design:preview renders the result. Store native captures and gallery renderer still show the old mint palette.

Next: Check reading screen, splash, icon and both widgets at scores 1, 5, 10 in light and dark on iOS and Android builds; refresh store captures before the next listing update.

### 325. web.home-load — waiting_verification

2026-09-28T00:19:50+00:00 · observed · user

Owner report 2026-09-28 (iOS Safari): the score drew at Regular, not Light, and the home screen loaded in four jumps (placeholder dash, reading, gradient and Share, timeline-cue shift). Web now asks for ui-monospace first; the reading, gradient and Share fade in together once; the reading keeps one layout with or without a timeline and the cue fades in. Observed in headless Chromium against a delayed mock API only; not yet seen in iOS Safari (SF Mono Light cannot be checked off Apple) and native load untested on device.

- test/surface-design.test.js regression cases
- Chromium frame capture of the load sequence before and after

Next: Owner checks production in iOS Safari after merge; check native load in the next TestFlight build and APK

### 326. web.home-load — waiting_verification

2026-09-28T00:48:09+00:00 · observed · user

Owner asked 2026-09-28 for a more graceful load: the reading now arrives in reading order, fading in place (450ms each, 250ms apart): number with gradient and Share, then sentence, then Checked time. Observed in headless Chromium against a delayed mock API; iOS Safari and native load still unverified.

- test/surface-design.test.js reading-order case
- Chromium frame capture of the staggered load

Next: Owner checks production in iOS Safari after merge; check native load in the next TestFlight build and APK

### 327. web.home-load — waiting_verification

2026-09-28T00:52:10+00:00 · observed · user

Owner asked 2026-09-28 for the reading to fade in order on load and on scrolling to and from the timeline. Load: number with gradient and Share, then sentence, then Checked time (450ms each, 250ms apart). Scroll: time, sentence, number fade out in turn and return number first. Observed in headless Chromium against a delayed mock API; iOS Safari and native still unverified.

- test/surface-design.test.js reading-order and scroll-order cases
- Chromium captures of load and of scroll offsets 0-160px

Next: Owner checks production in iOS Safari after merge; check native load in the next TestFlight build and APK

### 328. web.home-load — waiting_verification

2026-09-28T01:21:33+00:00 · observed · user

Owner reversed the scroll request 2026-09-28: the staggered fade (number, sentence, Checked time) is on initial load only. Scrolling to the timeline fades the reading as one block, as before. Observed in headless Chromium; iOS Safari and native still unverified.

- test/surface-design.test.js reading-order case

Next: Owner checks production in iOS Safari after merge; check native load in the next TestFlight build and APK

### 329. store.preview-video — waiting_user

2026-09-28T02:15:32+00:00 · observed · user

15-second preview video rendered from store/video for both stores: iPhone 886×1920 and Google Play 1080×1920, H.264 High at level 4.0, 30 fps, 15.1 s, stereo AAC 256 kbps. A reconstruction from the production tokens, not a screen capture; placeholder sentence bars and approved copy only. Not uploaded to either store.

- store/assets/apple/app-preview/iphone-886x1920.mp4 and store/assets/google-play/video/promo-1080x1920.mp4: 453 frames each, profile_idc 100 and level_idc 40 read from the streams, -15.8 LUFS integrated, -3.0 dBFS peak.
- Frames decoded from both MP4s inspected, including the fastest odometer rolls for motion blur and a dark frame contrast-stretched for banding.
- Apple guideline 2.3.4: previews may only use video screen captures of the app itself, so App Review may refuse this cut as an app preview. Google Play: a YouTube link, at least 80% representative of the in-app experience.
- Rendered before #171-#173 changed the home screen: without the timeline the reading now sits 16 pt lower, and it fades in on load where the film lifts the splash's dash into it. render-video.mjs --stale lists the change; store/video/ledger.md tracks the remake.

Next: Owner reviews both cuts. Before uploading, remake them for the home screen changes from #171-#173. Decide whether to submit the iPhone cut as an app preview despite guideline 2.3.4, or pair its titles with a device screen recording; set the poster frame explicitly. Upload the 1080×1920 cut to YouTube, ads off and not age-restricted, once the Google app exists.

### 330. web.landscape-layout — waiting_verification

2026-09-28T02:41:27+00:00 · observed · agent

Owner report 2026-09-28 (iOS Safari, landscape): timeline ran under the wordmark at full strength after turning the phone; black strip down the notch side. Causes: web onLayout fires only on resize, so line positions went stale after rotation (now summed from heights); window size read during hydration kept the portrait layout on a landscape load (now hydration-safe); no document background, so Safari painted the uncovered notch side black (now the reading surface). Verified in headless Chromium with emulated insets; the notch-side colour is not verified on an iPhone.

- test/web-landscape.test.js fails before, passes after; npm test and npm run test:design pass

Next: Owner: check landscape on iPhone Safari after merge, both upright-then-turned and opened in landscape; confirm the notch side matches the page. Native apps unchanged in behaviour but untested in landscape.

### 331. web.landscape-layout — waiting_verification

2026-09-28T02:52:18+00:00 · observed · agent

Owner follow-up 2026-09-28: black notch side preferred (balances Safari's right edge), so the document background change is reverted. Landscape column narrowed from 600 to 480pt for the sentence and timeline; landscape spacing opened: score→sentence 12→20pt, sentence→Checked 10→16pt, cue area 16→48pt, score 26%→24% of height, sentence 16→17pt. Timeline fade after rotation and hydration-safe window size kept. Verified in headless Chromium only.

- test/web-landscape.test.js asserts column ≤480pt and the gaps; fails on the previous values, passes now; npm test and npm run test:design pass

Next: Owner: check iPhone Safari landscape after merge (turned from portrait and opened in landscape). Native apps untested in landscape.

### 332. web.landscape-layout — waiting_verification

2026-09-28T03:19:57+00:00 · observed · agent

Owner follow-up 2026-09-28 on production 5d50a2d: the wordmark sat a notch's width in from Safari's black strip. iOS 26 Safari keeps the page clear of the notch in landscape yet reports it as a safe-area inset, which the navigator header added as a margin. Web headers (reading and Settings) now drop side insets; native keep them. Verified in headless Chromium with an emulated 62pt inset: wordmark 24pt from the edge, matching the gear.

- test/web-landscape.test.js header-edge assertion and surface-design 'web headers ignore side safe-area insets' both fail without the fix, pass with it; npm test and npm run test:design pass

Next: Owner: check iPhone Safari landscape after merge, both orientations (notch left and right).

### 333. ui.header-icon-size — waiting_verification

2026-09-28T05:00:39+00:00 · observed · agent

Owner report 2026-09-28: the Settings X was 20pt beside the 24pt gear. Every nav-bar icon (share, gear, Settings X, web back arrow) now uses header.iconSize 24; npm test and test:design pass on rendered props. Not yet seen on a device or in a browser.

- test/surface-design.test.js 'every navigation-bar icon is drawn at one size'

Next: Check the X against the gear on iOS (SF Symbol xmark), Android and web; iOS 26 glass capsule untested.

### 334. web.landscape-layout — waiting_verification

2026-09-28T06:19:04+00:00 · observed · agent

Owner follow-up 2026-09-28: landscape phone web and desktop web drew the sentence at different widths (480pt vs 320pt). The owner prefers the narrow one, so the sentence is 320pt (scaled with text size) on every screen, and the landscape score is 22% of height to keep the spacing. The timeline becomes a grid of up to three 320pt columns where the screen fits them (two on a landscape phone, three on desktop), every entry tagged in full; fade positions sum row heights. Verified in headless Chromium only; native apps untested.

- test/web-landscape.test.js asserts a 320pt sentence and a 2-column landscape / 3-column desktop grid with no line at strength under the header; surface-design asserts measure and columns across ios/android/web at four sizes; npm test and npm run test:design pass

Next: Owner: check iPhone Safari landscape and desktop web after merge; iPad and native landscape untested.

### 335. web.landscape-layout — waiting_verification

2026-09-28T06:56:20+00:00 · observed · agent

Owner follow-up 2026-09-28 on production 53f1f5f from iPhone Safari: the landscape timeline stayed one column (Safari's landscape page is ~743pt, too narrow for two 320pt columns), and the landscape sentence ended on a stranded word unlike desktop. Grid columns now narrow to 280pt so two fit; the sentence uses text-wrap: balance on the web and timeline entries text-wrap: pretty. Prototype on the branch; the owner has not yet chosen between this and a number-beside-sentence landscape layout. Verified in headless Chromium only.

- test/web-landscape.test.js adds a 743x340 case: balanced sentence, cue on the first screen, two columns; surface-design adds 743x340 to the grid cases and asserts balance on web only; npm test and npm run test:design pass

Next: Owner: choose balance or side-by-side landscape; then check iPhone Safari after merge. Native apps have no balance equivalent and are untested in landscape.

### 336. web.landscape-layout — waiting_verification

2026-09-28T07:06:26+00:00 · observed · agent

Owner follow-up 2026-09-28 on production 53f1f5f from iPhone Safari: the landscape timeline stayed one column (Safari's landscape page is ~743pt), and landscape took 3 lines where desktop took 4. The sentence measure is now 320pt per 17pt of its size (~414pt at desktop's 22pt), so landscape, portrait and desktop break at the same words; web lines are balanced (text-wrap: balance), timeline entries pretty; grid columns narrow to 280pt so Safari landscape gets two. Verified in headless Chromium only.

- test/web-landscape.test.js: at 743x340 the sentence is balanced, the cue on the first screen and the timeline two columns, and desktop matches its line count and break words; surface-design asserts the proportional measure, grid widths and web-only balance; npm test and npm run test:design pass

Next: Owner: approve, then check iPhone Safari landscape and desktop after merge. Native apps have no balance equivalent and are untested in landscape.

### 337. web.landscape-layout — waiting_verification

2026-09-28T07:12:39+00:00 · observed · agent

Owner follow-ups 2026-09-28: the sentence measure is 320pt per 17pt of its size on wide screens (~414pt at desktop's 22pt), so landscape and desktop break at the same words in 3 lines; an upright phone keeps 320pt (4 lines at 18pt). The sentence and timeline entries use text-wrap: balance on the web. Grid columns narrow to 280pt so Safari's ~743pt landscape page gets two. Verified in headless Chromium only.

- test/web-landscape.test.js: at 743x340 the sentence and every timeline entry are balanced, the cue is on the first screen and the timeline is two columns, and desktop matches its line count and break words; surface-design asserts the measure (upright phones 320pt), grid widths and web-only balance; npm test and npm run test:design pass

Next: Owner: approve, then check iPhone Safari landscape and portrait and desktop after merge. Native apps have no balance equivalent and are untested in landscape.

### 338. web.landscape-layout — waiting_verification

2026-09-28T07:31:19+00:00 · observed · agent

Owner follow-ups 2026-09-28: the sentence measure is 320pt per 17pt of its size on wide screens (~414pt at desktop's 22pt), so landscape and desktop break at the same words; upright phones keep 320pt. The sentence and timeline wrap with text-wrap: pretty on the web (owner chose it over balance). Grid columns narrow to 280pt so Safari's ~743pt landscape page gets two. The age prefix is '5h ·' with a non-breaking space in the app and both widgets. Verified in headless Chromium only.

- test/web-landscape.test.js: at 743x340 the sentence and timeline entries wrap pretty, the cue is on the first screen, the timeline is two columns, and desktop matches its line count and break words; surface-design asserts the measure, grid widths and web-only pretty; story-age tests pin '5h ·' in JS and the widget sources; npm test and npm run test:design pass; Android widget compiles

Next: Owner: check iPhone Safari landscape and portrait and desktop after merge. Widgets pick up the dot in the next native build, unverified on a device; Swift widget test not run here.

### 339. web.landscape-layout — waiting_verification

2026-09-28T08:29:00+00:00 · observed · agent

Owner follow-ups 2026-09-28 after production 93e2c3f (#180): the sentence and the timeline share one column, scaled with text size: 320pt upright, 360pt in landscape, 414pt on larger screens (22pt sentence, three lines rather than four). The timeline grid is removed on every screen, and CSS text-wrap is dropped: in Chrome on iPhone, WebKit's pretty read as balance. Timeline code is back to its pre-#179 form. The landscape score stays 22% of height: measured in headless Chromium at 743x340 with a 21pt bottom inset, today's sentence takes three lines, the chevron is on screen, and the reading is 346pt tall, 6pt over the viewport (353pt at 24%). Verified in headless Chromium only.

- surface-design pins 320/360/414 for the sentence and the timeline on iOS, Android and web, and no text-wrap; web-landscape: 874x360 sentence and timeline within 360pt with the spacing checks, 743x340 chevron on the first screen and every sentence and timeline node on the browser's own wrapping; story-age pins '5h\u00A0·' in both widget formatters; mutations (pretty on the timeline, an ordinary space in the Android widget, a 320pt desktop column) each fail a test; npm test and npm run test:design pass

Next: Owner: check iPhone landscape and portrait and desktop after merge. Native apps untested in landscape.

### 340. story-age.native — todo

2026-09-29T03:22:21+00:00 · observed · agent

Since 2026-09-29 the app shows a muted "story · age" line below the sentence ("US Iran War · 5h ago"), "Last checked 18m ago" moved to Settings, and every app age reads "5m ago", "5h ago", "1d ago". Widgets keep their design with "5h ago:" before the sentence and "Checked at 10:21" (device hour cycle, no AM/PM, no date). Web export checked in Chromium, light and dark; widgets only as an HTML mock. Android compiles; Swift not compiled here.

Next: On iOS and Android, both widget sizes, light and dark, enlarged text: "5h ago:" muted and aligned at the start of the sentence, "Checked at 10:21" fits the small widget in 12- and 24-hour settings; in the apps, the story line below the sentence and the Settings "Last checked" row.

### 341. story-age.native — todo

2026-09-29T08:41:50+00:00 · observed · agent

The app's small line below the sentence now opens on "Checked 23m ago" (on load, on returning to the app, and for four seconds after a tap), then crossfades to the story line ("US Iran War · 5h ago"); with no story line it keeps the checked time. Web export verified in Chromium: Checked at load, story after ~5s, Checked again on tap and on visibilitychange. Native apps not built or run here; widgets unchanged.

- Branch claude/last-checked-time-display-h5nl72; test/story-age.test.js; npm test 370 passed; npm run test:design 105 passed

Next: On iOS and Android: the line opens on "Checked …" at launch and on foregrounding, crossfades to the story after four seconds, a tap brings Checked back, and the enlarged touch target does not move the line.

### 342. story-age.native — todo

2026-09-29T08:53:41+00:00 · observed · agent

Owner found four seconds too long: "Checked 23m ago" now holds for two seconds (on load, on returning to the app, after a tap) before crossfading to the story line. Web export verified in Chromium: story line at ~3.6s after navigation, Checked for ~2s after a tap. Native apps not built or run here.

- Branch claude/last-checked-time-display-h5nl72; npm test 370 passed; npm run test:design 105 passed

Next: On iOS and Android: Checked at launch and on foregrounding, crossfading to the story after two seconds; a tap brings Checked back for two seconds.

### 343. widget.appearance-choice — failed

2026-09-30T16:15:58+00:00 · observed · agent

2026-09-26, iOS simulators, #152 code (fae4cc6, Release simulator build in an EAS macOS sandbox with Xcode 26.6; Swift compiled cleanly, x86_64 and arm64). iOS 18.6 (iPhone 16), both sizes: Edit Widget offers Show app name (on) and Appearance (Follow device) on a new widget; name off removes the heading and moves rating and sentence up about 11 pt at the same 69-pt numeral, name on restores it; Light held with the system in Dark, Dark held with the system in Light, Follow device switched with the system; settings are per widget and persist. iOS 26.5 (iPhone 17): Show app name works the same, but Appearance has no effect: the widget log shows the saved choice arriving (serializedParameters appearance = dark), then 'Programming error: a caseDisplayRepresentations entry for AppEnum case "to-0.0" was not found' and 'Prepared appearance to WidgetAppearance(nil)', so it falls back to Follow device. Matches a reported iOS 26.5 AppEnum parameter regression (FB22848510). Not changed by -Onone, static var representations, explicit allCases, or renaming the type or cases (renaming dropped an existing widget from the home screen). Judged from background luminance and Vision text recognition of simulator screenshots; the sandbox stopped before images could be copied out.

- Simulator measurements (luminance 0-255): iOS 18.6 medium Follow device 227 light / 51 dark system; small Dark 41 under Light; medium Light 227 under Dark; iOS 26.5 medium Light 59 under Dark, small Dark 237 under Light

Next: Fix the Appearance parameter for iOS 26.5.

### 344. widget.appearance-choice — waiting_verification

2026-09-30T16:15:59+00:00 · observed · agent

Appearance is now an AppEntity (AppearanceOption, three fixed options, Follow device as the query default and when unset); the intent name and Show app name are unchanged so existing widgets keep their configuration. Rebased on main 2026-09-30 (widget sentence-age and timestamp changes). The entity code has not been compiled or run: EAS build credits and sandbox minutes were exhausted until 1 Oct 2026 UTC.

- test/widget-settings.test.js rejects an AppEnum choice, a drifted default and a drifted fallback; design gate 108 passed

Next: Compile the widget; on iOS 26.5 and 18.6 simulators, both sizes: Appearance Light under system Dark, Dark under Light, Follow device switching, Show app name off/on; upgrade from build 21 (existing widgets default to Follow device with the name shown); iOS 16.4 shows the widget with no settings; screenshots under store/source/. Then TestFlight on a real iOS 26 device. Android: every check on a device or KVM emulator.

### 345. widget.appearance-choice — waiting_verification

2026-10-01T00:58:59+00:00 · observed · agent

iOS verified on simulators 2026-10-01 (Release, Xcode 26.6, EAS macOS sandbox). The AppEntity fix failed on iOS 26.5 as the AppEnum had: the widget received Appearance as nil (log 'Prepared appearance to AppearanceOption(nil)'). Appearance is now an optional String from fixed options (Follow device, Light, Dark); the log shows the String arriving. iOS 26.5 and 18.6, both sizes: Dark held under a light system and Light under a dark one, Follow device switched with the system, Show app name off removed the heading and on restored it; upgrading over build 21 kept both widgets with the name shown and Follow device. iOS 16.4: the widget shows, with no Edit Widget. Not verified: a physical device; any Android check.

- store/source/widget-settings/ios-simulator-2026-10-01.md (method, widget log lines, per-state luminance and recognised text); test/widget-settings.test.js rejects an AppEnum or AppEntity choice

Next: TestFlight build on a real iOS 26 device (owner approval). Android: every check on a device or KVM emulator via a preview APK (owner approval), including the settings-screen look, Android 11 close-without-Done and TalkBack. Minor: an upgraded widget's Edit Widget row shows the placeholder 'Appearance' until opened.

### 346. widget.appearance-choice — waiting_verification

2026-10-01T02:28:58+00:00 · observed · agent

TestFlight: iOS 1.0.0 build 24 (EAS 3221b8a2, commit 3a4a67a, the String Appearance fix) built in 6 minutes and was uploaded to App Store Connect on 2026-10-01 (EAS submission 320a4482-962e-47de-bc53-d758dffd6e52); Apple processing pending. Build 22 (EAS 3270d610, same commit) compiled but stalled uploading its archive until the free plan's 45-minute limit cancelled it; its credit was spent. Two build credits used this October. Not yet seen on a physical device.

- EAS builds 3270d610 (CANCELED, log ends at 'Uploading application archive...' 01:32) and 3221b8a2 (FINISHED); EAS submission 320a4482

Next: Owner installs build 24 from TestFlight on an iOS 26 iPhone and checks both widget sizes: Light under system Dark, Dark under Light, Follow device switching, Show app name off/on, existing widgets after the update. Android paused until the owner has a device (about a week).

### 347. widget.appearance-choice — in_progress

2026-10-01T05:34:54+00:00 · observed · agent

Owner's iPhone, TestFlight build 24 (iOS 26), 2026-10-01: Edit Widget offers Show app name and Appearance, and its menu lists Follow device, Light and Dark with Follow device checked, but the Appearance row shows the placeholder "Appearance" until edited, and the menu opens upward with an odd animation. Fixed on PR #155 by declaring "Follow device" as the String parameter's default (not yet compiled or seen on a device). The upward menu is the system's own presentation of a dynamic options list; nothing in the parameter sets its direction. Forced Light and Dark on the device were not reported yet.

- store/source/widget-settings/iphone-2026-10-01/edit-widget-placeholder.jpg
- store/source/widget-settings/iphone-2026-10-01/edit-widget-menu-upward.jpg

Next: Compile the default fix (macOS sandbox or a cloud build, owner's go-ahead), ship it to TestFlight, then the owner checks the row reads Follow device and runs Light/Dark/Follow device on both sizes.

### 348. ui.header-icon-size — in_progress

2026-10-01T05:34:54+00:00 · observed · agent

Owner's iPhone, TestFlight build 24 (iOS 26), 2026-10-01: after returning to the reading, Share and Settings folded into a "…" glass button that did nothing; the Settings X sat in an oval rather than a circle; and the glass icons did not look like Apple's own (compared with the Health app's back and + buttons). Cause: app-drawn views placed in iOS 26 glass, beside a wordmark stretched to an estimated width. Fixed on PR #155 with native bar buttons (SF Symbols square.and.arrow.up, gearshape, xmark) and the iOS wordmark at its own width; not yet compiled or seen on a device.

- store/source/widget-settings/iphone-2026-10-01/reading-header-overflow.jpg
- store/source/widget-settings/iphone-2026-10-01/settings-close-oval.jpg

Next: Ship the native bar buttons to TestFlight; the owner checks the header after Settings and after foregrounding, the X's circle, and the icons against a system app.

### 349. widget.appearance-choice — in_progress

2026-10-01T06:04:12+00:00 · observed · agent

Build 25 (EAS ac89a682, commit bf78444) failed to compile: a String parameter with a declared default and an options provider is iOS 26-only, and the widget runs from iOS 17. The declared-default fix is withdrawn; the parameter is build 24's again, so an unset Appearance row can still read "Appearance" in Edit Widget while the widget follows the device. A test now rejects the iOS 26-only initializer.

- EAS build ac89a682 (ERRORED, XCODE_BUILD_ERROR)

Next: Owner checks Light, Dark and Follow device on both sizes with the next TestFlight build; a fresh widget's Appearance row is worth noting too.

### 350. ui.header-icon-size — waiting_verification

2026-10-01T06:15:31+00:00 · observed · user

TestFlight: iOS 1.0.0 build 26 (EAS 6df1f5b0, commit 51826ed) with native bar buttons for Share, Settings and the Settings X, and the iOS wordmark at its own width, built and uploaded on 2026-10-01 (submission 949246a0) and added to Release QA. Not yet seen on a device.

- EAS build 6df1f5b0 (FINISHED); EAS submission 949246a0; App Store Connect build e95d5777 VALID, added to Release QA

Next: Owner installs build 26 and checks the header after closing Settings and after foregrounding, the X's circle, and the icons against a system app.

### 351. apple.review — waiting_user

2026-10-01T07:57:53+00:00 · observed · user

Apple rejected 1.0.0 (21) again under Guideline 4.2 (Minimum Functionality), after the September 24 resubmission with notifications and the physical-device video (owner report, 2026-10-01). API readback 2026-10-01: version REJECTED, submission 4f28761f UNRESOLVED_ISSUES, build 21 selected. This is the third 4.2 finding: build 7 on September 21 (reconsideration upheld September 23) and build 21 now, despite notifications and widgets added in between. Build 26 (TestFlight, owner-checked) adds per-widget settings and native header buttons; the story timeline exists but is off by default. Not resubmitted.

- App Store Connect API: appStoreVersion 267c6f52 REJECTED; reviewSubmission 4f28761f UNRESOLVED_ISSUES; owner message 'rejected by guideline 4.2'

Next: Owner chooses how to answer 4.2 before any resubmission: an App Review appointment, more visible functionality, or an App Review Board appeal.

### 352. apple.review — waiting_user

2026-10-01T08:04:23+00:00 · observed · user

Owner decision 2026-10-01: resubmit 1.0.0 with build 26 (TestFlight, owner-checked) rather than change the app further, since the timeline is new since build 21's review; update the App Store description and screenshots; do not include the preview video (never uploaded to App Store Connect, so nothing to remove). Description, promotional text and keywords are drafted in store/listing.json (commit b42d6eb): timeline, New: label and story line, per-widget settings, no mention of AI. Nothing has been pushed to App Store Connect; version 1.0.0 is still REJECTED with build 21 selected.

- store/listing.json at b42d6eb; App Store Connect API 2026-10-01: appStoreVersion 267c6f52 REJECTED, reviewSubmission 4f28761f UNRESOLVED_ISSUES

Next: Handed to another agent. 1) Capture build 26 screenshots: owner's iPhone (6.9in or 6.5in only) or an EAS macOS sandbox simulator (about 38 CI minutes left in October; large images corrupted when copied out of a sandbox as text, so plan the transfer); iPad screenshots are required while supportsTablet is true, or make the app iPhone-only (one build credit). Compose with store/scripts/render.mjs and update store/assets/manifest.json. 2) Push description, promotional text and keywords from store/listing.json to the en-US version localization. 3) Rewrite review notes in listing.json and App Store Connect for build 26: the switch is now High-score alerts with a Threshold row; mention the timeline (Settings, Show timeline), per-widget Show app name and Appearance, and the Sep 24 video as build 21. 4) Select build 26 (App Store Connect build e95d5777) on version 267c6f52, resubmit through reviewSubmission 4f28761f, and read back WAITING_FOR_REVIEW.

### 353. copy.no-ai-listing — in_progress

2026-10-01T08:04:24+00:00 · observed · agent

store/listing.json description no longer mentions AI ("Ratings can be wrong." replaces "AI assessments can be wrong."); promotional text and keywords updated for the timeline and widget settings. The live App Store listing still says "Newsworthy uses AI"; not pushed yet. Google Play listing not created.

- store/listing.json at b42d6eb

Next: Push the description, promotional text and keywords to App Store Connect with the resubmission, then read back that no public field mentions AI.

### 354. apple.resubmit-26 — in_progress

2026-10-01T08:48:39+00:00 · observed · agent

Resuming PR155 on the owner Mac. Apple API confirms build26 VALID and IN_BETA_TESTING, while version1.0.0 remains REJECTED with build21 selected. All application changes after the finished build26 source51826ed are release documentation/listing only. Local Xcode16.2 is obsolete; App Store accepted a download of the last compatible Xcode version for macOS26.3. No Expo build or sandbox started.

- EAS build6df1f5b0-9091-445e-a51b-56479b6677f4; Apple builde95d5777-40c0-4b15-83fc-a35ce9607ddc; PR155 head61b8bcf

Next: Finish local native build and current iPhone/iPad/widget/timeline screenshots, update metadata and Notes, select build26, resubmit and verify Waiting for Review.

### 355. apple.metadata-26 — done

2026-10-01T08:58:20+00:00 · observed · agent

Build26 listing copy saved and read back through App Store Connect: updated description, promotional text, keywords and URLs; public fields do not mention AI. Six-part Review Notes now describe current timeline, High-score alerts/Threshold and independent widget settings, while labeling the September24 recording as historical build21. Existing private phone preserved in memory. App Preview sets are empty.

- store/apple-resubmission-26-metadata.json; store/listing.json

### 356. apple.local-capture-26 — in_progress

2026-10-01T09:18:32+00:00 · observed · agent

Owner unlocked Mac and accepted Xcode setup; Xcode 26.6 installed. Local capture is waiting for Apple iOS 26.5 platform support/runtime (8.52 GB download progressing slowly). No additional EAS build or sandbox started.

- /tmp/newsworthy-ios-runtime-download.log; /tmp/newsworthy-pr155-native-build.log

Next: Complete local platform install, build the unchanged build-26 application source and capture current Apple screenshots.

### 357. apple.resubmit-26 — in_progress

2026-10-01T09:34:19+00:00 · observed · agent

Build 26 remains VALID and IN_BETA_TESTING; App Review still has rejected build 21. Current copy and complete Review Notes were saved/read back. Prepared current Stone gallery renderer and capture plan; local native capture is waiting on the matching iOS 26.5 runtime download.

- store/apple-resubmission-26-metadata.json; store/apple-gallery-26.json; store/builds/ledger.md; PR #155

Next: Finish runtime download, compile/capture actual current native screens and both widgets, render/inspect/upload and verify new images, select build 26 and resubmit; read back review state.

### 358. apple.source-155 — done

2026-10-01T09:50:44+00:00 · observed · agent

PR #155 merged as 778a7f9 after both GitHub check jobs passed for 499f3f0. Production API health/current/timeline returned HTTP 200 after merge; public timeline returned seven developments.

- https://github.com/astrojams1/newsworthy/pull/155; store/builds/ledger.md

Next: Capture current native Apple gallery and complete build-26 resubmission.

### 359. apple.build-selection-26 — done

2026-10-01T09:50:44+00:00 · observed · agent

Selected Apple build 26 and verified VALID, IN_BETA_TESTING and PREPARE_FOR_SUBMISSION. Previous review submission remains UNRESOLVED_ISSUES; no resubmission was sent.

- store/apple-build26-selection.json; store/release.json

Next: Finish current screenshot capture/upload and then resolve the review item and submit; verify review state.

### 360. apple.local-capture-26 — waiting_provider

2026-10-01T09:50:44+00:00 · observed · provider

Xcode 26.6 owner setup and local dependencies/prebuild/Pods are complete. Matching iOS 26.5 arm64 runtime download is still progressing slowly. Alternate official Apple CDN routes and IPv6 did not remove the bandwidth limit; older installed runtimes cannot compile this SDK asset catalog. Mac has also relocked, so native UI capture needs an unlocked host once the download completes.

- store/builds/ledger.md; /tmp/newsworthy-ios-runtime-download.log; /tmp/newsworthy-pr155-target-build.log

Next: Let runtime download finish, unlock Mac for native capture, rebuild the unchanged build-26 app source, capture/inspect full current iPhone/iPad and both widgets, render and upload gallery.

### 361. apple.resubmit-26 — in_progress

2026-10-01T09:50:44+00:00 · observed · agent

PR #155 is merged, current metadata/Notes are saved, and build 26 is selected with PREPARE_FOR_SUBMISSION. Current screenshot refresh is still pending local runtime download; App Review has not been resubmitted.

- store/apple-resubmission-26-metadata.json; store/apple-build26-selection.json; store/apple-gallery-26.json

Next: Complete the verified native gallery, upload/read back/order replacements, then resolve and submit the review item and verify WAITING_FOR_REVIEW.

### 362. apple.resubmit-26 — in_progress

2026-10-01T09:55:17+00:00 · observed · agent

PR #155 is merged. Build 26 is selected with PREPARE_FOR_SUBMISSION and current metadata/Notes are saved. Draft PR #192 retains the selection receipt, updated identifiers and remaining capture gate. Native screenshots and review resubmission are pending; local runtime download continues.

- https://github.com/astrojams1/newsworthy/pull/192; store/apple-build26-selection.json; store/apple-resubmission-26-metadata.json

Next: Finish runtime download and actual native gallery capture, upload/verify/order screenshots, then resolve and resubmit the review item and verify WAITING_FOR_REVIEW. Complete PR #192 with final gallery/submission evidence.

### 363. apple.cloud-capture-26 — in_progress

2026-10-01T10:14:52+00:00 · observed · agent

Owner explicitly authorized Expo capture and submission. Token-authenticated Expo MCP lists four October builds and one stopped 22-minute sandbox, no current-source simulator artifact. Started one MEDIUM macOS capture sandbox 01a0f6f5-659d-7261-b085-5c7aa6723f1d; reuse App Store build26, no new production build.

- Expo MCP build_list and sandbox_list; owner request; store/builds/ledger.md

Next: Build source51826ed in one sandbox, capture current iPhone/iPad/widgets, transfer original images with checksum validation, stop sandbox promptly, then upload and resubmit.

### 364. apple.cloud-capture-26 — waiting_user

2026-10-01T10:53:12+00:00 · observed · Astro

Seven full native iPhone/iPad app captures preserved with checked SHA256 from build-26 application source 51826ed, simulator bundle 1.0.0 (1), iOS 26.5. Widget captures remain unusable skeletons: AppIntent service rejected the unsigned extension for empty entitlements. Expo MCP reports 500/500 monthly requests. Sandbox stop confirmed through official Expo GraphQL at 10:50:03Z; 35m13s running. Local CUA confirms Mac locked.

- store/source/iphone-6.9/01-timeline-v26.png

Next: Unlock Mac; retrieve authorized single simulator-release artifact, verify normal simulator signing, capture actual Small/Medium widgets, render gallery and submit build 26.

### 365. apple.simulator-artifact-26 — waiting_provider

2026-10-01T10:55:12+00:00 · observed · agent

Single simulator-release EAS build 78c0ccc8-d1ac-4e04-a789-b33d4bf0c570 started via CLI for current widget capture; fifth October build. Application source matches production source 51826ed byte-for-byte; production build 26 will be reused.

Next: Read build result; download native simulator artifact; verify actual bundle version and signing before widget captures.

### 366. apple.gallery-artwork-26 — in_progress

2026-10-01T10:57:28+00:00 · observed · agent

Seven current native app screenshots rendered from verified iPhone/iPad originals using generated Stone palette. Uploads in progress; historical gallery retained until replacement delivery is COMPLETE. Widget composition awaits actual Small/Medium capture; failed placeholder excluded. EAS remote Simulator alternative reports unavailable for this account.

- store/preview.png

Next: Complete screenshot uploads and read checksums; unlock Mac for widget capture; do not relabel old widget images current.

### 367. apple.gallery-upload-26 — in_progress

2026-10-01T11:00:06+00:00 · observed · agent

Seven current app artwork replacements report COMPLETE with exact MD5 readback. Historical reading images retired and current app images ordered; historical widget image deliberately retained until fresh widget capture is verified. Gallery remains a draft; build 26 has not been resubmitted.

- store/apple-gallery26-verification.json

Next: Capture and replace actual widget artwork, verify final 5-iPhone/3-iPad gallery, resolve rejected review item and submit; read back WAITING_FOR_REVIEW.

### 368. apple.cloud-capture-26 — in_progress

2026-10-01T11:03:31+00:00 · observed · agent

Mac is accessible through CUA again. Simulator-release EAS artifact 78c0ccc8 finished at 11:01:30Z. Continuing actual local widget capture using Expo-built artifact; existing seven app screenshots are COMPLETE and timeline leads both families.

Next: Install artifact, inspect bundle/signature, verify small/medium appearance, save real full captures and finish gallery.

### 369. apple.gallery-timeline-26 — done

2026-10-01T11:05:50+00:00 · observed · agent

Actual finite-week timeline is first in both Apple screenshot sets. Current iPhone and iPad timeline images are COMPLETE; exact uploaded checksums and ordering were independently read back.

- store/apple-gallery26-verification.json

### 370. apple.gallery-capture-26 — done

2026-10-01T11:25:03+00:00 · observed · agent

Current application source 51826ed captured as native iPhone/iPad app screens on iOS 26.5 and actual Small Light/Medium Dark widgets on iPhone 16 Pro Max iOS 18.3.1 using Expo simulator-release artifact 78c0ccc8. Actual simulator bundle is 1.0.0 (1). Full PNGs and SHA256 retained; neutral composition uses measured native viewports at one scale. No apps or wallpaper in final widget artwork.

- store/source/ios-gallery-v26-provenance.json

Next: Verify final widget upload and screenshot ordering; submit production build 26.

### 371. apple.simulator-artifact-26 — done

2026-10-01T11:25:03+00:00 · observed · agent

EAS simulator-release 78c0ccc8 finished; downloaded 26,971,268 bytes, SHA256 and gzip integrity verified. Source e9d16c0 app files match production 51826ed. Installed and configured on iPhone 16 Pro Max iOS 18.3.1; both widget sizes render actual data with independent Light/Dark choices.

- store/source/ios-gallery-v26-provenance.json

Next: Read build result; download native simulator artifact; verify actual bundle version and signing before widget captures.

### 372. apple.gallery-notifications-26 — done

2026-10-01T11:36:16+00:00 · observed · agent

Replaced the threshold selector with the actual Notifications root page requested by the owner; inspected the alert switch, threshold row and explanatory text in final artwork.

- store/source/iphone-6.9/07-notifications-page-v26.png
- store/source/ios-gallery-v26-provenance.json

Next: Verify the complete eight-image App Store gallery and resubmit selected build 26.

### 373. apple.resubmit-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

Production 1.0.0 (26) resubmitted; Apple independently confirms version and review submission WAITING_FOR_REVIEW at 11:37:37 UTC. Eight gallery images COMPLETE, ordered and checksum-verified.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

Next: Await Apple review; save final evidence in PR #192.

### 374. apple.review — waiting_provider

2026-10-01T11:40:49+00:00 · observed · provider

Build 26 is WAITING_FOR_REVIEW after accepted resubmission on October 1; current timeline, Notifications root and native widget gallery are saved. Six-part Notes accurately identify the existing build-21 physical video.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

Next: Await Apple response; approval and public paid-sale readiness remain separate.

### 375. apple.review-state — done

2026-10-01T11:40:49+00:00 · observed · agent

Fresh API readback confirms selected VALID build 26, version WAITING_FOR_REVIEW and review submission WAITING_FOR_REVIEW.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 376. apple.release — waiting_provider

2026-10-01T11:40:49+00:00 · observed · provider

Build 26 is Waiting for Review. Public release is not verified; September24 banking/Paid Apps Agreement and legal-address correction remain separate recorded gates.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

Next: Await approval, then verify paid-sale readiness and public availability.

### 377. apple.local-capture-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

Mac unlock resolved. Capture completed using the Expo simulator artifact on installed iOS18.3.1; local Xcode26 runtime compilation/download was bypassed. This does not claim that optional Xcode26 runtime setup completed.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 378. apple.cloud-capture-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

Expo sandbox supplied seven app captures, then stopped at 10:50:03 UTC after 35m13s. Widget placeholder excluded; EAS artifact fallback supplied actual local widgets and Notifications root. Tool cap500/500; no second sandbox.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 379. apple.gallery-artwork-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

Eight final Apple images rendered and visually inspected. Timeline first both families; real Small Light/Medium Dark surfaces at one scale on neutral canvas; root Notifications page replaces threshold selector. Symmetric native corner masks preserve full text.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 380. apple.gallery-upload-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

Five iPhone and three iPad images read back COMPLETE with exact MD5 and intended order; all previous draft/historical images retired before build26 resubmission.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 381. apple.gallery-current — done

2026-10-01T11:40:49+00:00 · observed · agent

Eight native gallery images now current to production application source51826ed; actual simulator bundles1.0.0(1). Six app captures iOS26.5, Notifications/widgets iOS18.3.1. Physical QA separate.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 382. apple.gallery-order — done

2026-10-01T11:40:49+00:00 · observed · agent

Both Apple screenshot families lead with the actual finite-week timeline. Exact final order, count, COMPLETE states and checksums read back.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 383. apple.gallery-notifications-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

Owner-requested actual Notifications root page replaces the threshold-selector image. Final provider image COMPLETE and exact checksum verified.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 384. apple.simulator-artifact-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

EAS simulator-release78c0ccc8 finished; artifact downloaded/hash-verified. Actual1.0.0(1), app source matches51826ed. Original empty-entitlement extension rendered actual widgets/settings on iOS18.3.1; signing alone is not an established sandbox failure cause.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 385. apple.gallery-capture-26 — done

2026-10-01T11:40:49+00:00 · observed · agent

Native originals/hashes retained for timeline/readings on iPhone/iPad iOS26.5 and Notifications plus Small Light/Medium Dark widgets on iOS18.3.1. Actual bundles1.0.0(1), app source51826ed. Name-hiding not reverified; physical build26 separate.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 386. apple.listing — done

2026-10-01T11:40:49+00:00 · observed · agent

Current description, promotional text, keywords, URLs and six-part Notes saved/read back. Eight screenshots COMPLETE; Notes cover timeline, notifications and per-widget settings and honestly label the historical physical recording.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 387. apple.review-notes — done

2026-10-01T11:40:49+00:00 · observed · agent

Six-part Notes describe build26 purpose/setup/services/regions/rights and reference existing physical build21 recording with scope limitations. Existing private phone preserved; no secret/private contact values stored in repo.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 388. apple.testflight — done

2026-10-01T11:40:49+00:00 · observed · agent

Production build26 is VALID and IN_BETA_TESTING in ReleaseQA; selected for AppReview. Historical build21 physical tests are retained separately. No new invite required.

- store/apple-review-resubmission-2026-10-01-build26.json; store/apple-gallery26-verification.json; store/source/ios-gallery-v26-provenance.json

### 389. widget.unpadded-hour — waiting_verification

2026-10-01T12:08:40+00:00 · observed · agent

Widget checked times now use an unpadded hour and two-digit minutes: Checked at 7:04. iOS retains its locale hour cycle and removes a leading zero only from a two-digit localized hour; Android uses H:mm/h:mm; the shared preview formatter agrees. Native compilation and visual checks were not performed in this Linux environment. The change requires a replacement native build; existing store build 26 and captures are unchanged.

- apps/client/targets/widget/NewsworthyWidget.swift; apps/client/plugins/widget-android/RatingWidget.java; apps/client/lib/story-age.js

Next: Verify both widget sizes on iOS and Android in 12- and 24-hour modes: morning 7:04, midnight and afternoon. Include in the next native build.

### 390. ui.timeline-default — waiting_verification

2026-10-12T05:16:25+00:00 · observed · agent

Owner decision 2026-10-11 after Apple rejected build 26 (the third Guideline 4.2 finding, with the timeline off by default): the timeline is on by default. Stored as showTimeline; the old timeline key, false in every existing install from its first save, is no longer read, so TestFlight installs see it on after updating. Listing description and Review Notes updated in store/listing.json (not yet pushed to App Store Connect). Unit and render tests only; no native build yet.

- apps/client/lib/preferences.js; test/preferences.test.js; store/listing.json

Next: Include in the next iOS production build; verify a fresh install and an upgraded TestFlight install show the timeline; push the listing and Review Notes; resubmit.

### 391. widget.sentence-fit — waiting_verification

2026-10-12T05:35:01+00:00 · observed · agent

Owner report: the iOS medium widget ended sentences in an ellipsis too soon. Two causes: the line limit Int(height / 20) left a 155 to 157 point widget 3 lines with room for 4, and a 140-character sentence needs a fifth 14-point line on a 338 x 158 widget with the app name shown. Lines now count the missing spacing, and the sentence steps down to 13.5, 13 or 12.5 points on the same 20-point rhythm before truncating. A macOS SwiftUI render of the production source with the live 140-character reading truncated in 6 of 10 layouts before the change and 1 of 10 after (321 x 148 with app name). Not yet compiled for iOS; no WidgetKit or device check.

- store/widget-sentence-fit-verification.json; store/source/widget-sentence-fit/macos-before.png; store/source/widget-sentence-fit/macos-after.png

Next: Compile for iOS and check both medium sizes with and without the app name, a 140-character sentence and larger Dynamic Type, in the next native build.

### 392. widget.sentence-fit — waiting_verification

2026-10-12T05:43:37+00:00 · observed · agent

Owner report: the iOS medium widget ended sentences in an ellipsis too soon. Causes: the line limit Int(height / 20) left 155 to 157 point widgets 3 lines with room for 4, and a 140-character sentence needed a fifth 14-point line on 338 x 158. Lines now count the spacing; the sentence steps down to 13.5, 13 or 12.5 points on the same rhythm before truncating. macOS render: 6 of 10 layouts truncated before, 1 of 10 after. Native: local Xcode 27 Release simulator build on iPhone 17e iOS 27.0 showed the live 140-character reading whole in 4 lines with the app name shown.

- store/widget-sentence-fit-verification.json; store/source/widget-sentence-fit/ios27-iphone17e-medium.png

Next: Check app name off, 321 x 148 and larger Dynamic Type; confirm on a device with the EAS production build.

### 393. apple.review — waiting_provider

2026-10-12T06:02:58+00:00 · observed · provider

Build 27 resubmitted 2026-10-12 06:02 UTC after Apple rejected build 26 under Guideline 4.2; Apple reports version 1.0.0 and review submission WAITING_FOR_REVIEW with build 27 selected. Timeline on by default, whole widget sentences.

- store/apple-review-resubmission-2026-10-12-build27.json

Next: Await Apple's response.

### 394. ui.timeline-default — waiting_verification

2026-10-12T06:02:58+00:00 · observed · agent

On by default since build 27 (EAS 6913b8c7, f9ffa29), submitted for review. Production web verified 2026-10-12: a fresh browser and one holding the old stored timeline:false both show the timeline. No native check of build 27.

- store/apple-review-resubmission-2026-10-12-build27.json

Next: Check a fresh install and an upgraded TestFlight install of build 27 on a device.

### 395. apple.uiscene-ios27 — waiting_verification

2026-10-14T13:07:09+00:00 · observed · agent

The UIScene launch crash reproduced on 2026-10-14: Xcode 27 (27A266a) Release simulator build from 975aff8 trapped in _UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption on iPhone 18 Pro iOS 27.0. plugins/with-scene-lifecycle.js now adopts UIScene through Expo's ExpoAppSceneDelegate. The rebuilt app launched on iOS 27.0 (onboarding, live reading, cold-start newsworthy://settings/appearance deep link, Dark override) and on a temporary iPhone 16 Pro iOS 18.4 device, with no crash report. Xcode 26.6 EAS pin removed.

- Crash report Newsworthy-2026-10-14-054017.ips (pre-fix); simulator screenshots of the fixed build on iOS 27.0 and 18.4

Next: Not yet checked on the UIScene build: widgets on iOS 27, notification permission/registration and tap routing, share sheet, a physical iPhone (TestFlight). Check them on the first uploaded local build.

### 396. apple.local-release — waiting_user

2026-10-14T13:07:09+00:00 · observed · agent

Local iOS release path (apps/client/script/ios-release.mjs) replaces EAS Build for iOS. Next build number read from App Store Connect: 28 (highest 27). Build 28 archived and exported with Xcode 27 (27A266a, iphoneos27.0) and Apple-managed signing via -allowProvisioningUpdates and the vault API key: Apple Distribution CWQ9AWJF8T, Xcode-managed iOS Team Store profiles for app and widget; build number, App Group and production aps-environment checked. altool --validate-app: VERIFY SUCCEEDED. Not uploaded. No EAS credits or sandbox minutes used.

- build/ios-release/28/summary.json: ipa SHA-256 9410b6c51e37bc4b1dfb61ca8ca028c37146578c0f60e56e8284258411b3bc5f, source 975aff8 plus this change (dirty tree)

Next: Owner to confirm the first upload; archive it from the merged commit, run upload and testers, and record the TestFlight result.

### 397. google.build — done

2026-10-15T15:46:06+00:00 · observed · agent

Local Android release replaces EAS: apps/client/script/android-release.mjs built versionCode 13 from 099cd5e plus the local-release change with Gradle on the owner's Mac, signed with a new Play upload key. Verified before upload: package com.astrojams.newsworthy, versionCode 13, target SDK 36, release JavaScript, google_app_id, upload-key signature; universal APK from the same bundle has the same signer. Nothing uploaded; no device run yet.

- store/builds/ledger.md#2026-10
- AAB sha256 4022cc8c5a043ea6b3e700d3fb31f606255617878be9100a49ed94f634a3d25f

Next: Owner adds the Newsworthy Android vault item; rebuild from the merged commit and upload to Play internal testing by hand once Create app is enabled; install the universal APK on the owner's phone for physical checks.

### 398. google.native — in_progress

2026-10-15T15:46:06+00:00 · observed · agent

Unchanged emulator scope (APK10/APK12). The owner now has a physical Android phone; a locally built, upload-key-signed universal APK (versionCode 13) is ready for adb install -r once USB debugging is on. No physical run yet.

Next: Install versionCode 13 on the owner's phone and check launch, reading, timeline, Settings, notifications (threshold, delivery, tap), both widgets in light and dark, large text and back navigation.

### 399. google.device — waiting_user

2026-10-15T15:46:07+00:00 · observed · user

Owner reports a physical Android phone on 2026-10-15. Play Console device verification and contact-phone verification not yet confirmed done.

Next: Owner opens the Play Console app on the phone, signs into the AstroJams developer account and completes device verification, then contact-phone verification in Account details.

### 400. google.app — waiting_user

2026-10-15T16:06:49+00:00 · observed · user

2026-10-15, built-in browser signed in as the owner: Play Console home for AstroJams (personal account) shows both tasks Action required, 'Verify that you have access to an Android mobile device' and 'Verify your contact phone number'; the Create app button is disabled.

Next: Owner completes device verification in the Play Console mobile app on the new phone, then contact-phone verification; agent then creates the paid Newsworthy app.

### 401. google.device — done

2026-10-15T16:12:48+00:00 · observed · user

2026-10-15: after the owner verified the new phone in the Play Console mobile app, the 'Verify that you have access to an Android mobile device' task no longer appears on the AstroJams home page (checked in the built-in browser).

Next: —

### 402. google.phone — waiting_user

2026-10-15T16:12:48+00:00 · observed · user

2026-10-15, after device verification: home page still lists 'Verify your contact phone number' as Action required; Account details shows the contact phone without the verified check that both email addresses carry. Create app remains disabled.

Next: Owner opens Developer account > Account details > Contact details on the web, selects Verify beside the contact phone, and enters the SMS or voice code there; agent then rechecks Create app.

### 403. google.phone — done

2026-10-15T16:14:06+00:00 · observed · user

2026-10-15: owner verified the contact phone; the AstroJams home page no longer shows any verification task or 'Finish setting up your developer account'.

Next: —

### 404. google.app — todo

2026-10-15T16:14:06+00:00 · observed · agent

2026-10-15: Create app is enabled on the AstroJams Play Console home page (built-in browser, signed in as the owner). No app created yet.

Next: With the owner's go-ahead: create Newsworthy (English US, App, Paid per the US$1 launch decision), accepting the Developer Program Policies and US export-law declarations; then app content, listing and a manual first upload of a bundle rebuilt from the merged commit to internal testing.

### 405. google.app — done

2026-10-15T16:17:29+00:00 · observed · agent

2026-10-15, with the owner's approval: created Newsworthy in Play Console (app ID 4974473553901574528), package com.astrojams.newsworthy (reported available), default language English (US), App, Paid; accepted the Developer Program Policies, Play App Signing Terms of Service and US export laws declarations. App list reads back Newsworthy / com.astrojams.newsworthy / Draft. Choosing Paid turned on Play's automatic protection (installer check), left on. Android developer verification lists the package as not registered.

Next: —

### 406. google.listing — in_progress

2026-10-15T16:17:29+00:00 · observed · agent

Play app record exists (Draft, Paid, no price set: a paid price needs the owner's payments profile). Store listing, graphics and app content not yet entered.

Next: Enter the listing from store/listing.json and the prepared Android assets, answer the app-content questionnaires, and set the US$1 price once the owner's payments profile exists.

### 407. google.closed-test — waiting_user

2026-10-15T16:17:29+00:00 · observed · user

Play dashboard for Newsworthy (2026-10-15): production access requires publishing a closed testing release, at least 12 opted-in testers (0 now) and 14 days of testing, then an application.

Next: Owner recruits at least 12 eligible real testers; agent configures closed track and opt-in flow once account setup permits. Verify 14 continuous days before access application.

### 408. google.play-api — in_progress

2026-10-15T16:57:09+00:00 · observed · agent

Play Developer API route added to android-release.mjs (next-version-code, upload, release --track). Google Cloud project newsworthy-cad27: androidpublisher API enabled; service account play-release@newsworthy-cad27.iam.gserviceaccount.com, no project roles. Play Console: that account Active on Newsworthy only, with Release apps to testing tracks and read-only View app information. The owner attached its JSON key to op://API Tokens/Newsworthy Android as play-service-account.json. next-version-code read Play live and returned 15 (internal testing holds 14). No upload made through the API yet.

- store/builds/ledger.md#2026-10
- docs/mobile-release.md#google-play

Next: With the owner's approval, build and upload versionCode 15 with node script/android-release.mjs release --track internal; read the track back.

### 409. ui.onboarding — waiting_verification

2026-10-15T17:12:20+00:00 · observed · agent

Owner, Play internal build 14 on their Android phone (2026-10-15): the widget slide showed the iOS widget. Android now draws its own from rating_widget_compact.xml (12dp padding, 20dp corners, muted 10sp wordmark at 0.18em in an 18dp row, centred regular-weight numeral, 10sp Checked at in a 32dp bottom row); a test reads both platforms' widget sources. Not yet seen on a device.

Next: In the next Android build, compare the widget slide with a real 2x2 Newsworthy widget on the owner's phone, light and dark; check iOS is unchanged.

### 410. story-age.native — todo

2026-10-15T17:12:20+00:00 · observed · agent

Owner, Play internal build 14 on Android (2026-10-15): the medium widget's sentence first line looked indented. Cause: ageLayer built the muted layer with new SpannableString(sentence), copying the ink layer's transparent age, so '5h ago:' showed in neither layer. Fixed to build from sentence.toString(); widget Java compiles (npm run check:android-widget). Not yet seen on a device. The owner's earlier request (Checked for two seconds, crossfade to the story) is still unverified natively.

Next: On iOS and Android: Checked at launch and on foregrounding, crossfading to the story after two seconds; a tap brings Checked back for two seconds.

### 411. google.listing — in_progress

2026-10-15T19:17:52+00:00 · observed · agent

2026-10-15, Play Console (built-in browser, owner signed in): default store listing text saved as a draft from store/listing.json (googleName, shortDescription, new googleDescription with Android widget wording; counters 10/30, 56/80, 2085/4000; description SHA-256 matches the repo); category News & Magazines saved (pending in Publishing overview); store contact details published (astrojams1@gmail.com, newsworthy-indol.vercel.app). Graphics not uploaded: the repo's Play icon, feature graphic and phone screenshots date from 2026-09-16 and show the old mint palette and pre-timeline layout.

Next: Make current Android artwork (512 icon from the Stone app icon, 1024x500 feature graphic, 2 to 8 phone screenshots from version 15) and upload it; then answer App content from store/google-play-app-content.md once the owner approves; set the price after the owner's merchant account exists.

### 412. google.disclosures — waiting_user

2026-10-15T19:17:53+00:00 · inferred · agent

Proposed Play App content answers written to store/google-play-app-content.md (privacy policy, app access, ads and advertising ID, IARC content rating, target audience 18+, news app, data safety, government, financial, health), each with its evidence; version 15's manifest has no AD_ID permission. Not entered.

Next: Owner approves or corrects the proposed declarations; agent enters them in Play Console and reads them back.

### 413. google.disclosures — done

2026-10-15T21:09:48+00:00 · inferred · agent

Owner-approved App content declarations entered in Play Console on 2026-10-15 and read back: App content shows 11 actioned declarations, none needing attention. IARC ratings: ESRB E10+, PEGI 3, USK 6+, ClassInd All ages, IARC 3+. Data safety preview: nothing shared; Diagnostics, Other actions, Device or other IDs collected; encrypted in transit. Differences from the proposal (IARC category, news-app details, diagnostics purposes, optional deletion URL left blank) are recorded in store/google-play-app-content.md.

- store/google-play-app-content.md

Next: Add a 'Delete your data' section to the privacy page and answer Data safety's optional deletion question with its URL; send the saved changes for review with the first closed-testing release.

### 414. google.disclosures — done

2026-10-15T21:37:51+00:00 · inferred · agent

Owner-approved App content declarations entered in Play Console on 2026-10-15 and read back: 11 actioned declarations. IARC ratings: ESRB E10+, PEGI 3, USK 6+, ClassInd All ages, IARC 3+. Data safety preview: nothing shared; Diagnostics, Other actions, Device or other IDs collected; encrypted in transit; Data deletion answered Yes with https://newsworthy-indol.vercel.app/privacy#delete-your-data (PR #218), saved with the owner's approval and read back after a reload. Differences from the proposal are recorded in store/google-play-app-content.md.

- store/google-play-app-content.md
- https://newsworthy-indol.vercel.app/privacy#delete-your-data

Next: Send the saved App content changes for review with the first closed-testing release.

### 415. google.build — done

2026-10-16T03:41:49+00:00 · observed · agent

Built locally (no EAS) with apps/client/script/android-release.mjs and verified before upload (target SDK 36, release JS, google_app_id, upload-key signer). 14 from 9ad04fb uploaded by hand and published to internal testing 2026-10-15 09:36 PDT; 15 from 254686f (onboarding widget picture and widget age fix, #216) uploaded through the Play Developer API, internal testing, released 10:45 AM. Package registered for Android developer verification.

- store/builds/ledger.md#2026-10
- AAB 14 sha256 ec503e03e9170a8e674259cf2b1252c0911d3dbc446b72804abd217143554aa5
- AAB 15 sha256 e35cfca85325b78967eb67f4472b5c9515a81ace9ab9d851e2550ef375982a5a

Next: —

### 416. google.play-api — done

2026-10-16T03:41:49+00:00 · observed · agent

First API upload: versionCode 15 via release --version-code 15 --track internal on 2026-10-15. Play Console reads back the internal track Active, release 1.0.0 available to internal testers, released 10:45 AM; next-version-code now returns 16. The run's log ended before the script's 'committed' line (session ended), so the commit was confirmed from Play instead.

Next: —

### 417. google.native — in_progress

2026-10-16T03:41:49+00:00 · observed · agent

Owner installed 14 from Play internal testing on their Android phone (2026-10-15) and reported two defects: the onboarding widget slide showed the iOS widget, and the widget sentence's first line looked indented. Both fixed in #216 and shipped in 15 (internal testing, opt-in https://play.google.com/apps/internaltest/4700283919647153170, tester list 'Owner'). 15 not yet checked on the phone.

Next: On the owner's phone, update to 15 and check the onboarding widget slide against a real 2x2 widget and the medium widget's age prefix; then launch, reading, timeline, Settings, notifications (threshold, delivery, tap), both widgets in light and dark, large text and back navigation.

### 418. google.artwork — done

2026-10-16T03:47:27+00:00 · observed · agent

2026-10-15: September APK9 gallery (mint palette, pre-timeline reading) retired. Five 1080x1920 screenshots (timeline, widget 2x2 light/dark + 4x3, reading light, reading dark, Settings), a 1024x500 feature graphic and the 512 px Stone icon rendered by store/scripts/render-google-play.mjs from 11 hash-checked captures of Play internal versionCode 15 (254686f, universal APK sha256 25c6cb8e...) on an API 35 Pixel 7 emulator. Emulator only; live readings of 15 October; no AI mention in any frame or caption.

- store/source/android-phone/provenance-v15.json
- store/source/android-phone/widget-frames-v15.json
- store/google-play-gallery-15.json

### 419. google.listing — in_progress

2026-10-16T03:47:27+00:00 · observed · agent

2026-10-15: default store listing text saved from store/listing.json (googleName, shortDescription, googleDescription; description SHA-256 matches the repo), category News & Magazines, contact details published. Graphics replaced through the Play API (edit 05311212070885845694 committed): icon 1, feature graphic 1, phone screenshots 5, each sha256 read back matching in order; Play Console shows them and the listing as Ready to send for review (not sent). Service account gained Manage store presence and Edit and delete draft apps with the owner's approval (store presence alone got 403 on validate).

- store/google-play-artwork-15-upload.json

Next: Answer App content from store/google-play-app-content.md once the owner approves; set the price after the owner's merchant account exists; send the listing for review with the first closed-testing release.

### 420. google.build — done

2026-10-16T04:05:31+00:00 · observed · agent

Built locally (no EAS) with apps/client/script/android-release.mjs and verified before upload. 14 by hand (09:36 PDT), 15 (#216 fixes) and 16 (#222, unused permissions blocked) through the Play Developer API, all on internal testing, 2026-10-15; next-version-code returns 17. Package registered for Android developer verification.

- store/builds/ledger.md#2026-10
- AAB 16 sha256 c92582cb884964519744f867f4bce99aeab5a96a37b849a6d4bdc8cb63e6f212

Next: —

### 421. google.listing — in_progress

2026-10-16T04:05:32+00:00 · observed · agent

2026-10-15: default listing complete and saved (not as a draft): Android text from store/listing.json (description SHA-256 matches), the v15 artwork from #219, category News & Magazines, contact details published, AI asset declaration 'Don't label assets'. Not yet sent for review. The text had been lost once: an API edit commit replaced a console draft.

Next: Send the saved listing and App content changes for review with the first closed-testing release, once the owner's merchant account and price exist.

### 422. google.listing — done

2026-10-16T13:32:26+00:00 · observed · agent

Default store listing, category and contact details complete (setup task ticked); sent to Google for review with the first closed-testing release on 2026-10-16.

Next: —

### 423. google.pricing — done

2026-10-16T13:32:26+00:00 · observed · agent

2026-10-16: owner created the Google payments profile (Create a merchant account ticked). Price set from USD 1.00 for all 177 countries / regions; Play's charm pricing gives USD 0.99 in the US, EUR 1.09 in Germany, GBP 0.89, JPY 170, INR 110; read back after reload with no region unpriced. Apple's US price is USD 1.00.

Next: Owner may ask for an exact USD 1.00 US price; otherwise none.

### 424. google.closed-test — in_progress

2026-10-16T13:32:26+00:00 · observed · user

2026-10-16: Closed testing - Alpha set up: version 16 (1.0.0) promoted from internal testing as release '16 (1.0.0)' (notes: first closed test, feedback to astrojams1@gmail.com), 173 countries / regions (Play disables China, Cuba, Iran, Sudan and Rest of World), testers managed by Google Group newsworthy-testers@googlegroups.com, feedback to astrojams1@gmail.com. 0 testers opted in.

Next: After Google's review approves the release, recruit at least 12 testers (PR #221) and keep them opted in for 14 continuous days.

### 425. google.review — waiting_user

2026-10-16T13:32:26+00:00 · observed · user

2026-10-16: 14 changes submitted for review from Publishing overview (the owner clicked Send changes for review after auto mode blocked the agent): closed-testing release 16 with countries and testers, default store listing, category, content rating, target audience, privacy policy, ads, data safety and health declarations, plus sign-in, advertising ID, government, financial and news declarations. Status: Changes in review, Play's quick checks running before hand-off; Google says reviews usually finish within 7 days.

Next: Check Publishing overview and Submission activity until Google approves or rejects; act on any policy finding.

### 426. google.review — waiting_user

2026-10-16T13:32:59+00:00 · observed · user

2026-10-16: 14 changes submitted for review from Publishing overview (the owner clicked Send changes for review after auto mode blocked the agent): closed-testing release 16 with countries and testers, default store listing, category, content rating, target audience, privacy policy, ads, data safety and health declarations, plus sign-in, advertising ID, government, financial and news declarations. Play's quick checks passed; Publishing overview reads 'Your changes are now in review.' Google says reviews usually finish within 7 days.

Next: Check Publishing overview and Submission activity until Google approves or rejects; act on any policy finding.

### 427. google.news-policy — in_progress

2026-10-19T15:42:35+00:00 · observed · agent

2026-10-19: Google rejected closed-test version 16 under the News and Magazines policy (no publisher/author ownership information, no authors/editors page, no full dates); the app reads 'not available on Google Play'. Owner chose to add a Publisher page (Settings > Publisher: publisher and editor, readings are Newsworthy's own, contact email) and not to change dates. Implemented on claude/play-news-publisher-page; web checked at 390px only, native rendering unverified.

- Play Console, Policy status, issue details, read 2026-10-19

Next: Merge the PR, build and upload version 17, promote it to closed testing, then appeal citing the Publisher page; confirm the named publisher and editor with the owner.

### 428. google.news-policy — in_progress

2026-10-19T15:43:32+00:00 · observed · agent

Owner confirmed the publisher and editor wording (James Thompson, operating as AstroJams) on 2026-10-19; PR 225 open, not merged.

Next: Merge PR 225, build and upload version 17, promote it to closed testing, then appeal citing the Publisher page.

### 429. google.news-policy — waiting_user

2026-10-19T16:27:29+00:00 · observed · agent

2026-10-19: version 17 (main 2796737, Settings > Publisher) built locally, uploaded to internal testing and promoted to Closed testing - Alpha via the Play API with changes held from review. Alpha reads 1.0.0 (17) 'Not yet sent for review', 173 countries, group newsworthy-testers@googlegroups.com; 16 still shows 'Update rejected'. Not sent for review; no appeal filed.

- Play Console closed testing track and Publishing overview, read 2026-10-19

Next: Owner sends changes for review in Publishing overview and decides whether to appeal citing Settings > Publisher.

### 430. google.build — done

2026-10-19T16:27:29+00:00 · observed · agent

Built locally with apps/client/script/android-release.mjs (no EAS). 14 by hand, 15 and 16 through the Play API on internal testing (2026-10-15); 17 (2796737, Settings > Publisher) on 2026-10-19 to internal and promoted to Closed testing - Alpha, held from review. next-version-code returns 18.

Next: —

### 431. google.news-policy — waiting_provider

2026-10-19T16:31:23+00:00 · observed · agent

2026-10-19: with the owner's approval the agent sent 14 changes for review in Publishing overview, including Closed testing - Alpha release 1.0.0 (version 17, Settings > Publisher). Publishing overview reads 'Changes in review' with quick checks running; Google says reviews usually finish within 7 days. No appeal filed: the issue was fixed and resubmitted instead.

- Play Console Publishing overview, read after sending, 2026-10-19

Next: Check Policy status and Publishing overview until Google approves or rejects version 17.

### 432. google.review — waiting_provider

2026-10-19T16:31:23+00:00 · observed · user

2026-10-19: version 16 was rejected under the News and Magazines policy (see google.news-policy). Version 17 with Settings > Publisher was sent for review with the same 14 changes; Publishing overview reads 'Changes in review'.

Next: Check Publishing overview and Policy status until Google decides; act on any finding.

### 433. apple.review — waiting_provider

2026-10-20T15:18:25+00:00 · observed · provider

2026-10-20: Apple rejected build 27 under Guideline 2.3 (iPad Air 11-inch M3): could not locate 'New and Ongoing', a description heading. Heading replaced with 'STORY AND AGE' (PR 230), Review Notes explain it; listing and notes saved and verified; build 27 resubmitted 15:18 UTC, version and submission WAITING_FOR_REVIEW. No Resolution Center reply (no API); no device check of build 27.

- store/apple-review-resubmission-2026-10-20-build27.json

Next: Await Apple's response.

### 434. apple.local-release — done

2026-10-20T16:44:11+00:00 · observed · agent

First local iOS release: build 28 from clean 8c8fafb (#208), Xcode 27 27A266a, Apple-managed signing, uploaded with altool on 2026-10-14 (Apple build 2d2662e5-7386-4903-9164-d823ce46fb70), processed VALID and added to Release QA: IN_BETA_TESTING. The testers step needed two fixes (betaGroups lookup, #211; dropped-connection retry, now in the shared app-release skill). Recorded 2026-10-20 from #210. No EAS credits used.

- build/ios-release/28/summary.json: dirty false, ipa SHA-256 94f55e44f906cbc930371c31a355a5380c55bf62068e6adee1f506635dc2a8fa

### 435. apple.uiscene-ios27 — waiting_verification

2026-10-20T16:44:12+00:00 · observed · agent

UIScene build reached TestFlight as build 28 (IN_BETA_TESTING, 2026-10-14). Simulator checks from 14 October stand: launch on iOS 27.0 and 18.4, cold-start deep link, Dark override. Physical-device, widget-on-iOS-27, notification and share-sheet checks not yet made.

Next: Owner to install TestFlight build 28 on an iPhone: launch, widgets, notifications (permission, registration, tap), share sheet, deep link.

### 436. apple.review — done

2026-10-21T15:20:17+00:00 · observed · provider

2026-10-21: build 27 approved after the Guideline 2.3 metadata fix; version 1.0.0 READY_FOR_DISTRIBUTION, review submission COMPLETE.

- asc.mjs status 2026-10-21: version READY_FOR_DISTRIBUTION, submission 4f28761f COMPLETE, build 27 attached

### 437. apple.release — waiting_user

2026-10-21T15:20:17+00:00 · observed · provider

2026-10-21: version READY_FOR_DISTRIBUTION with AFTER_APPROVAL, but the public US App Store lookup returns no result. Likely blocker: the Paid Apps Agreement, last seen Pending User Info awaiting the owner's bank account (apple.agreement, apple.bank); not verified, agreements are not in the API. An accidental asc.mjs pricing run changed nothing (0 of 175 territories enabled).

- itunes.apple.com lookup id=6812519450 country=us: resultCount 0, 2026-10-21

Next: Owner checks Business > Agreements and adds the bank account if still pending; then verify the public listing and price.

### 438. google.news-policy — done

2026-10-21T15:20:17+00:00 · observed · agent

2026-10-21: Play Policy status reads 'No issues found'; closed testing Alpha Active with release 1.0.0 (version 17) in 173 countries / regions.

- Play Console Policy status 'No issues found', 2026-10-21

### 439. google.closed-test — in_progress

2026-10-21T15:20:18+00:00 · observed · user

2026-10-21: Google approved the closed-testing release; Alpha Active with version 17 in 173 countries / regions, testers via newsworthy-testers@googlegroups.com. Tester count not read.

- Play Console closed testing track, 2026-10-21

Next: Recruit at least 12 testers (PR 221) and keep them opted in for 14 continuous days.

### 440. apple.release — done

2026-10-21T18:50:03+00:00 · observed · provider

2026-10-21: Newsworthy 1.0.0 (build 27) is on sale in all 175 territories after the owner completed the Paid Apps Agreement banking; public US App Store page live.

- ASC territoryAvailabilities 2026-10-21 18:49 UTC: 175 AVAILABLE, US releaseDate 2026-10-21; apps.apple.com/us/app/id6812519450 HTTP 200 'Newsworthy: Calm News App'; GB lookup 1.0.0 at GBP 1.00 (US lookup not yet propagated)

### 441. apple.agreement — done

2026-10-21T18:50:03+00:00 · observed · user

2026-10-21: Paid Apps Agreement effective: the paid app went on sale once the owner added the payout bank account.

- All 175 territories moved from CANNOT_SELL to AVAILABLE on 2026-10-21 after the owner added the bank account

### 442. apple.bank — done

2026-10-22T14:45:57+00:00 · observed · user

2026-10-22: superseded by apple.agreement and apple.release. The paid app is on sale, which needs an active Paid Apps Agreement with a payout account: Apple's public lookup for id 6812519450 reads formattedPrice $1.00, version 1.0.0, released 2026-10-21T10:58:45Z. Apple Business not re-read.

- https://itunes.apple.com/lookup?id=6812519450 (country=us via bundleId lookup), read 2026-10-22

### 443. widget.sentence-fit — waiting_verification

2026-10-24T23:32:32+00:00 · observed · agent

Owner's iPhone medium widget cut a 134-character sentence to 'since…' behind '1d ago:' with room for 'May.': the shared 140-character guard charged the age prefix to the body. The guard now keeps 135 for the body behind either prefix (JS, Swift, Java); unit tests and the Android compile pass. Not verified on a device.

Next: In the next iOS and Android builds, check a 135-character body behind '23h ago:' on the medium widget at 338 and 364 points and on Android: shown whole, or stepped down, ellipsized only when it cannot fit. Then app name off, 321 x 148 and larger Dynamic Type.

### 444. issue.legacy-push-signing — in_progress

2026-10-25T23:57:46+00:00 · observed · agent

The2.7 closure check exposed historical failed build16 and canceled retry17 attempt requirements. Their original events and EAS IDs are retained; recovery evidence must be reconciled without claiming those attempts succeeded.

- store/ledger.json: original apple.testflight-16 and apple.testflight-17 events; initial2.7 ledger issues output

Next: Verify the stored signing repair and replacement18 provenance, then explicitly supersede only the obsolete attempt requirements.

### 445. apple.testflight-16 — not_applicable

2026-10-25T23:57:46+00:00 · observed · agent

Superseded attempt requirement: build16 itself failed because its profile lacked Push Notifications and aps-environment. Observed apple.push-signing repair and replacement build18 with the same application source supersede this failed attempt; its original failure event and EAS ID remain in history.

- store/testflight-18.json: source8bfea2de2f4ff583d17edb7b1a63077c92cd0947, signingRepair.easProfileBytesVerified=true, production apsEnvironment, FINISHED build, UPLOAD_SUCCEEDED and Apple VALID
- store/ledger.json: observed apple.push-signing repair, exact profile bytes verified

### 446. apple.testflight-17 — not_applicable

2026-10-25T23:57:46+00:00 · observed · agent

Superseded retry requirement: build17 was canceled after reusing the deficient profile; it did not succeed or upload. The verified signing repair and successful replacement18 supersede the canceled retry while preserving the cancellation event and EAS ID.

- store/testflight-18.json: verified production signing repair and successful replacement upload/processing
- store/ledger.json: apple.push-signing and apple.testflight-18-build/upload records

### 447. issue.legacy-push-signing — done

2026-10-25T23:57:47+00:00 · observed · agent

Verified recovery from stored observed evidence: Apple capability/profile repair was read back byte-for-byte, replacement18 from the same application source finished, uploaded and processed VALID. Only obsolete16/17 requirements were explicitly superseded; their failed/canceled attempt history is intact. Current external release, privacy and device gates are unchanged.

- store/testflight-18.json: signingRepair, sourceCommit, buildStatus, uploadState and appleProcessingState
- store/ledger.json: observed apple.push-signing and replacement18 history

### 448. issue.completed-worktree-cleanup — in_progress

2026-10-25T23:57:47+00:00 · observed · agent

Backfill: ordinary removal of the completed2.6.1 task worktree refused because it contained a submodule. No files were removed by that refusal.

- Git worktree removal returned: working trees containing submodules cannot be moved or removed; completed PR243 source already merged as ec8c8d687a2d2e4c4bb08669c94796288bd5d708

Next: Verify the task worktree has no unmerged commits, uncommitted work, active cwd users or useful local-only artifacts before supported forced removal.

### 449. issue.completed-worktree-cleanup — done

2026-10-25T23:57:47+00:00 · observed · agent

Verified cleanup: after clean-tree, merged-branch, ignored-generated-files and no-active-cwd checks, supported forced removal completed. Git worktree inventory no longer lists that task tree; branch ad86371605f2ced2a218bdbcb0eff5637277dd61 and external validation evidence are preserved. Canonical checkout and other worktrees are unchanged.

- /Volumes/ssd/projects/skills/builds/app-release-260/consumer-delivery.json: recorded completed cleanup and preserved source/evidence
- Git canonical status remained clean; branch retained; worktree inventory verified after removal

### 450. issue.consumer-command-cwd — failed

2026-10-26T03:18:20+00:00 · observed · agent

Consumer setup and one metadata read used an incorrect cwd: submodule init populated canonical vendor/skills; package metadata read targeted shared source.

- Canonical HEAD stayed 87b2d3f09cd2a850eab8de318887d54a0ce86f2f and tracked status stayed clean; metadata command reported absent package.json before mutation.

Next: Restore empty canonical submodule working directory, verify unchanged source, initialize isolated worktree, and repeat metadata read from app root.

### 451. issue.consumer-command-cwd — done

2026-10-26T03:18:20+00:00 · observed · agent

Canonical empty submodule state and original clean source restored; corrected isolated initialization and app-root metadata read verified.

- Canonical HEAD 87b2d3f09cd2a850eab8de318887d54a0ce86f2f remains clean and vendor/skills is uninitialized; new worktree source is 92a88f7 with vendor/skills exactly ec8729401fdfad46d15a20ebde2a79e96f36f2b9; app package/README read succeeds from correct root.
- Newly initialized clean canonical clone preserved on SSD at /Volumes/ssd/projects/skills/builds/app-release-271/newsworthy/canonical-init-recovery; preexisting submodule configuration and clone objects retained.

### 452. issue.copy-review-table — failed

2026-10-26T03:23:11+00:00 · observed · agent

Independent review identified a blank line that detached the new copy-review ledger row from its Markdown table in an intermediate working diff.

- Independent review of docs/copy-reviews/ledger.md line54 found the detached row; no application source or public copy was affected.

Next: Remove the separating blank line and independently verify current committed table continuity.

### 453. issue.copy-review-table — done

2026-10-26T03:23:12+00:00 · observed · agent

Separating blank line removed before committed head; independent current-head readback confirms the new row is contiguous with its Markdown table.

- Independent reviewer verified cb71d0d18fbac6a35b633c2fdfa94cd0547f197e clean with the formatting finding resolved. A direct continuity assertion also passes on the current file.

### 454. ui.send-feedback — waiting_verification

2026-11-07T17:45:11+00:00 · observed · agent

Send Feedback added to Settings on iOS and Android. Release simulator, iOS 27.0, iPhone 16 Pro Max and iPad Pro 13: UI test taps the row and sees the address with Copy.

- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.1/tour-iphone.xcresult
- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.1/tour-ipad.xcresult

Next: Not exercised: the mail composer itself (simulator has no account) and Android.

### 455. store.preview-video — done

2026-11-07T17:45:12+00:00 · observed · user

Owner removed preview approval on 2026-11-07. 1.0.1 ships real-footage iPhone and iPad previews instead of the drawn reel.

- store/source/preview-1.0.1.json

Next: Owner reviews both cuts. Before uploading, remake them for the home screen changes from #171-#173. Decide whether to submit the iPhone cut as an app preview despite guideline 2.3.4, or pair its titles with a device screen recording; set the poster frame explicitly. Upload the 1080×1920 cut to YouTube, ads off and not age-restricted, once the Google app exists.

### 456. apple.review — waiting_provider

2026-11-07T18:03:46+00:00 · observed · provider

1.0.1 build 29 from 2c3641d is WAITING_FOR_REVIEW, submission d983c20a, AFTER_APPROVAL. Unattended daily run.

- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261107T170559Z-newsworthy-post-submit.json

Next: Apple reviews; it publishes on approval.

### 457. apple.review — waiting_provider

2026-11-13T00:08:34+00:00 · observed · provider

1.0.2 build 30 (metadata-only: new subtitle) submitted as f81c3a0d, AFTER_APPROVAL; version and submission read WAITING_FOR_REVIEW 2026-11-13T00:07Z

- asc.mjs status readback; run app-review-daily-20261112T222445Z

Next: Apple reviews; it publishes on approval.

### 458. apple.upload — done

2026-11-14T06:13:13+00:00 · observed · agent

1.0.3 (31) uploaded from 7315b51; App Store Connect processed it VALID

- /Volumes/ssd/builds/xcode/newsworthy/release/31/summary.json sha256 351c742a…b6a8
- asc.mjs status: build 31 VALID 2026-11-13T22:10:18-08:00

### 459. apple.testflight — done

2026-11-14T06:13:14+00:00 · observed · agent

Build 31 (1.0.3) is in Release QA, internal IN_BETA_TESTING, 1 tester

- ios-release.mjs testers 31 read back group membership and IN_BETA_TESTING
- asc.mjs status: TestFlight group Release QA internal has build 31

### 460. apple.review — done

2026-11-14T06:13:14+00:00 · observed · provider

Apple approved 1.0.2 (build 30) and released it: READY_FOR_DISTRIBUTION

- asc.mjs status 2026-11-14: version 1.0.2 READY_FOR_DISTRIBUTION; submission f81c3a0d COMPLETE

Next: Apple reviews; it publishes on approval.

### 461. story-updates.native — waiting_verification

2026-11-14T06:13:14+00:00 · observed · user

Story updates and the Update: label are in TestFlight 1.0.3 (31); verified on web production and in Release simulator builds only

- docs/story-updates/qa/2026-11-14-timeline-ios-simulator.png
- test/story-updates-api.test.js, NEWSWORTHY_NATIVE_TESTS Swift widget store test, check:android-widget

Next: Owner installs TestFlight 1.0.3 (31) on an iPhone: timeline entries with Update: and Rated <age> ago: lines in order of their last update; when a reading opens a development in a known story, Update: on the reading and both widget sizes for two hours. Android needs its next build.

### 462. apple.upload — done

2026-11-14T06:50:04+00:00 · observed · agent

1.0.3 (32) uploaded from 742b740; processed VALID

- /Volumes/ssd/builds/xcode/newsworthy/release/32/summary.json sha256 dc51fdbd…1fde

### 463. apple.testflight — done

2026-11-14T06:50:04+00:00 · observed · agent

Build 32 (1.0.3) is in Release QA, internal IN_BETA_TESTING, 1 tester; it supersedes 31's timeline design

- ios-release.mjs testers 32: Release QA, IN_BETA_TESTING

### 464. story-updates.native — waiting_verification

2026-11-14T06:50:04+00:00 · observed · user

Story updates (in story order, update below) and the Update: label are in TestFlight 1.0.3 (32); verified on web production and locally only

- docs/story-updates/qa/2026-11-14-timeline-web-update-below.png

Next: Owner installs TestFlight 1.0.3 (32) on an iPhone: timeline in story order with Update: below the sentence and 'updated 3h ago' on the tag line; when a reading opens a development in a known story, Update: on the reading and both widget sizes for two hours. Android needs its next build.

### 465. apple.upload — done

2026-11-14T09:59:06+00:00 · observed · agent

1.0.3 (33) uploaded from aea5a9b; processed VALID

- /Volumes/ssd/builds/xcode/newsworthy/release/33/summary.json sha256 db1653a0…401b

### 466. apple.testflight — done

2026-11-14T09:59:06+00:00 · observed · agent

Build 33 (1.0.3) is in Release QA, internal IN_BETA_TESTING, 1 tester; supersedes 31 and 32

- ios-release.mjs testers 33: Release QA, IN_BETA_TESTING

### 467. story-updates.native — waiting_verification

2026-11-14T09:59:06+00:00 · observed · user

Story updates (story order, update set apart below the sentence) and the Update: label are in TestFlight 1.0.3 (33); verified on web and locally only

- docs/story-updates/qa/2026-11-14-timeline-web-update-block-dark.png

Next: Owner installs TestFlight 1.0.3 (33) on an iPhone: timeline in story order; an update below its sentence, indented behind a thin rule with an 'Update · 3h ago' caption; Update: on a reading that opens a development in a known story, on the home screen and both widget sizes for two hours. Android needs its next build.

### 468. issue.review-notes-length — done

2026-11-14T17:27:32+00:00 · observed · agent

1.0.3 Review Notes were 4,216 characters; App Store Connect refused review-details with 409 TOO_LONG (limit 4,000) before any write. Cut to 3,893 with no claim changed, and npm test now runs store/scripts/validate.mjs (#276). review-details then saved and read back.

- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261114T170544Z-newsworthy-review-details.txt
- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261114T170544Z-newsworthy-review-details-2.txt
- https://github.com/astrojams1/newsworthy/pull/276

### 469. story-updates.native — waiting_verification

2026-11-14T17:27:32+00:00 · observed · agent

Release simulator build of 17d017b (app source identical to build 33's aea5a9b), iPhone 17 Pro Max iOS 27.0: XCUITest tour passed; the FAA Outage entry showed its update below the rated sentence behind a thin rule with an 'Update · 16h ago' caption, accessibility label 'Updated 16h ago: …'; reading and Settings (Send Feedback) present. Simulator evidence, not device.

- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.3-review-20261114/tour-iphone.xcresult
- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.3-review-20261114/shots/1E0D2497-8F4F-49BB-9012-4742488E4751.png sha256 92d32154…2a27

Next: Not exercised natively: Update: label on the reading and widgets (needs a live new development in a known story); Android needs its next build.

### 470. media.update-recheck — done

2026-11-14T17:27:32+00:00 · observed · agent

1.0.3 media recheck: screenshots (v26), the 1.0.1 iPhone and iPad previews, header and search creative kept. Build 33's timeline adds an optional update block below an entry and an optional Update: label; entries without an update and the reading render as in the captures, so nothing shown is gone or changed. Listing copy (description with story updates, What's New) saved and read back on 1.0.3; the preview and creative placements carried to 1.0.3 (assets place found none missing).

- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261114T170544Z-newsworthy-listing.log
- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261114T170544Z-newsworthy-assets.txt

Next: Optional: a timeline screenshot showing an update block, from the native capture in /Volumes/ssd/projects/newsworthy/builds/qa-1.0.3-review-20261114/shots, with the next gallery refresh.

### 471. apple.review — waiting_provider

2026-11-14T17:27:33+00:00 · observed · provider

1.0.3 build 33 (from aea5a9b; main 17d017b has the same app source) submitted as 784b3986, AFTER_APPROVAL; version and submission read WAITING_FOR_REVIEW 2026-11-14T17:27Z, attached build 33 VALID. Unattended daily run.

- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261114T170544Z-newsworthy-post-submit-readback.json
- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261114T170544Z-newsworthy-submit.txt

Next: Apple reviews; it publishes on approval.

### 472. apple.build — done

2026-11-19T18:35:49+00:00 · observed · agent

1.0.4 build 34 archived locally from clean merge commit 4c81e64b5f77fa4ac0fbdc9f434a57d9312d12d8 (Xcode 27A9275, iphoneos27.1); validate VERIFY SUCCEEDED

- /Volumes/ssd/builds/xcode/newsworthy/release/34/summary.json sha256 04e0175b6e0fccbe8ce634e6f78acc41bf3fbf2b07d4ce4ed427fd48d606246e

### 473. apple.upload — done

2026-11-19T18:35:49+00:00 · observed · agent

Build 34 uploaded with altool; App Store Connect processed it VALID, USESNONEXEMPTENCRYPTION 0

- asc.mjs status 2026-11-19: build 34 VALID

### 474. apple.testflight — done

2026-11-19T18:35:49+00:00 · observed · agent

Build 34 in Release QA (internal), IN_BETA_TESTING, 1 tester. The app has no external TestFlight group, so no Beta App Review

- ios-release.mjs testers 34 2026-11-19

### 475. rating.native — done

2026-11-19T18:35:49+00:00 · observed · agent

Release simulator build of 4c81e64 (1.0.4) on iOS 27.0 iPhone clone, rating state seeded one share from due: completed share (Copy) showed the App Store's own 'Enjoying Newsworthy?' prompt once; a second share showed none; onboarding, reading and Settings > Send Feedback present. Simulator only; Apple decides whether the sheet appears in store builds

- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.4-review-20261119/tour-iphone.xcresult

### 476. apple.listing — done

2026-11-19T18:35:50+00:00 · observed · agent

1.0.4 listing saved and read back: en-US What's New names the rating prompt; 24 listing languages created (App Info and version localizations) with What's New for 1.0.4; review notes 3,933 chars saved; screenshots, previews, header and search creative carried over unchanged (no screen changed); secondary category Lifestyle

- asc.mjs listing/review-details/status 2026-11-19: localizations 1.0.4 all 24 match store data

### 477. apple.review — waiting_provider

2026-11-19T18:35:50+00:00 · observed · provider

1.0.4 build 34 submitted as 13d98e06-7b11-49a1-b40a-1c77da90c672 at 2026-11-19T18:34:49Z; version and submission WAITING_FOR_REVIEW; releaseType AFTER_APPROVAL

- asc.mjs status and review-sweep sweep 2026-11-19 after submit

Next: Apple reviews; it publishes on approval. Read asc.mjs status until Apple decides.

### 478. issue.localized-whatsnew-1.0.4 — done

2026-11-19T18:36:08+00:00 · observed · agent

The 24 listing languages' What's New drafts (2026-11-18) said the app had not changed, false for 1.0.4. #287 rewrote each to name the rating prompt and the new language page; listing saved and read back all 24

- https://github.com/astrojams1/newsworthy/pull/287
- asc.mjs status 2026-11-19: localizations 1.0.4 all 24 match store data

### 479. apple.build — done

2026-11-24T03:57:04+00:00 · observed · agent

Build 35, version 1.0.5, archived locally from clean merge commit ae5de53b6c59f8d8f86bf83a933f0295e362e196 (PR #295), Xcode 27A9275, iphoneos27.1, .ipa SHA-256 3e38846a4761c6a389e8abfc829cc15070cd5e365d17b1e658cdbe111f59970b; validated, uploaded, processed VALID.

- /Volumes/ssd/builds/xcode/newsworthy/release/35/summary.json
- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/upload.log

### 480. apple.testflight — done

2026-11-24T03:57:05+00:00 · observed · agent

Build 35 in Release QA (internal IN_BETA_TESTING, 1 tester), What to Test set. The app has no external TestFlight group (asc.mjs status lists every group: only Release QA).

- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/testers.log
- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/beta-group-internal.log

### 481. ui.more-apps — done

2026-11-24T03:57:05+00:00 · observed · agent

Release simulator build of ae5de53 (1.0.5, 35) on iPhone 16 Pro iOS 27.0: Settings shows More apps after Send Feedback; the list shows Füd, Space Worms, Data Center, Hanzi Cards, Importron, LOB, Nametag, Plenty and Rhythm with icon, name and line, not Newsworthy; tapping Füd opened apps.apple.com/app/id6739075763 in Safari (no App Store app on the simulator).

- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.5-review-20261124/tour-iphone.xcresult
- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.5-review-20261124/03-more-apps.png

Next: Not exercised: iPad layout and a real App Store app on a device.

### 482. ui.first-launch — done

2026-11-24T03:57:05+00:00 · observed · agent

Same build launched with -firstLaunchSend 1: /api/launch counted one event (newsworthy 1.0.5 ios debug, n=1, day 2026-11-23 Pacific); a second launch with the flag sent nothing more (still n=1). A simulator run reports debug.

- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.5-review-20261124/01-first-open.png

### 483. apple.privacy-label — waiting_provider

2026-11-24T03:57:05+00:00 · observed · agent

privacy-label.mjs check FAIL: the App Store page lacks Usage Data > Product Interaction for Analytics (not linked, not tracking), which the manifest and appPrivacy.collected declare for the first-launch count. The parent run publishes App Privacy in App Store Connect.

- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/privacy-check-2.log

Next: Once App Privacy is published, privacy-label.mjs check (or confirm) passes; then submit --confirm.

### 484. apple.review — in_progress

2026-11-24T03:57:05+00:00 · observed · agent

1.0.4 (build 34) is live. Version 1.0.5 created with the listing (en-US and 24 languages read back, all 24 match), review details saved, screenshots kept (all COMPLETE), build 35 attached; GET readback: PREPARE_FOR_SUBMISSION, releaseType AFTER_APPROVAL, build 35. Not submitted: waiting on the App Privacy label.

- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/readback-pre-submit.log
- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/status-pre-submit.log

Next: After App Privacy is published: asc.mjs status, then submit --confirm through the guard and read back WAITING_FOR_REVIEW.

### 485. listing.media-recheck — done

2026-11-24T03:57:12+00:00 · observed · agent

1.0.5 recheck against build 35: no screenshot shows the Settings overview (timeline, widgets, reading, Notifications, appearance), and render-video.mjs --stale finds every on-screen line of the preview still in its source; the changed inputs (app.config.js version and privacy manifest, a new Settings glyph) are not shown. Screenshots, previews, header and search creative kept.

- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/screenshots.log

### 486. issue.privacy-copy-channel — done

2026-11-24T03:58:34+00:00 · observed · agent

The privacy page said the first-open message tells whether the app came from the App Store; the Expo app sends only debug or unknown. Fixed in #295 and served in production (healthz ae5de53).

- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/healthz-after-295.json
- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T021053Z/privacy-page-line.txt

### 487. issue.simctl-screenshot-path — done

2026-11-24T03:58:34+00:00 · observed · agent

simctl io screenshot into the QA folder or scratchpad failed (Operation not permitted) under the session sandbox; writing into the device's data/tmp and moving the file worked, and the XCUITest tour's shots came from its xcresult.

- /Volumes/ssd/projects/newsworthy/builds/qa-1.0.5-review-20261124/01-first-open.png

### 488. apple.privacy — waiting_user

2026-11-24T17:10:00+00:00 · observed · user

2026-11-24 daily run app-review-daily-20261124T170541Z: published App Privacy label still lacks Usage Data > Product Interaction (Analytics, not linked, not tracking); privacy-label.mjs check FAIL. Not changed: Claude in Chrome has no connected browser (list_connected_browsers empty, as on 2026-11-24T02:14Z) and the built-in browser's App Store Connect session is signed out (login authResult=FAILED); no fastlane session. Next version stays PREPARE_FOR_SUBMISSION, AFTER_APPROVAL, build attached; not submitted.

- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T170541Z-privacy.log
- /Volumes/ssd/projects/app-release-daily/evidence/newsworthy-app-review-daily-20261124T170541Z-status.log

Next: Connect Claude in Chrome (extension signed in, App Store Connect profile) so the daily run publishes App Privacy with 1Password autofill; then privacy-label.mjs check, asc.mjs status, submit --confirm through the guard

### 489. apple.privacy — done

2026-11-26T18:36:45+00:00 · observed · agent

App Privacy published with Usage Data > Product Interaction (Analytics, not linked, not tracking)

- 2026-11-26 app-review-daily-20261126T170553Z: App Store Connect App Privacy read back 'Published a few seconds ago by James Thompson' (run parent); privacy-label.mjs check passes against the public App Store page (5 types)

Next: None

### 490. apple.privacy-label — done

2026-11-26T18:36:45+00:00 · observed · agent

privacy-label.mjs check passes; submit --confirm accepted

- 2026-11-26 app-review-daily-20261126T170553Z: privacy-label.mjs check pass at 59702fb7

Next: None

### 491. issue.standard.more-apps — done

2026-11-26T18:36:46+00:00 · observed · agent

More apps list was missing Giraffe Stretch (Ouro, live 1.0); regenerated and shipped in build 36

- 2026-11-26 app-review-daily-20261126T170553Z: standards.mjs audit MISSING more-apps (missing giraffe-stretch); PR #298 merged 59702fb7 (more-apps.mjs write --ts from app-sites 6efcd0f, 10 apps); audit passes at 59702fb7; build 36 main.jsbundle carries Giraffe Stretch, its line and id6828973581; production web deploy of 59702fb7 Vercel success, site 200

Next: None

### 492. apple.build-1.0.5 — done

2026-11-26T18:36:46+00:00 · observed · agent

Build 36 (1.0.5) archived from 59702fb7, validated, uploaded, VALID, in Release QA

- 2026-11-26 app-review-daily-20261126T170553Z: ios-release.mjs archive from clean 59702fb7123c (Xcode 27A9275, iphoneos27.1), IPA SHA-256 5adc313b682af3ff4ee9b240018f59b4d69bed20d3d31a930ab5bd907ee46465; validate and upload clean, processed VALID; Release QA internal IN_BETA_TESTING, 1 tester; What to Test set (292 characters); no external group

Next: None

### 493. apple.review — waiting_provider

2026-11-26T18:36:46+00:00 · observed · provider

1.0.5 (build 36) WAITING_FOR_REVIEW, AFTER_APPROVAL

- 2026-11-26 app-review-daily-20261126T170553Z: attach-build 36 read back VALID; submit --confirm: submission 039b8432-72fa-4ca0-adaa-7ac11b23037a WAITING_FOR_REVIEW, version 92828934 WAITING_FOR_REVIEW, build 36

Next: Read Apple's review outcome for 1.0.5

### 494. apple.review — waiting_provider

2026-11-26T18:40:34+00:00 · observed · provider

1.0.5 (build 36) WAITING_FOR_REVIEW, AFTER_APPROVAL

- 2026-11-26 app-review-daily-20261126T170553Z: review-sweep read 1.0.5 WAITING_FOR_REVIEW AFTER_APPROVAL, submission 039b8432 WAITING_FOR_REVIEW (evidence/app-review-daily-20261126T170553Z-opus-readback.json)

Next: Read Apple's review outcome for 1.0.5

### 495. issue.standard.more-apps — done

2026-12-06T17:29:30+00:00 · observed · agent

1.0.6: standards audit found the bundled More apps list missing Pipsqueak (Ouro, live). #306 regenerated moreAppsCatalog.ts from app-sites 8ae266b (11 apps); audit passes at 4d11e87 and build 37's main.jsbundle carries Pipsqueak (App Store id 6829277120).

- standards.mjs audit 2026-12-06 pass at 4d11e87
- https://github.com/astrojams1/newsworthy/pull/306

### 496. apple.upload — done

2026-12-06T17:29:30+00:00 · observed · agent

1.0.6 build 37: local Xcode 27A9275 archive of clean merge commit 4d11e87e577a4e5d78d2777a0e8055bc69493442, ipa sha256 300e90de86ae54cce07c6303bdb8b09107da85c33099d0f2f882e8b4425a798c; validated, uploaded, VALID; in Release QA, internal IN_BETA_TESTING, What to Test set.

- /Volumes/ssd/builds/xcode/newsworthy/release/37/summary.json
- asc.mjs status 2026-12-06: build 37 VALID

### 497. apple.listing — done

2026-12-06T17:29:31+00:00 · observed · agent

1.0.6 listing: en-US subtitle 'How big is the news right now?' (#305); What's New in en-US and 24 languages names Pipsqueak in More apps; Review Notes lead with 1.0.6 changes (3,995 chars). Screenshots and preview kept: no captured screen or preview scene shows the More apps list. Not metadata-only: the More apps list changed in the bundle.

- asc.mjs listing and review-details 2026-12-06 saved and verified; status: localizations 1.0.6 all 24 match

### 498. apple.review — waiting_provider

2026-12-06T17:29:31+00:00 · observed · provider

1.0.5 (36) is live (READY_FOR_DISTRIBUTION). 1.0.6 build 37 submitted: submission 2d53e871-e00e-4821-bda1-426bd8746990 WAITING_FOR_REVIEW, version WAITING_FOR_REVIEW, releaseType AFTER_APPROVAL, build 37 attached.

- /Volumes/ssd/projects/app-release-daily/evidence/app-review-daily-20261206T170518Z-newsworthy-1.0.6-readback.json

Next: Read Apple's review outcome for 1.0.6 (asc.mjs status)

### 499. issue.standard.more-apps — done

2026-12-19T10:43:22+00:00 · observed · agent

1.0.7: standards audit found the bundled More apps list missing Moment to Meaning (Ouro, live). #314 regenerated moreAppsCatalog.ts from app-sites 610cfaf (12 apps); audit passes at 7c6526d and build 38's main.jsbundle carries Moment to Meaning (App Store id 6823809894).

- newsworthy-app-review-daily-20261219T093520Z-audit.log; IPA 38 main.jsbundle

### 500. issue.workspace-npm-ci — done

2026-12-19T10:43:22+00:00 · observed · agent

First local npm test and test:design failed (41 failures, packages not found): a second npm ci inside the apps/client workspace had pruned the root packages. A root npm ci alone restored them; 516 tests pass, 1 skipped, and 114 design tests pass. Run npm ci only from the repository root.

- newsworthy-app-review-daily-20261219T093520Z-test.log; newsworthy-app-review-daily-20261219T093520Z-design.log

### 501. apple.listing — done

2026-12-19T10:43:23+00:00 · observed · agent

1.0.7 listing: score-first gallery (#313); What's New in en-US and 24 languages names Moment to Meaning in More apps; Review Notes 3,982 characters; all saved and read back

- newsworthy-app-review-daily-20261219T093520Z-listing.txt; newsworthy-app-review-daily-20261219T093520Z-review-details.txt

### 502. apple.gallery-order — done

2026-12-19T10:43:23+00:00 · observed · agent

1.0.7: both families lead with the reading, then the timeline; exact order read back from Apple, every image COMPLETE

- newsworthy-app-review-daily-20261219T093520Z-shot-order-pre-submit.txt

### 503. apple.build — done

2026-12-19T10:43:24+00:00 · observed · agent

Build 38, version 1.0.7, archived locally from clean merge commit 7c6526d0816a52d9ed86f6f08b4355c808a14faa (PR #314), Xcode 27A9275, iphoneos27.1, .ipa SHA-256 5564139be85efb7b490cb9da0da39cd9fddcfcc79ac9cb92fd67e9d486542d91

- /Volumes/ssd/builds/xcode/newsworthy/release/38/summary.json

### 504. apple.upload — done

2026-12-19T10:43:24+00:00 · observed · agent

Build 38 validated, uploaded and processed VALID

- newsworthy-app-review-daily-20261219T093520Z-validate.txt; newsworthy-app-review-daily-20261219T093520Z-upload.txt

### 505. apple.testflight — done

2026-12-19T10:43:24+00:00 · observed · agent

Build 38 in Release QA (internal IN_BETA_TESTING, 1 tester), What to Test set; no external group

- newsworthy-app-review-daily-20261219T093520Z-testers.txt; newsworthy-app-review-daily-20261219T093520Z-betagroup.txt

### 506. apple.privacy-label — done

2026-12-19T10:43:25+00:00 · observed · agent

Manifests, store data and the published label agree (5 data types); no change needed

- newsworthy-app-review-daily-20261219T093520Z-privacy.txt

### 507. apple.review — waiting_provider

2026-12-19T10:43:25+00:00 · observed · provider

1.0.6 (37) is live (READY_FOR_DISTRIBUTION). 1.0.7 build 38 submitted: submission b76adffa-5a47-43e9-bbf9-4355d95b1a84 and version 70791ff6-9493-4c9e-b01f-d8ae568fcd48 read WAITING_FOR_REVIEW, AFTER_APPROVAL

- newsworthy-app-review-daily-20261219T093520Z-submit.txt; newsworthy-app-review-daily-20261219T093520Z-readback.json

Next: Read Apple's review outcome for 1.0.7 (asc.mjs status)
