/** Original inline SVG icons for Ahoj navigation, stats, shop, quests, and badges. */

export function LearnIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6.5 9.5V20h11V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </svg>
  )
}

export function QuestsIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  )
}

export function ShopIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 9.5 5.5 4.5h13L20 9.5" />
      <path d="M4 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0" />
      <path d="M5.5 11.5V20h13v-8.5" />
    </svg>
  )
}

export function ProfileIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5.5 19.5c1.2-3.2 3.8-4.8 6.5-4.8s5.3 1.6 6.5 4.8" />
    </svg>
  )
}

export function FlameIcon({
  className = 'h-5 w-5',
  halo = false,
}: {
  className?: string
  halo?: boolean
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {halo && (
        <circle
          cx="12"
          cy="12"
          r="10.5"
          className="stroke-amber-400"
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />
      )}
      <path
        d="M12.5 2.5c.8 3.2-1.4 5.2-2.6 6.8-.9 1.2-1.4 2.4-1.4 3.7 0 2 1.6 3.5 3.5 3.5 2.1 0 3.7-1.7 3.7-3.8 0-1.6-.8-3.1-1.7-4.2 2.4 1.3 4.2 3.8 4.2 6.8 0 3.6-2.9 6.2-6.2 6.2-3.4 0-6.2-2.7-6.2-6.2 0-3.4 2.2-6.2 4.3-8.4 1.1-1.2 2-2.7 2.4-4.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function GemIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.5 4.5h11L21 9.5 12 20.5 3 9.5l3.5-5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M3 9.5h18M9 4.5l-1.5 5L12 20.5 16.5 9.5 15 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

export function SnowflakeIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
      <path d="m9.5 4.5 2.5 2.5 2.5-2.5M9.5 19.5 12 17l2.5 2.5" />
    </svg>
  )
}

export function ShieldIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3.5 5 6.5v5.3c0 4.3 2.9 7.8 7 8.7 4.1-.9 7-4.4 7-8.7V6.5l-7-3Z" />
      <path d="m9.2 12.2 2 2 3.8-4" />
    </svg>
  )
}

export function LightningIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.2 2.5 5.5 13h5.2l-1 8.5L18.5 11h-5.3V2.5Z" />
    </svg>
  )
}

export function SpeakerIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M11 5.5 6.5 9.5H3.5v5h3L11 18.5v-13Z" />
      <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
    </svg>
  )
}

export function BadgeIcon({ level, className = 'h-10 w-10' }: { level: number; className?: string }) {
  const earned = level > 0
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 4 33 10.5v10.2c0 7.4-5.4 13.4-13 15.3-7.6-1.9-13-7.9-13-15.3V10.5L20 4Z"
        className={earned ? 'fill-amber-100 stroke-amber-500' : 'fill-slate-100 stroke-slate-300'}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        className={earned ? 'fill-amber-900 text-xs font-extrabold' : 'fill-slate-400 text-xs font-extrabold'}
      >
        {level > 0 ? `L${level}` : '—'}
      </text>
    </svg>
  )
}
