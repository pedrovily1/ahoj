# Round 2 — more lessons (A1 → A2)

Ten new units. Each agent writes ONLY its own unit files in `src/content/`; `index.ts` picks up every `unitN.ts` automatically.
Do not edit `index.ts`, `content.test.ts`, existing units, or anything outside your files.

| File | Unit (title / theme) | Owner |
|------|----------------------|-------|
| unit6.ts | Čas a dni — days, months, dates, "Koľko je hodín?" | Claude worker A |
| unit7.ts | Farby a oblečenie — colours, clothes, adjective gender agreement | Claude worker A |
| unit8.ts | Môj domov — rooms, furniture, v/na + locative | Claude worker A |
| unit9.ts | Škola a práca — jobs (male/female forms), "Pracujem ako…", school | Codex |
| unit10.ts | Počasie a ročné obdobia — weather, seasons, "Je zima / teplo" | Codex |
| unit11.ts | Voľný čas — hobbies, "Rád/Rada + verb", sports, invitations | Antigravity |
| unit12.ts | Nakupovanie — shops, prices (1 euro, 2–4 eurá, 5+ eur), sizes, paying | Antigravity |
| unit13.ts | Telo a zdravie — body parts, "Bolí ma…", doctor and pharmacy | Claude worker B |
| unit14.ts | V meste — places, post office, bank, opening hours, asking for help | Claude worker B |
| unit15.ts | Včera a zajtra — past tense (-l, -la, -lo, -li) and future with "budem" | Claude worker B |

## Format (copy the style of `unit1.ts` exactly)
- `export const unitN: Unit = { id: 'uN', title, description, lessons }` with `import type { Unit } from '../types'`.
- 3 lessons per unit, ids `uN-l1..l3`, 8–10 exercises per lesson, each lesson uses all four kinds (choice, translate both directions, match 4–5 pairs, listen).
- Put the correct choice at index 0; the engine shuffles choices.
- Introduce new words (match/choice) before asking for them in translate/listen. You may reuse words from earlier units.
- `translate`/`listen` answers: list every natural accepted variant (formal/informal, male/female speaker, common synonyms, word-order variants). Case, punctuation and one-letter typos are already forgiven by the engine; diacritics are required.
- Slovak must be standard, natural and correctly spelled with diacritics (á ä č ď é í ĺ ľ ň ó ô ŕ š ť ú ý ž). Keep sentences short. Grammar hints can go in choice prompts.
- English prompts: natural, unambiguous (say "(formal)", "(to a woman)" etc. when the Slovak depends on it).

## Done when
`npm test` and `npm run build` pass. Write `docs/reports/round2-<your-name>.md`: units written, anything you were unsure about in the Slovak.
