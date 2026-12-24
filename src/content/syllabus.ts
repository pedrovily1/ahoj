// The course outline, edited by hand. docs/course/syllabus.md gives the reasons for the order.
// A unit's id names its file, its drawing and the learner's saved progress, so it stays the same wherever the unit stands.
import type { Land } from '../types'

export interface UnitSpec {
  id: string
  title: string
  /** Two levels, each with its name and how many lessons work through its exercises (about eight in each). */
  levels: [name: string, lessons: number][]
}

export interface RegionSpec {
  id: string
  title: string
  description: string
  land: Land // the landscape under its units
  art: string // the unit whose landmark stands for the region
  units: UnitSpec[]
}

export const syllabus: RegionSpec[] = [
  { id: 'r1', title: 'Bratislava', description: 'First sentences, introductions and describing things', land: 'vineyards', art: 's1u1', units: [
    { id: 's1u1', title: 'Say hello', levels: [['Ahoj, áno, nie', 3], ['To je, to nie je', 3]] },
    { id: 's1u2', title: 'Meet someone new', levels: [['Volám sa…', 3], ['Where are you from?', 3]] },
    { id: 's1u3', title: 'My brother, my house', levels: [['New, good, big', 3], ['My flat, my computer', 3]] },
    { id: 's1u4', title: 'My sister, my school', levels: [['Mum and her bag', 3], ['Moja or môj?', 3]] },
    { id: 's1u5', title: 'My child, my car', levels: [['Puppies and kittens', 4], ['Môj, moja, moje', 3]] },
    { id: 's1u6', title: 'What is it?', levels: [['Cheap or expensive', 3], ['Old but pretty', 3]] },
    { id: 's1u7', title: 'Who is it?', levels: [['Tall, short, young', 3], ['Grandma is happy', 3]] },
  ] },
  { id: 'r2', title: 'The west', description: 'Questions, food, animals, and when to be formal', land: 'vineyards', art: 's1u16', units: [
    { id: 's1u8', title: 'Ask away', levels: [['Who, what, where, how', 3], ['Why, when, from where', 4]] },
    { id: 's1u9', title: 'More than one', levels: [['Houses, cars, children', 3], ['We, you, they', 3]] },
    { id: 's1u11', title: 'Eat and drink', levels: [['Bread, cheese and coffee', 3], ['Hungry and thirsty', 3]] },
    { id: 's1u15', title: 'Ask politely', levels: [['Station, bank, shop', 3], ['The bill, please', 3]] },
    { id: 's1u13', title: 'I see, I have, I want', levels: [['Vidím, mám, chcem', 3], ['Waiting for the bus', 3]] },
    { id: 's1u16', title: 'He knows her', levels: [['Who is who', 3], ['Me, you, him, her', 3]] },
    { id: 's1u12', title: 'Pets and farm animals', levels: [['Mám psa', 3], ['Cows, sheep and hens', 3]] },
    { id: 's1u10', title: 'First name, surname', levels: [['Ako sa voláš?', 3], ['His name, her name', 3]] },
    { id: 's1u14', title: 'Ty or vy?', levels: [['Ahoj or dobrý deň?', 3], ['Pán doktor, pani učiteľka', 3]] },
  ] },
  { id: 'r3', title: 'The heart of Slovakia', description: 'Whose, when and where, colors, clothes, numbers and the body', land: 'hills', art: 's2u1', units: [
    { id: 's2u1', title: 'Whose is it?', levels: [['Mine and yours', 4], ['Ours, his, hers, theirs', 4]] },
    { id: 's2u7', title: 'Today here, tomorrow there', levels: [['At home or outside', 4], ['Always, sometimes, never', 4]] },
    { id: 's2u2', title: 'What color is it?', levels: [['A blue house', 3], ['Black, white, brown, gray', 3]] },
    { id: 's2u5', title: 'Get dressed', levels: [['T-shirt, skirt, coat', 3], ['Shoes, pants, dress', 3]] },
    { id: 's2u8', title: 'Count to twenty', levels: [['One to ten', 3], ['Eleven to twenty', 3]] },
    { id: 's2u19', title: 'Where does it hurt?', levels: [['Head to toe', 3], ['Bolí ma…', 3]] },
    { id: 's2u22', title: 'First, second, third', levels: [['First to tenth', 3], ['Floors and dates', 3]] },
  ] },
  { id: 'r4', title: 'Považie and Kysuce', description: 'The present tense, days, family, home and countries', land: 'peaks', art: 's2u3', units: [
    { id: 's2u3', title: 'I read, you write', levels: [['Calling and reading', 3], ['Writing and working', 3]] },
    { id: 's2u16', title: 'Monday to Sunday', levels: [['What day is it?', 3], ['On Monday, at the weekend', 3]] },
    { id: 's2u4', title: 'This is my family', levels: [['Parents and children', 4], ['Two brothers, two sisters', 4]] },
    { id: 's2u11', title: 'At home', levels: [['Kitchen, bedroom, bathroom', 3], ['Sofa, lamp, carpet', 3]] },
    { id: 's2u6', title: 'This one or that one', levels: [['This house, that book', 4], ['The one over there', 4]] },
    { id: 's2u26', title: 'Aunts, uncles, cousins', levels: [['The whole family', 4], ['Married or single', 4]] },
    { id: 's2u27', title: 'Around Europe', levels: [['Slovakia and its neighbors', 4], ['From Spain to Ukraine', 4]] },
    { id: 's2u9', title: 'And, but, because', levels: [['Tea or coffee?', 3], ['When and if', 3]] },
  ] },
  { id: 'r5', title: 'Liptov, Orava and Malá Fatra', description: 'What you want, what you did, places and nature', land: 'peaks', art: 's2u17', units: [
    { id: 's2u10', title: 'I want to sleep', levels: [['Chcem jesť, idem spať', 4], ['Is it hard?', 4]] },
    { id: 's2u15', title: 'What is it like?', levels: [['Long, round, heavy', 4], ['Sweet, salty, sour', 4]] },
    { id: 's2u12', title: 'What did you do yesterday?', levels: [['I was at home', 4], ['Cooked, read, wrote', 4]] },
    { id: 's2u13', title: 'Right now', levels: [['Cooking and cleaning', 3], ['Studying and playing', 3]] },
    { id: 's2u17', title: 'Around town', levels: [['At school, at the post office', 4], ['In a café, in hospital', 4]] },
    { id: 's2u25', title: 'Someone or nobody', levels: [['Someone, something', 3], ['Nobody, nothing, never', 3]] },
    { id: 's2u39', title: 'Mountains, forests, lakes', levels: [['Rivers and trees', 3], ['Into the mountains', 3]] },
    { id: 's2u29', title: 'First this, then that', levels: [['After work, after dinner', 4], ['Before lunch, before bed', 4]] },
  ] },
  { id: 'r6', title: 'The High Tatras', description: 'Can and must, big numbers, months, travel and instructions', land: 'peaks', art: 's2u21', units: [
    { id: 's2u24', title: 'Can I? Must I?', levels: [['Want, can, must', 3], ['Am I allowed?', 3]] },
    { id: 's2u35', title: 'You should rest', levels: [['Good advice', 4], ['Can I pay by card?', 4]] },
    { id: 's2u14', title: 'Count to a hundred', levels: [['Twenty to a hundred', 3], ['How old are you?', 3]] },
    { id: 's2u20', title: 'Twelve months', levels: [['January to December', 3], ['Seasons and birthdays', 3]] },
    { id: 's2u21', title: 'In, on and about', levels: [['Where is the cat?', 4], ['Who are you talking about?', 4]] },
    { id: 's2u18', title: 'Count to ten thousand', levels: [['Hundreds of euros', 3], ['Thousands and years', 3]] },
    { id: 's2u33', title: 'Pack your suitcase', levels: [['Plane, train, hotel', 4], ['Where to? Where from?', 4]] },
    { id: 's2u32', title: 'Who speaks Slovak?', levels: [['Slovaks, Czechs, Poles', 4], ['Po slovensky, po anglicky', 4]] },
    { id: 's3u1', title: 'Come here, sit down', levels: [['Wait, listen, open', 4], ["Don't be afraid", 4]] },
  ] },
  { id: 'r7', title: 'Pohronie and Podpoľanie', description: 'With what and whom, would, jobs, and who said what', land: 'hills', art: 's2u30', units: [
    { id: 's2u30', title: 'With milk and sugar', levels: [['S mliekom, so syrom', 4], ['By train, by tram', 4]] },
    { id: 's2u23', title: "What didn't happen", levels: [["I wasn't there", 3], ['We laughed, we asked', 3]] },
    { id: 's2u31', title: 'What would you like?', levels: [['Could you help me?', 4], ['If I had time', 4]] },
    { id: 's2u37', title: 'Who works where?', levels: [['Teacher, doctor, cook', 3], ['Bank, hospital, office', 4]] },
    { id: 's2u36', title: 'Did you finish it?', levels: [['Písal or napísal?', 3], ['Often, finally, already', 4]] },
    { id: 's2u38', title: 'A year ago', levels: [['An hour ago, a week ago', 3], ['Already, not yet, since then', 3]] },
    { id: 's2u40', title: 'He said, she asked', levels: [['He said he was tired', 3], ['She asked where I lived', 3]] },
    { id: 's2u34', title: 'Come with me', levels: [['With a friend, with my sister', 4], ['With you, with us, with them', 4]] },
    { id: 's2u28', title: 'Sing, swim, play guitar', levels: [["I can, I can't", 4], ['Guitar, football, Slovak', 4]] },
  ] },
  { id: 'r8', title: 'Košice and Zemplín', description: 'Giving, the future, sports, and coming and going', land: 'hills', art: 's3u3', units: [
    { id: 's3u7', title: "Dad's coat, Mum's soup", levels: [['Svoj dom, otcov kabát', 4], ["My brother's car", 4]] },
    { id: 's3u3', title: 'Give it to me', levels: [['To my brother, to Mum', 4], ['Páči sa mi to', 4]] },
    { id: 's3u5', title: 'Who won?', levels: [['Football, hockey, skiing', 4], ['Cheer for your team', 4]] },
    { id: 's3u2', title: 'What will you do tomorrow?', levels: [['Budem, budeš, bude', 4], ['Next week, next year', 4]] },
    { id: 's3u10', title: 'Myself and each other', levels: [['Wash, dress, hurry', 4], ['They help each other', 4]] },
    { id: 's3u4', title: "I'll do it", levels: [["I'll call, I'll come back", 4], ['In an hour, when I finish', 4]] },
    { id: 's3u15', title: 'Come and go', levels: [['Now or every day?', 4], ['Come in, go out, bring', 4]] },
  ] },
  { id: 'r9', title: 'Šariš', description: 'Wishes, feelings, shopping and restaurants', land: 'hills', art: 's3u24', units: [
    { id: 's3u25', title: 'Good luck!', levels: [['Happy New Year, safe trip', 3], ['I want you to come', 3]] },
    { id: 's3u11', title: 'Who, which, that', levels: [['The man who sings', 3], ['The book I am reading', 3]] },
    { id: 's3u12', title: 'How do you feel?', levels: [['Happy, tired, surprised', 3], ['Afraid, proud, nervous', 3]] },
    { id: 's3u24', title: 'Go shopping', levels: [['Can I try it on?', 3], ['A kilo of apples', 3]] },
    { id: 's3u17', title: 'A table for two', levels: [['Soup, fish, salad', 4], ['Starter, main, dessert', 4]] },
  ] },
  { id: 'r10', title: 'Spiš and Pieniny', description: 'Directions, dating, the office and the arts', land: 'peaks', art: 's3u21', units: [
    { id: 's3u13', title: 'How do I get there?', levels: [['Left, right, straight on', 4], ['Behind, next to, between', 3]] },
    { id: 's3u8', title: "To the doctor, to Grandma's", levels: [['Come to our place', 3], ['Because of the weather', 3]] },
    { id: 's3u21', title: 'How is it done?', levels: [['Open, closed, forbidden', 3], ['The castle was built', 3]] },
    { id: 's3u22', title: 'From eight to five', levels: [['At three, after six', 3], ['With two dogs, for four', 3]] },
    { id: 's3u20', title: 'Falling in love', levels: [['I like you, I miss you', 3], ['Will you marry me?', 3]] },
    { id: 's3u23', title: 'A day at the office', levels: [['Boss, meeting, printer', 3], ['Finish it by Friday', 3]] },
    { id: 's3u28', title: 'Pictures, music, books', levels: [['At the gallery, at a concert', 4], ['Plays, novels, films', 4]] },
  ] },
  { id: 'r11', title: 'Horehronie and Gemer', description: 'Phone calls, transport, school, science and the old days', land: 'hills', art: 's3u16', units: [
    { id: 's3u6', title: 'Can you hear me?', levels: [['Calls and messages', 4], ['Say it again, please', 4]] },
    { id: 's3u16', title: 'Catch the train', levels: [['Tickets and stops', 4], ['What time does it leave?', 4]] },
    { id: 's3u14', title: 'Back to school', levels: [['Subjects and homework', 4], ['Exams and marks', 4]] },
    { id: 's3u19', title: 'How does it work?', levels: [['Experiments and machines', 4], ['Earth, Sun, Moon', 4]] },
    { id: 's3u27', title: 'When I was little', levels: [['We used to…', 3], ['The town has changed', 3]] },
  ] },
  { id: 'r12', title: 'The way home', description: 'Idioms, proverbs, big ideas, politics and the news', land: 'vineyards', art: 's3u30', units: [
    { id: 's3u31', title: 'Sound like a Slovak', levels: [['No jasné!', 4], ['Hungry as a wolf', 4]] },
    { id: 's3u32', title: 'Slovak proverbs', levels: [['No work, no cakes', 3], ['Still waters', 4]] },
    { id: 's3u18', title: 'Two of everything', levels: [['Eyes, ears, knees', 3], ['Hold it with both hands', 3]] },
    { id: 's3u30', title: 'The house I live in', levels: [['V ktorom, s ktorou', 4], ['To, čo chcem', 4]] },
    { id: 's3u26', title: 'Time, truth, freedom', levels: [['Big questions', 3], ['It makes sense', 3]] },
    { id: 's3u9', title: 'Who gets your vote?', levels: [['Elections and laws', 4], ['I agree, I disagree', 4]] },
    { id: 's3u29', title: 'What happened?', levels: [['Papers, radio, TV', 3], ['Storms, fires, police', 3]] },
  ] },
]
