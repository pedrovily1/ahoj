# Section 1 content — the 16 units of docs/course/syllabus.md

The course structure is fixed by `docs/course/syllabus.md` (our bible). You write the **content** of your units: one file per unit,
`src/content/units/<unitId>.ts` (e.g. `src/content/units/s1u1.ts`). Do not edit anything else in `src/content/` except your own files.

## File format
```ts
import type { UnitContent } from '../unitContent'

const unit: UnitContent = {
  description: 'Say hello and make simple sentences with "to je" and "som".', // what the learner can do afterwards
  guidebook: [ { sk: 'Ahoj!', en: 'Hi!' }, /* 5–10 key phrases */ ],
  levels: [
    [ /* pool for the unit's 1st level node: ≥ 24 exercises */ ],
    [ /* pool for the 2nd level node */ ],
  ],
}
export default unit
```
- `levels` has exactly one pool per `level` node of the unit in the syllabus (Section 1 units all have 2). Practice, review, chest and trophy nodes are built automatically from your pools.
- Each lesson samples 12 exercises from its level's pool, and a level is played 4–7 times, so **write 24–30 exercises per pool**, all different.
- Level 1 introduces the unit's core words and pattern; level 2 extends it (more words, longer sentences, both directions) and may reuse level 1 words.
- Exercise kinds (see `src/types.ts`): choice, translate (both directions, about half of the pool), match (4–5 pairs), listen. Use all four in every pool.
- Correct choice at index 0 (the engine shuffles). No distractor may also be correct.
- Every sentence is self-contained (a lesson is a random sample, so don't rely on exercise order). Use only grammar taught in this or earlier units.
- `translate`/`listen` answers: every natural accepted variant (formal/informal, male/female speaker, pronoun dropped or kept, word-order variants, standard and common spoken forms). Case, punctuation and one-letter typos are forgiven automatically; diacritics are required.
- English prompts must be unambiguous: add "(formal)", "(to a woman)", "(a woman speaking)" etc. when the Slovak depends on it.
- Slovak: standard, natural, correct diacritics (á ä č ď é í ĺ ľ ň ó ô ŕ š ť ú ý ž). No slang or calques. Short sentences, A1 level.
- Original sentences only. Reuse and adapt anything useful from `legacy/content-v1/` (our own older lessons).

## Unit notes (the skill names come from the syllabus; adapt them to Slovak grammar)
| Unit | Skill | Slovak focus |
|---|---|---|
| s1u1 | Use basic sentences | ahoj, áno/nie, a, "To je…", som/si/je, muž, žena, chlapec, dievča, ďakujem, prosím |
| s1u2 | Introduce people | Volám sa…, Toto je…, Teší ma, ja/ty/on/ona, Som z…, kamarát/kamarátka |
| s1u3 | Use masculine forms | masculine nouns (brat, otec, dom, stôl), adjectives -ý (dobrý, nový, veľký, malý), "Môj…" |
| s1u4 | Use feminine forms | feminine nouns (-a, -ť/-sť: mama, sestra, kniha, kosť), adjectives -á (dobrá, nová), "Moja…" |
| s1u5 | Use neuter forms | neuter nouns (-o, -e, -ie, -a/-ä: auto, more, námestie, dievča, dieťa, mláďa), adjectives -é, "Moje…" |
| s1u6 | Describe something | Čo je to? things + adjectives of size/age/quality (starý, nový, pekný, drahý, lacný), "Je to…" |
| s1u7 | Describe people | Kto je to? mladý/starý, vysoký/nízky, milý, pekný, šťastný, smutný; all three genders |
| s1u8 | Ask questions | kto, čo, kde, ako, prečo, kedy, odkiaľ; yes/no questions by intonation; "Je to…?" |
| s1u9 | Use the plural | nominative plural of nouns and adjectives; sme, ste, sú; "To sú…", oni/ony |
| s1u10 | Talk about names | Ako sa voláš/voláte? meno, priezvisko, "Volá sa…", "Ako sa volá tvoj brat?" |
| s1u11 | Discuss food and drink | jesť (jem), piť (pijem); chlieb, voda, káva, čaj, mlieko, pivo, jablko, polievka; "Mám rád/rada…" |
| s1u12 | Talk about animals | pes, mačka, kôň, vták, ryba, krava, myš; "Mám psa/mačku" (accusative preview) |
| s1u13 | Use the accusative | vidím, mám, chcem, hľadám, čakám na + accusative of all genders (brata, sestru, auto) |
| s1u14 | Address people | ty vs. vy; pán/pani + surname; "Prepáčte, pán Novák", "Dobrý deň, pani Horváthová" |
| s1u15 | Make inquiries | Máte…? Je tu…? Koľko stojí…? Môžem…? Kde je…? polite requests with prosím |
| s1u16 | Use personal pronouns | ja ty on ona ono my vy oni/ony; short accusative forms ma, ťa, ho, ju, nás, vás, ich |

## Done when
`npm test` (the content tests validate your files) and `npm run build` pass. Write `docs/reports/s1-<your-name>.md`: units written, anything you were unsure about in the Slovak.
