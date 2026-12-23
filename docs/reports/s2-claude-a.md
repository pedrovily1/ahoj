# Section 2 batch 1 — Claude A

## Units written
| Unit | Skill | Pools (L1 / L2) | Tips |
|---|---|---|---|
| s2u11 | Describe the household | 27 / 27 | gender of rooms and furniture (table); dvere plural-only, je tu / sú tu |
| s2u12 | Talk about the past | 32 / 33 (L9 → ≥30) | past of byť by person and gender; making the -l form (jedol, išiel); som/si in second position |
| s2u13 | Say what's happening | 26 / 27 | one present for "I cook / I'm cooking" + teraz / práve; verbs with sa (učiť sa table) |
| s2u14 | Use numbers | 26 / 27 | tens 20–100 (table), compounds written as one word; rok / roky / rokov |
| s2u15 | Describe things | 32 / 33 (L7 → ≥30) | aký / aká / aké with matching answers; adjective + noun, -ú after mám/chcem |

All four exercise kinds in every pool, correct choice at index 0. `npm test` and `npm run build` pass.

## Choices and things I was unsure about
- **Locative before s2u17/s2u21:** I used only fixed chunks: *v škole, v práci* (s2u12), *bývam v byte / v dome* (s2u11). No locative is taught as a pattern.
- **s2u14, compounds 21–24 with nouns:** I left out *dvadsaťjeden / dvadsaťdva … rokov* on purpose. The standard rule is genitive plural after a one-word compound (*dvadsaťdva rokov*), but in everyday speech people also say *dvadsať dva roky*, and grading both forms would confuse learners at this stage. Ages use 25+ or 1–4 only.
- **s2u14 phone numbers:** read digit by digit (*nula deväť nula päť*). Real speech often groups them in pairs, but that needs larger numbers.
- **s2u13:** *pozerať televíziu* is the canonical answer; *televízor* and the spoken *telku* are also accepted. *po slovensky* appears once as a chunk (taught properly in s2u32).
- **s2u15:** "spicy" accepts *pikantná / štipľavá / ostrá*. *horký* (bitter) is set against *hot* in one distractor, because learners confuse it with *horúci*.
- Answers for "a man / a woman speaking" are kept separate in the prompts so each has one gender form.

## Skipped
- Double negation (*nič nerobím*), because that is s2u25.
- Prices with *eur*, because that is s2u18.
