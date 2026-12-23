import type { Unit } from '../types'

export const unit15: Unit = {
  id: 'u15',
  title: 'Včera a zajtra',
  description: 'Talk about yesterday (past tense) and tomorrow (budem)',
  lessons: [
    {
      id: 'u15-l1',
      title: 'Bol som doma',
      exercises: [
        { kind: 'match', pairs: [['bol som', 'I was (man)'], ['bola som', 'I was (woman)'], ['bol', 'he was'], ['bola', 'she was'], ['boli sme', 'we were']] },
        { kind: 'choice', prompt: 'A man says "I was":', choices: ['bol som', 'bola som', 'budem'], answer: 0 },
        { kind: 'match', pairs: [['včera', 'yesterday'], ['dnes', 'today'], ['zajtra', 'tomorrow'], ['doma', 'at home']] },
        { kind: 'choice', prompt: 'Past endings: on -l, ona -la, ono -lo, oni -li. "It was cold" is…', choices: ['Bolo zima', 'Bol zima', 'Boli zima'], answer: 0 },
        { kind: 'translate', prompt: 'Yesterday I was at home (man speaking)', from: 'en', answers: ['Včera som bol doma', 'Bol som včera doma', 'Bol som doma včera'] },
        { kind: 'listen', sk: 'Včera som bola doma', answers: ['Včera som bola doma'] },
        { kind: 'translate', prompt: 'Kde si bol včera?', from: 'sk', answers: ['Where were you yesterday?', 'Yesterday where were you?'] },
        { kind: 'choice', prompt: '"Boli sme v meste" means…', choices: ['We were in town', 'We are in town', 'We will be in town'], answer: 0 },
        { kind: 'listen', sk: 'Bolo to dobré', answers: ['Bolo to dobré'] },
        { kind: 'translate', prompt: 'She was ill', from: 'en', answers: ['Bola chorá', 'Ona bola chorá'] },
      ],
    },
    {
      id: 'u15-l2',
      title: 'Čo si robil?',
      exercises: [
        { kind: 'match', pairs: [['pracoval', 'he worked'], ['videl', 'he saw'], ['kúpil', 'he bought'], ['jedol', 'he ate'], ['išiel', 'he went']] },
        { kind: 'choice', prompt: 'A woman adds -a: "I worked (woman speaking)" is…', choices: ['pracovala som', 'pracoval som', 'pracovali som'], answer: 0 },
        { kind: 'choice', prompt: '"Čo si robil včera?" means…', choices: ['What did you do yesterday?', 'What are you doing today?', 'What will you do tomorrow?'], answer: 0 },
        { kind: 'translate', prompt: 'I worked yesterday (woman speaking)', from: 'en', answers: ['Včera som pracovala', 'Pracovala som včera'] },
        { kind: 'listen', sk: 'Včera som pracoval', answers: ['Včera som pracoval'] },
        { kind: 'choice', prompt: 'Irregular "ísť" (to go): he "išiel", she…', choices: ['išla', 'išiela', 'išela'], answer: 0 },
        { kind: 'translate', prompt: 'Videla som film', from: 'sk', answers: ['I saw a film', 'I saw a movie', 'I watched a film', 'I watched a movie', 'I have seen a film', 'I have seen a movie'] },
        { kind: 'translate', prompt: 'We worked', from: 'en', answers: ['Pracovali sme', 'My sme pracovali'] },
        { kind: 'translate', prompt: 'Did you eat? (to a man, informal)', from: 'en', answers: ['Jedol si?', 'Už si jedol?'] },
        { kind: 'listen', sk: 'Išla som do obchodu', answers: ['Išla som do obchodu'] },
      ],
    },
    {
      id: 'u15-l3',
      title: 'Zajtra budem…',
      exercises: [
        { kind: 'match', pairs: [['budem', 'I will'], ['budeš', 'you will'], ['bude', 'he / she will'], ['budeme', 'we will'], ['budú', 'they will']] },
        { kind: 'choice', prompt: 'Future = budem + infinitive. "I will work" is…', choices: ['budem pracovať', 'budem pracoval', 'som pracovať'], answer: 0 },
        { kind: 'match', pairs: [['pracovať', 'to work'], ['čítať', 'to read'], ['variť', 'to cook'], ['učiť sa', 'to study']] },
        { kind: 'translate', prompt: 'Tomorrow I will be at home', from: 'en', answers: ['Zajtra budem doma', 'Budem zajtra doma', 'Budem doma zajtra'] },
        { kind: 'listen', sk: 'Zajtra budem pracovať', answers: ['Zajtra budem pracovať'] },
        { kind: 'choice', prompt: '"Čo budeš robiť zajtra?" means…', choices: ['What will you do tomorrow?', 'What did you do yesterday?', 'What are you doing now?'], answer: 0 },
        { kind: 'translate', prompt: 'Večer budem čítať', from: 'sk', answers: ['I will read in the evening', "I'll read in the evening", 'In the evening I will read', "In the evening I'll read", 'I will read tonight', "I'll read tonight", 'I will be reading in the evening', "I'll be reading tonight"] },
        { kind: 'translate', prompt: 'Tomorrow we will cook', from: 'en', answers: ['Zajtra budeme variť', 'Budeme zajtra variť', 'Budeme variť zajtra'] },
        { kind: 'listen', sk: 'Budeš doma?', answers: ['Budeš doma?'] },
        { kind: 'choice', prompt: 'Which sentence is about the future?', choices: ['Zajtra budem variť', 'Včera som varila', 'Dnes varím'], answer: 0 },
      ],
    },
  ],
}
