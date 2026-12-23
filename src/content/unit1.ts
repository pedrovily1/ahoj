import type { Unit } from '../types'

export const unit1: Unit = {
  id: 'u1',
  title: 'Pozdravy',
  description: 'Say hello, goodbye, please and thank you',
  lessons: [
    {
      id: 'u1-l1',
      title: 'Ahoj!',
      exercises: [
        { kind: 'choice', prompt: 'What does "Ahoj" mean?', choices: ['Hi', 'Thank you', 'Good night'], answer: 0 },
        { kind: 'match', pairs: [['ahoj', 'hi'], ['dobrý deň', 'good day'], ['dobré ráno', 'good morning'], ['dobrý večer', 'good evening'], ['dovidenia', 'goodbye']] },
        { kind: 'choice', prompt: 'Which greeting is polite in a shop or an office?', choices: ['Dobrý deň', 'Ahoj', 'Dobrú noc'], answer: 0 },
        { kind: 'listen', sk: 'Ahoj', answers: ['Ahoj'] },
        { kind: 'translate', prompt: 'Good morning', from: 'en', answers: ['Dobré ráno'] },
        { kind: 'choice', prompt: '"Dobrú noc" means…', choices: ['Good night', 'Good evening', 'Good morning'], answer: 0 },
        { kind: 'translate', prompt: 'Dovidenia', from: 'sk', answers: ['Goodbye', 'Good bye', 'Bye', 'See you'] },
        { kind: 'listen', sk: 'Dobrý deň', answers: ['Dobrý deň'] },
        { kind: 'translate', prompt: 'Good evening', from: 'en', answers: ['Dobrý večer'] },
      ],
    },
    {
      id: 'u1-l2',
      title: 'Prosím a ďakujem',
      exercises: [
        { kind: 'match', pairs: [['ďakujem', 'thank you'], ['prosím', 'please'], ['prepáčte', 'sorry (formal)'], ['áno', 'yes'], ['nie', 'no']] },
        { kind: 'choice', prompt: 'Someone says "Ďakujem". What can you reply?', choices: ['Nie je za čo', 'Dobrú noc', 'Prepáčte'], answer: 0 },
        { kind: 'translate', prompt: 'Thank you', from: 'en', answers: ['Ďakujem', 'Ďakujem pekne', 'Vďaka'] },
        { kind: 'listen', sk: 'Ďakujem pekne', answers: ['Ďakujem pekne'] },
        { kind: 'choice', prompt: '"Prosím" can mean…', choices: ['Please', 'Goodbye', 'Good night'], answer: 0 },
        { kind: 'translate', prompt: 'Nie je za čo', from: 'sk', answers: ["You're welcome", 'You are welcome', "Don't mention it", 'No problem', 'Not at all'] },
        { kind: 'translate', prompt: 'Yes, please', from: 'en', answers: ['Áno, prosím'] },
        { kind: 'choice', prompt: 'Informal "sorry" to a friend:', choices: ['Prepáč', 'Prepáčte', 'Prosím'], answer: 0 },
        { kind: 'listen', sk: 'Prepáčte', answers: ['Prepáčte'] },
        { kind: 'translate', prompt: 'No, thank you', from: 'en', answers: ['Nie, ďakujem'] },
      ],
    },
    {
      id: 'u1-l3',
      title: 'Ako sa máš?',
      exercises: [
        { kind: 'match', pairs: [['dobre', 'fine'], ['zle', 'bad'], ['ujde to', 'so-so'], ['teší ma', 'nice to meet you'], ['volám sa', 'my name is']] },
        { kind: 'choice', prompt: 'You meet your teacher. How do you ask "How are you?"', choices: ['Ako sa máte?', 'Ako sa máš?', 'Čau!'], answer: 0 },
        { kind: 'translate', prompt: 'Ako sa máš?', from: 'sk', answers: ['How are you?', 'How are you doing?', 'How are things?'] },
        { kind: 'translate', prompt: 'How are you?', from: 'en', answers: ['Ako sa máš?', 'Ako sa máte?'] },
        { kind: 'choice', prompt: '"Mám sa dobre" means…', choices: ['I am fine', 'I am hungry', 'My name is'], answer: 0 },
        { kind: 'listen', sk: 'Mám sa dobre', answers: ['Mám sa dobre'] },
        { kind: 'translate', prompt: "I'm fine, thank you", from: 'en', answers: ['Mám sa dobre, ďakujem', 'Dobre, ďakujem', 'Ďakujem, dobre', 'Ďakujem, mám sa dobre'] },
        { kind: 'choice', prompt: '"Volám sa Peter" means…', choices: ['My name is Peter', "I am Peter's friend", 'Peter is calling'], answer: 0 },
        { kind: 'translate', prompt: 'My name is Eva', from: 'en', answers: ['Volám sa Eva', 'Som Eva', 'Moje meno je Eva'] },
        { kind: 'translate', prompt: 'Nice to meet you', from: 'en', answers: ['Teší ma', 'Veľmi ma teší'] },
      ],
    },
  ],
}
