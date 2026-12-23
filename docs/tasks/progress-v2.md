# Codex — progress v2: the app mechanics (`src/progress/`)

Implement every mechanic in `docs/course/app-mechanics.md` sections 1–6 and 10 behind the `Progress` contract in
`src/types.ts` (`useProgress(): Progress`, same name). Replace the interim values in `src/progress/index.ts`.

- **Pure logic, injected time.** Every rule is a pure function taking the state and `now: Date` (local time); the hook
  only wires them to React state and localStorage. No `Date.now()` inside rules.
- **Streak**: local-date day boundary; states none / extended / at-risk / repairable; freezes applied silently on the
  first `record` or load after missed days (one per missed day, oldest first, cap 2 held); freezes granted at start
  (1), at each milestone, and when all of a day's quests are claimed; Earn Back (3 lessons within 2 days of losing);
  milestones 7, 14, 30, 50, 100, 200, 365 award gems (ceil(streak/2)) and +1 freeze; `perfect` = current run ≥ 7 days
  with no freeze used; `calendar` = last 35 days.
- **XP**: lesson XP = 10 + correct + 5 if perfect, doubled while the boost is active; `todayXp`, `history` (35 days).
- **Gems**: path chests 20–40 deterministic from the slot id (replaces chest XP), quests 10/15/20, timed chests 30,
  milestones. `buy('freeze')` 200 (refuse at cap), `buy('boost')` 100 (15 min, extends if active).
- **Daily quests**: 3 per day picked deterministically from the date out of the spec's list; progress updates on
  `record`; `claimQuest` once.
- **Timed chests**: early bird 06–12, night owl 18–24; claimable after a lesson in the window, until it closes; once per
  window per day.
- **Achievements**: the six tracks with the levels in the spec; derive from stored counters (lessons, perfect lessons,
  trophies = completed slots whose node is a trophy — trophy slot ids end with the trophy node id; take a
  `trophySlots: string[]` parameter or count slots passed by the hook from `src/content`'s `sections` via
  `src/course.ts`).
- `setDailyGoal`, `setStreakGoal` (marks onboarding done; `streakGoal` is null for brand-new learners).
- **Storage**: bump to `ahoj.progress.v2`; migrate v1 data (keep xp, streak, completed, lastDay, mistakes).
  Corrupt data → fresh state, never throw.
- **Tests**: streak across same day / next day / gaps with and without freezes / Earn Back / month and year
  boundaries / milestones; quests; timed chest windows at the edges (05:59, 06:00, 11:59, 12:00, 23:59); boost;
  shop refusals; achievements levels; v1 migration.

Edit only `src/progress/` and `docs/reports/progress-v2-codex.md`. Done when `npm test` and `npm run build` pass.
