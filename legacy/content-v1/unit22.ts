import type { Unit } from '../types'

export const unit22: Unit = {
  id: 'u22',
  title: 'Sviatky',
  description: 'Christmas, Easter, birthdays, and holiday wishes',
  lessons: [
    {
      id: 'u22-l1',
      title: 'Vianoce',
      exercises: [
        {
          kind: 'match',
          pairs: [
            ['Vianoce', 'Christmas'],
            ['Štedrý večer', 'Christmas Eve'],
            ['darček', 'gift'],
            ['stromček', 'Christmas tree'],
            ['Nový rok', 'New Year'],
          ],
        },
        {
          kind: 'choice',
          prompt: 'How do you say "Merry Christmas!" in Slovak?',
          choices: ['Veselé Vianoce!', 'Veselú Veľkú noc!', 'Dobrú chuť!'],
          answer: 0,
        },
        {
          kind: 'choice',
          prompt: 'What does "Šťastný nový rok!" mean?',
          choices: ['Happy New Year!', 'Happy Birthday!', 'Merry Christmas!'],
          answer: 0,
        },
        { kind: 'listen', sk: 'Veselé Vianoce!', answers: ['Veselé Vianoce!'] },
        {
          kind: 'translate',
          prompt: 'Pod stromčekom sú darčeky.',
          from: 'sk',
          answers: [
            'There are gifts under the tree',
            'There are presents under the tree',
            'Gifts are under the tree',
            'Presents are under the tree',
            'There are gifts under the Christmas tree',
            'There are presents under the Christmas tree',
          ],
        },
        { kind: 'translate', prompt: 'Merry Christmas!', from: 'en', answers: ['Veselé Vianoce'] },
        {
          kind: 'choice',
          prompt: 'In Slovakia, when do families usually open Christmas presents?',
          choices: ['Na Štedrý večer', 'Na Nový rok', 'Na Veľkú noc'],
          answer: 0,
        },
        { kind: 'listen', sk: 'Šťastný nový rok!', answers: ['Šťastný nový rok!'] },
        { kind: 'translate', prompt: 'Happy New Year!', from: 'en', answers: ['Šťastný nový rok'] },
      ],
    },
    {
      id: 'u22-l2',
      title: 'Veľká noc',
      exercises: [
        {
          kind: 'match',
          pairs: [
            ['Veľká noc', 'Easter'],
            ['sviatok', 'holiday'],
            ['vajíčko', 'egg'],
            ['jar', 'spring'],
            ['tradícia', 'tradition'],
          ],
        },
        {
          kind: 'choice',
          prompt: 'How do you wish someone "Happy Easter!"?',
          choices: ['Veselú Veľkú noc!', 'Veselé Vianoce!', 'Všetko najlepšie!'],
          answer: 0,
        },
        {
          kind: 'choice',
          prompt: '"Veľká noc je na jar" means…',
          choices: ['Easter is in spring', 'Easter is in winter', 'Easter is a big night'],
          answer: 0,
        },
        { kind: 'listen', sk: 'Veselú Veľkú noc!', answers: ['Veselú Veľkú noc!'] },
        {
          kind: 'translate',
          prompt: 'Na Veľkú noc maľujeme vajíčka.',
          from: 'sk',
          answers: [
            'At Easter we paint eggs',
            'For Easter we paint eggs',
            'On Easter we paint eggs',
            'We paint eggs at Easter',
            'We paint eggs for Easter',
          ],
        },
        {
          kind: 'translate',
          prompt: 'Happy Easter!',
          from: 'en',
          answers: ['Veselú Veľkú noc', 'Krásnu Veľkú noc', 'Príjemnú Veľkú noc'],
        },
        {
          kind: 'choice',
          prompt: '"Dnes je štátny sviatok" means…',
          choices: ['Today is a public holiday', 'Today is my birthday', 'Today is Christmas Eve'],
          answer: 0,
        },
        { kind: 'listen', sk: 'Dnes je sviatok', answers: ['Dnes je sviatok'] },
        { kind: 'translate', prompt: 'Easter is in spring.', from: 'en', answers: ['Veľká noc je na jar'] },
      ],
    },
    {
      id: 'u22-l3',
      title: 'Narodeniny a priania',
      exercises: [
        {
          kind: 'match',
          pairs: [
            ['narodeniny', 'birthday'],
            ['meniny', 'name day'],
            ['torta', 'cake'],
            ['oslava', 'celebration'],
            ['Na zdravie!', 'Cheers!'],
          ],
        },
        {
          kind: 'choice',
          prompt: 'How do you say "Happy birthday!" in Slovak?',
          choices: ['Všetko najlepšie k narodeninám!', 'Šťastný nový rok!', 'Dobrú chuť!'],
          answer: 0,
        },
        {
          kind: 'choice',
          prompt: 'What are "meniny" in Slovakia?',
          choices: ['Your name day (from the calendar)', 'Your wedding day', 'A national holiday'],
          answer: 0,
        },
        { kind: 'listen', sk: 'Všetko najlepšie!', answers: ['Všetko najlepšie!'] },
        {
          kind: 'translate',
          prompt: 'Dnes mám narodeniny.',
          from: 'sk',
          answers: [
            'Today is my birthday',
            'I have a birthday today',
            'My birthday is today',
            "It's my birthday today",
          ],
        },
        { kind: 'translate', prompt: 'All the best!', from: 'en', answers: ['Všetko najlepšie'] },
        {
          kind: 'translate',
          prompt: 'Happy birthday!',
          from: 'en',
          answers: ['Všetko najlepšie k narodeninám', 'Všetko najlepšie'],
        },
        { kind: 'listen', sk: 'Veľa zdravia a šťastia!', answers: ['Veľa zdravia a šťastia!'] },
        { kind: 'translate', prompt: 'Cheers!', from: 'en', answers: ['Na zdravie'] },
      ],
    },
  ],
}
