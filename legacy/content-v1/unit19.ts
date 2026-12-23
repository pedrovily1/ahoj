import type { Unit } from '../types'

export const unit19: Unit = {
  id: 'u19',
  title: 'Môj deň',
  description: 'Talk about your daily routine from waking up to bedtime',
  lessons: [
    {
      id: 'u19-l1',
      title: 'Vstávam o siedmej',
      exercises: [
        { kind: 'match', pairs: [['budím sa', 'I wake up'], ['vstávam', 'I get up'], ['raňajkujem', 'I have breakfast'], ['každé ráno', 'every morning'], ['o siedmej', 'at seven']] },
        { kind: 'choice', prompt: 'Which phrase describes getting out of bed?', choices: ['Vstávam', 'Raňajkujem', 'Budím sa'], answer: 0 },
        { kind: 'listen', sk: 'Budím sa o šiestej', answers: ['Budím sa o šiestej', 'Budím sa o 6'] },
        { kind: 'translate', prompt: 'I get up at seven.', from: 'en', answers: ['Vstávam o siedmej', 'O siedmej vstávam', 'Ja vstávam o siedmej', 'Vstávam o siedmej hodine', 'O siedmej hodine vstávam', 'Vstávam o 7', 'O 7 vstávam'] },
        { kind: 'choice', prompt: 'How do you ask a friend what time they get up?', choices: ['O koľkej vstávaš?', 'O koľkej raňajkuješ?', 'O koľkej sa budíš?'], answer: 0 },
        { kind: 'translate', prompt: 'O koľkej vstávaš?', from: 'sk', answers: ['What time do you get up?', 'When do you get up?', 'At what time do you get up?', 'What time do you get out of bed?', 'When do you get out of bed?'] },
        { kind: 'choice', prompt: 'Complete “Každé ráno ___ o siedmej.” (I wake up.)', choices: ['sa budím', 'vstávam', 'raňajkujem'], answer: 0 },
        { kind: 'listen', sk: 'Každé ráno sa budím o siedmej', answers: ['Každé ráno sa budím o siedmej', 'Každé ráno sa budím o 7'] },
        { kind: 'translate', prompt: 'I have breakfast every morning.', from: 'en', answers: ['Každé ráno raňajkujem', 'Raňajkujem každé ráno', 'Ja raňajkujem každé ráno', 'Každé ráno mám raňajky', 'Mám raňajky každé ráno'] },
      ],
    },
    {
      id: 'u19-l2',
      title: 'Umývam sa a obliekam sa',
      exercises: [
        { kind: 'match', pairs: [['umývam sa', 'I wash myself'], ['sprchujem sa', 'I take a shower'], ['obliekam sa', 'I get dressed'], ['čistím si zuby', 'I brush my teeth'], ['potom', 'then']] },
        { kind: 'choice', prompt: 'Which sentence means “I wash myself”?', choices: ['Umývam sa.', 'Čistím si zuby.', 'Obliekam sa.'], answer: 0 },
        { kind: 'listen', sk: 'Ráno sa umývam', answers: ['Ráno sa umývam'] },
        { kind: 'translate', prompt: 'I am getting dressed.', from: 'en', answers: ['Obliekam sa', 'Ja sa obliekam', 'Práve sa obliekam', 'Teraz sa obliekam'] },
        { kind: 'choice', prompt: 'How do you say “Then I take a shower”?', choices: ['Potom sa sprchujem.', 'Potom sa obliekam.', 'Potom si čistím zuby.'], answer: 0 },
        { kind: 'translate', prompt: 'Potom sa obliekam.', from: 'sk', answers: ['Then I get dressed', 'Next I get dressed', 'After that I get dressed', 'Then I put on my clothes', 'Then I put my clothes on', 'Then I dress', 'Then I dress myself'] },
        { kind: 'choice', prompt: 'Complete “Ráno ___ čistím zuby.”', choices: ['si', 'sa', 'som'], answer: 0 },
        { kind: 'listen', sk: 'Potom si čistím zuby', answers: ['Potom si čistím zuby'] },
        { kind: 'translate', prompt: 'I shower in the morning.', from: 'en', answers: ['Ráno sa sprchujem', 'Sprchujem sa ráno', 'Ja sa sprchujem ráno', 'Ráno si dávam sprchu', 'Dávam si sprchu ráno', 'Ráno sa osprchujem', 'Ráno sa chodím sprchovať'] },
      ],
    },
    {
      id: 'u19-l3',
      title: 'Večer doma',
      exercises: [
        { kind: 'match', pairs: [['vraciam sa domov', 'I come home'], ['večeriam', 'I have dinner'], ['oddychujem', 'I relax'], ['zvyčajne chodím spať', 'I usually go to bed'], ['o desiatej', 'at ten']] },
        { kind: 'choice', prompt: 'Which sentence describes coming home at seven?', choices: ['O siedmej sa vraciam domov.', 'O siedmej večeriam.', 'O siedmej vstávam.'], answer: 0 },
        { kind: 'listen', sk: 'Večer sa vraciam domov', answers: ['Večer sa vraciam domov'] },
        { kind: 'translate', prompt: 'Večeriam o siedmej.', from: 'sk', answers: ['I have dinner at seven', 'I eat dinner at seven', 'I have supper at seven', 'I eat supper at seven', 'I dine at seven', 'I have dinner at 7', 'I eat dinner at 7', "I have dinner at seven o'clock", "I eat dinner at seven o'clock"] },
        { kind: 'choice', prompt: 'What does “Po večeri oddychujem” mean?', choices: ['I relax after dinner', 'I relax before dinner', 'I cook dinner'], answer: 0 },
        { kind: 'translate', prompt: 'I relax after dinner.', from: 'en', answers: ['Po večeri oddychujem', 'Oddychujem po večeri', 'Po večeri relaxujem', 'Relaxujem po večeri', 'Po večeri odpočívam', 'Odpočívam po večeri', 'Po večeri si oddýchnem'] },
        { kind: 'choice', prompt: 'How do you ask a friend what time they usually go to bed?', choices: ['O koľkej zvyčajne chodíš spať?', 'O koľkej zvyčajne vstávaš?', 'O koľkej zvyčajne večeriaš?'], answer: 0 },
        { kind: 'listen', sk: 'O desiatej chodím spať', answers: ['O desiatej chodím spať', 'O 10 chodím spať'] },
        { kind: 'translate', prompt: 'I usually go to bed at ten.', from: 'en', answers: ['Zvyčajne chodím spať o desiatej', 'Zvyčajne chodievam spať o desiatej', 'Obyčajne chodím spať o desiatej', 'Väčšinou chodím spať o desiatej', 'Chodím spať zvyčajne o desiatej', 'Spať chodím zvyčajne o desiatej', 'Zvyčajne idem spať o desiatej', 'Chodím spať o desiatej', 'O desiatej chodím spať', 'Spať chodím o desiatej', 'Chodím spať o 10', 'Zvyčajne chodím spať o 10'] },
      ],
    },
  ],
}
