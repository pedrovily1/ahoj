import { landmarks } from '../content/landmarks'
import { speak } from '../engine'
import { hints } from '../engine/vocab'
import { SpeakerIcon } from './Icons'
import { Tappable } from './Tappable'

/** Drawing for a unit. Static file, so 88 drawings never enter the bundle. */
export function LandmarkArt({ unitId, className = '' }: { unitId: string; className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}landmarks/${unitId}.svg`}
      alt=""
      width={240}
      height={200}
      loading="lazy"
      className={`h-auto ${className}`}
    />
  )
}

/** The drawing at full size with its name (spoken), a fact and the place. Takes its colour from --c. */
export function LandmarkFigure({ unitId }: { unitId: string }) {
  const { sk, en, fact, place } = landmarks[unitId]
  return (
    <figure className="bg-[color-mix(in_srgb,var(--c)_14%,white)] px-5 pb-6 pt-4">
      <LandmarkArt unitId={unitId} className="mx-auto w-full max-w-72" />
      <figcaption className="mt-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => speak(sk)}
            aria-label={`Listen to ${sk}`}
            className="key grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white"
          >
            <SpeakerIcon />
          </button>
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-extrabold leading-tight"><Tappable parts={hints(sk)} /></h3>
            <p className="font-bold leading-snug">{en}</p>
          </div>
        </div>
        <p className="mt-3 text-base font-medium leading-relaxed">{fact}</p>
        <p className="mt-1 text-[15px] font-bold text-soft">{place}</p>
      </figcaption>
    </figure>
  )
}

/** The unit's landmark beside the path. Opens the guidebook once the unit has one. */
export function PathLandmark({ unitId, onOpen }: { unitId: string; onOpen?: () => void }) {
  const { sk } = landmarks[unitId]
  const body = (
    <>
      <LandmarkArt unitId={unitId} className="w-full" />
      <span lang="sk" className="mx-auto mt-1 block max-w-40 text-balance font-display text-[15px] font-bold leading-[1.15] text-[color-mix(in_srgb,var(--unit)_55%,var(--color-ink))]">
        {sk}
      </span>
    </>
  )
  const place = 'absolute -top-4 right-3 z-[1] w-[44vw] max-w-52 text-center'
  if (!onOpen) return <div className={place}>{body}</div>
  return (
    <button type="button" onClick={onOpen} aria-label={`${sk}: open guidebook`} className={`${place} rounded-3xl transition-transform active:scale-95`}>
      {body}
    </button>
  )
}
