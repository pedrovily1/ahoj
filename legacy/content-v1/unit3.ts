import type { Unit } from '../types'

export const unit3: Unit = {
  id: 'u3',
  title: 'Rodina',
  description: 'Talk about your family with môj, moja, moje',
  lessons: [
    {
      id: 'u3-l1',
      title: 'Moja rodina',
      exercises: [
        { kind: 'match', pairs: [['mama', 'mom'], ['otec', 'father'], ['brat', 'brother'], ['sestra', 'sister'], ['rodina', 'family']] },
        { kind: 'choice', prompt: '"syn" means…', choices: ['son', 'sister', 'uncle'], answer: 0 },
        { kind: 'choice', prompt: '"dcéra" means…', choices: ['daughter', 'grandma', 'aunt'], answer: 0 },
        { kind: 'listen', sk: 'mama a otec', answers: ['mama a otec'] },
        { kind: 'translate', prompt: 'brother', from: 'en', answers: ['brat'] },
        { kind: 'translate', prompt: 'sestra', from: 'sk', answers: ['sister', 'a sister', 'the sister'] },
        { kind: 'match', pairs: [['syn', 'son'], ['dcéra', 'daughter'], ['rodičia', 'parents'], ['deti', 'children']] },
        { kind: 'translate', prompt: 'mom and dad', from: 'en', answers: ['mama a otec', 'mama a ocko', 'mama a tato', 'mamka a ocko'] },
        { kind: 'listen', sk: 'To je moja rodina', answers: ['To je moja rodina'] },
      ],
    },
    {
      id: 'u3-l2',
      title: 'Môj, moja, moje',
      exercises: [
        { kind: 'choice', prompt: 'Use "môj" with masculine nouns. Which is right?', choices: ['môj brat', 'moja brat', 'moje brat'], answer: 0 },
        { kind: 'choice', prompt: 'Use "moja" with feminine nouns. Which is right?', choices: ['moja mama', 'môj mama', 'moje mama'], answer: 0 },
        { kind: 'choice', prompt: 'Use "moje" with neuter nouns. "dieťa" (child) is neuter. Which is right?', choices: ['moje dieťa', 'môj dieťa', 'moja dieťa'], answer: 0 },
        { kind: 'match', pairs: [['môj otec', 'my father'], ['moja sestra', 'my sister'], ['moje dieťa', 'my child'], ['moji rodičia', 'my parents']] },
        { kind: 'translate', prompt: 'my brother', from: 'en', answers: ['môj brat'] },
        { kind: 'translate', prompt: 'my sister', from: 'en', answers: ['moja sestra'] },
        { kind: 'listen', sk: 'To je môj otec', answers: ['To je môj otec'] },
        { kind: 'translate', prompt: 'To je moja mama', from: 'sk', answers: ['This is my mom', 'That is my mom', "That's my mom", 'This is my mother', 'That is my mother', "That's my mother", 'This is my mum', 'That is my mum', "That's my mum"] },
        { kind: 'translate', prompt: 'This is my son', from: 'en', answers: ['To je môj syn'] },
        { kind: 'choice', prompt: 'Fill in: "___ dcéra"', choices: ['moja', 'môj', 'moje'], answer: 0 },
      ],
    },
    {
      id: 'u3-l3',
      title: 'Máš súrodencov?',
      exercises: [
        { kind: 'match', pairs: [['babka', 'grandma'], ['dedko', 'grandpa'], ['teta', 'aunt'], ['strýko', 'uncle'], ['súrodenci', 'siblings']] },
        { kind: 'choice', prompt: '"Mám" means "I have". After it, "sestra" becomes…', choices: ['sestru', 'sestra', 'sestre'], answer: 0 },
        { kind: 'choice', prompt: '…and "brat" becomes…', choices: ['brata', 'brat', 'bratu'], answer: 0 },
        { kind: 'translate', prompt: 'I have a sister', from: 'en', answers: ['Mám sestru', 'Mám jednu sestru'] },
        { kind: 'translate', prompt: 'I have a brother', from: 'en', answers: ['Mám brata', 'Mám jedného brata'] },
        { kind: 'choice', prompt: '"Nemám" means…', choices: ["I don't have", 'I have', 'I want'], answer: 0 },
        { kind: 'listen', sk: 'Nemám súrodencov', answers: ['Nemám súrodencov'] },
        { kind: 'translate', prompt: 'Máš súrodencov?', from: 'sk', answers: ['Do you have siblings?', 'Do you have any siblings?', 'Have you got siblings?', 'Have you got any siblings?', 'Do you have brothers or sisters?', 'Do you have any brothers or sisters?'] },
        { kind: 'listen', sk: 'Moja babka a môj dedko', answers: ['Moja babka a môj dedko'] },
        { kind: 'translate', prompt: 'my grandma', from: 'en', answers: ['moja babka', 'moja stará mama', 'moja babička'] },
      ],
    },
  ],
}
