# Claude worker report — `src/progress/`

## Built
- `progress.ts` (pure, no React):
  - `applyResult(state, result, today)` — XP 10/lesson + 1/correct + 5 if perfect; streak continues from yesterday, unchanged same day, else resets to 1; `completed` unique in completion order.
  - `currentStreak(state, today)` — shows 0 once the last active day is older than yesterday (stored streak kept so the next lesson resets it to 1).
  - `isUnlocked(lessonId, orderedLessonIds, completed)` — first lesson always unlocked; others need the previous one completed; unknown ids are locked.
  - `load()` / `save()` — localStorage key `ahoj.progress.v1`, JSON `{ v: 1, xp, streak, completed, lastDay }`. Missing/corrupt/wrong-version/malformed data → fresh state; no localStorage or throwing storage never throws.
  - Day math uses `YYYY-MM-DD` strings with UTC arithmetic, so month/year/leap/DST boundaries are safe. "Today" is the user's local date.
- `index.ts`: `useProgress(): Progress` unchanged signature; also re-exports `isUnlocked`.
- `progress.test.ts`: 18 tests (XP, streak same day / next day / gap / month / leap day / year, display streak, uniqueness, persistence round-trip + corrupt + no storage, isUnlocked).
- `npm test` and `npm run build` pass.

## Skipped
- No migration path for future versions (only v1 exists); unknown versions reset to fresh.
- No cross-tab sync (`storage` event).

## Open questions
- A lesson with `total: 0` gets no perfect bonus. Fine?
- `streak` shown is computed at render time; if the app stays open past midnight it updates only on the next re-render.
