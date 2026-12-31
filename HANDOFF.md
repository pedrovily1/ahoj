# Handoff

State on 31 December 2026 (0.9.0). Everything is in this folder and on GitHub (`main`). Releases are described in `CHANGELOG.md`; how to make one is in `CONTRIBUTING.md`.

## Where things are

| What | Where |
|---|---|
| Course outline (12 regions, 88 units) | `src/content/syllabus.ts`, reasons for the order in `docs/course/syllabus.md` |
| Lessons, one file per unit | `src/content/units/<unitId>.ts` |
| Meaning of every Slovak word | `src/content/words.ts` |
| Landmark names, facts and coordinates | `src/content/landmarks.ts` |
| Landmark drawings | drawn in `art/`, written to `public/landmarks/` by `npm run art` |
| Lesson engine (exercises, speech, session order) | `src/engine/` |
| Voice, speech recognition, sounds | `src/engine/speech.ts`, `src/engine/sounds.ts` |
| Home screen app, offline use | `src/install.ts`, `pwa/sw.js`, `offline()` in `vite.config.ts`, `public/manifest.webmanifest` |
| Android app | `android/`: the web app in one screen (`HomeActivity.java`), with the phone's voice, microphone and files (`phone.js`), reminders and icon (`Reminders.java`) and the widget (`StreakWidget.java`) |
| Reminders | `src/reminders/`: messages, planning, learning and stork moods. `npm run art` turns the moods into Android drawings. Rules: `docs/course/app-mechanics.md`, 14 |
| Backup and restore, postcards | `src/ui/Backup.tsx`, `src/ui/Postcards.tsx` |
| Device settings, developer mode | `src/settings.ts`, `src/ui/ExerciseList.tsx` |
| Chest opening, gems flying to the counter | `src/ui/Chest.tsx`, `src/ui/ChestOpening.tsx`, `src/ui/gems.ts`, `src/ui/GemFlight.tsx` |
| XP, streak, gems, quests, saved progress | `src/progress/`, rules in `docs/course/app-mechanics.md` |
| Screens | `src/ui/` (`index.tsx` holds the shell) |
| The journey, where lessons are chosen | `src/ui/Journey.tsx` (screen and stork), `journey.ts` (where everything stands, how the stork walks), `journey-motion.ts` (swipes, layers), `journey-lands.ts` and `JourneyWorld.tsx` (the look of each region), `journey-life.ts` and `JourneyLife.tsx` (villagers, animals, train), `journey-path.tsx` (gates, unit numbers, cloth), `JourneyArt.tsx` and `horizon.ts` (other drawings), `stitch.ts` (embroidery patterns) |
| Shared scenes: stork with a cloth, page tops, screens after a lesson | `src/ui/LessonArt.tsx` |
| Journey map | `src/ui/SectionPicker.tsx` (the screen), `src/ui/JourneyMap.tsx` (the map), outline of Slovakia and the bends of the route in `src/ui/slovakia.ts`, one cloud for each unit in `src/ui/fog.ts` (a new unit needs a new cloud; a test says so), the land under them in `public/slovakia.webp`, the countries around it in `public/neighbours.webp` (same scale; sources in `docs/landmarks/README.md`) |
| Text with tappable words | `src/ui/Tappable.tsx`, split into words by `hints()` and `mixedHints()` in `src/engine/vocab.ts` |
| Stork, icons, landscapes | `src/ui/Stork.tsx`, `Icons.tsx`, `Scenery.tsx` |
| Colours, fonts, 3D buttons, animations | `src/index.css`, `src/ui/colors.ts` |

There is no server. Progress is saved in the browser's localStorage, so clearing site data erases it unless the learner saved a backup file (Profile).

Browsers keep that storage per address. `npm start` therefore always serves the built app at `http://localhost:2465` and stops if the port is taken. `npm run dev` uses another address, with its own progress.

Several windows can share one save. Every change starts from the newest save (`openProgress()` in `src/progress/storage.ts`), so an old window cannot overwrite newer lessons. A damaged save loses only its damaged part, and its original text is set aside for the learner.

## What works

- All 88 units in 12 regions playable, from onboarding through lessons, rewards, streak, quests, shop and profile. Each region opens after the one before.
- Every Slovak word can be tapped for its meaning. In answer options that works once the answer is checked, because earlier it would give the answer away.
- All 88 landmarks drawn, named and described.

## Design

