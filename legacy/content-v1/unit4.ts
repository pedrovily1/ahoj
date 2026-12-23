import type { Unit } from '../types'

export const unit4: Unit = {
  id: 'u4',
  title: 'Jedlo a pitie',
  description: 'Food, drinks and ordering in a café',
  lessons: [
    {
      id: 'u4-l1',
      title: 'Jedlo',
      exercises: [
        { kind: 'match', pairs: [['chlieb', 'bread'], ['syr', 'cheese'], ['jablko', 'apple'], ['polievka', 'soup'], ['mäso', 'meat']] },
        { kind: 'match', pairs: [['voda', 'water'], ['káva', 'coffee'], ['čaj', 'tea'], ['mlieko', 'milk'], ['pivo', 'beer']] },
        { kind: 'choice', prompt: '"zelenina" means…', choices: ['vegetables', 'fruit', 'meat'], answer: 0 },
        { kind: 'choice', prompt: 'How do you say "fruit"?', choices: ['ovocie', 'zelenina', 'chlieb'], answer: 0 },
        { kind: 'listen', sk: 'chlieb a syr', answers: ['chlieb a syr'] },
        { kind: 'translate', prompt: 'water', from: 'en', answers: ['voda'] },
        { kind: 'translate', prompt: 'káva', from: 'sk', answers: ['coffee', 'a coffee'] },
        { kind: 'choice', prompt: '"čaj s mliekom" means…', choices: ['tea with milk', 'milk without tea', 'coffee with milk'], answer: 0 },
        { kind: 'listen', sk: 'polievka', answers: ['polievka'] },
        { kind: 'translate', prompt: 'bread and cheese', from: 'en', answers: ['chlieb a syr'] },
      ],
    },
    {
      id: 'u4-l2',
      title: 'Mám hlad',
      exercises: [
        { kind: 'match', pairs: [['mám hlad', "I'm hungry"], ['mám smäd', "I'm thirsty"], ['chcem', 'I want'], ['dobrú chuť', 'enjoy your meal']] },
        { kind: 'choice', prompt: 'Before eating, Slovaks say…', choices: ['Dobrú chuť!', 'Dobrú noc!', 'Na zdravie!'], answer: 0 },
        { kind: 'choice', prompt: 'When you raise a glass, you say…', choices: ['Na zdravie!', 'Dobrú chuť!', 'Prepáčte!'], answer: 0 },
        { kind: 'translate', prompt: 'I am hungry', from: 'en', answers: ['Mám hlad', 'Som hladný', 'Som hladná'] },
        { kind: 'translate', prompt: 'I am thirsty', from: 'en', answers: ['Mám smäd', 'Som smädný', 'Som smädná'] },
        { kind: 'choice', prompt: 'After "chcem", "káva" becomes "kávu". Which is right?', choices: ['Chcem kávu', 'Chcem káva', 'Chcem kávy'], answer: 0 },
        { kind: 'listen', sk: 'Chcem vodu', answers: ['Chcem vodu'] },
        { kind: 'translate', prompt: 'I want tea', from: 'en', answers: ['Chcem čaj'] },
        { kind: 'choice', prompt: '"Chutí mi" means…', choices: ['I like it (the taste)', 'I am full', 'I am cold'], answer: 0 },
        { kind: 'translate', prompt: 'Chutí mi to', from: 'sk', answers: ['I like it', 'It tastes good', "It's tasty", 'It is tasty', "It's good", 'It is good'] },
      ],
    },
    {
      id: 'u4-l3',
      title: 'V kaviarni',
      exercises: [
        { kind: 'match', pairs: [['kaviareň', 'café'], ['účet', 'bill'], ['čašník', 'waiter'], ['koláč', 'cake'], ['jedálny lístok', 'menu']] },
        { kind: 'choice', prompt: 'The waiter asks "Čo si dáte?". It means…', choices: ['What will you have?', 'Where are you from?', 'How much is it?'], answer: 0 },
        { kind: 'choice', prompt: 'How do you order "I\'ll have a coffee"?', choices: ['Dám si kávu', 'Mám kávu', 'Som káva'], answer: 0 },
        { kind: 'listen', sk: 'Dám si čaj, prosím', answers: ['Dám si čaj, prosím'] },
        { kind: 'translate', prompt: "I'll have a coffee, please", from: 'en', answers: ['Dám si kávu, prosím', 'Dám si kávu', 'Kávu, prosím', 'Prosím si kávu', 'Prosím kávu', 'Poprosím kávu', 'Poprosím si kávu', 'Prosil by som kávu', 'Prosila by som kávu'] },
        { kind: 'translate', prompt: 'Koľko to stojí?', from: 'sk', answers: ['How much is it?', 'How much does it cost?', 'How much is that?', 'How much does that cost?'] },
        { kind: 'translate', prompt: 'The bill, please', from: 'en', answers: ['Účet, prosím', 'Poprosím účet', 'Zaplatím, prosím', 'Platím, prosím'] },
        { kind: 'choice', prompt: 'With feminine nouns, "two" is "dve". Pick "two coffees":', choices: ['dve kávy', 'dva kávy', 'dve kávu'], answer: 0 },
        { kind: 'listen', sk: 'Jeden koláč a dve kávy', answers: ['Jeden koláč a dve kávy'] },
        { kind: 'translate', prompt: 'one tea and one cake', from: 'en', answers: ['jeden čaj a jeden koláč'] },
      ],
    },
  ],
}
