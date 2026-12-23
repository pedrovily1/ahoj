import type { Unit } from '../types'

export const unit18: Unit = {
  id: 'u18',
  title: 'V hoteli',
  description: 'Book a room, check in, report problems and ask about breakfast',
  lessons: [
    {
      id: 'u18-l1',
      title: 'Máte voľnú izbu?',
      exercises: [
        { kind: 'match', pairs: [['rezervácia', 'reservation'], ['jednoposteľová izba', 'single room'], ['dvojposteľová izba', 'double room'], ['noc', 'night'], ['recepcia', 'reception']] },
        { kind: 'choice', prompt: '"Máte voľnú izbu?" means…', choices: ['Do you have a room available?', 'Is the room clean?', 'Where is my room?'], answer: 0 },
        { kind: 'translate', prompt: 'Do you have a double room?', from: 'en', answers: ['Máte dvojposteľovú izbu?', 'Máte voľnú dvojposteľovú izbu?'] },
        { kind: 'listen', sk: 'Potrebujem izbu na dve noci.', answers: ['Potrebujem izbu na dve noci.'] },
        { kind: 'choice', prompt: 'Pick "for three nights":', choices: ['na tri noci', 'na tri noc', 'na troch nocí'], answer: 0 },
        { kind: 'translate', prompt: 'Koľko stojí jedna noc?', from: 'sk', answers: ['How much is one night?', 'How much does one night cost?', 'How much is a night?', 'How much does a night cost?', 'How much is it per night?', 'How much per night?'] },
        { kind: 'translate', prompt: 'I have a reservation', from: 'en', answers: ['Mám rezerváciu', 'Mám tu rezerváciu', 'Mám u vás rezerváciu'] },
        { kind: 'choice', prompt: '"Sú raňajky v cene?" means…', choices: ['Is breakfast included in the price?', 'Where is breakfast?', 'Is breakfast expensive?'], answer: 0 },
        { kind: 'listen', sk: 'Sú raňajky v cene?', answers: ['Sú raňajky v cene?'] },
        { kind: 'translate', prompt: 'A single room for one night, please', from: 'en', answers: ['Jednoposteľovú izbu na jednu noc, prosím', 'Poprosím jednoposteľovú izbu na jednu noc', 'Prosím si jednoposteľovú izbu na jednu noc', 'Prosím jednoposteľovú izbu na jednu noc'] },
      ],
    },
    {
      id: 'u18-l2',
      title: 'Na recepcii',
      exercises: [
        { kind: 'match', pairs: [['pas', 'passport'], ['kľúč', 'key'], ['poschodie', 'floor'], ['výťah', 'lift (elevator)'], ['číslo izby', 'room number']] },
        { kind: 'choice', prompt: '"Váš pas, prosím." means…', choices: ['Your passport, please.', 'Your key, please.', 'Your name, please.'], answer: 0 },
        { kind: 'listen', sk: 'Mám rezerváciu na meno Novák.', answers: ['Mám rezerváciu na meno Novák.'] },
        { kind: 'translate', prompt: 'Here is my passport', from: 'en', answers: ['Tu je môj pas', 'Tu je pas', 'Tu máte môj pas', 'Tu máte pas', 'Nech sa páči, môj pas', 'Môj pas, nech sa páči'] },
        { kind: 'choice', prompt: '"Izba je na treťom poschodí." The room is…', choices: ['on the third floor', 'room number three', 'three minutes away'], answer: 0 },
        { kind: 'translate', prompt: 'Kde je výťah?', from: 'sk', answers: ['Where is the lift?', 'Where is the elevator?', "Where's the lift?", "Where's the elevator?"] },
        { kind: 'translate', prompt: 'Here is your key (formal)', from: 'en', answers: ['Tu je váš kľúč', 'Tu je kľúč', 'Tu máte kľúč', 'Tu máte váš kľúč', 'Nech sa páči, váš kľúč', 'Nech sa páči, kľúč', 'Tu je kľúč od izby', 'Tu máte kľúč od izby'] },
        { kind: 'choice', prompt: '"Izbu treba uvoľniť do desiatej." You must leave the room by…', choices: ['10 o\'clock', '12 o\'clock', '2 o\'clock'], answer: 0 },
        { kind: 'listen', sk: 'Raňajky sú od siedmej do desiatej.', answers: ['Raňajky sú od siedmej do desiatej.'] },
        { kind: 'translate', prompt: 'When is breakfast?', from: 'en', answers: ['Kedy sú raňajky?', 'O koľkej sú raňajky?', 'Od koľkej sú raňajky?'] },
      ],
    },
    {
      id: 'u18-l3',
      title: 'Niečo nefunguje',
      exercises: [
        { kind: 'match', pairs: [['nefunguje', "doesn't work"], ['kúrenie', 'heating'], ['teplá voda', 'hot water'], ['uterák', 'towel'], ['hlučná', 'noisy']] },
        { kind: 'choice', prompt: '"Nefunguje sprcha." means…', choices: ["The shower doesn't work.", 'There is no towel.', 'The shower is cold.'], answer: 0 },
        { kind: 'translate', prompt: "The heating doesn't work", from: 'en', answers: ['Kúrenie nefunguje', 'Nefunguje kúrenie', 'Nefunguje mi kúrenie', 'Kúrenie mi nefunguje'] },
        { kind: 'listen', sk: 'V izbe nie je teplá voda.', answers: ['V izbe nie je teplá voda.'] },
        { kind: 'translate', prompt: 'Izba je veľmi hlučná.', from: 'sk', answers: ['The room is very noisy', 'The room is very loud'] },
        { kind: 'choice', prompt: 'Ask for one more towel:', choices: ['Môžem dostať ešte jeden uterák?', 'Mám ešte jeden uterák.', 'Uterák je v kúpeľni.'], answer: 0 },
        { kind: 'translate', prompt: 'Can I have a different room?', from: 'en', answers: ['Môžem dostať inú izbu?', 'Mohol by som dostať inú izbu?', 'Mohla by som dostať inú izbu?', 'Môžete mi dať inú izbu?', 'Dostanem inú izbu?'] },
        { kind: 'choice', prompt: '"Hneď to opravíme." means…', choices: ['We will fix it right away.', 'We will clean it tomorrow.', 'It cannot be fixed.'], answer: 0 },
        { kind: 'listen', sk: 'Kľúč nefunguje.', answers: ['Kľúč nefunguje.'] },
        { kind: 'translate', prompt: 'There is no hot water', from: 'en', answers: ['Nie je teplá voda', 'Nejde teplá voda', 'Netečie teplá voda', 'V izbe nie je teplá voda'] },
      ],
    },
  ],
}
