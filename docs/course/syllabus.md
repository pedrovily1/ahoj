# Why the units are in this order

The outline itself is `src/content/syllabus.ts`: 12 regions, 88 units, 782 lessons, each with its name and its number of lessons. Change it there. This page keeps only the reasons.

- **It is a round trip.** The regions follow each other on the map, so the whole route is about 2,400 km. The first outline zigzagged for 6,100 km.
- **Titles come from the exercises.** Every unit and level has its own name, taken from what is in it.
- **Unit ids never change**, although `s2u19` is no longer the 19th unit of section 2. Files, drawings, landmarks and saved progress use them.
- **Every unit runs** level, chest, level, review, trophy. A level has enough lessons to go through all its Slovak words and pairs, at most 8 questions at a time. `npm test` checks this.

| Region | You learn |
|---|---|
| 1. Bratislava (7 units) | First sentences, introductions and describing things |
| 2. The west (9 units) | Questions, food, animals, and when to be formal |
| 3. The heart of Slovakia (7 units) | Whose, when and where, colors, clothes, numbers and the body |
| 4. Považie and Kysuce (8 units) | The present tense, days, family, home and countries |
| 5. Liptov, Orava and Malá Fatra (8 units) | What you want, what you did, places and nature |
| 6. The High Tatras (9 units) | Can and must, big numbers, months, travel and instructions |
| 7. Pohronie and Podpoľanie (9 units) | With what and whom, would, jobs, and who said what |
| 8. Košice and Zemplín (7 units) | Giving, the future, sports, and coming and going |
| 9. Šariš (5 units) | Wishes, feelings, shopping and restaurants |
| 10. Spiš and Pieniny (7 units) | Directions, dating, the office and the arts |
| 11. Horehronie and Gemer (5 units) | Phone calls, transport, school, science and the old days |
| 12. The way home (7 units) | Idioms, proverbs, big ideas, politics and the news |

## What must come first

These 55 rules keep a lesson from using grammar nobody has explained yet. Check them before you move a unit, and give any word that then comes up too early a place in a match exercise of its new first unit.

| Unit | Comes after |
|---|---|
| Meet someone new (s1u2) | Say hello (s1u1) |
| My brother, my house (s1u3) | Meet someone new (s1u2) |
| My sister, my school (s1u4) | My brother, my house (s1u3) |
| My child, my car (s1u5) | My sister, my school (s1u4) |
| What is it? (s1u6) | My child, my car (s1u5) |
| Who is it? (s1u7) | What is it? (s1u6) |
| Ask politely (s1u15) | Ask away (s1u8) |
| I see, I have, I want (s1u13) | Eat and drink (s1u11) |
| He knows her (s1u16) | I see, I have, I want (s1u13) |
| Pets and farm animals (s1u12) | More than one (s1u9) |
| Ty or vy? (s1u14) | First name, surname (s1u10) |
| What color is it? (s2u2) | Whose is it? (s2u1) |
| Get dressed (s2u5) | What color is it? (s2u2) |
| Where does it hurt? (s2u19) | What color is it? (s2u2) |
| First, second, third (s2u22) | Count to twenty (s2u8) |
| Monday to Sunday (s2u16) | Count to twenty (s2u8) |
| This is my family (s2u4) | Whose is it? (s2u1), I read, you write (s2u3) |
| This one or that one (s2u6) | I read, you write (s2u3) |
| Aunts, uncles, cousins (s2u26) | This is my family (s2u4) |
| I want to sleep (s2u10) | I read, you write (s2u3) |
| What did you do yesterday? (s2u12) | I want to sleep (s2u10) |
| Right now (s2u13) | I read, you write (s2u3) |
| Someone or nobody (s2u25) | What did you do yesterday? (s2u12) |
| Mountains, forests, lakes (s2u39) | What did you do yesterday? (s2u12) |
| First this, then that (s2u29) | What did you do yesterday? (s2u12) |
| Can I? Must I? (s2u24) | I want to sleep (s2u10) |
| You should rest (s2u35) | Can I? Must I? (s2u24) |
| Count to a hundred (s2u14) | Count to twenty (s2u8) |
| Twelve months (s2u20) | Count to a hundred (s2u14) |
| In, on and about (s2u21) | Around town (s2u17) |
| Count to ten thousand (s2u18) | Count to a hundred (s2u14) |
| Who speaks Slovak? (s2u32) | Around Europe (s2u27) |
| Come here, sit down (s3u1) | Count to a hundred (s2u14), Count to ten thousand (s2u18), Twelve months (s2u20), In, on and about (s2u21), Can I? Must I? (s2u24), Who speaks Slovak? (s2u32), Pack your suitcase (s2u33), You should rest (s2u35) |
| What didn't happen (s2u23) | What did you do yesterday? (s2u12) |
| What would you like? (s2u31) | What did you do yesterday? (s2u12) |
| Did you finish it? (s2u36) | What didn't happen (s2u23) |
| A year ago (s2u38) | What did you do yesterday? (s2u12) |
| He said, she asked (s2u40) | Did you finish it? (s2u36) |
| Come with me (s2u34) | With milk and sugar (s2u30) |
| Give it to me (s3u3) | Come here, sit down (s3u1) |
| I'll do it (s3u4) | What will you do tomorrow? (s3u2) |
| To the doctor, to Grandma's (s3u8) | Give it to me (s3u3) |
| From eight to five (s3u22) | Give it to me (s3u3) |
| Catch the train (s3u16) | Come and go (s3u15) |
| Slovak proverbs (s3u32) | Sound like a Slovak (s3u31) |
| The house I live in (s3u30) | Who, which, that (s3u11) |
| What happened? (s3u29) | Who gets your vote? (s3u9) |
