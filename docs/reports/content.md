# Content report (Claude worker, standing in for Grok)

## Built
- `src/content/unit1.ts` … `unit5.ts`: 5 units (Pozdravy, Čísla, Rodina, Jedlo a pitie, Cestovanie), 3 lessons each, 9–10 exercises per lesson (143 total). Every lesson mixes choice, translate (sk→en and en→sk), match (4–5 pairs) and listen.
- `index.ts` re-exports `units: Unit[]` (same export as the stub).
- `content.test.ts` checks: ids are unique and follow `u<unit>-l<n>`, each lesson has 8–10 exercises using all 4 kinds, every `choice.answer` is in range, `answers` are never empty, every match has ≥3 pairs.
- Each lesson introduces new words (match/choice) before asking for them in translation. Accepted answers include formal and informal forms (máš/máte, prepáč/prepáčte, choď/choďte) and common synonyms (mama a otec/ocko/tato, babka/stará mama).

## Skipped
- I kept grammar notes inside the choice prompts (accusative after mám/chcem, roky vs. rokov, dve kávy, vlakom). There are no separate teaching cards because the contract has no exercise kind for them.

## Open questions
- A `tip`/`intro` exercise kind (plain teaching text) would make the grammar lessons easier to follow. That's a contract change, so it's up to the lead. I haven't filed a request.
- Choice answers are always index 0 in the data. I've assumed the engine shuffles the choices. If it doesn't, the right answer is always the first button.