- **The look is ours.** Own mascot (a white stork), drawings, colours and type.
- **Folk look.** All colours live in `src/index.css`: cream cloth, wine red for main buttons and links, gold for progress, and yarn colours (leaf, sky, plum, ember), each with a dark and a pale version. Green means right and cherry red means wrong, so don't use them for main buttons.
- **Lettering.** `folk-type` (Anton, capitals) is for titles, big numbers and main buttons. Everything else is Host Grotesk, above all Slovak that people are learning. DM Mono is for small lines on the journey. All three have every Slovak letter.
- **Buttons.** `bigKey` is the stitched main button, `key` a flat coloured one, `tile` a linen answer card.
- **The stork, chests and icons keep their own colours**, written in their drawings, whatever the screens wear.
- **Layouts.** A page opens with `PageScene`: the stork beside its name and a cloth with the one thing that matters there. Each page has its own sign, cloth colour and horizon (`PAGES` in `src/ui/LessonArt.tsx`). Lists are `seamed` (dashed lines, no boxes), and progress is a plain rounded bar (`Bar`). Screens after a lesson use `Finale`. `short:` styles are for small phones, `rail:` for a phone held sideways, where the navigation stands at the left. Sheets use `Modal`. On Android the back button closes a dialog, or clicks a button named "Back to …" or marked `data-back` (`android/phone.js`).
- **No embroidered bands.** The owner had every band of cross-stitch removed. The stork stands on plain hills, and progress is a plain `Bar`.
- **Outside the app.** `npm run art` makes the Android icons, widget drawings and `public/icon.svg`. `src/folk.ts` turns natural colours into embroidery colours by brightness. The PNG icons in `public/icons/` are pictures of `icon.svg`, made by hand when it changes.
- **Calm scenes.** Cream sky that warms only at the end of a region, one river or mountain per unit, one villager and few animals. Plants in front of the path stay below the flags and never take taps.
- **The course is a journey.** It starts in Bratislava, runs through the west, the Tatras and the east, and comes back. The journey map shows the route so far. The journey gives each region its own land (`LANDS` in `journey-lands.ts`); the map uses three: vineyards, high peaks, or rounded hills with a wooden church. Everything on the journey is placed from `layOut`, so a new thing needs a place there. A layer behind or before the path needs `data-depth`, and its `transform` belongs to scrolling.
- **Slovak without the flag.** Identity comes from places, folk pattern and craft. Flags appear only where they belong, such as the three-country border.
- **One landmark per unit**, in the hills behind its last flags, in the new colours (`public/landmarks/folk/`, made by `npm run art` from the same drawing). The guidebook shows the original large with its Slovak name (spoken), a fact and the place.
- **Drawing style:** flat shapes, light from the left with the right side one step darker, no outlines, a soft ground shadow, one shared palette. `art/kit.mjs` holds the palette and reusable parts (walls, roofs, onion domes, trees, people). Canvas is 240×200.
- Drawings are static files that load as you scroll, so they add nothing to the JavaScript bundle.
- Lettering inside a drawing uses system fonts, because an SVG shown as an image cannot load web fonts.

## How lessons load

`sections` in `src/content/index.ts` holds only the structure of the course, so the journey draws at once. `loadUnit(id)` downloads one unit when a lesson or guidebook opens, and `App.tsx` fetches the current and next unit ahead of time. The first unit brings the dictionary (`words.ts`) with it.

The lessons of a level share out its exercises in their written order, at most eight each; the most redundant are left out (`trim` in `src/engine/session.ts`). `src/engine/pace.ts` orders them. Replaying a finished level draws eight at random.

Every word on a lesson screen can be looked up. Slovak words come from `words.ts`. English ones go through `src/engine/english.ts`: first the form used in the sentence, then `src/content/english.ts` (written by hand), then `words.ts` turned around. `npm test` names English words without an entry.

Lessons are saved by the role of their stop, such as `s2u19-b-3`. Saves and backup files from before 0.4.0 are translated by `currentLessons()` in `src/progress/storage.ts`.

## Offline use

Each build writes `dist/sw.js`, which saves every file of that build on the device. Online, the newest page always wins. A new version's files wait until all Ahoj windows are closed, so a running app never loses files. It runs only in a build, so use `npm start`, not `npm run dev`.

## Android app

`android/` packs `dist` into an APK. The whole course is inside, so it needs no internet permission. Progress is separate from the browser's; move it with a backup file. The version comes from `package.json`.

1. `npm run build`
2. Set `ANDROID_HOME`, `AHOJ_KEYSTORE` (path of `ahoj.jks`) and `AHOJ_KEYSTORE_PASSWORD`.
3. `cd android && gradle assembleRelease`. The APK is `android/build/outputs/apk/release/ahoj-release.apk`.

The owner keeps the key and its password outside the repository. Phones accept an update only if it is signed with the same key; with another one the learner must uninstall first and loses their progress. For the same reason, never change the `applicationId` or the `https://ahoj.invalid/` address in `HomeActivity.java`.

## Publish the site

`.github/workflows/pages.yml` publishes `main` to https://pedrovily1.github.io/ahoj/ once the checks pass. It needs a public repository and Settings > Pages > Source set to "GitHub Actions".

## Change or add a landmark

1. Edit the drawing in `art/section<1-3>.mjs`, then run `npm run art`. Do not edit the SVG files by hand; they are overwritten.
2. Update `src/content/landmarks.ts` and the row in `docs/landmarks/README.md`.
3. Run `npm test`. It fails if a unit has no landmark, a repeated name or no drawing.

## Known issues

- Claude proofread all 88 units and ran a Slovak spelling dictionary over them. Open questions: `docs/reports/s1-s2-proofread.md`, `docs/reports/s3-content.md` and `docs/reports/s3-questions.md`.
- Landmark facts come from web research with sources; no historian has checked them.
- Drawings are simplified: window counts and proportions are approximate.
- The meanings in `words.ts` were written by Claude and compared with the course's own translations by a script.
- Speech uses the device's own Slovak voice. A device without one may sound wrong or stay silent.
- Checked in Chrome at 320, 390 and 1280 px wide. Not yet tried on a real phone or in Safari.
- Speaking exercises appear only where the browser can recognise Slovak (Chrome, Edge, Safari). The browser may send the audio to its maker; the app says so first.

## Branches

- `main`: the app.

Design files (`*.fig`) are git-ignored and are not part of the repository.
