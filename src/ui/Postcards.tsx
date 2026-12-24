import { useState } from 'react'
import { landmarks } from '../content/landmarks'
import { unitDone } from '../course'
import type { Section, Unit } from '../types'
import { bigKey, unitPaint } from './colors'
import { BackIcon, LockIcon } from './Icons'
import { LandmarkArt, LandmarkFigure } from './Landmark'
import { Modal } from './Modal'
import { Story } from './Story'

/** `npm run dev` shows every postcard, so all of them can be checked without finishing units. */
const collected = (unit: Unit, completed: string[]) => import.meta.env.DEV || unitDone(unit, completed)

const card = 'overflow-hidden rounded-2xl border-2 border-line bg-white p-1.5 text-center'

/** Newest postcards on the profile, with the way into the album. */
export function PostcardsPreview({ sections, completed, onOpen }: { sections: Section[]; completed: string[]; onOpen(): void }) {
  const units = sections.flatMap((s) => s.units)
  const mine = units.filter((u) => collected(u, completed))
  return (
    <section aria-labelledby="postcards-heading">
      <div className="mb-2 flex items-baseline justify-between">
        <h2 id="postcards-heading" className="text-2xl font-extrabold">Postcards</h2>
        <button type="button" onClick={onOpen} className="font-display text-lg font-bold text-sky-deep">Open album</button>
      </div>
      <button type="button" onClick={onOpen} aria-label="Open the postcard album" className="block w-full rounded-3xl border-2 border-line p-4 text-left">
        {mine.length > 0 && (
          <span className="mb-3 grid grid-cols-3 gap-2">
            {mine.slice(-3).reverse().map((u) => (
              <span key={u.id} className="rounded-2xl bg-mist p-1.5"><LandmarkArt unitId={u.id} className="w-full" /></span>
            ))}
          </span>
        )}
        <span className="block font-bold">{mine.length} of {units.length} collected</span>
        <span className="block text-[15px] font-semibold text-soft">Finish a unit to collect its landmark.</span>
      </button>
    </section>
  )
}

export function PostcardAlbum({ sections, completed, onBack }: { sections: Section[]; completed: string[]; onBack(): void }) {
  const [open, setOpen] = useState<{ id: string; index: number } | null>(null)
  return (
    <div className="px-4 py-5">
      <div className="mb-4 flex items-center gap-3">
        <button type="button" aria-label="Back to profile" onClick={onBack} className="p-1 text-soft">
          <BackIcon className="h-7 w-7" />
        </button>
        <h1 className="text-3xl font-extrabold leading-none">Postcards</h1>
      </div>
      {sections.map((s) => (
        <section key={s.id} aria-label={s.title} className="mb-8">
          <h2 className="mb-2 flex items-baseline justify-between text-2xl font-extrabold">
            {s.title}
            <span className="text-lg font-bold text-soft">{s.units.filter((u) => collected(u, completed)).length}/{s.units.length}</span>
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {s.units.map((u, i) => (
              <li key={u.id}>
                {collected(u, completed) ? (
                  <button type="button" onClick={() => setOpen({ id: u.id, index: i })} style={unitPaint(i, true)}
                    className={`${card} block h-full w-full transition-transform active:scale-95`}>
                    <span className="block rounded-xl bg-[color-mix(in_srgb,var(--c)_16%,white)] p-1"><LandmarkArt unitId={u.id} className="w-full" /></span>
                    <span lang="sk" className="block px-1 py-1.5 font-display text-[15px] font-bold leading-tight">{landmarks[u.id].sk}</span>
                  </button>
                ) : (
                  <div className={`${card} h-full border-dashed`}>
                    <span className="relative block rounded-xl bg-mist p-1">
                      <LandmarkArt unitId={u.id} className="w-full opacity-15 brightness-0" />
                      <LockIcon className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-soft" />
                    </span>
                    <span className="block px-1 py-1.5 text-[15px] font-bold leading-tight text-soft">Finish unit {i + 1}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {open && (
        <Modal label={landmarks[open.id].en} style={unitPaint(open.index, true)} onClose={() => setOpen(null)}>
          <LandmarkFigure unitId={open.id} />
          <Story unitId={open.id} />
          <form method="dialog" className="sticky bottom-0 z-10 border-t-2 border-line bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><button className={bigKey}>Close</button></form>
        </Modal>
      )}
    </div>
  )
}
