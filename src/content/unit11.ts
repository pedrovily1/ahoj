import type { Unit } from '../types'

export const unit11: Unit = {
  id: 'u11',
  title: 'Voľný čas',
  description: 'Talk about hobbies, sports, and making plans',
  lessons: [
    {
      id: 'u11-l1',
      title: 'Rád čítam',
      exercises: [
        { kind: 'match', pairs: [['čítať', 'to read'], ['variť', 'to cook'], ['cestovať', 'to travel'], ['počúvať hudbu', 'to listen to music'], ['pozerať filmy', 'to watch movies']] },
        { kind: 'choice', prompt: 'How does a man say "I like to read"? ("Rád" is masculine, "Rada" is feminine)', choices: ['Rád čítam', 'Rada čítam', 'Rád čítať'], answer: 0 },
        { kind: 'choice', prompt: 'How does a woman say "I like to travel"?', choices: ['Rada cestujem', 'Rád cestujem', 'Rada cestovať'], answer: 0 },
        { kind: 'listen', sk: 'Rád varím', answers: ['Rád varím'] },
        { kind: 'translate', prompt: 'I like to cook (a woman speaking)', from: 'en', answers: ['Rada varím', 'Ja rada varím'] },
        { kind: 'translate', prompt: 'Rád počúvam hudbu', from: 'sk', answers: ['I like to listen to music', 'I like listening to music'] },
        { kind: 'choice', prompt: '"Nerád pozerám filmy" means…', choices: ["I don't like watching movies", 'I like watching movies', 'I never watch movies'], answer: 0 },
        { kind: 'listen', sk: 'Rada čítam knihy', answers: ['Rada čítam knihy'] },
        { kind: 'translate', prompt: 'I like to travel (a man speaking)', from: 'en', answers: ['Rád cestujem', 'Ja rád cestujem'] },
      ],
    },
    {
      id: 'u11-l2',
      title: 'Šport',
      exercises: [
        { kind: 'match', pairs: [['hrať futbal', 'to play football'], ['plávať', 'to swim'], ['behať', 'to run'], ['lyžovať sa', 'to ski'], ['bicyklovať sa', 'to cycle']] },
        { kind: 'choice', prompt: 'What does "Rád hrám futbal" mean?', choices: ['I like playing football', 'I watch football', 'I have a football'], answer: 0 },
        { kind: 'listen', sk: 'Rada plávam', answers: ['Rada plávam'] },
        { kind: 'translate', prompt: 'I like to swim (a man speaking)', from: 'en', answers: ['Rád plávam', 'Ja rád plávam'] },
        { kind: 'choice', prompt: 'Which verb means "to run"?', choices: ['behať', 'lyžovať sa', 'bicyklovať sa'], answer: 0 },
        { kind: 'translate', prompt: 'Často behám', from: 'sk', answers: ['I often run', 'I run often'] },
        { kind: 'translate', prompt: 'I like to ski (a woman speaking)', from: 'en', answers: ['Rada sa lyžujem', 'Ja sa rada lyžujem', 'Rada lyžujem'] },
        { kind: 'listen', sk: 'Hráš tenis?', answers: ['Hráš tenis?', 'Hráš tenis'] },
        { kind: 'translate', prompt: 'Rád sa bicyklujem', from: 'sk', answers: ['I like to cycle', 'I like cycling', 'I like riding a bike', 'I like to ride a bike'] },
      ],
    },
    {
      id: 'u11-l3',
      title: 'Ideme von?',
      exercises: [
        { kind: 'match', pairs: [['voľný čas', 'free time'], ['kino', 'cinema'], ['kaviareň', 'café'], ['dobrý nápad', 'good idea'], ['bohužiaľ', 'unfortunately']] },
        { kind: 'choice', prompt: 'How do you ask a friend "Do you have time?"', choices: ['Máš čas?', 'Máte čas?', 'Čo robíš?'], answer: 0 },
        { kind: 'listen', sk: 'Ideme do kina?', answers: ['Ideme do kina?', 'Ideme do kina'] },
        { kind: 'translate', prompt: 'Ideme na kávu?', from: 'sk', answers: ['Shall we go for coffee?', 'Want to go for coffee?', 'Are we going for coffee?', "Let's go for coffee?"] },
        { kind: 'choice', prompt: 'Someone invites you to the cinema. How do you say "Good idea!"?', choices: ['Dobrý nápad!', 'Bohužiaľ nemôžem.', 'Nemám čas.'], answer: 0 },
        { kind: 'translate', prompt: 'Do you have time? (informal)', from: 'en', answers: ['Máš čas?', 'Máš čas'] },
        { kind: 'translate', prompt: 'Bohužiaľ nemôžem', from: 'sk', answers: ["Unfortunately I can't", 'Unfortunately I cannot', "I'm afraid I can't", "Sadly I can't"] },
        { kind: 'listen', sk: 'Dobrý nápad', answers: ['Dobrý nápad'] },
        { kind: 'translate', prompt: "I don't have time", from: 'en', answers: ['Nemám čas', 'Ja nemám čas'] },
      ],
    },
  ],
}
