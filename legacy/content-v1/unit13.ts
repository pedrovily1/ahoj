import type { Unit } from '../types'

export const unit13: Unit = {
  id: 'u13',
  title: 'Telo a zdravie',
  description: 'Body parts, saying what hurts, the doctor and the pharmacy',
  lessons: [
    {
      id: 'u13-l1',
      title: 'Telo',
      exercises: [
        { kind: 'match', pairs: [['hlava', 'head'], ['ruka', 'hand'], ['noha', 'leg'], ['oko', 'eye'], ['ucho', 'ear']] },
        { kind: 'choice', prompt: 'Which word means "ear"?', choices: ['ucho', 'oko', 'nos'], answer: 0 },
        { kind: 'match', pairs: [['zub', 'tooth'], ['nos', 'nose'], ['brucho', 'stomach'], ['chrbát', 'back']] },
        { kind: 'listen', sk: 'Ruka a noha', answers: ['Ruka a noha'] },
        { kind: 'choice', prompt: 'Irregular plural: one "oko" (eye), two…', choices: ['oči', 'oká', 'okov'], answer: 0 },
        { kind: 'translate', prompt: 'nose', from: 'en', answers: ['nos'] },
        { kind: 'translate', prompt: 'Mám dve ruky', from: 'sk', answers: ['I have two hands', 'I have two arms', "I've got two hands", "I've got two arms"] },
        { kind: 'choice', prompt: '"Zub" means…', choices: ['tooth', 'nose', 'back'], answer: 0 },
        { kind: 'listen', sk: 'Mám dve oči', answers: ['Mám dve oči'] },
        { kind: 'translate', prompt: 'head', from: 'en', answers: ['hlava'] },
      ],
    },
    {
      id: 'u13-l2',
      title: 'Bolí ma…',
      exercises: [
        { kind: 'choice', prompt: '"Bolí ma hlava" means…', choices: ['I have a headache', 'My head is big', 'I hit my head'], answer: 0 },
        { kind: 'match', pairs: [['bolí ma', 'it hurts'], ['chorý', 'ill (man)'], ['chorá', 'ill (woman)'], ['horúčka', 'fever'], ['kašeľ', 'cough']] },
        { kind: 'choice', prompt: 'One thing hurts → "bolí", more things → "bolia". "My teeth hurt" is…', choices: ['Bolia ma zuby', 'Bolí ma zuby', 'Bolím zuby'], answer: 0 },
        { kind: 'translate', prompt: 'My head hurts', from: 'en', answers: ['Bolí ma hlava', 'Hlava ma bolí'] },
        { kind: 'listen', sk: 'Bolí ma brucho', answers: ['Bolí ma brucho'] },
        { kind: 'translate', prompt: 'I am ill (woman speaking)', from: 'en', answers: ['Som chorá', 'Ja som chorá'] },
        { kind: 'translate', prompt: 'Mám horúčku', from: 'sk', answers: ['I have a fever', 'I have a temperature', "I've got a fever", "I've got a temperature"] },
        { kind: 'choice', prompt: '"Je mi zle" means…', choices: ['I feel sick', 'I am late', 'I am cold'], answer: 0 },
        { kind: 'listen', sk: 'Som chorý', answers: ['Som chorý'] },
        { kind: 'translate', prompt: 'My back hurts', from: 'en', answers: ['Bolí ma chrbát', 'Chrbát ma bolí'] },
      ],
    },
    {
      id: 'u13-l3',
      title: 'U lekára',
      exercises: [
        { kind: 'match', pairs: [['lekár', 'doctor'], ['lekáreň', 'pharmacy'], ['liek', 'medicine'], ['tabletka', 'pill'], ['recept', 'prescription']] },
        { kind: 'choice', prompt: 'Where do you buy medicine?', choices: ['V lekárni', 'V banke', 'Na pošte'], answer: 0 },
        { kind: 'translate', prompt: 'I need a doctor', from: 'en', answers: ['Potrebujem lekára', 'Potrebujem doktora'] },
        { kind: 'listen', sk: 'Potrebujem lekára', answers: ['Potrebujem lekára'] },
        { kind: 'choice', prompt: 'The doctor asks "Čo vás bolí?" This means…', choices: ['What hurts?', 'Who are you?', 'What do you need?'], answer: 0 },
        { kind: 'translate', prompt: 'Máte niečo proti bolesti hlavy?', from: 'sk', answers: ['Do you have something for a headache?', 'Do you have anything for a headache?', 'Have you got anything for a headache?', 'Have you got something for a headache?'] },
        { kind: 'choice', prompt: '"Užívajte trikrát denne" means…', choices: ['Take it three times a day', 'Take three pills now', 'Come back in three days'], answer: 0 },
        { kind: 'translate', prompt: 'Do you have something for a cough? (formal)', from: 'en', answers: ['Máte niečo proti kašľu?', 'Máte niečo na kašeľ?', 'Nemáte niečo proti kašľu?', 'Nemáte niečo na kašeľ?'] },
        { kind: 'listen', sk: 'Tu je recept', answers: ['Tu je recept'] },
        { kind: 'choice', prompt: 'How do you say "Get well soon!" to a friend?', choices: ['Skoro sa uzdrav!', 'Dobrú chuť!', 'Veľa šťastia!'], answer: 0 },
      ],
    },
  ],
}
