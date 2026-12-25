import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { play } from '../engine/sounds'
import { bigKey, face } from './colors'
import { calm, closeChest, flyGems } from './gems'
import { GemCount } from './GemFlight'

/** The chest lands, rattles three times, each harder than the last, and bursts. In ms; the `chest-` keyframes in index.css follow this. */
const RATTLES = [520, 1000, 1480]
const BURST = 2100

/** The path's chest, drawn large, with a lid of its own so it can jump. */
function Chest({ open }: { open: boolean }) {
  return (
    <svg data-chest viewBox="0 0 32 32" className={`relative h-60 w-60 overflow-visible ${open ? 'chest-open' : 'chest-fuse'}`} aria-hidden="true">
      {open ? (
        <>
          <path d="M5 4h22l2 8H3Z" fill="#8a4b22" /><path d="M7 5.500h18l1.500 6.500h-21Z" fill="#6d3816" />
          <path d="M4 14C7 4 25 4 28 14Z" fill="#fff6c8" /><path d="M6 14c2-6 18-6 20 0Z" fill="#ffd95e" />
        </>
      ) : (
        <>
          <path className="chest-leak" d="M4 9h24v7H4Z" fill="#fff6c8" />
          <g className="chest-lid">
            <path d="M3 14v-3a7 7 0 0 1 7-7h12a7 7 0 0 1 7 7v3Z" fill="#c97a3d" /><path d="M7 5h4v9H7ZM21 5h4v9h-4Z" fill="#ffbe0b" />
          </g>
        </>
      )}
      <path d="M3 14h26v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z" fill="#a85f2c" />
      <path d="M3 14h26v3H3ZM7 17h4v12H7ZM21 17h4v12h-4Z" fill="#ffbe0b" />
      <rect x="12.500" y="13" width="7" height="8" rx="2" fill="#fff3c9" stroke="#d99100" strokeWidth="1.500" />
      <circle cx="16" cy="17" r="1.600" fill="#8a4b22" />
    </svg>
  )
}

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
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-plum-deep p-0 text-white"
    >
      <div className="chest-dusk absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex h-full max-w-lg flex-col items-center px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]">
        <span className="relative z-10 flex items-center gap-2 rounded-full bg-white px-4 py-2 font-display text-2xl font-extrabold leading-none text-ink">
          <GemCount gems={open ? to : from} />
          <span className="sr-only">gems</span>
        </span>

        <div className="my-auto flex flex-col items-center">
          <div ref={chest} className="relative">
            <div className={`chest-glow ${open ? 'chest-glow-open' : ''}`} aria-hidden="true" />
            {open && <><div className="chest-rays" aria-hidden="true" /><div className="chest-beam" aria-hidden="true" /></>}
            <Chest open={open} />
          </div>
          <p className={`relative mt-4 font-display text-5xl font-extrabold leading-tight ${open ? 'animate-pop' : 'invisible'}`}>+{to - from} gems</p>
        </div>

        <button
          type="button"
          autoFocus
          onClick={(e) => { if (open) { e.stopPropagation(); dialog.current?.close() } }}
          className={`relative z-10 ${bigKey} ${open ? 'chest-continue' : 'opacity-0'}`}
          style={{ ...face('#fff', '#c9b6f3'), color: 'var(--color-plum-deep)' }}
        >
          {open ? 'Continue' : 'Open now'}
        </button>
      </div>
      {open && <div className="chest-flash" aria-hidden="true" />}
      {children}
    </dialog>
  )
}
