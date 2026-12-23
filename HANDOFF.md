# Handoff

State on 23 December 2026. Everything is in this folder and on GitHub (`main`), except Section 2's lessons, which wait on the branch `s2/integration`.

## Where things are

| What | Where |
|---|---|
| Course structure (3 sections, 88 units, fixed) | `src/content/syllabus.ts`, `docs/course/syllabus.md` |
| Lessons, one file per unit | `src/content/units/<unitId>.ts` |
| Landmark names and facts | `src/content/landmarks.ts` |
| Landmark drawings | drawn in `art/`, written to `public/landmarks/` by `npm run art` |
| Lesson engine (exercises, speech, session order) | `src/engine/` |
| XP, streak, gems, quests, saved progress | `src/progress/`, rules in `docs/course/app-mechanics.md` |
| Screens | `src/ui/` (`index.tsx` holds the shell and the path) |
| Stork, icons, landscapes | `src/ui/Stork.tsx`, `Icons.tsx`, `Scenery.tsx` |
| Colours, fonts, 3D buttons, animations | `src/index.css`, `src/ui/colors.ts` |

There is no server. Progress is saved in the browser's localStorage, so clearing site data erases it.

## What works

- Section 1: all 16 units playable, from onboarding through lessons, rewards, streak, quests, shop and profile.
- Sections 2 and 3: on the path with their landmarks, marked "coming soon".
- All 88 landmarks drawn, named and described.

## Design

- **Structure follows the reference app, the look is ours.** Same screens and flow; own mascot (a white stork), drawings, colours and type (Baloo 2 for display, Nunito for text).
- **The course is a journey.** Section 1 is Bratislava and the west, Section 2 the north, the Tatras and the centre, Section 3 the east plus national symbols. The land under each unit changes too: vineyards, high peaks, then rounded hills with a wooden church.
- **Slovak without the flag.** Identity comes from places, folk pattern and craft. Flags appear only where they belong, such as the three-country border.
- **One landmark per unit**, beside the first bend of the path. Tapping it opens the guidebook, which shows it large with its Slovak name (spoken), a fact and the place.
- **Drawing style:** flat shapes, light from the left with the right side one step darker, no outlines, a soft ground shadow, one shared palette. `art/kit.mjs` holds the palette and reusable parts (walls, roofs, onion domes, trees, people). Canvas is 240×200.
- Drawings are static files that load as you scroll, so they add nothing to the JavaScript bundle.
- Lettering inside a drawing uses system fonts, because an SVG shown as an image cannot load web fonts.

## Change or add a landmark

1. Edit the drawing in `art/section<1-3>.mjs`, then run `npm run art`. Do not edit the SVG files by hand; they are overwritten.
2. Update `src/content/landmarks.ts` and the row in `docs/landmarks/README.md`.
3. Run `npm test`. It fails if a unit has no landmark, a repeated name or no drawing.

## Known issues

- **Section 2 lessons need a Slovak proofread.** All 40 units are written and pass the tests on `s2/integration`, but no fluent speaker has read them. The same goes for Section 1.
- Landmark facts come from web research with sources; no historian has checked them.
- Drawings are simplified: window counts and proportions are approximate.
- Speech uses the device's own Slovak voice. A device without one may sound wrong or stay silent.
- Checked in Chrome at 320, 390 and 1280 px wide. Not yet tried on a real phone or in Safari.
- With Section 2 merged, the build warns that the bundle is large. Load lessons per section when that lands.

## Branches

- `main`: the app.
- `s2/integration`: Section 2 content, waiting for the proofread. It predates the landmarks, so merge `main` into it first.
- `s2/*`, `s2b2/*`: the pieces already inside `s2/integration`.
- Tags `archive/r3-*`: old Section 1 content, replaced. Safe to ignore.

The original Android project has not been found yet; the owner may send it later. The Figma kit (`*.fig`) in the project folder is git-ignored and exists only on this computer.
