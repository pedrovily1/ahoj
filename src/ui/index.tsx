// Owned by Antigravity (agy). Stub: replace with the real UI.
import type { ReactNode } from 'react'
import type { Lesson, Progress, Unit } from '../types'

export function Shell(props: { progress: Progress; children: ReactNode }) {
  return (
    <div>
      <header>Ahoj · {props.progress.xp} XP · {props.progress.streak}🔥</header>
      <main>{props.children}</main>
    </div>
  )
}

export function Home(props: { units: Unit[]; progress: Progress; onStart(lesson: Lesson): void }) {
  return (
    <ul>
      {props.units.flatMap((u) => u.lessons).map((l) => (
        <li key={l.id}><button onClick={() => props.onStart(l)}>{l.title}</button></li>
      ))}
    </ul>
  )
}
