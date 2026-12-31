// Every reminder the stork can send. 1-100 follow the ten categories of the plan one by one, 101-110 are the Slovakia
// messages, 111-117 the seven days away, 118 the return. The rest are more of the same kinds.

export type Category =
  | 'friendly' | 'streak' | 'guilt' | 'passive' | 'urgent' | 'dramatic' | 'competition' | 'friends' | 'rewards' | 'away'

/** What must be true before a message may be sent. A {value} in the text must also be known. */
export type Condition =
  | 'morning' | 'midday' | 'evening' // before 12:00, 11:00-14:00, from 18:00
  | 'mon' | 'wed' | 'fri' | 'sat' | 'sun' | 'weekend'
  | 'winter' | 'spring' | 'summer' | 'autumn'
  | 'travel' | 'family' | 'work' | 'living' | 'fun' // why they learn
  | 'loss' // no freeze left: without a lesson the streak ends at midnight
  | 'milestone' // today's lesson reaches one
  | 'young' | 's7' | 's30' | 's100' // streak under 7 days, or at least this long
  | 'perfect' | 'frozen' | 'repair' | 'lastrepair'
  | 'early' | 'owl' | 'chest' // a bonus chest can still be earned now
  | 'boost' | 'boosting' | 'freezable' | 'fewfreezes' // can afford a boost, has one on, can afford a freeze, holds fewer than 2
  | 'final' | 'm30' | 'm15' | 'm5' // the emergency reminder, and the minutes left when it comes
  | 'd2' | 'd3' | 'd4' | 'd5' | 'd6' | 'd7' // exactly this many days since the last lesson
  | 'gone' | 'long' // at least 2 or 3 days
  | 'back'
  | 'league' | 'friend' | 'badge' // Ahoj has none of these yet, so these messages wait

export interface Message {
  id: number
  category: Category
  text: string
  when: Condition[]
}

type Line = [text: string, ...when: Condition[]]

