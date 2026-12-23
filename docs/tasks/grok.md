# Grok — curriculum (`src/content/`)
Replace the stub with a real A1 beginner curriculum, exporting `units: Unit[]` from `src/content/index.ts`.

- 5 units: 1 Pozdravy (greetings, politeness), 2 Čísla (numbers 0–20, age), 3 Rodina (family, possessives môj/moja/moje), 4 Jedlo a pitie (food, ordering in a café), 5 Cestovanie (directions, transport, "Kde je…?").
- 3 lessons per unit, 8–10 exercises per lesson, mixing all four kinds: choice, translate (both directions), match (4–5 pairs), listen.
- `translate` and `listen`: list every reasonable accepted answer (e.g. with and without the formal "vy"; with and without the final punctuation is NOT needed, the engine ignores punctuation and case).
- Lesson ids `u<unit>-l<n>`, all unique. Short teaching-friendly sentences; introduce words before testing them in translation.
- One file per unit (`unit1.ts`…), re-exported from `index.ts`.
- Add `src/content/content.test.ts` that checks: ids unique, every `choice.answer` index is in range, no empty `answers`, every match has ≥3 pairs.
