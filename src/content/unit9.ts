import type { Unit } from '../types'

export const unit9: Unit = {
  id: 'u9',
  title: 'Škola a práca',
  description: 'Name jobs, say what you do and talk about school',
  lessons: [
    {
      id: 'u9-l1',
      title: 'Povolania',
      exercises: [
        { kind: 'match', pairs: [['učiteľ', 'teacher (male)'], ['učiteľka', 'teacher (female)'], ['lekár', 'doctor (male)'], ['lekárka', 'doctor (female)']] },
        { kind: 'choice', prompt: 'Eva is a teacher. How does she introduce herself?', choices: ['Som učiteľka', 'Som učiteľ', 'Som lekárka'], answer: 0 },
        { kind: 'listen', sk: 'Som učiteľka', answers: ['Som učiteľka'] },
        { kind: 'translate', prompt: 'I am a doctor (male speaker)', from: 'en', answers: ['Som lekár', 'Ja som lekár', 'Som doktor', 'Ja som doktor'] },
        { kind: 'choice', prompt: 'Which pair means "cook" (male, then female)?', choices: ['kuchár, kuchárka', 'učiteľ, učiteľka', 'lekár, lekárka'], answer: 0 },
        { kind: 'translate', prompt: 'Peter je kuchár', from: 'sk', answers: ['Peter is a cook', 'Peter is a chef', "Peter's a cook", "Peter's a chef"] },
        { kind: 'listen', sk: 'Eva je lekárka', answers: ['Eva je lekárka'] },
        { kind: 'translate', prompt: 'I am a cook (female speaker)', from: 'en', answers: ['Som kuchárka', 'Ja som kuchárka'] },
        { kind: 'translate', prompt: 'Peter is a teacher', from: 'en', answers: ['Peter je učiteľ', 'Peter je pedagóg'] },
      ],
    },
    {
      id: 'u9-l2',
      title: 'Pracujem ako…',
      exercises: [
        { kind: 'match', pairs: [['pracujem ako', 'I work as'], ['v škole', 'at school'], ['v nemocnici', 'in a hospital'], ['v reštaurácii', 'in a restaurant'], ['v práci', 'at work']] },
        { kind: 'choice', prompt: 'How does a female doctor say "I work as a doctor"?', choices: ['Pracujem ako lekárka', 'Pracujem ako lekár', 'Pracujem ako učiteľka'], answer: 0 },
        { kind: 'translate', prompt: 'Pracujem ako kuchár', from: 'sk', answers: ['I work as a cook', 'I work as a chef', "I'm a cook", "I'm a chef", 'I am a cook', 'I am a chef', "I'm working as a cook", "I'm working as a chef", 'I am working as a cook', 'I am working as a chef'] },
        { kind: 'listen', sk: 'Pracujem v nemocnici', answers: ['Pracujem v nemocnici'] },
        { kind: 'choice', prompt: 'Ask a friend informally: "Where do you work?"', choices: ['Kde pracuješ?', 'Kde pracujete?', 'Kde pracujem?'], answer: 0 },
        { kind: 'translate', prompt: 'I work at a school', from: 'en', answers: ['Pracujem v škole', 'Ja pracujem v škole', 'V škole pracujem', 'Pracujem na škole', 'Ja pracujem na škole', 'Na škole pracujem', 'Robím v škole', 'Ja robím v škole'] },
        { kind: 'listen', sk: 'Pracujem ako učiteľ', answers: ['Pracujem ako učiteľ'] },
        { kind: 'translate', prompt: 'I work as a teacher (female speaker)', from: 'en', answers: ['Pracujem ako učiteľka', 'Ja pracujem ako učiteľka', 'Ako učiteľka pracujem', 'Robím učiteľku', 'Robím ako učiteľka', 'Som učiteľka', 'Ja som učiteľka', 'Pracujem ako pedagogička'] },
        { kind: 'translate', prompt: 'Som v práci', from: 'sk', answers: ["I'm at work", 'I am at work'] },
      ],
    },
    {
      id: 'u9-l3',
      title: 'V triede',
      exercises: [
        { kind: 'match', pairs: [['škola', 'school'], ['trieda', 'classroom'], ['kniha', 'book'], ['zošit', 'notebook'], ['pero', 'pen']] },
        { kind: 'choice', prompt: 'Which word means "pencil"?', choices: ['ceruzka', 'pero', 'zošit'], answer: 0 },
        { kind: 'translate', prompt: 'Where is the school?', from: 'en', answers: ['Kde je škola?', 'Kde sa nachádza škola?', 'Kde je tá škola?'] },
        { kind: 'listen', sk: 'Kde je zošit?', answers: ['Kde je zošit?'] },
        { kind: 'choice', prompt: 'After "mám" (I have), "kniha" becomes "knihu". How do you say "I have a book"?', choices: ['Mám knihu', 'Mám pero', 'Mám zošit'], answer: 0 },
        { kind: 'translate', prompt: 'Mám pero', from: 'sk', answers: ['I have a pen', "I've got a pen", 'I have got a pen'] },
        { kind: 'translate', prompt: 'I have a notebook (for school)', from: 'en', answers: ['Mám zošit', 'Ja mám zošit', 'Mám školský zošit', 'Ja mám školský zošit', 'Mám zápisník', 'Ja mám zápisník'] },
        { kind: 'listen', sk: 'Kde je ceruzka?', answers: ['Kde je ceruzka?'] },
        { kind: 'translate', prompt: 'I have a book', from: 'en', answers: ['Mám knihu', 'Ja mám knihu', 'Mám knižku', 'Ja mám knižku'] },
      ],
    },
  ],
}
