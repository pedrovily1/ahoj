/** Original Slovak scenery. Landscapes tint themselves from the unit colour in --c. */

const mix = (pct: number, base = 'white') => `color-mix(in srgb, var(--c) ${pct}%, ${base})`

/** High Tatras above a village; sits at the foot of a coloured or tinted block. */
export function Tatras({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" className={`block w-full ${className}`} aria-hidden="true">
      <path d="M0 104 46 58l22 18 44-54 34 40 20-18 36-40 48 58 24-22 46 50 30-28 50 42v46H0Z" fill={mix(38)} />
      <path d="m112 22-18 22 12-3 8 9 9-8 11 4ZM202 4l-20 22 13-4 9 10 9-9 12 3ZM274 40l-12 11 12 1 9 6 4-3ZM46 58 36 68l10 1 8-3Z" fill="#fff" />
      <path d="M0 122c50-28 96-26 150-8s104 8 150-6 74-8 100 2v40H0Z" fill={mix(62)} />
      <g fill={mix(82, '#12324a')}>
        {[14, 32, 47, 344, 362, 384].map((x, i) => (
          <path key={x} d={`M${x} ${84 + (i % 3) * 6}l-10 20h5l-8 16h26l-8-16h5Z`} />
        ))}
      </g>
      <path d="M0 136c70-18 130-14 200-4s140 4 200-8v26H0Z" fill={mix(82)} />
    </svg>
  )
}

/** Painted log cottage from Čičmany. */
export function Cottage({ className = 'h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
      <ellipse cx="70" cy="113" rx="64" ry="6" fill="#23364a" opacity="0.13" />
      <path d="M20 54h100v58H20Z" fill="#7d4524" />
      <path d="M20 68h100M20 98h100" stroke="#69391c" strokeWidth="2" />
      <path d="m22 64 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6 6 6M22 108l6-6 6 6 6-6 6 6M94 108l6-6 6 6 6-6 6 6" fill="none" stroke="#fff" strokeWidth="2.500" />
      <path d="M70 6 6 56h128Z" fill="#8c0000" /><path d="M70 6 6 56h64Z" fill="#c4161c" />
      <path d="m70 24 9 10-9 10-9-10Z" fill="#fff" />
      <path d="M59 112V86a11 11 0 0 1 22 0v26Z" fill="#ffbe0b" /><circle cx="76" cy="97" r="2" fill="#7d4524" />
      <path d="M30 74h18v18H30ZM92 74h18v18H92Z" fill="#c8eaff" stroke="#fff" strokeWidth="3" /><path d="M39 74v18M101 74v18" stroke="#fff" strokeWidth="2" />
    </svg>
  )
}

const CONFETTI = ['#ffc917', '#c4161c', '#2f5585', '#2f7d4b', '#8c0000', '#cd8417']

export function Confetti() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: 42 }, (_, i) => (
        <span
          key={i}
          className={`absolute top-0 ${i % 3 ? 'h-3 w-2 rounded-xs' : 'h-2.5 w-2.5 rounded-full'}`}
          style={{
            left: `${(i * 37) % 100}%`,
            background: CONFETTI[i % 6],
            animation: `confetti ${1.8 + (i % 7) * 0.25}s ${(i % 9) * 0.07}s cubic-bezier(0.2, 0.5, 0.7, 1) both`,
          }}
        />
      ))}
    </div>
  )
}
