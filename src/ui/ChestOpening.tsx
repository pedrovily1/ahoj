import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { play } from '../engine/sounds'
import { Chest } from './Chest'
import { bigKey, pale } from './colors'
import { calm, closeChest, flyGems } from './gems'
import { GemCount } from './GemFlight'
import { Ground } from './LessonArt'

/** The chest lands, rattles three times, each harder than the last, and bursts. In ms; the `chest-` keyframes in index.css follow this. */
const RATTLES = [520, 1000, 1480]
const BURST = 2100

/** The folk sun, wide and in the colours of the night, coming up behind the open chest. */
const Sunrise = () => (
  <div aria-hidden="true" className="absolute left-1/2 top-1/2 -ml-[min(75vw,24rem)] -mt-[min(75vw,24rem)] h-[min(150vw,48rem)] w-[min(150vw,48rem)] animate-pop">
    <svg viewBox="-40 -40 80 80" className="sun h-full w-full">
      {Array.from({ length: 16 }, (_, i) => <path key={i} d="M-3.600-22 0-39 3.600-22Z" transform={`rotate(${i * 22.5})`} fill="var(--color-honey)" />)}
      <circle r="21" fill="var(--color-cherry)" />
      <circle r="18.500" fill="none" stroke="var(--color-honey)" strokeWidth="0.700" strokeDasharray="1.500 1.406" />
    </svg>
  </div>
)

/** Opening a chest on the path, over the whole screen. The gems are saved already, so leaving early loses nothing. `children` draws the flying gems. */
export function ChestOpening({ from, to, children }: { from: number; to: number; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const chest = useRef<HTMLDivElement>(null)
  const burst = useRef(false)
  const [open, setOpen] = useState(false)

  const openNow = useCallback(() => {
    const box = chest.current?.getBoundingClientRect()
    if (burst.current || !box) return
    burst.current = true
    setOpen(true)
    play('burst')
    flyGems(from, to, box.x + box.width / 2, box.y + box.height * 0.35, true)
  }, [from, to])

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
    const still = calm()
    const timers = still ? [] : RATTLES.map((at) => setTimeout(() => { if (!burst.current) play('rattle') }, at))
    timers.push(setTimeout(openNow, still ? 0 : BURST))
    return () => timers.forEach(clearTimeout)
  }, [openNow])

  return (
    <dialog
      ref={dialog}
      aria-label="Opening your chest"
      onClose={closeChest}
      onClick={openNow}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-wine p-0 text-white"
    >
      <div className="relative flex h-full flex-col text-center">
        <span className="relative z-10 mx-auto mt-[max(1rem,env(safe-area-inset-top))] flex items-center gap-2 rounded-full bg-white px-4 py-2 font-folk text-2xl leading-none text-ink">
          <GemCount gems={open ? to : from} />
          <span className="sr-only">gems</span>
        </span>

        <div ref={chest} className="relative mx-auto -mb-1 mt-auto">
          {open ? <Sunrise /> : <div className="chest-glow" aria-hidden="true" />}
          <Chest open={open} className={`relative h-[min(17rem,36dvh)] w-[min(17rem,36dvh)] ${open ? 'chest-open' : 'chest-fuse'}`} />
        </div>
        <div className="relative"><Ground className="h-10 short:h-7" /></div>

        <div className="relative bg-wine-deep px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 short:pb-4 short:pt-3">
          <p className={`folk-type text-5xl leading-tight short:text-4xl ${open ? 'animate-pop' : 'invisible'}`}>+{to - from} gems</p>
          <button
            type="button"
            autoFocus
            onClick={(e) => { if (open) { e.stopPropagation(); dialog.current?.close() } }}
            className={`mx-auto mt-6 max-w-lg short:mt-3 ${bigKey} ${open ? 'chest-continue' : 'opacity-0'}`}
            style={{ ...pale('wine'), animationDelay: '0.9s' }}
          >
            {open ? 'Continue' : 'Open now'}
          </button>
        </div>
      </div>
      {open && <div className="opacity-50" aria-hidden="true"><div className="chest-flash" /></div>}
      {children}
    </dialog>
  )
}
