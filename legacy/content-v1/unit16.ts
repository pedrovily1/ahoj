import type { Unit } from '../types'

export const unit16: Unit = {
  id: 'u16',
  title: 'V reštaurácii',
  description: 'Get a table, order a meal, pay the bill and tip',
  lessons: [
    {
      id: 'u16-l1',
      title: 'Stôl a jedálny lístok',
      exercises: [
        { kind: 'match', pairs: [['polievka', 'soup'], ['predjedlo', 'starter'], ['hlavné jedlo', 'main course'], ['dezert', 'dessert'], ['nápoj', 'drink']] },
        { kind: 'choice', prompt: 'You walk into a restaurant. Ask for a table for two:', choices: ['Stôl pre dvoch, prosím.', 'Dva stoly, prosím.', 'Stôl pre dva, prosím.'], answer: 0 },
        { kind: 'translate', prompt: 'A table for two, please', from: 'en', answers: ['Stôl pre dvoch, prosím', 'Stôl pre dve osoby, prosím', 'Poprosím stôl pre dvoch', 'Poprosím stôl pre dve osoby', 'Prosím si stôl pre dvoch', 'Prosím stôl pre dvoch'] },
        { kind: 'choice', prompt: '"Denné menu" is…', choices: ['a cheap set lunch of the day', 'the drinks list', 'the bill'], answer: 0 },
        { kind: 'listen', sk: 'Aká je dnešná polievka?', answers: ['Aká je dnešná polievka?'] },
        { kind: 'translate', prompt: 'Aké máte dezerty?', from: 'sk', answers: ['What desserts do you have?', 'Which desserts do you have?', 'What kind of desserts do you have?', 'What desserts have you got?'] },
        { kind: 'choice', prompt: 'The waiter says "Nech sa páči, jedálny lístok." He is…', choices: ['handing you the menu', 'bringing the bill', 'clearing the table'], answer: 0 },
        { kind: 'translate', prompt: 'Soup and a main course, please', from: 'en', answers: ['Polievku a hlavné jedlo, prosím', 'Poprosím polievku a hlavné jedlo', 'Prosím si polievku a hlavné jedlo', 'Prosím polievku a hlavné jedlo', 'Dám si polievku a hlavné jedlo'] },
        { kind: 'listen', sk: 'Máte voľný stôl?', answers: ['Máte voľný stôl?'] },
        { kind: 'translate', prompt: 'What is the soup of the day?', from: 'en', answers: ['Aká je dnešná polievka?', 'Aká je polievka dňa?', 'Aká je dnes polievka?', 'Akú máte dnes polievku?'] },
      ],
    },
    {
      id: 'u16-l2',
      title: 'Prosím si…',
      exercises: [
        { kind: 'match', pairs: [['prosím si', "I'd like"], ['dám si', "I'll have"], ['minerálka', 'mineral water'], ['pohár', 'glass'], ['fľaša', 'bottle']] },
        { kind: 'choice', prompt: 'Order "a glass of white wine":', choices: ['pohár bieleho vína', 'pohár biele víno', 'pohára bieleho vína'], answer: 0 },
        { kind: 'translate', prompt: "I'd like a mineral water", from: 'en', answers: ['Prosím si minerálku', 'Poprosím minerálku', 'Poprosím si minerálku', 'Prosím minerálku', 'Dám si minerálku', 'Minerálku, prosím', 'Dám si minerálku, prosím'] },
        { kind: 'listen', sk: 'Dám si pivo a polievku.', answers: ['Dám si pivo a polievku.'] },
        { kind: 'translate', prompt: 'Poprosím fľašu vína.', from: 'sk', answers: ['A bottle of wine, please', "I'd like a bottle of wine", "I'd like a bottle of wine, please", 'I would like a bottle of wine', 'I would like a bottle of wine, please', "I'll have a bottle of wine", 'Can I have a bottle of wine?', 'Could I have a bottle of wine?', 'Can I have a bottle of wine, please?', 'Could I have a bottle of wine, please?'] },
        { kind: 'choice', prompt: '"Bez mäsa" means…', choices: ['without meat', 'with meat', 'more meat'], answer: 0 },
        { kind: 'translate', prompt: "I'm a vegetarian (a woman speaking)", from: 'en', answers: ['Som vegetariánka'] },
        { kind: 'choice', prompt: '"Čo nám odporúčate?" means…', choices: ['What do you recommend?', 'What do we owe you?', 'What are you eating?'], answer: 0 },
        { kind: 'listen', sk: 'Čo nám odporúčate?', answers: ['Čo nám odporúčate?'] },
        { kind: 'translate', prompt: 'Without meat, please', from: 'en', answers: ['Bez mäsa, prosím', 'Poprosím bez mäsa', 'Prosím bez mäsa', 'Prosím si bez mäsa'] },
      ],
    },
    {
      id: 'u16-l3',
      title: 'Zaplatím, prosím',
      exercises: [
        { kind: 'match', pairs: [['účet', 'bill'], ['sprepitné', 'tip'], ['kartou', 'by card'], ['v hotovosti', 'in cash'], ['zvlášť', 'separately']] },
        { kind: 'choice', prompt: 'You want to pay. What do you tell the waiter?', choices: ['Zaplatím, prosím.', 'Dobrú chuť!', 'Na zdravie!'], answer: 0 },
        { kind: 'choice', prompt: 'The waiter asks "Spolu alebo zvlášť?". He wants to know…', choices: ['if you pay together or separately', 'if you want a table for two', 'if you liked the food'], answer: 0 },
        { kind: 'translate', prompt: 'The bill, please', from: 'en', answers: ['Účet, prosím', 'Poprosím účet', 'Prosím si účet', 'Prosím účet', 'Zaplatím, prosím', 'Platím, prosím', 'Zaplatíme, prosím', 'Platíme, prosím'] },
        { kind: 'listen', sk: 'Môžem platiť kartou?', answers: ['Môžem platiť kartou?'] },
        { kind: 'translate', prompt: 'Platíme zvlášť.', from: 'sk', answers: ["We're paying separately", 'We are paying separately', 'We pay separately', "We'll pay separately", 'We will pay separately'] },
        { kind: 'translate', prompt: 'Can I pay in cash?', from: 'en', answers: ['Môžem platiť v hotovosti?', 'Môžem zaplatiť v hotovosti?', 'Môžem platiť hotovosťou?', 'Môžem zaplatiť hotovosťou?', 'Dá sa platiť v hotovosti?'] },
        { kind: 'translate', prompt: 'Bolo to výborné.', from: 'sk', answers: ['It was excellent', 'It was delicious', 'It was great', 'It was very good', 'That was excellent', 'That was delicious'] },
        { kind: 'choice', prompt: '"Drobné" are…', choices: ['coins / small change', 'a tip', 'the bill'], answer: 0 },
        { kind: 'translate', prompt: 'Keep the change (formal)', from: 'en', answers: ['Drobné si nechajte', 'Nechajte si drobné', 'To je v poriadku, drobné si nechajte'] },
      ],
    },
  ],
}
