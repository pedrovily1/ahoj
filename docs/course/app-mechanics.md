# App mechanics (the second bible)

The mechanics are common to language apps. Names, numbers marked "ours", look and copy are our own.
The app is local-first (no server yet), so everything below runs on the device from `localStorage`.

## Adopted

### 1. Streak
- "Today" is the device's local date (`YYYY-MM-DD`, no time part). Day boundary = local midnight.
- States: `none` (no streak), `extended` (a lesson done today), `at-risk` (alive, not extended today: last active day
  was yesterday, or the missed days were covered by freezes), `repairable` (lost within the last 2 days, can still be earned back).
- Alive while `today <= lastDay + 1` (plus days covered by freezes).
- **Streak freeze**: hold up to 2. Applied silently: when you come back after missing days, one freeze is consumed per
  missed day, oldest first; if you hold enough, the streak survives and those days show a snowflake in the calendar.
  No "use your freeze?" prompt (DoF: the user who missed a day is by definition not in the app).
  Granted automatically so the pocket is rarely empty: 1 at the start, +1 at every streak milestone, +1 when all of a
  day's quests are claimed (never above the cap). Also sold in the shop.
- **Earn Back** (replaces paid repair): within 2 days after a streak is lost, finishing 3 lessons restores it, with the
  missed days frozen. After that window it resets to 0.
- **Milestones** at 7, 14, 30, 50, 100, 200, 365 days: full-screen celebration (only on these days, so it stays rare)
  + a reward chest: gems (ours: streak length ÷ 2, rounded up) and +1 freeze.
- **Perfect streak**: the current run has used no freezes and is at least 7 days long → the flame gets a halo and the
  calendar draws the run as one continuous bar. Purely visual.
- **Calendar**: last 35 days, each day `done`, `frozen` or empty.
- **Streak goal**: during onboarding the learner commits to 7, 14 or 30 days; the streak screen shows progress to it.

### 2. Daily XP goal
- Learner picks 10 / 20 / 30 / 50 XP a day (Casual / Regular / Serious / Intense, default 20). Progress ring in the header.

### 3. Gems
- Earned: path chests (ours: 20–40, deterministic from the slot id), daily quests, timed chests, streak milestones.
- Spent in the **Shop**: streak freeze 200, XP boost (double XP for 15 minutes) 100.

### 4. Daily quests
- 3 quests a day, chosen deterministically from the date: e.g. "Earn N XP" (N = daily goal), "Complete 2 lessons",
  "Score 90% or more in a lesson", "Finish a lesson with no mistakes", "Complete a review or practice".
- Each finished quest is claimed for gems (ours: 10 / 15 / 20). Quests reset at local midnight.

### 5. Timed chests
- **Early bird**: finish a lesson between 06:00 and 12:00 → a chest is claimable until 12:00.
- **Night owl**: finish a lesson between 18:00 and 24:00 → a chest is claimable until midnight.
- Ours: 30 gems each, once per window per day.

### 6. XP boost
- Double XP for 15 minutes, from the shop. Shown as a timer in the header.

### 7. Onboarding (DoF streaks 01.1)
- First run, before anything else: welcome → pick a daily goal → commit to a streak goal (7 / 14 / 30 days) → straight
  into the first lesson. The streak starts on day 1 of use, not as a feature found later.

### 8. After-lesson sequence (DoF lesson path 02, streaks 01.1)
- Lesson complete (XP, accuracy, time) → on the first lesson of the day, the streak screen ticks up (+1, flame) →
  on a milestone day, the milestone celebration and its chest → quest progress → back to the path with the next node open.

### 9. Path milestones (DoF lesson path 02)
- Chests sit on the path between lessons; each unit ends in a trophy; when a unit is finished a divider announces the
  next unit's goal ("Next: Use feminine forms").

### 10. Achievements
- Levelled badges with a progress bar to the next level. Ours (titles original):
  Plameň / Flame (streak 3, 7, 14, 30, 60, 100, 365), Mudrc / Sage (total XP 100, 500, 1000, 2500, 5000, 10000),
  Usilovný / Diligent (lessons 10, 50, 100, 250, 500), Ostrostrelec / Sharpshooter (perfect lessons 5, 20, 50, 100),
  Víkendár / Weekender (lessons on both Saturday and Sunday of a weekend: 1, 5, 10),
  Šampión / Champion (unit trophies 1, 5, 10, 25, 50).

### 11. Profile
- Stats grid: day streak, total XP, units completed, trophies. "XP this week" chart (last 7 days). Streak calendar.
  Achievements preview with "View all".

### 12. Lessons
- The lessons of a level share out all its exercises, 7 to 10 each, in their written order. Within a lesson they go roughly from easy
  to hard (match, choose, read, listen, speak, write), and the same kind never comes twice in a row. Replaying a finished level draws
  8 at random. A unit trophy has 10. A mistake comes back once at the end.
- Every Slovak word can be tapped to hear it and see its meaning. Answer options show meanings only after the answer is checked.
- Slovak plays when it appears, when tapped, and after the answer. A device with no Slovak voice stays silent and
  gets no listening exercises, because another language's voice would teach the wrong sounds.
- One speaking exercise per lesson where the browser can recognise Slovak. Checking is lenient, with three tries.
- "Can't listen now" and "Can't speak now" swap those exercises for silent ones, with no penalty.

### 13. Postcards
- Finishing a unit collects its landmark as a postcard, shown first in the after-lesson sequence. The album is on the
  profile; landmarks still to come are shadows. It is worked out from the finished lessons, so nothing extra is saved.
- The postcard tells a story of 5 to 7 lines (`story` in the unit file). Its English is hidden until asked for. It can be
  read aloud line by line on a device with a Slovak voice; any other sound, or leaving the postcard, ends the reading.

### 14. Backup
- The learner can save all progress to a file and restore it. Restoring replaces everything, so it first shows what the
  file and the device hold. A damaged or foreign file is refused. Also offered on the welcome screen, for a new device.
- When the save on the device itself is damaged, only the damaged part starts over. The original text is kept and offered
  as a file on the profile and the welcome screen, until the learner deletes it.

## Not adopted (and why)
- **Energy / hearts**: exists to limit free practice and sell a subscription; its rewards are tuned
  by predicted willingness to pay. Ahoj has nothing to sell, so learners can practise without limits.
- **Leagues**: need other learners and a server. Revisit when there is a backend.
- **Friend streaks, leagues, share cards**: need accounts and a server. Revisit with a backend.
- **Lesson formats** (video calls, radio, stories): the syllabus has no stories; revisit later.
- **Guilt mechanics**: passive-aggressive notifications, an app icon that rotates "absence" faces, model-decided freezes.
- **Reminders**: deferred to the mobile app. When built, a reminder must re-check at delivery time whether it is still
  needed and stay silent if the streak is already extended or already lost.

### 13. Smart review
- A word is the Slovak side of a match pair. It gets a day to come back: 1, 3, 7, 16, 35, then 90 days after it was last right.
  Right before that day changes nothing. A miss sets it back to tomorrow.
- In a match round every pair counts. A right sentence counts for every known word in it, a wrong one only against the least known.
  Only the first try in a lesson counts.
- The Review tab: up to 12 words that are due, longest overdue first, each in a match round, plus up to 5 sentences with them. It gives
  XP, streak and quest credit, but is no stop on the path. Below it, every word learned, with search, sound and strength.
- A unit's review takes up to 6 due words from that unit and the three before it, then the unit's own words, least known first.
- Lessons finished before 0.6.0 add their words once, due over the next 14 days.
