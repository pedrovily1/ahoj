import type { Unit } from '../types'

export const unit14: Unit = {
  id: 'u14',
  title: 'V meste',
  description: 'Places in town, directions, the post office and the bank',
  lessons: [
    {
      id: 'u14-l1',
      title: 'Kde je…?',
      exercises: [
        { kind: 'match', pairs: [['pošta', 'post office'], ['banka', 'bank'], ['stanica', 'station'], ['nemocnica', 'hospital'], ['námestie', 'square']] },
        { kind: 'choice', prompt: '"Kde je pošta?" means…', choices: ['Where is the post office?', 'When is the post office open?', 'Is the post office far?'], answer: 0 },
        { kind: 'match', pairs: [['obchod', 'shop'], ['kostol', 'church'], ['múzeum', 'museum'], ['reštaurácia', 'restaurant']] },
        { kind: 'translate', prompt: 'Where is the bank?', from: 'en', answers: ['Kde je banka?'] },
        { kind: 'listen', sk: 'Kde je stanica?', answers: ['Kde je stanica?'] },
        { kind: 'choice', prompt: '"Je to ďaleko?" means…', choices: ['Is it far?', 'Is it near?', 'Is it open?'], answer: 0 },
        { kind: 'translate', prompt: 'Je to blízko', from: 'sk', answers: ["It's near", 'It is near', "It's close", 'It is close', "It's nearby", 'It is nearby', "It's close by", 'It is close by'] },
        { kind: 'choice', prompt: 'Location: "na pošte", "v banke", "na stanici". "I am at the station" is…', choices: ['Som na stanici', 'Som na stanicu', 'Som na stanica'], answer: 0 },
        { kind: 'listen', sk: 'Je to ďaleko?', answers: ['Je to ďaleko?'] },
        { kind: 'translate', prompt: 'Where is the hospital?', from: 'en', answers: ['Kde je nemocnica?'] },
      ],
    },
    {
      id: 'u14-l2',
      title: 'Môžete mi pomôcť?',
      exercises: [
        { kind: 'match', pairs: [['vľavo', 'left'], ['vpravo', 'right'], ['rovno', 'straight on'], ['tu', 'here'], ['tam', 'there']] },
        { kind: 'choice', prompt: 'A polite way to stop a stranger in the street:', choices: ['Prepáčte, prosím…', 'Čau…', 'Dobrú noc…'], answer: 0 },
        { kind: 'translate', prompt: 'Excuse me, where is the station?', from: 'en', answers: ['Prepáčte, kde je stanica?', 'Prepáčte, prosím, kde je stanica?', 'Prosím vás, kde je stanica?'] },
        { kind: 'choice', prompt: '"Choďte rovno a potom vľavo" means…', choices: ['Go straight on and then left', 'Go left and then right', 'Turn right at the square'], answer: 0 },
        { kind: 'listen', sk: 'Choďte rovno', answers: ['Choďte rovno'] },
        { kind: 'match', pairs: [['Môžete mi pomôcť?', 'Can you help me?'], ['nerozumiem', "I don't understand"], ['Hovoríte po anglicky?', 'Do you speak English?'], ['pomaly', 'slowly']] },
        { kind: 'translate', prompt: 'Can you help me? (formal)', from: 'en', answers: ['Môžete mi pomôcť?', 'Môžete mi, prosím, pomôcť?', 'Mohli by ste mi pomôcť?', 'Mohli by ste mi, prosím, pomôcť?'] },
        { kind: 'translate', prompt: "I don't understand", from: 'en', answers: ['Nerozumiem', 'Nerozumiem vám', 'Nerozumiem ti'] },
        { kind: 'listen', sk: 'Hovoríte po anglicky?', answers: ['Hovoríte po anglicky?'] },
        { kind: 'translate', prompt: 'Pošta je vpravo', from: 'sk', answers: ['The post office is on the right', 'The post office is to the right', 'The post office is on your right'] },
      ],
    },
    {
      id: 'u14-l3',
      title: 'Pošta a banka',
      exercises: [
        { kind: 'match', pairs: [['otvorené', 'open'], ['zatvorené', 'closed'], ['známka', 'stamp'], ['list', 'letter'], ['balík', 'parcel']] },
        { kind: 'choice', prompt: 'The sign on the door says "Zatvorené". The shop is…', choices: ['closed', 'open', 'on the left'], answer: 0 },
        { kind: 'translate', prompt: 'When is it open?', from: 'en', answers: ['Kedy je otvorené?', 'Kedy máte otvorené?'] },
        { kind: 'listen', sk: 'Jednu známku, prosím', answers: ['Jednu známku, prosím'] },
        { kind: 'choice', prompt: '"Otvorené od ôsmej do piatej" means…', choices: ['Open from eight to five', 'Open eight days a week', 'Closed at eight'], answer: 0 },
        { kind: 'match', pairs: [['bankomat', 'cash machine'], ['peniaze', 'money'], ['vymeniť', 'to exchange'], ['poslať', 'to send']] },
        { kind: 'translate', prompt: 'I want to send a letter', from: 'en', answers: ['Chcem poslať list', 'Chcel by som poslať list', 'Chcela by som poslať list'] },
        { kind: 'translate', prompt: 'Kde je bankomat?', from: 'sk', answers: ['Where is the cash machine?', 'Where is the ATM?', 'Where is the cashpoint?', "Where's the cash machine?", "Where's the ATM?", "Where's the cashpoint?", 'Where is an ATM?', 'Where is a cash machine?'] },
        { kind: 'listen', sk: 'Dnes je zatvorené', answers: ['Dnes je zatvorené'] },
        { kind: 'translate', prompt: 'I would like to exchange money (man speaking)', from: 'en', answers: ['Chcel by som vymeniť peniaze', 'Rád by som vymenil peniaze', 'Chcem vymeniť peniaze'] },
      ],
    },
  ],
}
