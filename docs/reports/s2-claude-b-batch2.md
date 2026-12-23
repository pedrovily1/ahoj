# Section 2 report — Claude B (batch 2)

## Written
| Unit | Skill | Pool sizes (L1 / L2) | Tips |
|---|---|---|---|
| s2u36 | Discuss past actions | 27 / 28 | aspect pairs table (robiť/urobiť … upratovať/upratať); signal words + keď (background imperfective, interruption perfective) |
| s2u37 | Talk about jobs | 26 / 28 | male/female job forms table; pracovať ako / v / na + place table, Chcem byť lekárom |
| s2u38 | Say how long ago | 26 / 26 | pred + instrumental table (one / with a number); už, ešte nie, odvtedy |
| s2u39 | Talk about nature | 26 / 27 | v / na / pri + locative table; do hôr, do lesa, k moru as set phrases |
| s2u40 | Say who said what | 26 / 27 | že / či / question word table; no tense change (unlike English) |

All four exercise kinds in every pool, correct choice at index 0, every pool ≥ 24. `npm test` and `npm run build` pass.

## Choices and things to check
- s2u36: aspect choice items are only drills where the other aspect is clearly wrong (celý večer, každý deň → imperfective; konečne, celú → perfective). In translations I accept both aspects where Slovak allows both (e.g. "Včera som zavolala / volala domov").
- s2u37: "Chcem byť lekárom / herečkou" (instrumental, from s2u30). For en→sk I also accept the nominative ("chce byť herečka"), which is common in speech. "na úrade" is translated loosely (government office / office).
- s2u38: I accept both "dvoma / dvomi" and "tromi / troma" in answers. The table shows "pred dňom" in brackets with "včera", because people rarely say it.
- s2u39: "pri + locative" is new; the direction forms (do hôr, k moru) are only taught as set phrases. "V lete chodíme na more" is accepted next to "k moru", as in s2u20. The words srna, stan and hrad appear only in a few items, and the English prompt shows what they mean.
- s2u40: I kept to present and past inside the reported clause; no future or perfective present. Both "spýtať sa" and "opýtať sa" are accepted. "Povedala mi" (dative) is accepted as an extra answer but never needed. English answers accept both the shifted and the unshifted tense.

## Skipped
Nothing from the brief.
