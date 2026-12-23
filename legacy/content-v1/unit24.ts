import type { Unit } from '../types'

export const unit24: Unit = {
  id: 'u24',
  title: 'Názory a pocity',
  description: 'Say what you like, give your opinion and talk about feelings',
  lessons: [
    {
      id: 'u24-l1',
      title: 'Páči sa mi',
      exercises: [
        { kind: 'match', pairs: [['páči sa mi', 'I like it'], ['nepáči sa mi', "I don't like it"], ['krásny', 'beautiful'], ['škaredý', 'ugly'], ['zaujímavý', 'interesting']] },
        { kind: 'choice', prompt: '"Páči sa mi tá farba" means…', choices: ['I like that colour', "I don't like that colour", 'That colour is ugly'], answer: 0 },
        { kind: 'choice', prompt: 'Which one means "I like these shoes"?', choices: ['Páčia sa mi tieto topánky.', 'Páči sa mi tieto topánky.', 'Páčim sa mi tieto topánky.'], answer: 0 },
        { kind: 'translate', prompt: 'I like Bratislava.', from: 'en', answers: ['Páči sa mi Bratislava.', 'Bratislava sa mi páči.'] },
        { kind: 'listen', sk: 'To sa mi nepáči.', answers: ['To sa mi nepáči.'] },
        { kind: 'translate', prompt: 'Páči sa ti to?', from: 'sk', answers: ['Do you like it?', 'Do you like that?', 'Do you like this?'] },
        { kind: 'choice', prompt: '"Je to zaujímavé" means…', choices: ['It is interesting', 'It is beautiful', 'It is ugly'], answer: 0 },
        { kind: 'translate', prompt: "I don't like this city.", from: 'en', answers: ['Toto mesto sa mi nepáči.', 'Nepáči sa mi toto mesto.', 'To mesto sa mi nepáči.', 'Nepáči sa mi to mesto.'] },
        { kind: 'listen', sk: 'Mesto je krásne.', answers: ['Mesto je krásne.'] },
      ],
    },
    {
      id: 'u24-l2',
      title: 'Myslím, že…',
      exercises: [
        { kind: 'match', pairs: [['myslím', 'I think'], ['súhlasím', 'I agree'], ['nesúhlasím', 'I disagree'], ['podľa mňa', 'in my opinion'], ['možno', 'maybe']] },
        { kind: 'choice', prompt: 'How do you ask a friend "What do you think?"', choices: ['Čo si myslíš?', 'Čo si myslíte?', 'Kto si myslí?'], answer: 0 },
        { kind: 'choice', prompt: '"Máš pravdu" means…', choices: ['You are right', 'You have time', 'You are wrong'], answer: 0 },
        { kind: 'translate', prompt: 'Myslím, že máš pravdu.', from: 'sk', answers: ['I think you are right.', "I think you're right.", 'I think that you are right.', "I think that you're right."] },
        { kind: 'translate', prompt: 'I agree.', from: 'en', answers: ['Súhlasím.', 'Súhlasím s tebou.', 'Súhlasím s vami.'] },
        { kind: 'listen', sk: 'Myslím, že áno.', answers: ['Myslím, že áno.', 'Myslím si, že áno.'] },
        { kind: 'choice', prompt: '"Myslím, že nie" means…', choices: ["I don't think so", 'I think so', "I don't know"], answer: 0 },
        { kind: 'translate', prompt: 'In my opinion, it is expensive.', from: 'en', answers: ['Podľa mňa je to drahé.', 'Podľa mňa to je drahé.', 'Myslím, že je to drahé.', 'Myslím si, že je to drahé.'] },
        { kind: 'translate', prompt: "I don't agree.", from: 'en', answers: ['Nesúhlasím.', 'Nesúhlasím s tebou.', 'Nesúhlasím s vami.'] },
        { kind: 'listen', sk: 'Máš pravdu.', answers: ['Máš pravdu.'] },
      ],
    },
    {
      id: 'u24-l3',
      title: 'Ako sa cítiš?',
      exercises: [
        { kind: 'match', pairs: [['šťastný', 'happy'], ['smutný', 'sad'], ['unavený', 'tired'], ['nahnevaný', 'angry'], ['nervózny', 'nervous']] },
        { kind: 'choice', prompt: 'A woman says "I am sad":', choices: ['Som smutná.', 'Som smutný.', 'Som smutné.'], answer: 0 },
        { kind: 'choice', prompt: '"Ako sa cítiš?" means…', choices: ['How do you feel?', 'What do you think?', 'Where are you?'], answer: 0 },
        { kind: 'translate', prompt: 'I am happy. (a man speaking)', from: 'en', answers: ['Som šťastný.', 'Ja som šťastný.', 'Cítim sa šťastný.'] },
        { kind: 'translate', prompt: 'I am tired. (a woman speaking)', from: 'en', answers: ['Som unavená.', 'Ja som unavená.', 'Cítim sa unavená.'] },
        { kind: 'listen', sk: 'Dnes som veľmi šťastná.', answers: ['Dnes som veľmi šťastná.'] },
        { kind: 'translate', prompt: 'Prečo si nahnevaný?', from: 'sk', answers: ['Why are you angry?', 'Why are you mad?', 'Why are you cross?'] },
        { kind: 'choice', prompt: 'Your friend looks sad. What do you ask?', choices: ['Čo sa stalo?', 'Koľko to stojí?', 'Kde je pošta?'], answer: 0 },
        { kind: 'choice', prompt: '"Teším sa na víkend" means…', choices: ['I am looking forward to the weekend', 'I am tired after the weekend', 'I worked at the weekend'], answer: 0 },
        { kind: 'listen', sk: 'Som trochu nervózny.', answers: ['Som trochu nervózny.'] },
      ],
    },
  ],
}
