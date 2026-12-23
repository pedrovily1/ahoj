import { speak } from '../engine'
import type { Exercise, Unit } from '../types'
import { SpeakerIcon } from './Icons'

function Say({ sk }: { sk: string }) {
  return (
    <button type="button" onClick={() => speak(sk)} aria-label={`Listen to ${sk}`} className="shrink-0 rounded-xl p-1 text-(--c)">
      <SpeakerIcon />
    </button>
  )
}

function Row({ exercise: e }: { exercise: Exercise }) {
  switch (e.kind) {
    case 'choice':
      return (
        <>
          <p className="font-extrabold">{e.prompt}</p>
          <p>
            {e.choices.map((c, i) => (
              <span key={i} className={i === e.answer ? 'font-extrabold text-leaf-deep' : 'text-soft'}>
                {i > 0 && ' · '}
                {i === e.answer && '✓ '}
                {c}
              </span>
            ))}
          </p>
        </>
      )
    case 'match':
      return <p>{e.pairs.map(([sk, en]) => `${sk} = ${en}`).join(' · ')}</p>
    case 'translate':
      return (
        <>
          <p className="flex items-center gap-1 font-extrabold">
            {e.from === 'sk' && <Say sk={e.prompt} />}
            {e.prompt}
          </p>
          <div className="flex items-center gap-1">
            {e.from === 'en' && <Say sk={e.answers[0]} />}
            <p>{e.answers.join(' / ')}</p>
          </div>
        </>
      )
    case 'speak':
      return <p>{e.sk} = {e.en}</p>
    case 'listen':
      return (
        <>
          <p className="flex items-center gap-1 font-extrabold">
            <Say sk={e.sk} />
            {e.sk}
          </p>
          <p>{e.answers.join(' / ')}</p>
        </>
      )
  }
}

/** Developer mode: everything a unit can ask, with its answers. */
export function ExerciseList({ unit }: { unit: Unit }) {
  const levels = unit.nodes.flatMap((n) => (n.kind === 'level' ? [n] : []))
  return (
    <section aria-labelledby="guidebook-exercises-heading" className="space-y-3">
      <h3 id="guidebook-exercises-heading" className="text-2xl font-extrabold">All exercises</h3>
      {levels.map((level, l) => (
        <details key={level.id} className="rounded-2xl border-2 border-line px-4 py-3">
          <summary className="cursor-pointer font-display text-lg font-bold">
            Level {l + 1}: {level.title} ({level.pool.length})
          </summary>
          <ol className="mt-2 divide-y-2 divide-line text-[15px] font-semibold leading-snug">
            {level.pool.map((e, i) => (
              <li key={i} className="py-2.5">
                <span className="text-xs font-extrabold uppercase text-soft">{i + 1} {e.kind}{e.kind === 'translate' && ` from ${e.from}`}</span>
                <Row exercise={e} />
              </li>
            ))}
          </ol>
        </details>
      ))}
    </section>
  )
}
