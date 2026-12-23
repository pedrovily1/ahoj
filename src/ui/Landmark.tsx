import { landmarks } from '../content/landmarks'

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
