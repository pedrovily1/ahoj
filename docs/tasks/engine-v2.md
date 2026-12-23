# Codex — engine v2 (`src/engine/`)

The course now follows `docs/course/syllabus.md`: lessons are built from path nodes by `buildLesson` in `src/engine/session.ts`
(already written by the lead; you own it now). Keep every export of `src/engine/index.tsx` and its signatures.

1. **Word bank for translations.** Show `translate` exercises as tappable word tiles by default: tiles are the words of the canonical
   answer (`answers[0]`) shuffled with 3–5 distractor words (taken from other exercises in the same lesson, same language,
   not in the answer). Tapping a tile moves it into the answer line; tapping it there moves it back. A "Use keyboard" toggle
   switches to the existing text input (remember the choice for the session). Grade the joined tiles with the existing `grade`.
   Pure tile-building logic in its own file with tests.
2. **Lesson complete screen**: XP earned (10 + 1 per correct + 5 if no mistakes; the progress module uses the same formula),
   accuracy %, and time taken, then the existing Finish button. Chest lessons never reach the player.
3. **Trophy lessons** (`lesson.title === 'Unit trophy'`): typos count as wrong.
4. **Tests for `buildLesson`** in `session.test.ts`: lesson sizes, no duplicate exercises, practice puts mistakes first,
   review/trophy only use the unit's pools, deterministic with an injected `random`.
5. Mobile first (375px), Tailwind only, same tokens as before (emerald-500 primary, rose-500 danger, amber-400 warning,
   rounded-2xl, `border-b-4` chunky buttons). Keyboard: Enter checks/continues.

Edit only `src/engine/` and `docs/reports/engine-v2-codex.md`. Done when `npm test` and `npm run build` pass.
