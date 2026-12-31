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
  "Score 85% or more in a lesson" (one mistake), "Finish a lesson with no mistakes", "Complete a review or practice".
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

### 9. The journey
- The stork walks from left to right. Every lesson is a flag; a chest stands in the middle of each unit, and a river or
  mountain follows it. Each unit ends at its trophy flag beside its landmark, and a signpost leads to the next region.
- After a lesson the stork walks on to the next flag. The button below always belongs to the flag in the middle.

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
- Every lesson, review and trophy plans at most 8 questions, a spoken one included. The lessons of a level share out its
  exercises, each kind in its written order. When there are too many, the most redundant are left out, but never the last one with
  some Slovak word or pair; `npm test` checks this for the whole course. What is left out serves as a spare and in replays, which
  draw at random from the whole level.
- Tiring questions (writing, listening and long sentences) are spread evenly over the lessons and never follow each other, except
  where a lesson has more of them than light ones. The same kind never comes twice in a row, and a lesson opens lightly and ends lightly if it can.
- Up to 3 mistakes come back in a "Once more" round after the planned questions: different kinds first, writing before the
  rest, speaking last, and at most two tiring ones. The words of the others come back in the Review tab. So a lesson never has more than 11 screens. Words, perfect lessons and their bonus go by the first try.
  XP and accuracy count the answers of both rounds.
- A tapped word of a sentence shows the words of the first answer that stand for it, so they are among the tiles (`src/engine/align.ts`).
  Where words don't match one by one, the whole phrase is shown.
- Every word can be tapped, in both languages, before the answer is checked too: the Slovak is spoken and the word in the other language
  is shown (`src/engine/english.ts`, `src/content/english.ts`). An answer card or word tile shows it in a fixed line. In a match game that takes
  a second tap on the word, because it gives the partner away.
- A first tap on an answer card selects it; a second one, or Check, checks it. Matching checks itself. The keys 1 to 9 pick a card.
- A choice with `___` in it is a sentence with a gap, and its options are tiles (`src/engine/gap.ts`). Tiles fly to the sentence and back;
  words of a sentence can be dragged, or moved with the left and right arrow keys.
- The stork listens while Slovak is spoken, looks at the answers while one is chosen, nods when it is right and is kind when it is not.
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
- **Model-decided freezes.**

### 14. Reminders, widget and app icon (Android app)
- `src/reminders/plan.ts` plans 8 days ahead as if no lesson followed; every lesson makes a new plan. Android only shows the list.
- First reminder: 24 hours after the last lesson; a time between 23:00 and 08:00 moves to 08:00. Second: the best of 08:00, 12:00, 19:00, 21:00 and
  22:30, at least 2 hours apart. After the second missed day it is only about a streak that can still be saved or earned back.
- Days 1-7 without a lesson: friendly, concerned, sad, disappointed, dramatic, resigned, farewell. Silence from day 8.
- Last-minute rescue (off at first): 23:30, now and then 23:45 or 23:55, only when the streak really ends at midnight.
- Choice of message (`choose.ts`): only true ones, none twice within 14 days, categories recover over 14 days, 15% at random, the rest by what led to a
  lesson within 2 hours on this phone.
- Tone: gentle, playful (adds guilt and cheek) or dramatic (adds urgency and drama; the default, chosen by the owner).
- Widget: a mood from 07:00, 10:00, 13:00, 16:00, 19:00, 21:00, 22:00 and 23:00; relaxed once a lesson is done. Each has its own landmark behind it
  (`src/reminders/scenes.ts`); `npm run art` draws them for Android.
- App icon: happy (done today), normal, worried (from 21:00 with a streak at risk), frozen (a freeze saved yesterday), sad (streak lost), asleep (after a week).
- A message must never claim something untrue. Conditions are in `messages.ts`, the tests check them.

### 13. Smart review
- A word is the Slovak side of a match pair. It gets a day to come back: 1, 3, 7, 16, 35, then 90 days after it was last right.
  Right before that day changes nothing. A miss sets it back to tomorrow.
- In a match round every pair counts. A right sentence counts for every known word in it, a wrong one only against the least known.
  Only the first try in a lesson counts.
- The Review tab: up to 12 words that are due, longest overdue first, each in a match round, plus up to 5 sentences with them. It gives
  XP, streak and quest credit, but is no stop on the path. Below it, every word learned, with search, sound and strength.
- A unit's review takes up to 6 due words from that unit and the three before it, then the unit's own words, least known first.
- Lessons finished before 0.6.0 add their words once, due over the next 14 days.
