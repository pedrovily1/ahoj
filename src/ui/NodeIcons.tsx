import type { PathNode } from '../types'
import { progressRingDashOffset, type NodeState } from './path'

/** Original inline SVG icons for path nodes and UI controls. */

export function StarIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.4l2.84 5.75 6.35.92-4.6 4.48 1.09 6.32L12 16.88l-5.68 2.99 1.09-6.32-4.6-4.48 6.35-.92L12 2.4z" />
    </svg>
  )
}

export function DumbbellIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6.5 7.5v9M17.5 7.5v9M3.5 9.5v5M20.5 9.5v5M6.5 12h11" />
    </svg>
  )
}

export function ReviewArrowsIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 11a8 8 0 0 0-13.66-5.66L4 7.7" />
      <path d="M4 3.5v4.2h4.2" />
      <path d="M4 13a8 8 0 0 0 13.66 5.66L20 16.3" />
      <path d="M20 20.5v-4.2h-4.2" />
    </svg>
  )
}

export function ChestIcon({ open, className = 'h-7 w-7' }: { open: boolean; className?: string }) {
  if (open) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        {/* Open lid */}
        <path d="M4 9l2-4h12l2 4" />
        {/* Sparkle */}
        <path d="M12 2.5v2M8.5 3.8l1 1.4M15.5 3.8l-1 1.4" />
        {/* Chest body */}
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M4 14h16" />
        <circle cx="12" cy="14" r="1.4" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="7" width="17" height="13" rx="2.5" />
      <path d="M3.5 12h17" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
      <rect x="10.2" y="10.5" width="3.6" height="3.6" rx="0.8" fill="currentColor" />
    </svg>
  )
}

export function TrophyIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M7 6H4.5a1.5 1.5 0 0 0-1.5 1.5v1A3.5 3.5 0 0 0 6.5 12H7" />
      <path d="M17 6h2.5A1.5 1.5 0 0 1 21 7.5v1a3.5 3.5 0 0 1-3.5 3.5H17" />
      <path d="M12 14v4" />
      <path d="M8 20h8" />
      <path d="M9.5 18h5" />
    </svg>
  )
}

export function LockIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  )
}

export function BookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5z" />
      <path d="M8 7h8M8 11h6" />
    </svg>
  )
}

export function CheckIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  )
}

export function NodeGlyph({ kind, state }: { kind: PathNode['kind']; state: NodeState }) {
  switch (kind) {
    case 'level':
      return <StarIcon />
    case 'practice':
      return <DumbbellIcon />
    case 'review':
      return <ReviewArrowsIcon />
    case 'chest':
      return <ChestIcon open={state === 'completed'} />
    case 'trophy':
      return <TrophyIcon />
  }
}

/** Circular progress ring rendered around the current node button. */
export function ProgressRing({ done, total }: { done: number; total: number }) {
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const offset = progressRingDashOffset(done, total, circumference)

  return (
    <svg
      viewBox="0 0 96 96"
      className="pointer-events-none absolute -inset-2.5 h-[92px] w-[92px] -rotate-90"
      aria-hidden="true"
    >
      <circle
        cx="48"
        cy="48"
        r={radius}
        fill="none"
        strokeWidth="6"
        className="stroke-slate-200"
      />
      <circle
        cx="48"
        cy="48"
        r={radius}
        fill="none"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className="stroke-emerald-500 transition-[stroke-dashoffset] duration-300"
      />
    </svg>
  )
}
