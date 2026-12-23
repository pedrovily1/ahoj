# App mechanics (the second bible)

Reference: the public teardown at github.com/jurat11/duolingo-teardown (findings 02 streaks, 04 rewards economy,
retention-lessons.md). We copy the *mechanics*; names, numbers marked "ours", look and copy are our own.
The app is local-first (no server yet), so everything below runs on the device from `localStorage`.

## Adopted

### 1. Streak (teardown 2.2, 2.6)
- "Today" is the device's local date (`YYYY-MM-DD`, no time part). Day boundary = local midnight.
- States: `none` (no streak), `extended` (a lesson done today), `at-risk` (alive, not extended today: last active day
  was yesterday, or the missed days were covered by freezes), `repairable` (lost within the last 2 days, can be repaired).
- Alive while `today <= lastDay + 1` (plus days covered by freezes).
- **Streak freeze**: hold up to 2. When you come back after missing days, one freeze is consumed per missed day, oldest
  day first; if you hold enough, the streak survives and those days show as frozen in the calendar. Bought in the shop.
- **Streak repair**: within 2 days after a streak is lost, restore it for gems (ours: 350 gems). After that it resets.
- **Milestones** at 7, 14, 30, 50, 100, 200, 365 days: celebration + gems (ours: streak length ÷ 2, rounded up).
- **Calendar**: last 35 days, each day `done`, `frozen` or empty.

### 2. Daily XP goal
- Learner picks 10 / 20 / 30 / 50 XP a day (Casual / Regular / Serious / Intense, default 20). Progress ring in the header.

### 3. Gems (teardown 4.4)
- Earned: path chests (ours: 20–40, deterministic from the slot id), daily quests, timed chests, streak milestones.
- Spent in the **Shop**: streak freeze 200, streak repair 350, XP boost (double XP for 15 minutes) 100.

### 4. Daily quests (teardown 4.7)
- 3 quests a day, chosen deterministically from the date: e.g. "Earn N XP" (N = daily goal), "Complete 2 lessons",
  "Score 90% or more in a lesson", "Finish a lesson with no mistakes", "Complete a review or practice".
- Each finished quest is claimed for gems (ours: 10 / 15 / 20). Quests reset at local midnight.

### 5. Timed chests (teardown 4.6)
- **Early bird**: finish a lesson between 06:00 and 12:00 → a chest is claimable until 12:00.
- **Night owl**: finish a lesson between 18:00 and 24:00 → a chest is claimable until midnight.
- Ours: 30 gems each, once per window per day.

### 6. XP boost (teardown 4.4)
- Double XP for 15 minutes, from the shop. Shown as a timer in the header.

## Not adopted (and why)
- **Energy / hearts** (teardown 4.1–4.2): exists to limit free practice and sell a subscription; its rewards are tuned
  by predicted willingness to pay. Ahoj has nothing to sell, so learners can practise without limits.
- **Leagues** (4.5): need other learners and a server. Revisit when there is a backend.
- **Guilt mechanics**: passive-aggressive notifications, an app icon that rotates "absence" faces, model-decided freezes.
- **Reminders**: deferred to the mobile app. When built, a reminder must re-check at delivery time whether it is still
  needed and stay silent if the streak is already extended or already lost (teardown retention lesson 2).
