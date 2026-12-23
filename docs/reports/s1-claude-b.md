# Report — Claude content writer B (Section 1, units 5–8)

## Built
- `src/content/units/s1u5.ts` Use neuter forms: L1 children/young animals + auto, mesto, okno, more, "moje", -é adjectives (28 ex.); L2 námestie, kino, divadlo, srdce, pole, vajce, slnko, "tvoje", "ono", mixing in the masculine and feminine forms (27 ex.).
- `src/content/units/s1u6.ts` Describe something: L1 "Čo je to? Je to…", things + nový/starý/drahý/lacný/pekný (27); L2 adds veľmi, ale, "nie je" (27).
- `src/content/units/s1u7.ts` Describe people: L1 "Kto je to?", mladý/starý, vysoký/nízky, milý, pekný, šťastný/smutný in all three genders (27); L2 babka/dedko, veľmi, ale, "nie som / nie je", on/ona/ono (27).
- `src/content/units/s1u8.ts` Ask questions: L1 kto/čo/kde/ako, tu/tam, yes/no questions "Je to…?" (27); L2 prečo/kedy/odkiaľ, dnes/zajtra/teraz, "Som z/zo…" (28).

Every pool uses all four kinds, about half translate in both directions, the correct choice is at index 0. `npm test` and `npm run build` pass.

## Unsure / open questions
- I added a few small words beyond the unit notes because the sentences need them: veľmi, ale, negation "nie je / nie som" (s1u6, s1u7), tu/tam, dnes/zajtra/teraz (s1u8), babka/dedko (s1u7). If negation should come later, drop those exercises.
- The demonstratives ten/tá/to only appear as accepted variants ("Ten dom je starý."), never as a required answer.
- "Vajce" is the standard form; I also accept "vajíčko" (more common in speech).
- "Dievča" (neuter) is used in s1u5/s1u7 to show that adjectives agree with the grammatical gender: "Dievča je šťastné."
