import type { Unit } from '../types'

export const unit10: Unit = {
  id: 'u10',
  title: 'Počasie a ročné obdobia',
  description: 'Ask about the weather, describe the temperature and name the seasons',
  lessons: [
    {
      id: 'u10-l1',
      title: 'Aké je počasie?',
      exercises: [
        { kind: 'choice', prompt: 'What does "Aké je počasie?" mean?', choices: ["What’s the weather like?", 'What time is it?', 'Where are you?'], answer: 0 },
        { kind: 'match', pairs: [['prší', "it’s raining"], ['sneží', "it’s snowing"], ['fúka vietor', "it’s windy"], ['svieti slnko', 'the sun is shining'], ['je zamračené', "it’s overcast"]] },
        { kind: 'listen', sk: 'Prší', answers: ['Prší'] },
        { kind: 'translate', prompt: 'It is snowing', from: 'en', answers: ['Sneží', 'Padá sneh', 'Sneh padá'] },
        { kind: 'choice', prompt: 'The sky is covered in clouds. What do you say?', choices: ['Je zamračené', 'Svieti slnko', 'Sneží'], answer: 0 },
        { kind: 'translate', prompt: 'Fúka vietor', from: 'sk', answers: ["It's windy", 'It is windy', 'The wind is blowing', "The wind's blowing", 'A wind is blowing', "It's blowing", 'It is blowing'] },
        { kind: 'listen', sk: 'Svieti slnko', answers: ['Svieti slnko'] },
        { kind: 'translate', prompt: 'It is raining', from: 'en', answers: ['Prší', 'Padá dážď', 'Dážď padá'] },
        { kind: 'translate', prompt: 'What is the weather like?', from: 'en', answers: ['Aké je počasie?', 'Aké je vonku počasie?', 'Aké je počasie vonku?', 'Ako je vonku?'] },
      ],
    },
    {
      id: 'u10-l2',
      title: 'Je zima alebo teplo?',
      exercises: [
        { kind: 'match', pairs: [['je zima', "it’s cold"], ['je chladno', "it’s chilly"], ['je teplo', "it’s warm"], ['je horúco', "it’s hot"], ['vonku', 'outside']] },
        { kind: 'choice', prompt: 'Which describes cold weather outside?', choices: ['Vonku je zima', 'Vonku je teplo', 'Vonku je horúco'], answer: 0 },
        { kind: 'translate', prompt: 'It is warm outside', from: 'en', answers: ['Vonku je teplo', 'Je vonku teplo', 'Je teplo vonku'] },
        { kind: 'listen', sk: 'Vonku je chladno', answers: ['Vonku je chladno'] },
        { kind: 'translate', prompt: 'Je horúco', from: 'sk', answers: ["It's hot", 'It is hot', "It's hot out", 'It is hot out', "It's hot outside", 'It is hot outside'] },
        { kind: 'choice', prompt: 'Add "mi" to say how you feel. Which means "I feel cold"?', choices: ['Je mi zima', 'Je zima', 'Je mi teplo'], answer: 0 },
        { kind: 'listen', sk: 'Je mi teplo', answers: ['Je mi teplo'] },
        { kind: 'translate', prompt: 'It is cold outside', from: 'en', answers: ['Vonku je zima', 'Je vonku zima', 'Je zima vonku', 'Vonku je chladno', 'Je vonku chladno', 'Je chladno vonku'] },
        { kind: 'translate', prompt: 'I feel cold', from: 'en', answers: ['Je mi zima', 'Je mi chladno', 'Mne je zima', 'Mne je chladno', 'Zima mi je', 'Chladno mi je', 'Pociťujem chlad', 'Cítim chlad'] },
      ],
    },
    {
      id: 'u10-l3',
      title: 'Ročné obdobia',
      exercises: [
        { kind: 'match', pairs: [['jar', 'spring'], ['leto', 'summer'], ['jeseň', 'autumn'], ['zima', 'winter']] },
        { kind: 'choice', prompt: 'Which season comes after "leto"?', choices: ['jeseň', 'jar', 'zima'], answer: 0 },
        { kind: 'match', pairs: [['na jar', 'in spring'], ['v lete', 'in summer'], ['na jeseň', 'in autumn'], ['v zime', 'in winter']] },
        { kind: 'translate', prompt: 'V zime sneží', from: 'sk', answers: ['It snows in winter', 'It snows in the winter', 'In winter it snows', 'In the winter it snows', 'It snows during winter', 'It snows during the winter'] },
        { kind: 'listen', sk: 'Na jar je teplo', answers: ['Na jar je teplo'] },
        { kind: 'translate', prompt: 'It is hot in summer', from: 'en', answers: ['V lete je horúco', 'Je horúco v lete', 'V lete býva horúco', 'V lete je horúčava', 'Cez leto je horúco', 'Počas leta je horúco'] },
        { kind: 'choice', prompt: 'Which means "in autumn" (also called "fall")?', choices: ['na jeseň', 'na jar', 'v zime'], answer: 0 },
        { kind: 'listen', sk: 'Na jeseň fúka vietor', answers: ['Na jeseň fúka vietor'] },
        { kind: 'translate', prompt: 'It rains in autumn', from: 'en', answers: ['Na jeseň prší', 'Prší na jeseň', 'Na jeseň pršieva', 'Pršieva na jeseň', 'Počas jesene prší', 'V jeseni prší', 'Prší v jeseni'] },
      ],
    },
  ],
}
