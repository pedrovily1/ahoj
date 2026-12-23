import type { Unit } from '../types'

export const unit12: Unit = {
  id: 'u12',
  title: 'Nakupovanie',
  description: 'Shop for things, ask prices, choose sizes, and pay',
  lessons: [
    {
      id: 'u12-l1',
      title: 'Obchody',
      exercises: [
        { kind: 'match', pairs: [['obchod', 'shop'], ['potraviny', 'grocery store'], ['pekáreň', 'bakery'], ['lekáreň', 'pharmacy'], ['kníhkupectvo', 'bookshop']] },
        { kind: 'choice', prompt: 'Where do you buy fresh bread?', choices: ['v pekárni', 'v lekárni', 'v kníhkupectve'], answer: 0 },
        { kind: 'choice', prompt: '"Otvorené" on a shop door means…', choices: ['Open', 'Closed', 'Sale'], answer: 0 },
        { kind: 'listen', sk: 'Idem do obchodu', answers: ['Idem do obchodu'] },
        { kind: 'translate', prompt: 'Obchod je zatvorený', from: 'sk', answers: ['The shop is closed', 'The store is closed'] },
        { kind: 'translate', prompt: 'Where is the bakery?', from: 'en', answers: ['Kde je pekáreň?', 'Kde je pekáreň'] },
        { kind: 'listen', sk: 'Kde sú potraviny?', answers: ['Kde sú potraviny?', 'Kde sú potraviny'] },
        { kind: 'choice', prompt: 'How do you say "I\'m going to the shop"?', choices: ['Idem do obchodu', 'Som obchod', 'Mám obchod'], answer: 0 },
        { kind: 'translate', prompt: 'Where is the pharmacy?', from: 'en', answers: ['Kde je lekáreň?', 'Kde je lekáreň'] },
      ],
    },
    {
      id: 'u12-l2',
      title: 'Koľko to stojí?',
      exercises: [
        { kind: 'match', pairs: [['cena', 'price'], ['zľava', 'discount'], ['drahé', 'expensive'], ['lacné', 'cheap'], ['koľko to stojí?', 'how much does it cost?']] },
        { kind: 'choice', prompt: 'Slovak changes "euro" by number: 1 euro, 2–4 eurá, 5+ eur. Which is "3 euros"?', choices: ['tri eurá', 'tri euro', 'tri eur'], answer: 0 },
        { kind: 'choice', prompt: 'Which is "5 euros"? (5 and above use "eur")', choices: ['päť eur', 'päť eurá', 'päť euro'], answer: 0 },
        { kind: 'listen', sk: 'Koľko to stojí?', answers: ['Koľko to stojí?', 'Koľko to stojí'] },
        { kind: 'translate', prompt: 'Stojí to dve eurá', from: 'sk', answers: ['It costs two euros', 'It costs 2 euros', 'That costs two euros', 'That costs 2 euros'] },
        { kind: 'translate', prompt: 'How much does it cost?', from: 'en', answers: ['Koľko to stojí?', 'Koľko to stojí'] },
        { kind: 'choice', prompt: '"To je drahé" means…', choices: ['That is expensive', 'That is cheap', 'That is on sale'], answer: 0 },
        { kind: 'listen', sk: 'Stojí to desať eur', answers: ['Stojí to desať eur'] },
        { kind: 'translate', prompt: 'That is cheap', from: 'en', answers: ['To je lacné', 'Je to lacné'] },
      ],
    },
    {
      id: 'u12-l3',
      title: 'Veľkosť a platenie',
      exercises: [
        { kind: 'match', pairs: [['veľkosť', 'size'], ['pokladňa', 'checkout'], ['taška', 'bag'], ['kartou', 'by card'], ['v hotovosti', 'in cash']] },
        { kind: 'choice', prompt: 'How do you ask "Can I pay by card?"', choices: ['Môžem platiť kartou?', 'Máte tašku?', 'Kde je pokladňa?'], answer: 0 },
        { kind: 'choice', prompt: 'A shirt is too small. How do you say "It\'s too small"?', choices: ['Je to príliš malé', 'Je to príliš veľké', 'Je to lacné'], answer: 0 },
        { kind: 'listen', sk: 'Môžem platiť kartou?', answers: ['Môžem platiť kartou?', 'Môžem platiť kartou'] },
        { kind: 'translate', prompt: 'Platím v hotovosti', from: 'sk', answers: ["I'm paying in cash", 'I am paying in cash', 'I pay in cash', 'I will pay in cash'] },
        { kind: 'translate', prompt: 'Where is the checkout?', from: 'en', answers: ['Kde je pokladňa?', 'Kde je pokladňa'] },
        { kind: 'choice', prompt: 'How do you ask "Do you have a bigger size?" (formal)', choices: ['Máte väčšiu veľkosť?', 'Máte menšiu veľkosť?', 'Máte zľavu?'], answer: 0 },
        { kind: 'listen', sk: 'Potrebujem tašku', answers: ['Potrebujem tašku'] },
        { kind: 'translate', prompt: 'Can I pay by card?', from: 'en', answers: ['Môžem platiť kartou?', 'Môžem platiť kartou', 'Môžem zaplatiť kartou?', 'Môžem zaplatiť kartou'] },
      ],
    },
  ],
}
