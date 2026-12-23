import type { Unit } from '../types'

export const unit7: Unit = {
  id: 'u7',
  title: 'Farby a oblečenie',
  description: 'Colours, clothes and making adjectives agree',
  lessons: [
    {
      id: 'u7-l1',
      title: 'Farby',
      exercises: [
        { kind: 'match', pairs: [['červený', 'red'], ['modrý', 'blue'], ['zelený', 'green'], ['žltý', 'yellow'], ['čierny', 'black']] },
        { kind: 'match', pairs: [['biely', 'white'], ['sivý', 'grey'], ['hnedý', 'brown'], ['ružový', 'pink'], ['oranžový', 'orange']] },
        { kind: 'choice', prompt: '"Farba" means…', choices: ['colour', 'clothes', 'flower'], answer: 0 },
        { kind: 'choice', prompt: 'The Slovak flag is "biela, modrá a…"', choices: ['červená', 'zelená', 'žltá'], answer: 0 },
        { kind: 'translate', prompt: 'black', from: 'en', answers: ['čierny', 'čierna', 'čierne'] },
        { kind: 'listen', sk: 'Modrá a biela', answers: ['Modrá a biela'] },
        { kind: 'translate', prompt: 'Aká je to farba?', from: 'sk', answers: ['What colour is it?', 'What colour is that?', 'What colour is this?', 'What color is it?', 'What color is that?', 'What color is this?'] },
        { kind: 'choice', prompt: '"Moja obľúbená farba je zelená" means…', choices: ['My favourite colour is green', 'My green colour is nice', 'I like green clothes'], answer: 0 },
        { kind: 'translate', prompt: 'My favourite colour is red', from: 'en', answers: ['Moja obľúbená farba je červená'] },
        { kind: 'listen', sk: 'Moja obľúbená farba je žltá', answers: ['Moja obľúbená farba je žltá'] },
      ],
    },
    {
      id: 'u7-l2',
      title: 'Oblečenie',
      exercises: [
        { kind: 'match', pairs: [['tričko', 'T-shirt'], ['košeľa', 'shirt'], ['sveter', 'sweater'], ['nohavice', 'trousers'], ['sukňa', 'skirt']] },
        { kind: 'match', pairs: [['šaty', 'dress'], ['topánky', 'shoes'], ['bunda', 'jacket'], ['kabát', 'coat'], ['čiapka', 'hat']] },
        { kind: 'choice', prompt: '"Nohavice" and "šaty" are always…', choices: ['plural', 'feminine singular', 'masculine singular'], answer: 0 },
        { kind: 'choice', prompt: '"Mám na sebe…" means…', choices: ['I am wearing…', 'I have bought…', 'I would like…'], answer: 0 },
        { kind: 'translate', prompt: "I'm wearing a T-shirt", from: 'en', answers: ['Mám na sebe tričko', 'Mám oblečené tričko'] },
        { kind: 'listen', sk: 'Mám na sebe sveter', answers: ['Mám na sebe sveter'] },
        { kind: 'choice', prompt: '"I am wearing a skirt" (sukňa → sukňu after "mám"):', choices: ['Mám na sebe sukňu', 'Mám na sebe sukňa', 'Mám na sebe sukni'], answer: 0 },
        { kind: 'translate', prompt: 'Kde sú moje topánky?', from: 'sk', answers: ['Where are my shoes?'] },
        { kind: 'translate', prompt: 'Where is my jacket?', from: 'en', answers: ['Kde je moja bunda?'] },
        { kind: 'listen', sk: 'Šaty sú pekné', answers: ['Šaty sú pekné'] },
      ],
    },
    {
      id: 'u7-l3',
      title: 'Červený, červená, červené',
      exercises: [
        { kind: 'choice', prompt: 'Masculine: "___ sveter" (red)', choices: ['červený', 'červená', 'červené'], answer: 0 },
        { kind: 'choice', prompt: 'Feminine: "___ sukňa" (black)', choices: ['čierna', 'čierny', 'čierne'], answer: 0 },
        { kind: 'choice', prompt: 'Neuter: "___ tričko" (white)', choices: ['biele', 'biely', 'biela'], answer: 0 },
        { kind: 'match', pairs: [['modrý kabát', 'blue coat'], ['zelená bunda', 'green jacket'], ['žlté tričko', 'yellow T-shirt'], ['hnedé topánky', 'brown shoes'], ['sivé nohavice', 'grey trousers']] },
        { kind: 'choice', prompt: 'Plural things like "topánky" take…', choices: ['-é: hnedé topánky', '-á: hnedá topánky', '-ý: hnedý topánky'], answer: 0 },
        { kind: 'translate', prompt: 'a black coat', from: 'en', answers: ['čierny kabát'] },
        { kind: 'listen', sk: 'Biela košeľa', answers: ['Biela košeľa'] },
        { kind: 'translate', prompt: 'Modrá čiapka je nová', from: 'sk', answers: ['The blue hat is new', 'The blue cap is new', 'Blue hat is new'] },
        { kind: 'translate', prompt: 'The dress is pink', from: 'en', answers: ['Šaty sú ružové'] },
        { kind: 'listen', sk: 'Mám nové topánky', answers: ['Mám nové topánky'] },
      ],
    },
  ],
}
