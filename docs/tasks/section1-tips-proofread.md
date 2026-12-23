# Section 1 — proofread and guidebook tips

You are a careful native-level Slovak editor and teacher. For each of your units in `src/content/units/`:

1. **Proofread every Slovak string**: spelling and diacritics, grammar (case endings, gender agreement, verb forms,
   numeral agreement), natural standard usage, and that each English prompt matches its Slovak and is unambiguous.
   In `answers` lists keep only correct Slovak and add obviously missing common correct variants. Check every
   choice's `answer` index points at the right option and that no distractor is also correct. Check each exercise
   uses only grammar taught in this or earlier units (see `docs/tasks/section1-content.md` for what each unit teaches).
2. **Add `tips`** (see `GuideSection` in `src/types.ts`, `tips?` in `src/content/unitContent.ts`): 1–3 short grammar
   tips per unit explaining the unit's key pattern for an English speaker, with a `table` where it helps
   (e.g. byť: ja som / ty si / on je …; adjective endings by gender) and 2–4 `examples` from the unit.
   Plain, friendly English; original wording.

Keep ids, structure and pool sizes (≥ 20 per level). Edit only your unit files and `docs/reports/<your-name>.md`,
listing every change (unit, before → after, why). Do not run git. Done when `npm test` and `npm run build` pass.
