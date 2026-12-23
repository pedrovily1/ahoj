# Claude worker — progress (`src/progress/`)
Replace the stub. Keep `useProgress(): Progress` (see `src/types.ts`).

- Pure reducer in `progress.ts`: `applyResult(state, result, today: string /* YYYY-MM-DD local */)`.
  - XP: 10 per lesson + 1 per correct answer; +5 bonus for a perfect lesson.
  - Streak: first lesson of a day continues the streak if the last active day was yesterday, else resets to 1; more lessons the same day don't change it. Streak shown on load is 0 if the last active day is older than yesterday.
  - `completed`: unique lesson ids, in completion order.
- Persistence: localStorage key `ahoj.progress.v1`, versioned JSON; corrupt or missing data falls back to a fresh state without throwing; guard for no localStorage.
- Also export a pure helper `isUnlocked(lessonId: string, orderedLessonIds: string[], completed: string[]): boolean` (the first lesson is always unlocked; any other needs the previous one completed).
- Tests in `progress.test.ts`: XP math, streak across same day / next day / gap / month and year boundaries, corrupt storage, isUnlocked.
