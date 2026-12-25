/** Original filled, multicolour icons for Ahoj. Pass `dim` for the greyed-out version. */
import type { ReactNode } from 'react'

type IconProps = { className?: string; dim?: boolean }

function Svg({ className = 'h-7 w-7', dim, children, ...rest }: IconProps & { children: ReactNode; 'data-chest'?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} ${dim ? 'opacity-45 grayscale' : ''}`} aria-hidden="true" {...rest}>
      {children}
    </svg>
  )
}

/* ---- navigation ---- */

/** A painted Čičmany cottage. */
export function LearnIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M6 14h20v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2Z" fill="#a4623a" />
      <path d="m7 19 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2" fill="none" stroke="#fff" strokeWidth="1.400" />
      <path d="M16 2.500 1.800 14.200a1.500 1.500 0 0 0 1 2.600h26.400a1.500 1.500 0 0 0 1-2.600Z" fill="#e23d6d" />
      <path d="M16 2.500 1.800 14.200a1.500 1.500 0 0 0 1 2.600H16Z" fill="#f2608a" />
      <path d="M12.500 29v-5a3.500 3.500 0 0 1 7 0v5Z" fill="#ffbe0b" />
    </Svg>
  )
}

/** Word cards, the front one marked as known. */
export function CardsIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="9" y="3" width="19" height="22" rx="3.500" fill="#0a9f63" transform="rotate(9 18 14)" />
      <rect x="4" y="6" width="19" height="23" rx="3.500" fill="#fff" stroke="#bfe1fb" strokeWidth="1.500" />
      <path d="M8.500 12h10" stroke="#23364a" strokeWidth="2.400" strokeLinecap="round" />
      <path d="m9 20.500 3.200 3.200 6-6.500" fill="none" stroke="#0a9f63" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

export function QuestsIcon(p: IconProps) {
  return <ChestIcon {...p} open={false} />
}

/** Market stall. */
export function ShopIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 13h22v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" fill="#bfe1fb" />
      <path d="M18 18h6v11h-6Z" fill="#1c8ee8" />
      <rect x="8" y="18" width="7" height="6" rx="1" fill="#fff" />
      <path d="M5 4h22l3 9a3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0Z" fill="#fff" />
      <path d="M5 4h5.500L9 13a3.500 3.500 0 0 1-7 0ZM16 4h5.500l1.500 9a3.500 3.500 0 0 1-7 0Z" fill="#f2701d" />
    </Svg>
  )
}

export function ProfileIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="16" cy="16" r="14" fill="#7c4fe0" />
      <path d="M8 27a8.500 8.500 0 0 1 14-5l1 5a14 14 0 0 1-15 0Z" fill="#0a9f63" />
      <path d="M11.500 21v-9h7v9Z" fill="#fff" />
      <circle cx="15" cy="12" r="6.500" fill="#fff" />
      <path d="M20.500 10c4 .5 7 2 9 4-3 1.300-6.500 1.500-9 1Z" fill="#ef4b3c" />
      <circle cx="17" cy="11.500" r="1.900" fill="#23364a" />
    </Svg>
  )
}

/* ---- stats and rewards ---- */

export function FlameIcon({ halo = false, ...p }: IconProps & { halo?: boolean }) {
  return (
    <Svg {...p}>
      <path
        d="M17 2c1 5 9 8 9 17a10 10 0 0 1-20 0c0-4 2-7 4-9 0 2 1 3.500 2.500 4C12 9 14 5 17 2Z"
        fill="#f2701d" stroke={halo ? '#ffbe0b' : '#fff'} strokeWidth="2" strokeLinejoin="round"
      />
      <path d="M16.500 14c.5 3 4.500 4 4.500 8a5 5 0 0 1-10 0c0-3 4-4 5.500-8Z" fill="#ffd24a" />
    </Svg>
  )
}

/** Tatra garnet: the currency. */
export function GemIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M10 4h12l7 8-13 17L3 12Z" fill="#e23d6d" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 5 4.500 12H11ZM22 5l5.500 7H21Z" fill="#f2608a" />
      <path d="M10.500 5h11L21 12H11Z" fill="#ff9cb8" />
      <path d="M11 12h10l-5 15Z" fill="#c42a58" />
    </Svg>
  )
}

export function SnowflakeIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M16 3v26M4.700 9.500l22.600 13M27.300 9.500l-22.600 13M12 5l4 4 4-4M12 27l4-4 4 4" fill="none" stroke="#1c8ee8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

/** Streak freeze: a flame inside an ice block. */
export function FreezeIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M7 4h18l4 5v17l-4 4H7l-4-4V9Z" fill="#7cc9ff" />
      <path d="M7 4h18l4 5H3Z" fill="#c8eaff" />
      <path d="M17 9c.500 3 6 5 6 10a7 7 0 0 1-14 0c0-2.500 1-4 2.500-5.500 0 1.500.5 2.500 1.500 3 0-3 2-5.500 4-7.500Z" fill="#1c8ee8" />
      <path d="M16.500 17c.5 2 3 2.500 3 5a3.500 3.500 0 0 1-7 0c0-2 3-2.500 4-5Z" fill="#e2f4ff" />
      <path d="M6.500 12v9M6.500 24v1" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

export function LightningIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M19 2 5 18h9l-2 12 15-17h-9.500Z" fill="#ffbe0b" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" />
      <path d="M19 2 5 18h6Z" fill="#ffdc6b" />
    </Svg>
  )
}

export function TargetIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="16" cy="16" r="14" fill="#0a9f63" />
      <circle cx="16" cy="16" r="9.500" fill="#fff" />
      <circle cx="16" cy="16" r="5" fill="#0a9f63" />
    </Svg>
  )
}

export function ClockIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="16" cy="16" r="14" fill="#1c8ee8" />
      <circle cx="16" cy="16" r="10" fill="#fff" />
      <path d="M16 10v6l4 3" fill="none" stroke="#1c8ee8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

export function MedalIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 2h7l4 11h-6ZM24 2h-7l-4 11h6Z" fill="#1c8ee8" />
      <circle cx="16" cy="20" r="10" fill="#ffbe0b" />
      <circle cx="16" cy="20" r="7" fill="#ffd95e" />
      <path d="m16 15 1.500 3.200 3.500.500-2.500 2.400.600 3.500-3.100-1.700-3.100 1.700.600-3.500L11 18.700l3.500-.500Z" fill="#d99100" />
    </Svg>
  )
}

export function CapIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 15v8c4 4 12 4 16 0v-8Z" fill="#5a31b3" />
      <path d="M16 5 1.500 12.500 16 20l14.500-7.500Z" fill="#7c4fe0" />
      <path d="M27 14v9" stroke="#ffbe0b" strokeWidth="2.500" strokeLinecap="round" />
      <circle cx="27" cy="24.500" r="2.500" fill="#ffbe0b" />
    </Svg>
  )
}

export function CalendarIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="5" width="26" height="24" rx="4" fill="#fff" />
      <path d="M3 9a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v4H3Z" fill="#e23d6d" />
      <path d="M10 2.500v5M22 2.500v5" stroke="#ad2049" strokeWidth="3" strokeLinecap="round" />
      <path d="m10 21 4 4 8-8" fill="none" stroke="#0a9f63" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

export function CrownIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M3 9l7 6 6-10 6 10 7-6-3 17H6Z" fill="#ffbe0b" strokeLinejoin="round" stroke="#ffbe0b" strokeWidth="2" />
      <path d="M6 23h20l-.500 4h-19Z" fill="#d99100" />
      <circle cx="16" cy="19" r="2.500" fill="#e23d6d" />
    </Svg>
  )
}

export function ShieldIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M16 2 4 6.500V15c0 8 5 13 12 15 7-2 12-7 12-15V6.500Z" fill="#e23d6d" />
      <path d="m10.500 16 4 4 7.500-8" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

export function ChestIcon({ open, ...p }: IconProps & { open: boolean }) {
  return (
    <Svg {...p} data-chest>
      {open ? (
        <>
          <path d="M5 4h22l2 8H3Z" fill="#8a4b22" />
          <path d="M6 14c2-6 18-6 20 0Z" fill="#ffd95e" />
          <circle cx="12" cy="11" r="2.500" fill="#e23d6d" /><circle cx="19" cy="10" r="2.500" fill="#1c8ee8" />
        </>
      ) : (
        <path d="M3 14v-3a7 7 0 0 1 7-7h12a7 7 0 0 1 7 7v3Z" fill="#c97a3d" />
      )}
      <path d="M3 14h26v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z" fill="#a85f2c" />
      <path d="M3 13h26v4H3Z" fill="#ffbe0b" />
      <path d={open ? 'M7 17h4v12H7ZM21 17h4v12h-4Z' : 'M7 5h4v24H7ZM21 5h4v24h-4Z'} fill="#ffbe0b" />
      <rect x="12.500" y="12" width="7" height="9" rx="2" fill="#fff3c9" stroke="#d99100" strokeWidth="1.500" />
      <circle cx="16" cy="16" r="1.600" fill="#8a4b22" />
    </Svg>
  )
}

/* ---- single-colour glyphs, tinted with currentColor ---- */

function Glyph({ className = 'h-6 w-6', children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  )
}

type GlyphProps = { className?: string }

export const SpeakerIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="M12 5 7 9H3v6h4l5 4Z" fill="currentColor" /><path d="M16 9a4.500 4.500 0 0 1 0 6M19 6a9 9 0 0 1 0 12" /></Glyph>
)
export const MicIcon = (p: GlyphProps) => (
  <Glyph {...p}><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" /><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M9 21h6" /></Glyph>
)
export const SnailIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="M3 19h13c4 0 5-3 5-6V8M21 8l1-3M21 8l-2-3" /><circle cx="10" cy="12" r="6" /><path d="M10 12a2 2 0 1 1 2 2" /></Glyph>
)
export const StarIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="m12 3 2.700 5.500 6 .900-4.300 4.300 1 6L12 16.900l-5.400 2.800 1-6L3.300 9.400l6-.900Z" fill="currentColor" /></Glyph>
)
export const ReviewArrowsIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="M20 10a8 8 0 0 0-14-4L4 8M4 3v5h5M4 14a8 8 0 0 0 14 4l2-2M20 21v-5h-5" /></Glyph>
)
export const TrophyIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="M7 3h10v6a5 5 0 0 1-10 0Z" fill="currentColor" /><path d="M7 5H3.500c0 4 1.500 6 4 6M17 5h3.500c0 4-1.500 6-4 6M12 14v5M8 20.500h8" /></Glyph>
)
export const LockIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="M8 11V7.500a4 4 0 0 1 8 0V11" /><rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor" /></Glyph>
)
export const BookIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14" /></Glyph>
)
export const CheckIcon = (p: GlyphProps) => <Glyph {...p}><path d="m5 13 5 5L20 7" strokeWidth="4" /></Glyph>
export const CloseIcon = (p: GlyphProps) => <Glyph {...p}><path d="M5 5l14 14M19 5 5 19" strokeWidth="3.200" /></Glyph>
export const BackIcon = (p: GlyphProps) => <Glyph {...p}><path d="M20 12H4M11 5l-7 7 7 7" strokeWidth="3.200" /></Glyph>
