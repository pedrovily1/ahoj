import type { Unit } from '../types'

export const unit23: Unit = {
  id: 'u23',
  title: 'Telefón a správy',
  description: 'Make phone calls, leave messages, text and write emails',
  lessons: [
    {
      id: 'u23-l1',
      title: 'Haló?',
      exercises: [
        { kind: 'match', pairs: [['telefón', 'phone'], ['mobil', 'mobile phone'], ['volať', 'to call'], ['číslo', 'number'], ['haló', 'hello (on the phone)']] },
        { kind: 'choice', prompt: 'You answer the phone. What do you say?', choices: ['Haló?', 'Dovidenia!', 'Dobrú noc!'], answer: 0 },
        { kind: 'choice', prompt: '"Kto volá?" means…', choices: ['Who is calling?', 'What is your number?', 'Where are you?'], answer: 0 },
        { kind: 'listen', sk: 'Haló, tu je Peter.', answers: ['Haló, tu je Peter.'] },
        { kind: 'translate', prompt: 'Who is calling?', from: 'en', answers: ['Kto volá?', 'S kým hovorím?'] },
        { kind: 'translate', prompt: 'Zavolám ti neskôr.', from: 'sk', answers: ["I'll call you later.", 'I will call you later.', "I'll call you back later.", 'I will call you back later.'] },
        { kind: 'choice', prompt: '"Môžem hovoriť s pani Novákovou?" means…', choices: ['Can I speak to Mrs Nováková?', 'Can I call Mrs Nováková tomorrow?', 'Is Mrs Nováková at home?'], answer: 0 },
        { kind: 'listen', sk: 'Aké máš telefónne číslo?', answers: ['Aké máš telefónne číslo?'] },
        { kind: 'translate', prompt: 'What is your phone number? (informal)', from: 'en', answers: ['Aké máš telefónne číslo?', 'Aké je tvoje telefónne číslo?', 'Aké máš číslo?', 'Aké je tvoje číslo?', 'Aké máš číslo telefónu?'] },
      ],
    },
    {
      id: 'u23-l2',
      title: 'Odkaz',
      exercises: [
        { kind: 'match', pairs: [['odkaz', 'message (for someone)'], ['obsadené', 'busy (line)'], ['nie je tu', "isn't here"], ['neskôr', 'later'], ['zavolať späť', 'to call back']] },
        { kind: 'choice', prompt: 'You hear a busy tone. What is it?', choices: ['Je obsadené.', 'Je zatvorené.', 'Je voľné.'], answer: 0 },
        { kind: 'choice', prompt: '"Môžem mu nechať odkaz?" means…', choices: ['Can I leave him a message?', 'Can I call him back?', 'Can you give me his number?'], answer: 0 },
        { kind: 'translate', prompt: "He isn't here.", from: 'en', answers: ['Nie je tu.', 'On tu nie je.'] },
        { kind: 'listen', sk: 'Zavolajte mi, prosím, späť.', answers: ['Zavolajte mi, prosím, späť.', 'Zavolajte mi späť, prosím.'] },
        { kind: 'translate', prompt: 'Môžem nechať odkaz?', from: 'sk', answers: ['Can I leave a message?', 'May I leave a message?', 'Could I leave a message?'] },
        { kind: 'choice', prompt: 'A man has dialled the wrong number. What does he say?', choices: ['Prepáčte, pomýlil som si číslo.', 'Prepáčte, je obsadené.', 'Prepáčte, nie je tu.'], answer: 0 },
        { kind: 'translate', prompt: "I'll call back later.", from: 'en', answers: ['Zavolám neskôr.', 'Zavolám späť neskôr.', 'Zavolám neskôr späť.', 'Ozvem sa neskôr.'] },
        { kind: 'listen', sk: 'Je obsadené.', answers: ['Je obsadené.'] },
        { kind: 'translate', prompt: 'Zavolám ti zajtra.', from: 'sk', answers: ["I'll call you tomorrow.", 'I will call you tomorrow.', "I'll ring you tomorrow."] },
      ],
    },
    {
      id: 'u23-l3',
      title: 'Správy a e-maily',
      exercises: [
        { kind: 'match', pairs: [['správa', 'text message'], ['e-mail', 'email'], ['poslať', 'to send'], ['napísať', 'to write'], ['odpoveď', 'reply']] },
        { kind: 'choice', prompt: '"Pošli mi správu" means…', choices: ['Send me a message', 'Call me later', 'Read my email'], answer: 0 },
        { kind: 'choice', prompt: 'Which word means "to write"?', choices: ['napísať', 'poslať', 'zavolať'], answer: 0 },
        { kind: 'translate', prompt: "I'll send you an email. (informal)", from: 'en', answers: ['Pošlem ti e-mail.', 'Pošlem ti email.', 'Pošlem ti mail.', 'Napíšem ti e-mail.', 'Napíšem ti email.', 'Napíšem ti mail.'] },
        { kind: 'listen', sk: 'Napíšem ti správu.', answers: ['Napíšem ti správu.'] },
        { kind: 'translate', prompt: 'Ďakujem za správu.', from: 'sk', answers: ['Thank you for the message.', 'Thanks for the message.', 'Thank you for your message.', 'Thanks for your message.', 'Thanks for the text.', 'Thank you for the text.'] },
        { kind: 'choice', prompt: 'A common way to end a formal email:', choices: ['S pozdravom', 'Čau', 'Dobrú chuť'], answer: 0 },
        { kind: 'choice', prompt: '"Dostal som tvoju správu" means…', choices: ['I got your message', 'I sent your message', 'I wrote your message'], answer: 0 },
        { kind: 'translate', prompt: 'Did you get my message? (informal, to a man)', from: 'en', answers: ['Dostal si moju správu?', 'Prišla ti moja správa?'] },
        { kind: 'listen', sk: 'Pošlem ti to e-mailom.', answers: ['Pošlem ti to e-mailom.', 'Pošlem ti to emailom.'] },
      ],
    },
  ],
}
