// Owned by Grok. Stub: replace with the real curriculum.
import type { Unit } from '../types'

export const units: Unit[] = [
  {
    id: 'u1',
    title: 'Pozdravy',
    description: 'Greetings',
    lessons: [
      {
        id: 'u1-l1',
        title: 'Ahoj!',
        exercises: [
          { kind: 'choice', prompt: 'What does "Ahoj" mean?', choices: ['Hello', 'Thanks', 'Goodbye forever'], answer: 0 },
          { kind: 'translate', prompt: 'Thank you', from: 'en', answers: ['Ďakujem'] },
        ],
      },
    ],
  },
]
