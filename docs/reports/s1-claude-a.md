# Section 1 — Claude content writer A

## Built
- `src/content/units/s1u1.ts` — Use basic sentences: ahoj, áno/nie, a, ďakujem, prosím, muž/žena/chlapec/dievča, "To je…", som/si/je. Level 2 adds negation (nie som, nie si, to nie je) and longer sentences with names.
- `src/content/units/s1u2.ts` — Introduce people: Volám sa…, Toto je…, Teší ma / Aj mňa, ja/ty/on/ona, kamarát/kamarátka, Som z… Level 2 adds more countries (z Ameriky, z Kanady, z Nemecka) and the z → zo rule (zo Slovenska).
- `src/content/units/s1u3.ts` — Masculine: brat, otec, syn, dom, stôl, hrad, telefón, byt, počítač; dobrý/nový/veľký/malý; môj.
- `src/content/units/s1u4.ts` — Feminine: mama, sestra, dcéra, kniha, taška, izba, škola; soft-ending nouns posteľ, kosť, noc; -á adjectives; moja, with môj/moja contrast in level 2.

2 pools per unit, 26–27 exercises each, all four kinds, correct choice at index 0, about half translate (both directions). `npm test` and `npm run build` pass.

## Notes / unsure
- "To je X" is accepted as That/This/It is X (with contractions) through a small helper in each file.
- s1u1 avoids on/ona (taught in s1u2) and uses names instead ("Peter je chlapec").
- s1u2 uses only "Volám sa" (first person); "Volá sa / Ako sa voláš" is left for s1u10.
- "z Anglicka", "zo Slovenska" etc. are taught as fixed chunks (genitive comes much later).
- "Aj mňa" is glossed as "Nice to meet you too"; "Mňa tiež" is not accepted (more colloquial).
- Listen items in s1u3 L2 use "z Bratislavy" (city name not taught elsewhere) — fine for dictation.
