import type { Unit } from '../types'

export const unit21: Unit = {
  id: 'u21',
  title: 'Slovensko',
  description: 'Cities, nature, saying where you are from, and nationalities',
  lessons: [
    {
      id: 'u21-l1',
      title: 'Mestá a príroda',
      exercises: [
        {
          kind: 'match',
          pairs: [
            ['hlavné mesto', 'capital city'],
            ['rieka', 'river'],
            ['hory', 'mountains'],
            ['hrad', 'castle'],
            ['jazero', 'lake'],
          ],
        },
        {
          kind: 'choice',
          prompt: 'What is the capital city of Slovakia?',
          choices: ['Bratislava', 'Košice', 'Žilina'],
          answer: 0,
        },
        {
          kind: 'choice',
          prompt: 'What is "Dunaj"?',
          choices: ['The Danube River', 'The High Tatras', 'Bratislava Castle'],
          answer: 0,
        },
        {
          kind: 'translate',
          prompt: 'Bratislava je hlavné mesto Slovenska.',
          from: 'sk',
          answers: [
            'Bratislava is the capital city of Slovakia',
            'Bratislava is the capital of Slovakia',
            "Bratislava is Slovakia's capital",
            "Bratislava is Slovakia's capital city",
          ],
        },
        { kind: 'listen', sk: 'Vysoké Tatry sú krásne', answers: ['Vysoké Tatry sú krásne'] },
        {
          kind: 'choice',
          prompt: '"Bratislavský hrad je nad Dunajom" means…',
          choices: [
            'Bratislava Castle is above the Danube',
            'Bratislava Castle is in the Tatras',
            'The Danube is a castle',
          ],
          answer: 0,
        },
        { kind: 'translate', prompt: 'The Danube is a big river.', from: 'en', answers: ['Dunaj je veľká rieka'] },
        { kind: 'listen', sk: 'Košice sú na východe Slovenska', answers: ['Košice sú na východe Slovenska'] },
        {
          kind: 'translate',
          prompt: 'I like the mountains.',
          from: 'en',
          answers: ['Mám rád hory', 'Mám rada hory', 'Páčia sa mi hory'],
        },
      ],
    },
    {
      id: 'u21-l2',
      title: 'Odkiaľ si?',
      exercises: [
        {
          kind: 'match',
          pairs: [
            ['odkiaľ', 'where from'],
            ['krajina', 'country'],
            ['mesto', 'city'],
            ['dedina', 'village'],
            ['zo Slovenska', 'from Slovakia'],
          ],
        },
        {
          kind: 'choice',
          prompt: 'How do you ask a friend "Where are you from?"',
          choices: ['Odkiaľ si?', 'Odkiaľ ste?', 'Kde bývaš?'],
          answer: 0,
        },
        {
          kind: 'choice',
          prompt: 'Why do we say "zo Slovenska" instead of "z Slovenska"?',
          choices: [
            '"z" becomes "zo" before s, z, š, ž',
            '"zo" is only used for countries',
            '"zo" is the formal version of "z"',
          ],
          answer: 0,
        },
        { kind: 'listen', sk: 'Odkiaľ ste?', answers: ['Odkiaľ ste?'] },
        {
          kind: 'translate',
          prompt: 'Som z Bratislavy.',
          from: 'sk',
          answers: ['I am from Bratislava', "I'm from Bratislava"],
        },
        { kind: 'translate', prompt: 'Where are you from? (formal)', from: 'en', answers: ['Odkiaľ ste?'] },
        {
          kind: 'choice',
          prompt: '"Bývam v malej dedine" means…',
          choices: ['I live in a small village', 'I live in a big city', 'I am from a small country'],
          answer: 0,
        },
        {
          kind: 'translate',
          prompt: 'I am from Slovakia.',
          from: 'en',
          answers: ['Som zo Slovenska', 'Ja som zo Slovenska'],
        },
        { kind: 'listen', sk: 'Som z Londýna', answers: ['Som z Londýna'] },
      ],
    },
    {
      id: 'u21-l3',
      title: 'Národnosti',
      exercises: [
        {
          kind: 'match',
          pairs: [
            ['Slovák', 'Slovak (man)'],
            ['Slovenka', 'Slovak (woman)'],
            ['Angličan', 'Englishman'],
            ['Angličanka', 'Englishwoman'],
            ['po slovensky', 'in Slovak'],
          ],
        },
        {
          kind: 'choice',
          prompt: 'A woman says she is Slovak. Which sentence is right?',
          choices: ['Som Slovenka.', 'Som Slovák.', 'Som Slovensko.'],
          answer: 0,
        },
        {
          kind: 'choice',
          prompt: 'How do you say "an American woman" in Slovak?',
          choices: ['Američanka', 'Američan', 'Amerika'],
          answer: 0,
        },
        { kind: 'listen', sk: 'Hovorím po slovensky', answers: ['Hovorím po slovensky'] },
        {
          kind: 'translate',
          prompt: 'Môj kamarát je Slovák.',
          from: 'sk',
          answers: ['My friend is Slovak', 'My friend is a Slovak'],
        },
        {
          kind: 'translate',
          prompt: 'I am Slovak. (a man speaking)',
          from: 'en',
          answers: ['Som Slovák', 'Ja som Slovák'],
        },
        {
          kind: 'translate',
          prompt: 'I am Slovak. (a woman speaking)',
          from: 'en',
          answers: ['Som Slovenka', 'Ja som Slovenka'],
        },
        { kind: 'listen', sk: 'Hovoríte po anglicky?', answers: ['Hovoríte po anglicky?'] },
        {
          kind: 'translate',
          prompt: 'Do you speak Slovak? (informal)',
          from: 'en',
          answers: ['Hovoríš po slovensky?', 'Rozprávaš po slovensky?'],
        },
      ],
    },
  ],
}
