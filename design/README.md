# Newsworthy design system

`palette.json` is the source of truth for the ten-level palette, brand colors, appearance, typography and radii.
Everything colored is generated from it; regenerate generated files, never edit them by hand (`npm run design:check`
and the design tests fail on stale tokens). `surfaces.json` records the approved typography, widget, header and
Settings sizes, and `widget-settings.json` each widget's settings on both platforms.

## Changing colors

1. **Levels.** `scale.primary` and `scale.companion` are OKLCH anchors, `[lightness 0–1, chroma, hue degrees]`, from
   level 1 to level 10; any number of anchors. The generator samples ten levels an equal perceptual step apart.
   `scale.names` names them. To pin exact colors instead, replace the anchors with
   `scale.levels: [{ name, primary, companion }, …]`.
2. **Brand.** `brand.level` makes the brand (support and privacy pages, favicon, app icon, splash, share card, a
   widget without a reading) take that level's colors. Give `brand` its own `primary` and `companion` to set it
   apart from the scale.
3. **Run:**

```sh
npm run design:assets   # tokens, native colors, widgets, icons, splash, share art; warns on any AA failure
npm run design:preview  # artifacts/design-preview.png: every level light and dark (needs Chromium; CHROMIUM_PATH)
npm run test:design     # contrast, even spacing and cross-surface checks
npm run design:check    # stale web, Android or iOS tokens
```

Still needs a person: onboarding and the native apps and widgets on a device, recorded in the release ledger, and
the App Store gallery art from `store/scripts/render.mjs`. `node scripts/capture-reading-gradient.mjs` is needed only
for a change to `public/levels.css`: recapture the CSS reference then, never derive expected pixels from the SVG
renderer.

## Which color belongs where?

| Surface | Palette |
| --- | --- |
| Main reading, favicon, browser chrome | The validated, displayed score, including saved readings |
| Each widget | The score in that widget's own saved reading |
| Admin chart, links, selected controls | The admin's latest displayed score |
| Support, privacy, static favicon, splash, share card | Stable brand palette with a dash instead of a score |
| App icon and home-screen shortcut | Brand gradient with a dash; never a level |
| Failures | Separate semantic `danger` color, always with words or a symbol |
| Empty or loading reading | No level; neutral reading canvas and brand favicon |

- A static icon must not imply that an old score is current.
- The number and sentence carry the meaning; color never does alone. `--accent` is the readable derivative for links,
  focus rings and charts; the raw swatch is for decorative fills.

## Rules for every surface

- **Design changes are deliberate.** An intentional change updates `surfaces.json` and every affected surface
  together. When a source guard fails, review the design and extend the parser or test; never weaken the check or
  regenerate expected values from a failing implementation.
- **Platforms differ on purpose.** Monospaced score fonts, launcher geometry, iOS's optional hidden name, timestamp
  formats and larger-screen spacing are intentional variants. Do not make one surface match another platform's
  screenshot.
- **No status copy on a reading.** No saving, saved, checking, loading, waiting or refresh copy on the reading screen
  or either widget, accessibility labels included. A cached reading keeps its original update time. New visible copy
  needs the owner's approval.
- **Icons** come from the one registry in `apps/client/components/glyph.tsx` (an SF Symbol on iOS, a stroked SVG on
  web and Android); add new icons there.
- **Native verification is separate.** The design tests check contracts and rendered props, not WidgetKit,
  RemoteViews or a launcher. Before marking a UI release verified, inspect native small and expanded widgets in both
  appearances, score 10, enlarged text, resizing and a theme switch without a data refresh, and record build
  provenance in `store/`. An untested state stays unverified; green CI cannot fill that gap.
