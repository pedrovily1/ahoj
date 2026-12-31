import { useState } from 'react'
import { landmarks } from '../content/landmarks'
import { unitDone } from '../course'
import { useSetting } from '../settings'
import type { Section } from '../types'
import { bigKey, unitPaint } from './colors'
import { BackIcon, LockIcon } from './Icons'
import { LandmarkArt, LandmarkFigure } from './Landmark'
import { Modal } from './Modal'
import { Story } from './Story'

const card = 'overflow-hidden rounded-2xl border-2 border-line bg-white p-1.5 text-center'

/** Newest postcards on the profile, with the way into the album. */
export function PostcardsPreview({ sections, completed, onOpen }: { sections: Section[]; completed: string[]; onOpen(): void }) {
  const units = sections.flatMap((s) => s.units)
  const collected = units.filter((u) => unitDone(u, completed))
  return (
    <section aria-labelledby="postcards-heading">
      <div className="mb-2 flex items-baseline justify-between">
        <h2 id="postcards-heading" className="text-2xl font-extrabold">Postcards</h2>
        <button type="button" onClick={onOpen} className="text-lg font-bold text-wine">Open album</button>
      </div>
      <button type="button" onClick={onOpen} aria-label="Open the postcard album" className="block w-full text-left">
        {collected.length > 0 && (
          <span className="mb-3 mt-4 flex justify-around border-t-2 border-ink px-2">
            {collected.slice(-3).reverse().map((u, i) => (
              <span key={u.id} className={`relative -mt-1 w-[30%] border-2 border-seam bg-white p-1.5 pt-3 ${['rotate-2', '-rotate-2', 'rotate-1'][i]}`}>
                <span className="absolute -top-3 left-1/2 h-6 w-1.5 -translate-x-1/2 rounded-sm bg-ochre" />
                <LandmarkArt unitId={u.id} className="w-full" />
              </span>
            ))}
          </span>
        )}
        <span className="block font-bold">{collected.length} of {units.length} collected</span>
        <span className="block text-[15px] font-semibold text-soft">Finish a unit to collect its landmark.</span>
      </button>
    </section>
  )
}

export function PostcardAlbum({ sections, completed, onBack }: { sections: Section[]; completed: string[]; onBack(): void }) {
  const [open, setOpen] = useState<{ id: string; index: number } | null>(null)
  const dev = useSetting('dev')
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
            <span className="text-lg font-bold text-soft">{s.units.filter((u) => unitDone(u, completed)).length}/{s.units.length}</span>
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {s.units.map((u, i) => (
              <li key={u.id}>
                {dev || unitDone(u, completed) ? (
                  <button type="button" onClick={() => setOpen({ id: u.id, index: i })} style={unitPaint(i, true)}
                    className={`${card} block h-full w-full transition-transform active:scale-95`}>
                    <span className="block rounded-xl bg-[color-mix(in_srgb,var(--c)_16%,white)] p-1"><LandmarkArt unitId={u.id} className="w-full" /></span>
                    <span lang="sk" className="block px-1 py-1.5 text-[15px] font-bold leading-tight">{landmarks[u.id].sk}</span>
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
          <form method="dialog" className="sticky bottom-0 z-10 border-t-2 border-line bg-cream p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><button className={bigKey}>Close</button></form>
        </Modal>
      )}
    </div>
  )
}
