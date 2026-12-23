import type { Unit } from '../types'

export const unit8: Unit = {
  id: 'u8',
  title: 'Môj domov',
  description: 'Rooms, furniture and saying where things are',
  lessons: [
    {
      id: 'u8-l1',
      title: 'Dom a byt',
      exercises: [
        { kind: 'match', pairs: [['dom', 'house'], ['byt', 'flat'], ['izba', 'room'], ['kuchyňa', 'kitchen'], ['kúpeľňa', 'bathroom']] },
        { kind: 'match', pairs: [['obývačka', 'living room'], ['spálňa', 'bedroom'], ['balkón', 'balcony'], ['záhrada', 'garden'], ['záchod', 'toilet']] },
        { kind: 'choice', prompt: '"Bývam v byte" means…', choices: ['I live in a flat', 'I am at home', 'I have a house'], answer: 0 },
        { kind: 'choice', prompt: '"Môj byt má tri izby" means…', choices: ['My flat has three rooms', 'My flat is on the third floor', 'I have three flats'], answer: 0 },
        { kind: 'translate', prompt: 'I live in a house', from: 'en', answers: ['Bývam v dome'] },
        { kind: 'listen', sk: 'Toto je moja kuchyňa', answers: ['Toto je moja kuchyňa'] },
        { kind: 'translate', prompt: 'Máme malý byt', from: 'sk', answers: ['We have a small flat', 'We have a small apartment', "We've got a small flat", "We've got a small apartment"] },
        { kind: 'translate', prompt: 'This is my room', from: 'en', answers: ['Toto je moja izba', 'To je moja izba'] },
        { kind: 'choice', prompt: '"Doma" means…', choices: ['at home', 'outside', 'next door'], answer: 0 },
        { kind: 'listen', sk: 'Kúpeľňa je malá', answers: ['Kúpeľňa je malá'] },
      ],
    },
    {
      id: 'u8-l2',
      title: 'Nábytok',
      exercises: [
        { kind: 'match', pairs: [['stôl', 'table'], ['stolička', 'chair'], ['posteľ', 'bed'], ['skriňa', 'wardrobe'], ['gauč', 'sofa']] },
        { kind: 'match', pairs: [['lampa', 'lamp'], ['chladnička', 'fridge'], ['okno', 'window'], ['dvere', 'door'], ['kreslo', 'armchair']] },
        { kind: 'choice', prompt: '"Dvere" is always…', choices: ['plural: dvere sú…', 'feminine: dvere je…', 'neuter: dvere je…'], answer: 0 },
        { kind: 'choice', prompt: '"Kde je…?" means…', choices: ['Where is…?', 'What is…?', 'Who is…?'], answer: 0 },
        { kind: 'translate', prompt: 'The table is big', from: 'en', answers: ['Stôl je veľký'] },
        { kind: 'listen', sk: 'Posteľ je nová', answers: ['Posteľ je nová'] },
        { kind: 'choice', prompt: '"V izbe je posteľ" means…', choices: ['There is a bed in the room', 'The bed is in the bathroom', 'I have a new bed'], answer: 0 },
        { kind: 'translate', prompt: 'Stolička je pri okne', from: 'sk', answers: ['The chair is by the window', 'The chair is next to the window', 'The chair is near the window', 'The chair is at the window'] },
        { kind: 'translate', prompt: 'There is a lamp in the room', from: 'en', answers: ['V izbe je lampa', 'Lampa je v izbe'] },
        { kind: 'listen', sk: 'V obývačke je gauč', answers: ['V obývačke je gauč'] },
      ],
    },
    {
      id: 'u8-l3',
      title: 'Kde je to?',
      exercises: [
        { kind: 'match', pairs: [['v kuchyni', 'in the kitchen'], ['v obývačke', 'in the living room'], ['v kúpeľni', 'in the bathroom'], ['na stole', 'on the table'], ['na posteli', 'on the bed']] },
        { kind: 'choice', prompt: '"In the bedroom" (spálňa):', choices: ['v spálni', 'v spálňa', 'na spálni'], answer: 0 },
        { kind: 'choice', prompt: '"On the balcony" (balkón takes "na"):', choices: ['na balkóne', 'v balkóne', 'na balkón'], answer: 0 },
        { kind: 'choice', prompt: '"Kniha je na stole" means…', choices: ['The book is on the table', 'The book is under the table', 'The table is on the book'], answer: 0 },
        { kind: 'translate', prompt: 'I am in the kitchen', from: 'en', answers: ['Som v kuchyni'] },
        { kind: 'listen', sk: 'Mačka je na posteli', answers: ['Mačka je na posteli'] },
        { kind: 'translate', prompt: 'Mama je v záhrade', from: 'sk', answers: ['Mum is in the garden', 'Mom is in the garden', 'Mother is in the garden', 'My mum is in the garden', 'My mom is in the garden'] },
        { kind: 'choice', prompt: '"In the wardrobe" (skriňa):', choices: ['v skrini', 'v skriňa', 'na skrini'], answer: 0 },
        { kind: 'translate', prompt: 'The fridge is in the kitchen', from: 'en', answers: ['Chladnička je v kuchyni', 'V kuchyni je chladnička'] },
        { kind: 'listen', sk: 'Sme v obývačke', answers: ['Sme v obývačke'] },
      ],
    },
  ],
}