const lines: [Category, Line[]][] = [
  // 1-10
  ['friendly', [
    ['Dobré ráno! Ready to learn something new?', 'morning'],
    ['Your Slovak lesson is waiting, fresh as a warm rožok.'],
    ["Let's make today a little more slovenský."],
    ['Got päť minút for some Slovak?'],
    ['A little practice goes a long way. Pomaly, ale isto: slowly but surely.'],
    ['Ready for your daily dose of slovenčina?'],
    ["Let's get those brain cells moving! Poďme!"],
    ["Today's lesson is ready whenever you are. So is the kofola."],
    ['Another deň, another chance to get better.'],
    ["Ahoj{, name}! Let's learn a few new words."],
  ]],
  // 11-20
  ['streak', [
    ['{streak} days! Guard that streak like Spiš Castle.'],
    ["You've climbed too high to stop now. The chata is just ahead."],
    ['Your streak needs you today. Prosím!'],
    ['Just one lesson to reach {goal} days! Poď!', 'milestone'],
    ["Don't let {streak} days of progress roll down the hill.", 's30', 'loss'],
    ['Keep that krásny streak alive!'],
    ['Your {goal}-day milestone is getting closer. Only {left} days to go.'],
    ['One more deň. One more small victory.'],
    ['Your streak is counting on you. Raz, dva, tri…'],
    ["You've come too far to give up today. Even Kriváň has a last hard bit."],
  ]],
  // 21-30
  ['guilt', [
    ['Hej… did you forget about me?'],
    ["I've been waiting for our lesson. My čaj went cold."],
    ['I thought we had plans today. I even made bryndzové halušky.'],
    ['Is everything v poriadku between us?'],
    ['I saved you a lesson. And the last parená buchta.'],
    ["You haven't visited me today. I swept the nest and everything."],
    ['I was looking forward to seeing you. Škoda.'],
    ["I'm still here, whenever you're ready. Storks are patient."],
    ['Remember when we used to practise together? To boli časy.', 'gone'],
    ['I miss our little slovenčina sessions.'],
  ]],
  // 31-40
  ['passive', [
    ['Zaujímavé. Still no lesson today.'],
    ["Oh, so we're doing this again. No dobre."],
    ["I'm sure you're very busy. 👀 Samozrejme."],
    ['Another day of ignoring your favourite bocian?'],
    ["Take your time. I've got celý deň."],
    ['Apparently, päť minút is a lot to ask.'],
    ["Your Slovak isn't going to learn itself."],
    ["I'll pretend I didn't see you ignore me. Nič sa nestalo."],
    ['We both know you have päť minút.'],
    ["Guess I'll just stand here on one leg and wait."],
  ]],
  // 41-50
  ['urgent', [
    ['🚨 Pozor! Your streak is in danger!', 'loss'],
    ['Only 30 minutes remaining! Rýchlo!', 'm30'],
    ['Polnoc is close, and your streak is still out in the Tatras.', 'loss'],
    ['This is your last chance today! Posledná šanca!', 'final'],
    ['Rýchlo! Save your {streak}-day streak.', 'loss'],
    ['Time is running out{, name}! The last bus leaves at midnight.'],
    ['One lekcia could save everything.', 'loss'],
    ['Your streak expires in 15 minutes! Poď, poď!', 'm15', 'loss'],
    ["We're officially in emergency mode. Even the Tatra marmots are whistling."],
    ['Päť minút left. Go, go, go!', 'm5'],
  ]],
  // 51-60
  ['dramatic', [
    ["I made this lesson especially for you. 🥺 Domáca, like babka's."],
    ["I'm trying to stay positive here. Snažím sa."],
    ['My little stork heart is breaking. Ach jaj.'],
    ['Was it something I said? Was it my accent?'],
    ['I believed in us. Naozaj.'],
    ['Even my feathers are feeling smutné.'],
    ['I thought learning spolu meant something.'],
    ["It's getting lonely up here on the chimney."],
    ["Please tell me you haven't forgotten me. Prosím."],
    ["I'm running out of happy faces. This is the last one. 🙂"],
  ]],
  // 61-70
  ['competition', [
    ["You've dropped to {rank} place! Ach nie!", 'league'],
    ['Someone just passed you on the leaderboard. Like a Škoda on the D1.', 'league'],
    ["You're only {gap} XP away from first place! Prvé miesto!", 'league'],
    ["You're entering the demotion zone. Pozor, schody!", 'league'],
    ['Protect your Diamond League position! Hold it like a hrad.', 'league'],
    ['The competition is heating up like a pot of kapustnica.', 'league'],
    ['One lesson could put you back in the top 3. Do toho!', 'league'],
    ['Your rival just earned another {gap} XP. Just saying.', 'league'],
    ['Only 2 hours until the league ends! Posledné kolo!', 'league'],
    ['Ready to reclaim your position? Poďme na to!', 'league'],
  ]],
  // 71-80
  ['friends', [
    ['Your friend is waiting for you! Haló?', 'friend'],
    ["{friend} finished their half of today's challenge. Teraz ty!", 'friend'],
    ["Don't leave your learning partner standing at the zastávka.", 'friend'],
    ['Your shared streak needs your help. Pomoc!', 'friend'],
    ['{friend} just sent you a reminder. And a pozdrav.', 'friend'],
    ['Your friend believes in you! Verí ti.', 'friend'],
    ["You're 2 lessons away from completing your Friends Quest. Už len dve!", 'friend'],
    ['Someone just congratulated you! Gratulujem!', 'friend'],
    ['Your teammate sent you an XP boost. Say ďakujem!', 'friend'],
    ["Let's finish this challenge together. Spolu!", 'friend'],
  ]],
  // 81-90
  ['rewards', [
    ['Your double XP boost is ready in the Shop! Dvojité body!', 'boost'],
    ['Claim your reward before polnoc. One lesson is enough.', 'owl'],
    ['A new challenge is open: {unit}.'],
    ['Your morning reward is waiting. Dobré ráno!', 'early'],
    ['Complete one more lesson for a surprise. Prekvapenie!', 'chest'],
    ['Only {xpLeft} XP until your next achievement! Mudrc, the wise one.'],
    ['Your treasure chest opens with one lesson tonight. Poklad!', 'owl'],
    ["A bonus reward is waiting for you in today's quests. Bonus!"],
    ['Double XP is running out! Rýchlo!', 'boosting'],
    ["You're one step away from your monthly badge. Ešte krok!", 'badge'],
  ]],
  // 91-100
  ['away', [
    ["It's been a while. Ako sa máš?", 'long'],
    ['Your lessons are still here, right where you left them.', 'gone'],
    ["We haven't seen you in {days} days. The nest is quiet.", 'long'],
    ['Starting again is easier than you think. Just say ahoj.', 'long'],
    ['I miss the progress we were making. Slovo po slove.', 'long'],
    ['Should I keep saving your spot? It has a view of the Tatras.', 'd6'],
    ['Maybe you need a little more time. V pohode.', 'd6'],
    ["I don't want to bother you any more. Prepáč.", 'd6'],
    ["I'll give you some space. I'm flying south for a bit.", 'd6'],
    ["I'll stop sending reminders for now. Come back anytime. 💚 Ahoj!", 'd7'],
  ]],
  // 101-110, Slovakia
  ['friendly', [
    ['🇸🇰 {name, }five minutes closer to speaking Slovak!'],
    ["🏰 Even Spiš Castle wasn't built in a day."],
    ['🥟 Can you order bryndzové halušky without switching to English yet?'],
    ["🏔️ The High Tatras can wait. Your lesson can't."],
  ]],
  ['passive', [['👀 Still using Google Translate at Tesco?']]],
  ['friendly', [["☕ Finish today's lesson before your second espresso.", 'morning']]],
  ['passive', [['😭 Another day of saying nehovorím po slovensky?']]],
  ['streak', [['🔥 Protect your {streak}-day Slovak streak!']]],
  ['passive', [['🐻 Even the bears in the Tatras know more Slovak than you.']]],
  ['friendly', [['🇸🇰 Imagine understanding everything around you in {city}.']]],
  // 111-118, the seven days and the return
  ['friendly', [["Ready for today's lesson? Poďme!"]]],
  ['guilt', [['I missed you yesterday. Včera was so quiet.', 'd2']]],
  ['guilt', [['Did you forget about me? Haló?', 'd3']]],
  ['passive', [["So we're taking a prestávka, apparently.", 'd4']]],
  ['dramatic', [['I thought we had something special. Like bryndza and halušky.', 'd5']]],
  ['away', [
    ['Maybe you need some space. The Tatras have plenty.', 'd6'],
    ["I'll stop reminding you for now. The nest stays warm. Maj sa!", 'd7'],
    ["YOU'RE BACK! I knew you'd return! Vitaj späť!", 'back'],
  ]],
  // 119-148
  ['friendly', [
    ['Dobrý deň! One lesson, one coffee, hotovo.'],
    ['Three new words before lunch? Dobrú chuť!', 'midday'],
    ["You already know {word}. Let's add a few more."],
    ['Next up: {unit}. Zvládneš to!'],
    ['{due} words are ready for a quick review. Opakovanie!'],
    ['Monday again. Start it in Slovak: pondelok.', 'mon'],
    ["It's streda, the middle of the week. Halfway up the hill!", 'wed'],
    ['Piatok! One lesson, then the weekend.', 'fri'],
    ['Víkend! No rush, just a little Slovak.', 'weekend'],
    ['Nedeľa is for soup and one small lesson.', 'sun'],
    ['Snow on the Tatras, Slovak on your phone.', 'winter'],
    ['Spring is here, and so are the storks. Ready?', 'spring'],
    ['Too hot to think? Just a short lesson in the shade, then.', 'summer'],
    ["Mushroom season! Let's pick a few words too.", 'autumn'],
    ["Going to Slovakia? Learn to ask the way before you're lost.", 'travel'],
    ['Imagine ordering your káva without pointing.'],
    ['Your next family chat could have one more Slovak sentence.', 'family'],
    ["Say one new thing in Slovak at work tomorrow. Let's find it.", 'work'],
    ['Everyday Slovak for everyday life. Shall we?', 'living'],
    ['One lesson, just for fun. Len tak.', 'fun'],
    ['Small steps get you to the top of Rysy too.'],
    ["Nobody learned Bratislava's tram map in a day either."],
    ['Your stork is ready. Your lesson is ready. Si na rade!'],
    ["What's Slovak for one more? Ešte jednu! Let's do it."],
    ['Ľ, ĺ, ŕ, ô: four good reasons to practise today.'],
    ['Dobrý večer! A quiet lesson before bed?', 'evening'],
    ['Waiting for a train? There is time for a lesson.'],
    ['Hungry? Learning food words always helps. Mňam!'],
    ['Somewhere, a babka would be very proud of you.'],
    ['One lesson today, and tomorrow feels easier. Uvidíš!'],
  ]],
  // 149-178
  ['streak', [
    ['{streak} days in a row. Klobúk dole!', 's7'],
    ['Every day another stone. Your streak is turning into a castle.', 's7'],
    ['Your streak runs as steadily as an old Tatra tram.', 's7'],
    ['{streak} days strong. Silný ako medveď!', 's7'],
    ["More than a month of Slovak. Don't stop at the good part.", 's30'],
    ['{streak} days. People get statues for less.', 's100'],
    ["Tomorrow you'll be glad you did it dnes."],
    ['One small lesson keeps {streak} days alive.'],
    ['Your flame is still burning. Add one more log.'],
    ['{left} more days, and a present is waiting at {goal}.'],
    ['Today makes {goal}! Your gems are ready.', 'milestone'],
    ['Not one snowflake on this streak. Keep it perfect!', 'perfect'],
    ['A new streak is like new boots: wear it every day.', 'young'],
    ['Day {next} is waiting for you. Ide to!'],
    ['Keep the rhythm. Even the fujara needs practice.'],
    ['Your streak asked about you. It says ahoj.'],
    ['Brr! A freeze saved your {streak}-day streak. Do a lesson to warm it up.', 'frozen'],
    ["Your streak spent yesterday in the snow. It's fine. Come and fetch it.", 'frozen'],
    ['Zima! One freeze used, streak saved.', 'frozen'],
    ['I put a woolly hat on your streak. It survived the night.', 'frozen'],
    ['Your streak is frozen like Štrbské pleso, and just as pretty.', 'frozen'],
    ['Saved by your last freeze. Tonight it needs you.', 'frozen', 'loss'],
    ['Your streak fell down. {lessons}, and it stands again. Do toho!', 'repair'],
    ["It's not lost yet. {lessons}, and your old streak returns.", 'repair'],
    ["Everyone slips on the trail. {lessons}, and you're back up.", 'repair'],
    ["Your streak is in the workshop. {lessons}, and it's fixed.", 'repair'],
    ['Good news: you can still win your streak back. Ešte nie je koniec!', 'repair'],
    ['Mountain rescue is ready for your streak. All it needs: {lessons}.', 'repair'],
    ['Your old streak is at the lost property office. The fee: {lessons}.', 'repair'],
    ['Last day to win your streak back! Posledný deň!', 'lastrepair'],
  ]],
  // 179-194
  ['guilt', [
    ["I told the other storks about you. They'd love to meet you."],
    ['I kept your seat by the window.'],
    ['I practised my dobrý deň all morning. Nobody came.'],
    ["Your lesson keeps asking when you'll be home."],
    ['I baked. Well, I tried. Príď!'],
    ['I looked at the door again. Just the wind.'],
    ['We were at {unit}. I put a feather in the page.'],
    ["You said you'd be back. I believe you."],
    ['My nest has room for two and a phone.'],
    ['I learned a new joke. It only works in Slovak.'],
    ["I've been saying ŕ to myself all evening. It's not the same.", 'evening'],
    ['The kettle is on, the words are out, and you are…?'],
    ['I waved. Maybe you were looking the other way.'],
    ["No pressure. I'm only standing here with a suitcase full of verbs."],
    ["Even the neighbour's cat asked where you are."],
    ['I ironed all your accents today. Every mäkčeň.'],
  ]],
  // 195-210
  ['passive', [
    ['Nice phone. Does it also open Ahoj?'],
    ['I hear other apps are very interesting. Fajn.'],
    ["Fine. I'll decline the nouns myself."],
    ["Six cases, and they won't learn themselves. Ani jeden."],
    ['Of course the laundry comes first. Naturally.'],
    ["Oh look, it's already {weekday}. How time flies. And I'm the bird."],
    ['The word for tomorrow is zajtra. You seem to like it.'],
    ["Nevadí. I'll teach the pigeons instead."],
    ["Later is neskôr. You're welcome."],
    ['Interesting plan: learning Slovak without Slovak.'],
    ["I'm not angry. I'm just standing here very loudly."],
    ['Your excuse, in Slovak, please.'],
    ['Do you know the word hneď? It means right now.'],
    ['The remote control is closer than I am. I understand.'],
    ['Another evening without ť. How do you cope?', 'evening'],
    ["I'd whistle, but storks can only clatter. Klap, klap."],
  ]],
  // 211-224
  ['urgent', [
    ['Pozor, pozor! {streak} days end at midnight.', 'loss'],
    ['The clock on the tower is getting louder. Tik-tak.'],
    ['No freeze left tonight. Only you can save this streak.', 'loss'],
    ['Horí! Your streak needs a lesson before midnight.', 'loss'],
    ['Put the kettle down. One lesson, now!'],
    ["Your streak is on the edge of a cliff, and it's windy.", 'loss'],
    ['The last train to day {next} leaves before midnight. Nastupovať!'],
    ['This is not a cvičenie. Well, it is. Do one!'],
    ['Sirens, lights, stork. One lesson, please.'],
    ['Today is almost včera. Quick!'],
    ['{streak} days against one evening on the sofa. Choose!', 'loss'],
    ["SOS from your streak. It can't swim.", 'loss'],
    ["Midnight won't wait. Rýchlo!"],
    ['One lesson before bed, and we both sleep well. Dobrú noc!'],
  ]],
  // 225-240
  ['dramatic', [
    ['I wrote you a poem. It has one word: príď.'],
    ["I'm standing in the rain. Symbolically."],
    ['Tell my story. In Slovak, if possible.'],
    ["I've started talking to the chimney."],
    ['Storks always come back. I thought people did too.', 'gone'],
    ['I played the fujara for you. Only sad notes.'],
    ['Somewhere in the Tatras, a small tear falls. Kvap.'],
    ['I packed my suitcase. Then I unpacked it. Then I packed it again.'],
    ['The nest has never felt so big.'],
    ['I called you across the lake. Only the echo answered.'],
    ["My scarf is wet. It isn't rain."],
    ["I've written you three letters. They all begin with Ahoj."],
    ['Is this how it ends? Between two other apps?'],
    ["I'll be brave. Budem statočný."],
    ["If you need me, I'll be looking out of the window. Dramatically."],
    ['Hviezdoslav would have written a verse about this.'],
  ]],
  // 241-265
  ['rewards', [
    ['Ranné vtáča ďalej doskáče! One lesson opens the early bird chest.', 'early'],
    ['One lesson before noon, and the chest is yours.', 'early'],
    ['30 gems for one morning lesson. Not bad before coffee.', 'early'],
    ['The morning chest closes at noon. Then comes obed.', 'early'],
    ['One lesson tonight opens the night owl chest.', 'owl'],
    ['30 gems are waiting for night owls. Hú, hú!', 'owl'],
    ['The evening chest closes at midnight. Stihneš to!', 'owl'],
    ['An evening lesson, a painted chest, 30 gems. Pekný večer!', 'owl'],
    ["Nočná sova? There's a chest for that.", 'owl'],
    ['Three fresh quests are waiting. Tri!'],
    ["Finish and collect all of today's quests to get a streak freeze.", 'fewfreezes'],
    ["Gems don't collect themselves. I tried, with my beak."],
    ["You have {gems} gems. Today's quests bring more."],
    ['You have enough gems for a freeze. It could save your streak one day.', 'freezable'],
    ['Boost time? You have the gems for double XP.', 'boost'],
    ['Finish {unit} and get a postcard from Slovakia.'],
    ['A lesson without mistakes earns 5 extra XP. Skús to!'],
    ["Today's goal: {goalXp} XP. Poďme!"],
    ['Every lesson polishes a badge. This one is called Usilovný.'],
    ['Learn on both days of the weekend for the Víkendár badge.', 'sat'],
    ['Your stork has polished the gems. Come and see.'],
    ['XP tastes almost as good as a horalka.'],
    ['A reward a day keeps the grammar away. No, wait.'],
    ['Treasure hunters wanted. Bring your Slovak.'],
    ['No mistakes today? The Ostrostrelec badge is watching.'],
  ]],
  // 266-300
  ['away', [
    ['Včera we missed each other. How about today?', 'd2'],
    ["One day off is fine. Let's go on.", 'd2'],
    ["Yesterday's lesson is still fresh. Unlike yesterday's rožok.", 'd2'],
    ["Let's pick up where we stopped: {unit}.", 'd2'],
    ['Rested? Good. Ideme ďalej!', 'd2'],
    ['Tri dni! The words miss your voice.', 'd3'],
    ['Three days is nothing. The Danube is in no hurry either.', 'd3'],
    ["I told the words you're on holiday. They believed me.", 'd3'],
    ['One short lesson is enough to come back.', 'd3'],
    ['Haló, haló? Stork calling.', 'd3'],
    ['Your words are looking out of the window.', 'd3'],
    ['Long break? Even hockey has only two.', 'd4'],
    ['I left the light on for you. The bill is yours.', 'd4'],
    ["Four days. I've read the dictionary as far as Č.", 'd4'],
    ['Nothing to see here. Just a stork and an empty chair.', 'd4'],
    ['Should I ask the village loudspeaker to call your name?', 'd4'],
    ["Five days. I've written a ballad. It has eleven verses.", 'd5'],
    ['The halušky are cold. The bryndza is crying.', 'd5'],
    ['I stood on one leg so long that I forgot about the other.', 'd5'],
    ['Once upon a time there were a stork and a learner…', 'd5'],
    ['Every good fairy tale ends well. What about ours?', 'd5'],
    ["It's all right. Every long trail has a rest day.", 'd6'],
    ['No hard feelings. Nič sa nedeje.', 'd6'],
    ["I'll be quieter now. Pššt.", 'd6'],
    ["Take the time you need. Slovak isn't going anywhere.", 'd6'],
    ["One more message tomorrow, then I'll let you rest.", 'd6'],
    ['This is my last reminder. Your progress is safe. Ahoj!', 'd7'],
    ["I'm flying south. Your words stay here, safe and dry.", 'd7'],
    ['No more reminders from me. The door stays open. Dovidenia!', 'd7'],
    ["Goodbye for now. One lesson, and I'm back. Maj sa pekne!", 'd7'],
    ["I'll let you rest. When you open Ahoj, I'll be here. Zatiaľ!", 'd7'],
    ["Vitaj späť! Nothing is lost. Let's go on.", 'back'],
    ["You're here! I just put the kettle on. Čaj?", 'back'],
    ["Hurá! The stork is dancing. Don't look.", 'back'],
    ['I knew it! Come in, shoes off, slippers on.', 'back'],
  ]],
]

export const messages: Message[] = lines
  .flatMap(([category, list]) => list.map(([text, ...when]) => ({ category, text, when })))
  .map((m, i) => ({ id: i + 1, ...m }))

/** The bold line above each message. */
export const titles: Record<Category, string> = {
  friendly: 'Time for Slovak',
  streak: 'Your streak',
  guilt: 'A note from your stork',
  passive: 'Your stork, again',
  urgent: 'Streak alarm',
  dramatic: 'Stork drama',
  competition: 'Leaderboard',
  friends: 'From your friends',
  rewards: 'Something for you',
  away: 'Your stork',
}

/** The values a text needs, e.g. ["streak", "goal"]. A name is always optional. */
export const needs = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1])

export function fill(text: string, values: Record<string, string | number | undefined>) {
  const name = values.name ? String(values.name) : ''
  const out = text
    .replace('{, name}', name && `, ${name}`)
    .replace('{name, }', name && `${name}, `)
    .replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))
  return out.replace(/^(\P{L}*)(\p{L})/u, (_, before: string, first: string) => before + first.toUpperCase())
}
