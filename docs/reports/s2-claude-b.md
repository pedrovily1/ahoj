# Section 2 report — Claude B (batch 1)

## Written
| Unit | Skill | Pool sizes (L1 / L2) | Tips |
|---|---|---|---|
| s2u16 | Name days of the week | 26 / 27 | days + gender; v/vo + day (v stredu, vo štvrtok), cez víkend, každý deň |
| s2u17 | Refer to locations | 31 / 31 (L7) | v/na + locative ending table; v vs. na, doma |
| s2u18 | Use bigger numbers | 25 / 26 | hundreds/thousands; euro/eurá/eur; years (v roku…) |
| s2u19 | Discuss the body | 25 / 26 | Bolí/Bolia ma… with ma/ťa/ho/ju/vás; oči, uši, ústa, vlasy |
| s2u20 | Name months | 24 / 26 | v + -i (vo februári, v marci, v auguste); narodeniny, na jar / v lete / na jeseň / v zime |

All four exercise kinds in every pool, correct choice at index 0. `npm test` and `npm run build` pass.

## Choices and things to check
- s2u17 teaches the locative as fixed "v/na + place" chunks; the endings are formalized later in s2u21.
- Past tense (bol/bola, pracoval) appears in s2u16/18/20, relying on s2u12. "Vo februári som bol…" etc. are sk→en only.
- s2u18: translate/listen answers accept both digits and words ("Stojí to 300 eur." / "tristo eur"). Big numbers are written as one word (dvestopäťdesiat, dvetisícdvadsaťštyri), per standard spelling. The answer checker does not strip spaces/commas inside numbers, so I listed "10000" and "10 000" separately.
- s2u19: "Bolí ma…" uses accusative clitics from s1u16. I avoided dative "Je mi zle" in drills except one sk→en item and the guidebook (taught as a chunk).
- s2u20: "V auguste idem na more" accepted next to the more standard "k moru".
- Uses "vo štvrtok" / "vo februári" (standard vocalized preposition); "v štvrtok" is not accepted.

## Skipped
Nothing from the brief.
