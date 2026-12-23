# Round 2 proofread — units 6–15

Checked every Slovak string in `src/content/unit6.ts` … `unit15.ts`: spelling and diacritics, grammar, natural usage, whether each English prompt matches its Slovak, the answer lists, the choice indices and the distractors. Structure, ids and exercise counts are unchanged.

## Changes

| File | Lesson | Before → After | Why |
|------|--------|----------------|-----|
| unit11.ts | u11-l2 (match) | `lyžovať` → `lyžovať sa`, `bicyklovať` → `bicyklovať sa` | The standard verbs are reflexive (*lyžovať sa*, *bicyklovať sa*, like *korčuľovať sa* and *sánkovať sa*). Dropping *sa* is colloquial. |
| unit11.ts | u11-l2 (choice "to run") | distractors `lyžovať`, `bicyklovať` → `lyžovať sa`, `bicyklovať sa` | Same verbs, made to match the match exercise. The answer index is still 0 (`behať`). |
| unit11.ts | u11-l2 (translate "I like to ski (a woman speaking)") | `['Rada lyžujem', 'Ja rada lyžujem', 'Rada sa lyžujem']` → `['Rada sa lyžujem', 'Ja sa rada lyžujem']` | The standard reflexive form is now first (the canonical answer). Removed the forms without *sa*. |
| unit11.ts | u11-l2 (translate sk→en) | prompt `Rád bicyklujem` → `Rád sa bicyklujem` | Standard reflexive form. The English answers are unchanged. |
| unit9.ts | u9-l2 (translate "I work as a teacher (female speaker)") | removed `Robím učiteľku`, `Robím ako učiteľka` | *Robím učiteľku* is slang. *Robím ako* is a non-standard calque of *pracujem ako*. |
| unit9.ts | u9-l3 (translate "I have a notebook (for school)") | removed `Mám zápisník`, `Ja mám zápisník` | *Zápisník* means a notepad or pocket notebook, not a school exercise book. The prompt says "(for school)", so only *zošit* fits. |
| unit13.ts | u13-l2 (translate "I am ill (woman speaking)") | `['Som chorá']` → `['Som chorá', 'Ja som chorá']` | Adds the common variant with the pronoun, as the other units do. |

## Checked and left as is
- Units 6, 7, 8, 10, 12, 14 and 15 had no errors. All choice `answer` indices are 0 and point at the correct option. No distractor is also correct.
- unit9 `Robím v škole` and `Pracujem na škole`: colloquial but acceptable standard usage, so they stay.
- unit10 `V jeseni prší` is accepted next to *na jeseň*. `Pociťujem chlad` and `Cítim chlad` are stiff but grammatical.
- unit13 distractor `oká`: a real word (holes in a net), but not "eyes", so it is fine as a wrong option.
- Some English variants are clumsy but harmless, for example "Blue hat is new" and "Yesterday where were you?". I left them because the task is about the Slovak.

## Open question
- If the lead wants to accept the colloquial *Rada lyžujem* too (very common in speech), add it back as a second variant after `Rada sa lyžujem`.
