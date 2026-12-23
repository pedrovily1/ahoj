# Antigravity — UI v3: the full app (`src/ui/`, plus wiring in `src/App.tsx`)

**Goal: the same UI as the reference app, made our own.** Match the reference's layout, screen set, information
hierarchy and interaction flow (see the inventory below). Everything visual and verbal is ours: the Ahoj name, the stork
mascot, our palette, our own icons and illustrations, our own wording. Never use the reference's characters or owl,
its brand green, its font, icons traced from it, or real people's names/photos.

Read `docs/course/app-mechanics.md` (what each mechanic does) and `src/types.ts` (the `Progress` fields you render).
The progress logic is being written in parallel by Codex; code against the contract only.

## Layout (same as the reference)
- **Bottom tab bar** on phones, **left sidebar** from 1024px: Learn, Quests, Shop, Profile (each with our own icon).
  Hidden during a lesson, onboarding and the after-lesson sequence.
- **Top stats bar** on Learn: streak (flame + number; halo when `progress.perfect`), gems, daily goal ring
  (`todayXp / dailyGoal`), double-XP timer while `boostUntil` is in the future. Tapping the streak opens a streak panel
  (calendar of the last 35 days with done/frozen days, perfect run drawn as a continuous bar, streak goal progress,
  freezes held, Earn Back status). Tapping gems opens the Shop tab.

## Screens
1. **Learn**: the existing path (keep `Home` and `path.ts`), plus a "Next: <unit title>" divider after every unit.
2. **Guidebook** (dialog from the unit header): key phrases as alternating chat bubbles with a speaker button
   (`speak` from `src/engine`), then each `unit.tips` section with title, text, optional table and examples.
3. **Quests**: daily goal card, the 3 daily quests with progress bars and Claim buttons, the timed chest card
   (early bird / night owl) with its expiry.
4. **Shop**: gem balance; items: streak freeze (shows held / 2), double XP 15 min (shows timer when active); daily goal
   setting (10/20/30/50).
5. **Profile**: stats grid (day streak, total XP, lessons done, perfect lessons), "XP this week" line chart (last 7
   days of `history`, inline SVG), streak calendar, achievements preview (3) with "View all" → full achievements list
   (levelled badge, title, description, progress bar).
6. **Onboarding** (new export, shown while `progress.streakGoal === null`): welcome with the stork → pick daily goal →
   commit to a 7 / 14 / 30 day streak → straight into the first lesson.
7. **After-lesson sequence** (new export): streak +1 screen on the first lesson of the day (flame tick-up), milestone
   celebration with its chest on milestone days only (7, 14, 30, 50, 100, 200, 365), quest progress, then back to Learn.

## Exports (keep `Home`; you may change `Shell`'s props)
- `Shell(props: { progress: Progress; sections: Section[]; hideNav?: boolean; children: ReactNode })`: owns the tabs;
  renders `children` (the path or the lesson) on the Learn tab.
- `Onboarding(props: { progress: Progress; onDone(): void })`
- `AfterLesson(props: { before: { streak: number; streakStatus: StreakStatus; quests: Quest[] }; progress: Progress; onDone(): void })`
- You may edit `src/App.tsx` to wire these in (lead reviews it). Snapshot `before` right before `progress.record`.

## Style
Our tokens: emerald-500 primary, sky-500 accent, amber-400 gems/chests, orange-500 flame, rose-500 danger, slate text,
rounded-2xl cards with a 2px border, chunky `border-b-4` buttons, bold system-UI type. Original inline SVG icons for
tabs, flame, gem, snowflake, chest, shield, trophy, badges. Mobile first (375px) and responsive to desktop.
Accessible: real buttons/links, aria-labels, focus rings, dialogs with focus trap and Escape, prefers-reduced-motion.

Edit only `src/ui/`, `src/App.tsx` and `docs/reports/ui-v3-agy.md`. Done when `npm test` and `npm run build` pass.
