import type { Unit } from '../types'

export const unit5: Unit = {
  id: 'u5',
  title: 'Cestovanie',
  description: 'Ask the way and get around by bus and train',
  lessons: [
    {
      id: 'u5-l1',
      title: 'Kde je…?',
      exercises: [
        { kind: 'match', pairs: [['stanica', 'station'], ['letisko', 'airport'], ['hotel', 'hotel'], ['námestie', 'square'], ['múzeum', 'museum']] },
        { kind: 'choice', prompt: '"Kde je…?" means…', choices: ['Where is…?', 'What is…?', 'Who is…?'], answer: 0 },
        { kind: 'translate', prompt: 'Where is the hotel?', from: 'en', answers: ['Kde je hotel?'] },
        { kind: 'listen', sk: 'Kde je stanica?', answers: ['Kde je stanica?'] },
        { kind: 'choice', prompt: 'How do you ask for the toilet?', choices: ['Kde je toaleta?', 'Kde je letisko?', 'Koľko je toaleta?'], answer: 0 },
        { kind: 'translate', prompt: 'Kde je letisko?', from: 'sk', answers: ['Where is the airport?', "Where's the airport?"] },
        { kind: 'translate', prompt: 'Where is the station?', from: 'en', answers: ['Kde je stanica?', 'Kde je železničná stanica?', 'Kde je autobusová stanica?'] },
        { kind: 'listen', sk: 'Prepáčte, kde je múzeum?', answers: ['Prepáčte, kde je múzeum?'] },
        { kind: 'translate', prompt: 'Excuse me, where is the square?', from: 'en', answers: ['Prepáčte, kde je námestie?', 'Prepáč, kde je námestie?', 'Prosím vás, kde je námestie?'] },
      ],
    },
    {
      id: 'u5-l2',
      title: 'Doľava, doprava',
      exercises: [
        { kind: 'match', pairs: [['doľava', 'left'], ['doprava', 'right'], ['rovno', 'straight on'], ['blízko', 'near'], ['ďaleko', 'far']] },
        { kind: 'choice', prompt: '"Choďte rovno" means…', choices: ['Go straight on', 'Turn left', 'Stop here'], answer: 0 },
        { kind: 'choice', prompt: 'How do you say "It is far"?', choices: ['Je to ďaleko', 'Je to blízko', 'Je to rovno'], answer: 0 },
        { kind: 'choice', prompt: '"Odbočte doľava" means…', choices: ['Turn left', 'Turn right', 'Go back'], answer: 0 },
        { kind: 'listen', sk: 'Choďte doprava', answers: ['Choďte doprava'] },
        { kind: 'translate', prompt: 'Turn left', from: 'en', answers: ['Odbočte doľava', 'Odboč doľava', 'Choďte doľava', 'Choď doľava', 'Zabočte doľava', 'Zaboč doľava'] },
        { kind: 'translate', prompt: 'Je to blízko', from: 'sk', answers: ['It is near', "It's near", 'It is close', "It's close", 'It is nearby', "It's nearby"] },
        { kind: 'translate', prompt: 'Go straight on', from: 'en', answers: ['Choďte rovno', 'Choď rovno'] },
        { kind: 'listen', sk: 'Je to ďaleko?', answers: ['Je to ďaleko?'] },
        { kind: 'translate', prompt: 'Is it far?', from: 'en', answers: ['Je to ďaleko?'] },
      ],
    },
    {
      id: 'u5-l3',
      title: 'Autobus a vlak',
      exercises: [
        { kind: 'match', pairs: [['autobus', 'bus'], ['vlak', 'train'], ['električka', 'tram'], ['taxík', 'taxi'], ['zastávka', 'stop']] },
        { kind: 'choice', prompt: '"lístok" means…', choices: ['ticket', 'letter', 'map'], answer: 0 },
        { kind: 'choice', prompt: '"Kedy ide vlak?" means…', choices: ['When does the train leave?', 'Where is the train?', 'Is this the train?'], answer: 0 },
        { kind: 'listen', sk: 'Kde je zastávka?', answers: ['Kde je zastávka?'] },
        { kind: 'translate', prompt: 'Where is the bus stop?', from: 'en', answers: ['Kde je zastávka?', 'Kde je autobusová zastávka?'] },
        { kind: 'translate', prompt: 'One ticket, please', from: 'en', answers: ['Jeden lístok, prosím', 'Poprosím jeden lístok', 'Prosím si jeden lístok', 'Prosím jeden lístok'] },
        { kind: 'listen', sk: 'Jeden lístok do Bratislavy, prosím', answers: ['Jeden lístok do Bratislavy, prosím'] },
        { kind: 'translate', prompt: 'Kedy ide autobus?', from: 'sk', answers: ['When does the bus leave?', 'When does the bus go?', 'When is the bus?', "When's the bus?", 'What time does the bus leave?'] },
        { kind: 'choice', prompt: 'To travel "by train" you say…', choices: ['vlakom', 'vlak', 'vlaku'], answer: 0 },
        { kind: 'translate', prompt: 'I am going by bus', from: 'en', answers: ['Idem autobusom', 'Cestujem autobusom'] },
      ],
    },
  ],
}
