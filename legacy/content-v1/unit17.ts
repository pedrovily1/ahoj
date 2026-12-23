import type { Unit } from '../types'

export const unit17: Unit = {
  id: 'u17',
  title: 'Vlakom a autobusom',
  description: 'Buy tickets, read timetables, find platforms and handle delays',
  lessons: [
    {
      id: 'u17-l1',
      title: 'Na stanici',
      exercises: [
        { kind: 'match', pairs: [['stanica', 'station'], ['nástupište', 'platform'], ['odchod', 'departure'], ['príchod', 'arrival'], ['cestovný poriadok', 'timetable']] },
        { kind: 'choice', prompt: '"Z ktorého nástupišťa ide vlak?" means…', choices: ['Which platform does the train leave from?', 'When does the train arrive?', 'Where is the station?'], answer: 0 },
        { kind: 'choice', prompt: 'Where do you look for departure times?', choices: ['cestovný poriadok', 'jedálny lístok', 'účet'], answer: 0 },
        { kind: 'translate', prompt: 'Where is the train station?', from: 'en', answers: ['Kde je stanica?', 'Kde je železničná stanica?', 'Kde je vlaková stanica?'] },
        { kind: 'listen', sk: 'Vlak ide z druhého nástupišťa.', answers: ['Vlak ide z druhého nástupišťa.'] },
        { kind: 'translate', prompt: 'Kedy ide vlak do Košíc?', from: 'sk', answers: ['When does the train to Košice leave?', 'When does the train to Košice go?', 'When is the train to Košice?', "When's the train to Košice?", 'What time does the train to Košice leave?', 'What time is the train to Košice?'] },
        { kind: 'choice', prompt: '"O koľkej?" means…', choices: ['At what time?', 'How much?', 'How many?'], answer: 0 },
        { kind: 'translate', prompt: 'When does the bus to Nitra leave?', from: 'en', answers: ['Kedy ide autobus do Nitry?', 'O koľkej ide autobus do Nitry?', 'Kedy odchádza autobus do Nitry?', 'O koľkej odchádza autobus do Nitry?'] },
        { kind: 'listen', sk: 'Kedy prichádza vlak z Bratislavy?', answers: ['Kedy prichádza vlak z Bratislavy?'] },
        { kind: 'translate', prompt: 'The train leaves at eight', from: 'en', answers: ['Vlak ide o ôsmej', 'Vlak odchádza o ôsmej', 'Vlak ide o ôsmej hodine', 'Vlak odchádza o ôsmej hodine'] },
      ],
    },
    {
      id: 'u17-l2',
      title: 'Spiatočný lístok',
      exercises: [
        { kind: 'match', pairs: [['spiatočný lístok', 'return ticket'], ['jednosmerný lístok', 'one-way ticket'], ['miestenka', 'seat reservation'], ['zľava', 'discount'], ['prestupovať', 'to change (trains)']] },
        { kind: 'choice', prompt: 'You are going to Žilina and coming back the same day. You buy…', choices: ['spiatočný lístok', 'jednosmerný lístok', 'miestenku'], answer: 0 },
        { kind: 'translate', prompt: 'A return ticket to Žilina, please', from: 'en', answers: ['Spiatočný lístok do Žiliny, prosím', 'Jeden spiatočný lístok do Žiliny, prosím', 'Poprosím spiatočný lístok do Žiliny', 'Prosím si spiatočný lístok do Žiliny', 'Prosím spiatočný lístok do Žiliny'] },
        { kind: 'listen', sk: 'Jednosmerný lístok do Popradu, prosím.', answers: ['Jednosmerný lístok do Popradu, prosím.'] },
        { kind: 'choice', prompt: '"Musím prestupovať?" means…', choices: ['Do I have to change?', 'Do I have to pay?', 'Do I have to wait?'], answer: 0 },
        { kind: 'translate', prompt: 'Musíte prestupovať v Žiline.', from: 'sk', answers: ['You have to change in Žilina', 'You must change in Žilina', 'You need to change in Žilina', 'You have to change trains in Žilina', 'You need to change trains in Žilina', 'You must change trains in Žilina'] },
        { kind: 'translate', prompt: 'Is there a student discount?', from: 'en', answers: ['Je zľava pre študentov?', 'Máte zľavu pre študentov?', 'Je študentská zľava?', 'Máte študentskú zľavu?', 'Je nejaká zľava pre študentov?'] },
        { kind: 'choice', prompt: 'On the train you ask "Je tu voľné?". You want to know…', choices: ['if the seat is free', 'if the ticket is free', 'if this is the right train'], answer: 0 },
        { kind: 'listen', sk: 'Je tu voľné?', answers: ['Je tu voľné?'] },
        { kind: 'translate', prompt: 'Where do I have to change?', from: 'en', answers: ['Kde musím prestupovať?', 'Kde mám prestupovať?', 'Kde prestupujem?', 'Kde musím prestúpiť?', 'Kde mám prestúpiť?'] },
      ],
    },
    {
      id: 'u17-l3',
      title: 'Vlak mešká',
      exercises: [
        { kind: 'match', pairs: [['meškať', 'to be late'], ['včas', 'on time'], ['zrušený', 'cancelled'], ['nastupovať', 'to get on'], ['vystupovať', 'to get off']] },
        { kind: 'choice', prompt: '"Vlak mešká desať minút." means…', choices: ['The train is ten minutes late.', 'The train leaves in ten minutes.', 'The train is ten minutes early.'], answer: 0 },
        { kind: 'listen', sk: 'Vlak mešká dvadsať minút.', answers: ['Vlak mešká dvadsať minút.'] },
        { kind: 'translate', prompt: 'The bus is late', from: 'en', answers: ['Autobus mešká', 'Autobus má meškanie'] },
        { kind: 'choice', prompt: 'Who checks your ticket on the train?', choices: ['sprievodca', 'čašník', 'predavač'], answer: 0 },
        { kind: 'translate', prompt: 'Vlak je zrušený.', from: 'sk', answers: ['The train is cancelled', 'The train is canceled', 'The train has been cancelled', 'The train has been canceled'] },
        { kind: 'translate', prompt: 'Is the train on time?', from: 'en', answers: ['Ide vlak včas?', 'Je vlak včas?', 'Príde vlak včas?', 'Ide vlak načas?', 'Je vlak načas?', 'Príde vlak načas?'] },
        { kind: 'choice', prompt: '"Kde mám vystúpiť?" means…', choices: ['Where should I get off?', 'Where should I get on?', 'Where should I sit?'], answer: 0 },
        { kind: 'listen', sk: 'Na ďalšej zastávke vystupujem.', answers: ['Na ďalšej zastávke vystupujem.'] },
        { kind: 'translate', prompt: 'I am getting off at the next stop', from: 'en', answers: ['Na ďalšej zastávke vystupujem', 'Vystupujem na ďalšej zastávke'] },
      ],
    },
  ],
}
