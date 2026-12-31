import { useState } from 'react'
import { device, storkNote, type Note } from '../reminders'
import type { Mood } from '../reminders/moods'
import { stamp } from '../reminders/plan'
import { getReminders, setReminders, updateReminders, useReminders } from '../reminders/store'
import type { Progress, Section } from '../types'
import { bigKey, paint } from './colors'
import { Ground, Hills } from './LessonArt'
import { MoodStork } from './MoodStork'
import { Modal } from './Modal'

/** The stork on its ribbon, across the top of the sheet. */
const Perch = ({ mood }: { mood: Mood }) => (
  <div aria-hidden="true">
    <div className="relative overflow-hidden pt-5 short:pt-3">
      <Hills className="-mb-8" />
      <MoodStork mood={mood} className="relative mx-auto -mb-2 h-44 short:h-32" />
    </div>
    <Ground />
  </div>
)

/** Asks once, after the first lesson. Android's own question only follows a yes. */
export function ReminderQuestion({ onClose, test = false }: { onClose(): void; test?: boolean }) {
  const [refused, setRefused] = useState(false)
  function answer(perDay: 0 | 2) {
    if (!test) {
      updateReminders({ asked: true })
      setReminders({ perDay })
    }
    onClose()
  }
  async function yes() {
    if (test || await device()?.askNotify()) answer(2)
    else setRefused(true)
  }
  return (
    <Modal label="Reminders" onClose={() => (refused ? onClose() : answer(0))}>
      <Perch mood={refused ? 'concerned' : 'encouraging'} />
      <div className="p-5 text-center short:py-3">
        <h2 className="text-3xl font-extrabold leading-tight">{refused ? 'Android said no' : 'Shall I remind you tomorrow?'}</h2>
        <p className="mx-auto mt-2 max-w-80 text-lg font-semibold leading-snug text-soft">
          {refused ? 'Notifications for Ahoj are off. You can turn them on in the Android settings.'
            : 'At most twice a day, never at night, and only until your lesson is done. Change it anytime in your profile.'}
        </p>
        <button type="button" className={`${bigKey} mt-5`} style={paint('wine')} onClick={() => (refused ? (device()?.notifySettings(), answer(2)) : void yes())}>
          {refused ? 'Open settings' : 'Yes, remind me'}
        </button>
        <button type="button" className="mt-2 w-full py-3 text-lg font-bold text-wine" onClick={() => answer(0)}>No, thanks</button>
      </div>
    </Modal>
  )
}

export function StorkNote({ note, onClose }: { note: Note; onClose(): void }) {
  return (
    <Modal label="A word from your stork" onClose={onClose}>
      <Perch mood={note.mood} />
      <div className="p-5 text-center">
        <p className="mx-auto max-w-80 text-2xl font-extrabold leading-snug">{note.text}</p>
        <button type="button" className={`${bigKey} mt-5`} style={paint('wine')} onClick={onClose}>Poďme!</button>
      </div>
    </Modal>
  )
}

/** What the stork has to say on the home screens of the Android app. */
export function StorkVisit({ progress, sections }: { progress: Progress; sections: Section[] }) {
  const { asked } = useReminders()
  const [note, setNote] = useState(() => (device() ? storkNote(progress, sections) : null))
  if (!device()) return null
  if (note) {
    return <StorkNote note={note} onClose={() => {
      updateReminders({ greeted: stamp(new Date()).slice(0, 10) })
      setNote(null)
    }} />
  }
  if (!asked && !getReminders().settings.perDay && progress.lessonsDone > 0) return <ReminderQuestion onClose={() => updateReminders({ asked: true })} />
  return null
}
