# Release Newsworthy with Expo

`apps/client` is the shared Expo app for iOS, Android and web; Vercel runs `src/server.js` and serves the web
export (`npm run build:web`, also run before each deployment). Admin is outside Expo Router and never in a native
bundle. Release state per store is in the release ledger, `store/ledger.md`; the steps are in the
`newsworthy-app-release` skill and the shared app-release skill it follows.

## Run and preview

```sh
npm run dev                 # Expo Go QR code and Metro
npm run mobile:ios          # installed iOS Simulator, through Expo Go
npm run mobile:android      # Android emulator or device, through Expo Go
npm start                   # website + API
```

Codex actions call `apps/client/script/build_and_run.sh` (Run, Run iOS, Run Web). A web preview is not native
verification, and Expo Go cannot load the widgets: they need a custom build.

- **Store builds are made on the owner's Mac, not by EAS Build**: local Xcode for iOS, local Gradle for Android.
  The EAS project stays only because Expo push tokens are issued for it.
- **The app adopts the UIScene life cycle** through `plugins/with-scene-lifecycle.js`, which iOS 27 requires of an
  app built with the iOS 27 SDK; without it the app is stopped at launch.
- An Xcode update can need a license acceptance and a matching simulator runtime before asset catalogs compile.
  Check the Mac's actual Xcode and runtimes rather than assuming them.

## Release identity

`mobile.release.json` holds the public API, policy and support URLs, the bundle identifier
`com.astrojams.newsworthy` (the iOS widget adds `.widget`), the EAS project ID and the Apple team. No secrets belong
there, in Expo config or in `EXPO_PUBLIC_` variables. `npm run mobile:check` validates it; `-- --live` also checks
the live reading and policy and support URLs.

## Local iOS release

On the owner's Mac, from the repository root, with Xcode, CocoaPods and the 1Password CLI:
`node vendor/skills/skills/app-release/scripts/ios-release.mjs <command>` (`npm run mobile:release:ios`), configured
by `app-release.config.json`. The build number is App Store Connect's highest plus one. Signing is Apple-managed
with the App Store Connect key `op://API Tokens/App Store Connect`. Output goes to
`/Volumes/ssd/builds/xcode/newsworthy/release/<N>/`, including `summary.json` for the build ledger.

TestFlight never waits on the owner: once a build is archived, validated and its checks pass, upload it, add it to
Release QA (`testers`) and any external group (`beta-group`), then record it in `store/builds/ledger.md` and the
release ledger. Selecting a build for App Review and resubmitting stay separate steps that keep their approval.

## Local Android release

On the owner's Mac with Gradle: `node vendor/skills/skills/app-release/scripts/android-release.mjs <command>`
(`npm run mobile:release:android`). Every Play commit is held for the owner to send for review
(`android.holdForReview`). The version code is Play's highest plus one across every track.

- **Credentials:** `op://API Tokens/Newsworthy Android` (`upload.jks`, `keystore password`, `google-services.json`,
  `play-service-account.json`). The keystore is only the upload key; Play App Signing holds the signing key. The
  vault's service account is read-only, so the owner adds or replaces the item.
- **Toolchain:** `openjdk@17`, Android command-line tools and `bundletool`, with the SDK under
  `/Volumes/ssd/toolchains/android-sdk`. Set `JAVA_HOME`, `ANDROID_HOME`, `GRADLE_USER_HOME` and `ANDROID_USER_HOME`,
  all on the SSD.

### Google Play

Play takes an app's first bundle only by hand in Play Console; later uploads use the Play Developer API through
`android-release.mjs upload`. Tracks are `internal`, `alpha` (closed testing) and `beta` (open testing); production
stays in the console. An upload is outward-facing: confirm each with the owner.

The API's service account is `play-release@newsworthy-cad27.iam.gserviceaccount.com`, allowed on Newsworthy only to
release to testing tracks, manage store presence and edit the draft app; none of that permits production releases.
To revoke it, delete its key in Google Cloud or remove the user in Play Console. Content rating, target audience,
the ads declaration, tester lists and the application for production access are console-only.

### Paid launch

The app is a one-time US$1 download with local store equivalents (see [the store listing
notes](store-listing.md#pricing)). Never offer the Google Play app free while setting up testing: it cannot later
become paid under the same package name. A new personal Play account needs a closed test with at least 12 testers
opted in for 14 days before applying for production access.

## Push notifications

- `expo-notifications` is a native module: a change needs a custom build, not Expo Go or a JavaScript-only update.
- **Credentials are a release gate.** Expo relays to APNs and FCM, so EAS needs an Apple push key and a Firebase
  (FCM V1) service-account key before a registered device receives anything. Neither belongs in this repository.
  `EXPO_ACCESS_TOKEN` on Vercel is optional.
- Android uses Firebase project `newsworthy-cad27`; `android-release.mjs` passes the vault's `google-services.json`
  as `GOOGLE_SERVICES_JSON`.
- Expo and APNs acceptance do not prove a person saw a notification.

## Widgets

iOS widgets are a SwiftUI/WidgetKit extension in `targets/widget` (generated by prebuild); Android's come from
`plugins/with-rating-widget.js`. Widget settings are defined once in `design/widget-settings.json`. The app and
widgets can disagree for a while; neither is real-time. A static white dash on near-black is the launcher icon.

## Verification gates

```sh
npm run check:app && npm run build:web && npm test
cd apps/client && npx expo-doctor && npx expo export --platform ios --platform android && npx expo prebuild --no-install
```

Before release, verify custom builds on devices: initial load, saved reading in flight mode, recovery, native
sharing, light and dark mode and the Settings appearance override (share sheet and alerts included), each widget's
own settings on iOS and Android, the notification switch (permission prompt, refusal, delivery of an 8 or above,
threshold change, turning off), large text, Android back, widget addition, refresh and offline state, and the
privacy and support links in Settings. Simulator Expo Go covers the native screen, not the signed binary or
widgets. Accessibility evidence and remaining checks: [`accessibility-verification.md`](accessibility-verification.md).

Do not force-downgrade Expo Router to an incompatible SDK to silence a dependency audit advisory.
