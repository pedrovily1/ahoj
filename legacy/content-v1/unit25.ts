import type { Unit } from '../types'

export const unit25: Unit = {
  id: 'u25',
  title: 'Plány a želania',
  description: 'Say what you would like, ask politely and talk about travel plans',
  lessons: [
    {
      id: 'u25-l1',
      title: 'Chcel by som…',
      exercises: [
        { kind: 'match', pairs: [['chcel by som', 'I would like (a man)'], ['chcela by som', 'I would like (a woman)'], ['dovolenka', 'holiday'], ['cestovať', 'to travel'], ['more', 'the sea']] },
        { kind: 'choice', prompt: 'A woman says "I would like a coffee":', choices: ['Chcela by som kávu.', 'Chcel by som kávu.', 'Chcela som kávu.'], answer: 0 },
        { kind: 'choice', prompt: '"Chcel by som ísť k moru" means…', choices: ['I would like to go to the sea', 'I went to the sea', 'I will go to the sea'], answer: 0 },
        { kind: 'translate', prompt: 'I would like to travel. (a man speaking)', from: 'en', answers: ['Chcel by som cestovať.', 'Rád by som cestoval.'] },
        { kind: 'listen', sk: 'Chcela by som ísť na dovolenku.', answers: ['Chcela by som ísť na dovolenku.'] },
        { kind: 'translate', prompt: 'Čo by si chcel robiť?', from: 'sk', answers: ['What would you like to do?', 'What would you want to do?'] },
        { kind: 'choice', prompt: 'Which sentence means "We would like to see the Tatras"?', choices: ['Chceli by sme vidieť Tatry.', 'Chceli sme vidieť Tatry.', 'Videli sme Tatry.'], answer: 0 },
        { kind: 'translate', prompt: 'I would like to go to the sea. (a woman speaking)', from: 'en', answers: ['Chcela by som ísť k moru.', 'Chcela by som ísť na more.', 'Rada by som išla k moru.', 'Rada by som šla k moru.'] },
        { kind: 'listen', sk: 'Kam by si chcel cestovať?', answers: ['Kam by si chcel cestovať?'] },
      ],
    },
    {
      id: 'u25-l2',
      title: 'Mohli by ste…?',
      exercises: [
        { kind: 'match', pairs: [['mohli by ste', 'could you (formal)'], ['mohol by si', 'could you (to a male friend)'], ['pomôcť', 'to help'], ['zopakovať', 'to repeat'], ['pomalšie', 'more slowly']] },
        { kind: 'choice', prompt: 'Ask a stranger politely: "Could you help me?"', choices: ['Mohli by ste mi pomôcť?', 'Pomôž mi!', 'Mohol by som pomôcť?'], answer: 0 },
        { kind: 'translate', prompt: 'Mohli by ste to zopakovať?', from: 'sk', answers: ['Could you repeat that?', 'Could you repeat it?', 'Could you say that again?', 'Could you repeat that, please?'] },
        { kind: 'translate', prompt: 'Could you speak more slowly? (formal)', from: 'en', answers: ['Mohli by ste hovoriť pomalšie?', 'Mohli by ste rozprávať pomalšie?', 'Mohli by ste hovoriť pomalšie, prosím?', 'Mohli by ste, prosím, hovoriť pomalšie?'] },
        { kind: 'listen', sk: 'Mohli by ste mi pomôcť?', answers: ['Mohli by ste mi pomôcť?'] },
        { kind: 'choice', prompt: 'You would say "Mohla by si otvoriť okno?" to…', choices: ['a woman or girl you know well', 'a man you know well', 'a stranger'], answer: 0 },
        { kind: 'translate', prompt: 'Could you help me? (informal, to a man)', from: 'en', answers: ['Mohol by si mi pomôcť?', 'Môžeš mi pomôcť?'] },
        { kind: 'choice', prompt: '"Bolo by to skvelé" means…', choices: ['That would be great', 'That was great', 'That will be great'], answer: 0 },
        { kind: 'listen', sk: 'Mohol by si prísť zajtra?', answers: ['Mohol by si prísť zajtra?'] },
        { kind: 'translate', prompt: 'Mohli by ste mi poslať e-mail?', from: 'sk', answers: ['Could you send me an email?', 'Could you send me an e-mail?', 'Could you email me?'] },
      ],
    },
    {
      id: 'u25-l3',
      title: 'Plány na leto',
      exercises: [
        { kind: 'match', pairs: [['potrebovať', 'to need'], ['letenka', 'plane ticket'], ['lietadlo', 'plane'], ['zahraničie', 'abroad'], ['ubytovanie', 'accommodation']] },
        { kind: 'choice', prompt: '"Aké máš plány na leto?" means…', choices: ['What are your plans for the summer?', 'Where were you in the summer?', 'Do you like summer?'], answer: 0 },
        { kind: 'translate', prompt: 'I would like to go abroad. (a man speaking)', from: 'en', answers: ['Chcel by som ísť do zahraničia.', 'Chcel by som cestovať do zahraničia.', 'Rád by som išiel do zahraničia.', 'Rád by som šiel do zahraničia.'] },
        { kind: 'choice', prompt: 'Which sentence means "In summer we will go to Italy"?', choices: ['V lete pôjdeme do Talianska.', 'V lete sme boli v Taliansku.', 'V lete by sme mohli ísť do Talianska.'], answer: 0 },
        { kind: 'listen', sk: 'Kúpim si letenku.', answers: ['Kúpim si letenku.'] },
        { kind: 'translate', prompt: 'Chceli by sme ísť lietadlom.', from: 'sk', answers: ['We would like to go by plane.', "We'd like to go by plane.", 'We would like to fly.', "We'd like to fly.", 'We would like to travel by plane.', "We'd like to travel by plane."] },
        { kind: 'translate', prompt: 'We need accommodation.', from: 'en', answers: ['Potrebujeme ubytovanie.'] },
        { kind: 'choice', prompt: '"Rada by som išla s vami" (a woman speaking) means…', choices: ['I would like to go with you', 'I went with you', 'I am going with you'], answer: 0 },
        { kind: 'listen', sk: 'Kam pôjdeš na dovolenku?', answers: ['Kam pôjdeš na dovolenku?'] },
        { kind: 'translate', prompt: 'Where would you like to go? (formal)', from: 'en', answers: ['Kam by ste chceli ísť?', 'Kam by ste radi išli?', 'Kam by ste radi šli?'] },
      ],
    },
  ],
}
