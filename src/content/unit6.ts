import type { Unit } from '../types'

export const unit6: Unit = {
  id: 'u6',
  title: 'Čas a dni',
  description: 'Days, months, dates and telling the time',
  lessons: [
    {
      id: 'u6-l1',
      title: 'Dni v týždni',
      exercises: [
        { kind: 'match', pairs: [['pondelok', 'Monday'], ['utorok', 'Tuesday'], ['streda', 'Wednesday'], ['štvrtok', 'Thursday'], ['piatok', 'Friday']] },
        { kind: 'match', pairs: [['sobota', 'Saturday'], ['nedeľa', 'Sunday'], ['dnes', 'today'], ['zajtra', 'tomorrow'], ['včera', 'yesterday']] },
        { kind: 'choice', prompt: 'Which day comes after "streda"?', choices: ['štvrtok', 'utorok', 'piatok'], answer: 0 },
        { kind: 'choice', prompt: '"Aký je dnes deň?" means…', choices: ['What day is it today?', 'What time is it?', 'How are you today?'], answer: 0 },
        { kind: 'listen', sk: 'Dnes je piatok', answers: ['Dnes je piatok'] },
        { kind: 'translate', prompt: 'Today is Monday', from: 'en', answers: ['Dnes je pondelok'] },
        { kind: 'translate', prompt: 'Zajtra je sobota', from: 'sk', answers: ['Tomorrow is Saturday', "Tomorrow's Saturday", "It's Saturday tomorrow", 'It is Saturday tomorrow'] },
        { kind: 'choice', prompt: '"On Wednesday" (v + streda → stredu):', choices: ['v stredu', 'v streda', 'na stredu'], answer: 0 },
        { kind: 'translate', prompt: 'on Sunday', from: 'en', answers: ['v nedeľu'] },
        { kind: 'listen', sk: 'V sobotu a v nedeľu', answers: ['V sobotu a v nedeľu'] },
      ],
    },
    {
      id: 'u6-l2',
      title: 'Mesiace',
      exercises: [
        { kind: 'match', pairs: [['január', 'January'], ['február', 'February'], ['marec', 'March'], ['apríl', 'April'], ['máj', 'May']] },
        { kind: 'match', pairs: [['jún', 'June'], ['júl', 'July'], ['august', 'August'], ['september', 'September'], ['október', 'October']] },
        { kind: 'match', pairs: [['november', 'November'], ['december', 'December'], ['týždeň', 'week'], ['mesiac', 'month'], ['rok', 'year']] },
        { kind: 'choice', prompt: 'In Slovak, days and months are written…', choices: ['with a small letter', 'with a capital letter', 'only as numbers'], answer: 0 },
        { kind: 'choice', prompt: '"In December":', choices: ['v decembri', 'v december', 'na decembri'], answer: 0 },
        { kind: 'translate', prompt: 'in May', from: 'en', answers: ['v máji'] },
        { kind: 'choice', prompt: '"Prvého januára" means…', choices: ['On the first of January', 'In January', 'January is first'], answer: 0 },
        { kind: 'translate', prompt: 'Kedy máš narodeniny?', from: 'sk', answers: ['When is your birthday?', "When's your birthday?"] },
        { kind: 'listen', sk: 'Mám narodeniny v júli', answers: ['Mám narodeniny v júli'] },
        { kind: 'translate', prompt: 'My birthday is in March', from: 'en', answers: ['Mám narodeniny v marci', 'Narodeniny mám v marci', 'Moje narodeniny sú v marci'] },
      ],
    },
    {
      id: 'u6-l3',
      title: 'Koľko je hodín?',
      exercises: [
        { kind: 'match', pairs: [['hodina', 'hour'], ['minúta', 'minute'], ['ráno', 'morning'], ['poludnie', 'noon'], ['polnoc', 'midnight']] },
        { kind: 'choice', prompt: '"Koľko je hodín?" means…', choices: ['What time is it?', 'How much is it?', 'How old are you?'], answer: 0 },
        { kind: 'choice', prompt: '2:00 (2–4 use "sú … hodiny"):', choices: ['Sú dve hodiny', 'Je dve hodiny', 'Sú dve hodín'], answer: 0 },
        { kind: 'choice', prompt: '5:00 (5 and up use "je … hodín"):', choices: ['Je päť hodín', 'Sú päť hodiny', 'Je päť hodina'], answer: 0 },
        { kind: 'translate', prompt: "It's one o'clock", from: 'en', answers: ['Je jedna hodina', 'Je jedna'] },
        { kind: 'listen', sk: 'Je osem hodín', answers: ['Je osem hodín'] },
        { kind: 'translate', prompt: 'Sú tri hodiny', from: 'sk', answers: ["It's three o'clock", "It is three o'clock", "It's three", 'It is three'] },
        { kind: 'choice', prompt: '"O siedmej" means…', choices: ['At seven', 'About seven', 'Until seven'], answer: 0 },
        { kind: 'translate', prompt: 'What time is it?', from: 'en', answers: ['Koľko je hodín?'] },
        { kind: 'listen', sk: 'Vstávam o šiestej ráno', answers: ['Vstávam o šiestej ráno'] },
      ],
    },
  ],
}
