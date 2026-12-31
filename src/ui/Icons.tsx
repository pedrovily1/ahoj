/** Original filled, multicolour icons for Ahoj. Pass `dim` for the greyed-out version. */
import type { ReactNode } from 'react'

type IconProps = { className?: string; dim?: boolean }

function Svg({ className = 'h-7 w-7', dim, children }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} ${dim ? 'opacity-45 grayscale' : ''}`} aria-hidden="true">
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
      <path d="M16 2.500 1.800 14.200a1.500 1.500 0 0 0 1 2.600h26.400a1.500 1.500 0 0 0 1-2.600Z" fill="#c4161c" />
      <path d="M16 2.500 1.800 14.200a1.500 1.500 0 0 0 1 2.600H16Z" fill="#dd4f42" />
      <path d="M12.500 29v-5a3.500 3.500 0 0 1 7 0v5Z" fill="#ffc917" />
    </Svg>
  )
}

/* ---- stats and rewards ---- */

export function FlameIcon({ halo = false, ...p }: IconProps & { halo?: boolean }) {
  return (
    <Svg {...p}>
      <path
        d="M17 2c1 5 9 8 9 17a10 10 0 0 1-20 0c0-4 2-7 4-9 0 2 1 3.500 2.500 4C12 9 14 5 17 2Z"
        fill="#d9500f" stroke={halo ? '#ffc917' : '#fff'} strokeWidth="2" strokeLinejoin="round"
      />
      <path d="M16.500 14c.5 3 4.500 4 4.500 8a5 5 0 0 1-10 0c0-3 4-4 5.500-8Z" fill="#ffc917" />
    </Svg>
  )
}

/** Tatra garnet: the currency. */
export function GemIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M10 4h12l7 8-13 17L3 12Z" fill="#c4161c" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 5 4.500 12H11ZM22 5l5.500 7H21Z" fill="#dd4f42" />
      <path d="M10.500 5h11L21 12H11Z" fill="#f0a08c" />
      <path d="M11 12h10l-5 15Z" fill="#8c0000" />
    </Svg>
  )
}

/** Streak freeze: a flame inside an ice block. */
export function FreezeIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M7 4h18l4 5v17l-4 4H7l-4-4V9Z" fill="#8fb0d0" />
      <path d="M7 4h18l4 5H3Z" fill="#dbe5ec" />
      <path d="M17 9c.500 3 6 5 6 10a7 7 0 0 1-14 0c0-2.500 1-4 2.500-5.500 0 1.500.5 2.500 1.500 3 0-3 2-5.500 4-7.500Z" fill="#2f5585" />
      <path d="M16.500 17c.5 2 3 2.500 3 5a3.500 3.500 0 0 1-7 0c0-2 3-2.500 4-5Z" fill="#fffdf6" />
      <path d="M6.500 12v9M6.500 24v1" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  )
}

export function LightningIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M19 2 5 18h9l-2 12 15-17h-9.500Z" fill="#ffc917" stroke="#fff" strokeWidth="1.500" strokeLinejoin="round" />
      <path d="M19 2 5 18h6Z" fill="#ffdc6b" />
    </Svg>
  )
}

export function TargetIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="16" cy="16" r="14" fill="#2f7d4b" />
      <circle cx="16" cy="16" r="9.500" fill="#fff" />
      <circle cx="16" cy="16" r="5" fill="#2f7d4b" />
    </Svg>
  )
}

export function ClockIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="16" cy="16" r="14" fill="#2f5585" />
      <circle cx="16" cy="16" r="10" fill="#fff" />
      <path d="M16 10v6l4 3" fill="none" stroke="#2f5585" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

export function MedalIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 2h7l4 11h-6ZM24 2h-7l-4 11h6Z" fill="#2f5585" />
      <circle cx="16" cy="20" r="10" fill="#ffc917" />
      <circle cx="16" cy="20" r="7" fill="#ffd95e" />
      <path d="m16 15 1.500 3.200 3.500.500-2.500 2.400.600 3.500-3.100-1.700-3.100 1.700.600-3.500L11 18.700l3.500-.500Z" fill="#cd8417" />
    </Svg>
  )
}

export function CapIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 15v8c4 4 12 4 16 0v-8Z" fill="#4d1934" />
      <path d="M16 5 1.500 12.500 16 20l14.500-7.500Z" fill="#722a4c" />
      <path d="M27 14v9" stroke="#ffc917" strokeWidth="2.500" strokeLinecap="round" />
      <circle cx="27" cy="24.500" r="2.500" fill="#ffc917" />
    </Svg>
  )
}

export function CalendarIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="5" width="26" height="24" rx="4" fill="#fff" />
      <path d="M3 9a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v4H3Z" fill="#c4161c" />
      <path d="M10 2.500v5M22 2.500v5" stroke="#8c0000" strokeWidth="3" strokeLinecap="round" />
      <path d="m10 21 4 4 8-8" fill="none" stroke="#2f7d4b" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  )
}

export function CrownIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M3 9l7 6 6-10 6 10 7-6-3 17H6Z" fill="#ffc917" strokeLinejoin="round" stroke="#ffc917" strokeWidth="2" />
      <path d="M6 23h20l-.500 4h-19Z" fill="#cd8417" />
      <circle cx="16" cy="19" r="2.500" fill="#c4161c" />
    </Svg>
  )
}

export function ShieldIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M16 2 4 6.500V15c0 8 5 13 12 15 7-2 12-7 12-15V6.500Z" fill="#c4161c" />
      <path d="m10.500 16 4 4 7.500-8" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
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
export const LockIcon = (p: GlyphProps) => (
  <Glyph {...p}><path d="M8 11V7.500a4 4 0 0 1 8 0V11" /><rect x="5" y="11" width="14" height="9" rx="2" fill="currentColor" /></Glyph>
)
export const CheckIcon = (p: GlyphProps) => <Glyph {...p}><path d="m5 13 5 5L20 7" strokeWidth="4" /></Glyph>
export const CloseIcon = (p: GlyphProps) => <Glyph {...p}><path d="M5 5l14 14M19 5 5 19" strokeWidth="3.200" /></Glyph>
export const BackIcon = (p: GlyphProps) => <Glyph {...p}><path d="M20 12H4M11 5l-7 7 7 7" strokeWidth="3.200" /></Glyph>
/** A folded map. */
export const MapIcon = (p: GlyphProps) => <Glyph {...p}><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2ZM9 4v14M15 6v14" strokeWidth="2.200" /></Glyph>
/** An open book. */
export const BookIcon = (p: GlyphProps) => <Glyph {...p}><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14" strokeWidth="2.200" /></Glyph>
