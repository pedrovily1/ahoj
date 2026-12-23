# Round 3 — more lessons (A2)

Ten new units, building on units 1–15 (reuse their vocabulary freely).
Each agent writes ONLY its own unit files in `src/content/`; `index.ts` picks up every `unitN.ts` automatically.
Do not edit `index.ts`, `content.test.ts`, existing units, or anything outside your files.

| File | Unit (title / theme) | Owner |
|------|----------------------|-------|
| unit16.ts | V reštaurácii — menu, ordering, "Prosím si…", the bill, tipping | Claude worker A |
| unit17.ts | Vlakom a autobusom — tickets, timetables, platforms, "Kedy ide…?", delays | Claude worker A |
| unit18.ts | V hoteli — booking, check-in, room problems, breakfast times | Claude worker A |
| unit19.ts | Môj deň — daily routine with reflexive verbs (vstávam, umývam sa, obliekam sa), "o siedmej" | Codex |
| unit20.ts | Ľudia okolo mňa — describing people (vysoký, mladý, milý), character, "Aký je…?" | Codex |
| unit21.ts | Slovensko — cities, Tatry, Dunaj, "Som z…", nationalities (Slovák/Slovenka) | Antigravity |
| unit22.ts | Sviatky — Vianoce, Veľká noc, birthdays, wishes (Veselé Vianoce, Všetko najlepšie) | Antigravity |
| unit23.ts | Telefón a správy — phone calls, "Haló?", leaving messages, texting, email | Claude worker B |
| unit24.ts | Názory a pocity — páči sa mi / nepáči, "myslím, že…", emotions (som šťastný / smutná) | Claude worker B |
| unit25.ts | Plány a želania — conditional "chcel/chcela by som", "mohli by ste…?", travel plans | Claude worker B |

## Format (copy the style of `unit1.ts` exactly)
- `export const unitN: Unit = { id: 'uN', title, description, lessons }` with `import type { Unit } from '../types'`.
- 3 lessons per unit, ids `uN-l1..l3`, 8–10 exercises per lesson, each lesson uses all four kinds (choice, translate both directions, match 4–5 pairs, listen).
- Put the correct choice at index 0; the engine shuffles choices. No distractor may also be correct.
- Introduce new words (match/choice) before asking for them in translate/listen.
- `translate`/`listen` answers: list every natural accepted variant (formal/informal, male/female speaker, common synonyms, word-order variants, standard and common spoken forms). Case, punctuation and one-letter typos are already forgiven by the engine; diacritics are required.
- Slovak must be standard, natural and correctly spelled with diacritics (á ä č ď é í ĺ ľ ň ó ô ŕ š ť ú ý ž). Use standard reflexive verbs (lyžovať sa, bicyklovať sa). No slang or calques. Keep sentences short.
- English prompts: natural and unambiguous; say "(formal)", "(a woman speaking)" etc. whenever the Slovak depends on it.

## Done when
`npm test` and `npm run build` pass. Write `docs/reports/round3-<your-name>.md`: units written, anything you were unsure about in the Slovak.
