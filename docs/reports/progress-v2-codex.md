# Progress v2

Implemented the Progress contract with local-time rules, streak freezes and Earn Back, milestone rewards, goals, 35-day history and calendar, quests, chests, shop, XP boosts, six achievements and validated v2 storage with v1 migration.

Frozen days preserve the count. Earn Back starts at midnight after the first uncovered missed day and lasts two local calendar days. Lessons during repair count toward a new streak if repair expires. Flame uses the best streak reached.

Migration retains v1 totals, streak, last day, completed slots and mistakes. Historical daily XP and lifetime lesson counters were unavailable in v1. Migrated learners start with no streak goal selected.

All 132 tests passed. Production build and progress lint passed. No UI changes or browser testing. No open questions.
