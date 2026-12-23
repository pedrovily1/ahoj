import type { Unit } from '../types'

export const unit20: Unit = {
  id: 'u20',
  title: 'Ľudia okolo mňa',
  description: 'Describe what people look like and what they are like',
  lessons: [
    {
      id: 'u20-l1',
      title: 'Aký je Peter?',
      exercises: [
        { kind: 'match', pairs: [['vysoký', 'tall'], ['nízky', 'short in stature'], ['mladý', 'young'], ['starý', 'old'], ['milý', 'nice']] },
        { kind: 'choice', prompt: 'How do you ask “What is Peter like?”', choices: ['Aký je Peter?', 'Kde je Peter?', 'Ako sa má Peter?'], answer: 0 },
        { kind: 'translate', prompt: 'Aký je Peter?', from: 'sk', answers: ['What is Peter like?', "What's Peter like?", 'What kind of person is Peter?', 'What sort of person is Peter?', 'What kind of man is Peter?', 'How would you describe Peter?'] },
        { kind: 'listen', sk: 'Peter je vysoký', answers: ['Peter je vysoký'] },
        { kind: 'choice', prompt: 'Which word is the opposite of “vysoký” when describing a man?', choices: ['nízky', 'starý', 'milý'], answer: 0 },
        { kind: 'translate', prompt: 'He is young.', from: 'en', answers: ['Je mladý', 'On je mladý', 'Mladý je'] },
        { kind: 'choice', prompt: 'Which sentence describes someone’s personality?', choices: ['Peter je milý.', 'Peter je vysoký.', 'Peter je mladý.'], answer: 0 },
        { kind: 'listen', sk: 'Peter je mladý a milý', answers: ['Peter je mladý a milý'] },
        { kind: 'translate', prompt: 'Peter is tall and young.', from: 'en', answers: ['Peter je vysoký a mladý', 'Peter je mladý a vysoký', 'Peter je vysoký aj mladý', 'Peter je mladý aj vysoký'] },
      ],
    },
    {
      id: 'u20-l2',
      title: 'Aká je Eva?',
      exercises: [
        { kind: 'match', pairs: [['vysoká', 'tall'], ['nízka', 'short in stature'], ['mladá', 'young'], ['milá', 'nice'], ['stará', 'old']] },
        { kind: 'choice', prompt: 'How do you ask “What is Eva like?”', choices: ['Aká je Eva?', 'Ako sa má Eva?', 'Kto je Eva?'], answer: 0 },
        { kind: 'listen', sk: 'Aká je Eva?', answers: ['Aká je Eva?'] },
        { kind: 'translate', prompt: 'She is tall.', from: 'en', answers: ['Je vysoká', 'Ona je vysoká', 'Vysoká je'] },
        { kind: 'choice', prompt: 'Complete “Eva je mladá a ___.” (nice)', choices: ['milá', 'milý', 'milé'], answer: 0 },
        { kind: 'translate', prompt: 'Eva je milá.', from: 'sk', answers: ['Eva is nice', 'Eva is kind', 'Eva is sweet', 'Eva is lovely', 'Eva is friendly', 'Eva is pleasant', "Eva's nice", "Eva's kind", "Eva's sweet", "Eva's lovely", "Eva's friendly", "Eva's pleasant"] },
        { kind: 'choice', prompt: 'How do you say “Eva is shorter than Peter”?', choices: ['Eva je nižšia ako Peter.', 'Eva je vyššia ako Peter.', 'Eva je mladšia ako Peter.'], answer: 0 },
        { kind: 'listen', sk: 'Eva je nižšia ako Peter', answers: ['Eva je nižšia ako Peter'] },
        { kind: 'translate', prompt: 'What is Eva like?', from: 'en', answers: ['Aká je Eva?', 'Aká je Eva povahou?', 'Akú má Eva povahu?', 'Akú povahu má Eva?', 'Aká je Eva ako človek?', 'Čo je Eva za človeka?'] },
      ],
    },
    {
      id: 'u20-l3',
      title: 'Akú má povahu?',
      exercises: [
        { kind: 'match', pairs: [['povaha', 'personality'], ['trpezlivý', 'patient'], ['veselý', 'cheerful'], ['tichý', 'quiet'], ['ochotný', 'willing to help']] },
        { kind: 'choice', prompt: 'Peter stays calm even when he has to wait a long time. Which trait does this show?', choices: ['Je trpezlivý.', 'Je vysoký.', 'Je mladý.'], answer: 0 },
        { kind: 'listen', sk: 'Peter je trpezlivý', answers: ['Peter je trpezlivý'] },
        { kind: 'translate', prompt: 'He is patient.', from: 'en', answers: ['Je trpezlivý', 'On je trpezlivý', 'Má trpezlivosť', 'On má trpezlivosť'] },
        { kind: 'choice', prompt: 'Which question asks about Eva’s personality?', choices: ['Akú má Eva povahu?', 'Koľko má Eva rokov?', 'Ako sa má Eva?'], answer: 0 },
        { kind: 'match', pairs: [['trpezlivá', 'patient'], ['veselá', 'cheerful'], ['tichá', 'quiet'], ['ochotná', 'willing to help']] },
        { kind: 'translate', prompt: 'Eva je tichá.', from: 'sk', answers: ['Eva is quiet', "Eva's quiet", 'Eva is silent', "Eva's silent", 'Eva is reserved', "Eva's reserved", 'Eva is soft-spoken', "Eva's soft-spoken"] },
        { kind: 'choice', prompt: 'Eva always offers to help. Which sentence expresses this trait?', choices: ['Eva je ochotná.', 'Eva je nízka.', 'Eva je mladá.'], answer: 0 },
        { kind: 'listen', sk: 'Eva je milá a ochotná', answers: ['Eva je milá a ochotná'] },
        { kind: 'translate', prompt: 'Eva is patient.', from: 'en', answers: ['Eva je trpezlivá', 'Eva má trpezlivosť'] },
      ],
    },
  ],
}
