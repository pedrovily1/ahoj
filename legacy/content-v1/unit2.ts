import type { Unit } from '../types'

export const unit2: Unit = {
  id: 'u2',
  title: 'Čísla',
  description: 'Count from 0 to 20 and say how old you are',
  lessons: [
    {
      id: 'u2-l1',
      title: 'Nula až desať',
      exercises: [
        { kind: 'match', pairs: [['jeden', 'one'], ['dva', 'two'], ['tri', 'three'], ['štyri', 'four'], ['päť', 'five']] },
        { kind: 'match', pairs: [['šesť', 'six'], ['sedem', 'seven'], ['osem', 'eight'], ['deväť', 'nine'], ['desať', 'ten']] },
        { kind: 'choice', prompt: 'Which number is "nula"?', choices: ['0', '9', '10'], answer: 0 },
        { kind: 'listen', sk: 'štyri', answers: ['štyri'] },
        { kind: 'translate', prompt: 'three', from: 'en', answers: ['tri'] },
        { kind: 'choice', prompt: 'How do you say 7?', choices: ['sedem', 'šesť', 'osem'], answer: 0 },
        { kind: 'translate', prompt: 'deväť', from: 'sk', answers: ['nine', '9'] },
        { kind: 'listen', sk: 'päť', answers: ['päť'] },
        { kind: 'translate', prompt: 'ten', from: 'en', answers: ['desať'] },
        { kind: 'choice', prompt: 'dva + tri = ?', choices: ['päť', 'štyri', 'šesť'], answer: 0 },
      ],
    },
    {
      id: 'u2-l2',
      title: 'Jedenásť až dvadsať',
      exercises: [
        { kind: 'choice', prompt: 'Slovak numbers 11–19 end in…', choices: ['-násť', '-dsať', '-ka'], answer: 0 },
        { kind: 'match', pairs: [['jedenásť', 'eleven'], ['dvanásť', 'twelve'], ['trinásť', 'thirteen'], ['štrnásť', 'fourteen'], ['pätnásť', 'fifteen']] },
        { kind: 'match', pairs: [['šestnásť', 'sixteen'], ['sedemnásť', 'seventeen'], ['osemnásť', 'eighteen'], ['devätnásť', 'nineteen'], ['dvadsať', 'twenty']] },
        { kind: 'listen', sk: 'dvanásť', answers: ['dvanásť'] },
        { kind: 'translate', prompt: 'fifteen', from: 'en', answers: ['pätnásť'] },
        { kind: 'choice', prompt: 'How do you say 14?', choices: ['štrnásť', 'štyridsať', 'štyri'], answer: 0 },
        { kind: 'translate', prompt: 'osemnásť', from: 'sk', answers: ['eighteen', '18'] },
        { kind: 'listen', sk: 'devätnásť', answers: ['devätnásť'] },
        { kind: 'choice', prompt: 'desať + desať = ?', choices: ['dvadsať', 'dvanásť', 'desať'], answer: 0 },
        { kind: 'translate', prompt: 'twenty', from: 'en', answers: ['dvadsať'] },
      ],
    },
    {
      id: 'u2-l3',
      title: 'Koľko máš rokov?',
      exercises: [
        { kind: 'choice', prompt: '"Koľko máš rokov?" means…', choices: ['How old are you?', 'How many brothers do you have?', 'What time is it?'], answer: 0 },
        { kind: 'match', pairs: [['rok', 'year'], ['mám', 'I have'], ['máš', 'you have'], ['koľko', 'how many']] },
        { kind: 'choice', prompt: 'In Slovak you "have" years. "I am 20" is…', choices: ['Mám dvadsať rokov', 'Som dvadsať rokov', 'Mám dvadsať roky'], answer: 0 },
        { kind: 'choice', prompt: 'After 2, 3 and 4 use "roky". Pick the right sentence for age 3:', choices: ['Mám tri roky', 'Mám tri rokov', 'Mám tri rok'], answer: 0 },
        { kind: 'listen', sk: 'Mám dvadsať rokov', answers: ['Mám dvadsať rokov'] },
        { kind: 'translate', prompt: 'I am ten years old', from: 'en', answers: ['Mám desať rokov'] },
        { kind: 'translate', prompt: 'Koľko máš rokov?', from: 'sk', answers: ['How old are you?'] },
        { kind: 'translate', prompt: 'How old are you?', from: 'en', answers: ['Koľko máš rokov?', 'Koľko máte rokov?'] },
        { kind: 'translate', prompt: 'I am four years old', from: 'en', answers: ['Mám štyri roky'] },
        { kind: 'listen', sk: 'Mám osemnásť rokov', answers: ['Mám osemnásť rokov'] },
      ],
    },
  ],
}
