# Antigravity — UI v2: the learning path (`src/ui/`)

The course now follows `docs/course/syllabus.md`: 3 sections → 88 units → path nodes (`level`, `practice`, `review`, `chest`,
`trophy`; see `src/types.ts`). The lead wrote a working interim `Home` and `src/ui/path.ts`; you own them now and make them great.
Keep the exports `Shell` and `Home` with their current props. You may use helpers from `src/course.ts`.

1. **Section picker**: a "Sections" view or top switcher showing each section's title, description, units done / total,
   and a lock on sections not reached yet. Opens on the section that holds the learner's next lesson.
2. **Sticky unit header** while scrolling: "Section 1, Unit 3", the unit title, and a **Guidebook** button that opens an
   accessible dialog listing the unit's `guidebook` phrases (Slovak + English). Units with `ready: false` show "Coming soon".
3. **Distinct node visuals**, original inline SVG icons: level (star; a progress ring showing done/total lessons on the
   current node), practice (dumbbell), review (circular arrows), chest (closed; open once completed), trophy (cup).
   States: completed, current (pulsing, "Start" bubble), locked (grey).
4. **Node popover**: tapping a node opens a small card under it: title, "Lesson 2 of 4" (or "Personal practice" etc.),
   and a Start button (chest: Open; completed nodes: Practice again) that calls `onStart`. Locked nodes show why
   ("Complete the levels above to unlock").
5. **Auto-scroll** the current node into view on load.
6. Original look only, no copied branding. Same tokens: emerald-500 primary, sky-500 accent, amber-400 chest/warning,
   rounded-2xl, `border-b-4` chunky buttons, stork mascot in the header. Accessible: real buttons, aria-labels, focus
   rings, dialog focus trap + Escape, prefers-reduced-motion. Mobile first (375px).

Edit only `src/ui/` and `docs/reports/ui-v2-agy.md`. Keep `path.test.ts` passing (update it with your changes).
Done when `npm test` and `npm run build` pass.
