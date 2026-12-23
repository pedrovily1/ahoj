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
      <path d="M70 6 6 56h128Z" fill="#e23d6d" /><path d="M70 6 6 56h64Z" fill="#f2608a" />
      <path d="m70 24 9 10-9 10-9-10Z" fill="#fff" />
      <path d="M59 112V86a11 11 0 0 1 22 0v26Z" fill="#ffbe0b" /><circle cx="76" cy="97" r="2" fill="#7d4524" />
      <path d="M30 74h18v18H30ZM92 74h18v18H92Z" fill="#c8eaff" stroke="#fff" strokeWidth="3" /><path d="M39 74v18M101 74v18" stroke="#fff" strokeWidth="2" />
    </svg>
  )
}

/** Castle on a limestone rock, in the spirit of Orava and Spiš. */
export function Castle({ className = 'h-32' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <ellipse cx="70" cy="133" rx="62" ry="6" fill="#23364a" opacity="0.13" />
      <path d="M14 132 30 92l16-8 50-4 20 18 12 34Z" fill="#8fa3b3" /><path d="m30 92 16-8 8 48H14ZM96 80l20 18-14 34Z" fill="#a9bac7" />
      <path d="M34 54h72v36H34Z" fill="#fff1d6" /><path d="M34 54h72v8H34Z" fill="#e8d2a6" />
      <path d="M26 44h22v48H26ZM94 38h22v56H94Z" fill="#ffe3b0" /><path d="M58 26h24v64H58Z" fill="#fff1d6" />
      <path d="M37 18 22 46h30ZM105 12 90 40h30ZM70 0 53 28h34Z" fill="#1c8ee8" /><path d="M37 18 22 46h15ZM105 12 90 40h15ZM70 0 53 28h17Z" fill="#54aef4" />
      <path d="M33 54h8v11h-8ZM101 50h8v11h-8ZM66 38h8v12h-8Z" fill="#23364a" /><path d="M62 90V77a8 8 0 0 1 16 0v13Z" fill="#7d4524" />
    </svg>
  )
}

/** A Valaška sheep, source of bryndza. */
export function Sheep({ className = 'h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 110" className={className} aria-hidden="true">
      <ellipse cx="66" cy="103" rx="46" ry="5" fill="#23364a" opacity="0.13" />
      <path d="M46 78v22M62 80v20M80 80v20M94 78v22" stroke="#23364a" strokeWidth="8" strokeLinecap="round" />
      <path d="M36 80c-16 0-22-18-10-26-4-14 12-24 22-16 6-12 26-12 32-2 12-6 26 4 22 16 12 8 6 26-10 26-8 10-20 8-26 2-8 8-24 8-30 0Z" fill="#fff" stroke="#c9d9e6" strokeWidth="4" />
      <path d="M52 58q6-8 12 0M72 66q6-8 12 0M58 74q5-6 10 0" fill="none" stroke="#c9d9e6" strokeWidth="3.500" strokeLinecap="round" />
      <path d="M12 44c-8-6-10 4-4 8M42 42c8-6 12 2 6 8" fill="#23364a" stroke="#23364a" strokeWidth="5" strokeLinejoin="round" />
      <path d="M12 42c0-10 30-10 30 0 0 16-6 30-15 30S12 58 12 42Z" fill="#23364a" /><path d="M12 40c0-14 30-16 32-2-8 6-12 0-16 3s-10 5-16-1Z" fill="#fff" stroke="#c9d9e6" strokeWidth="3" />
      <circle cx="21" cy="52" r="3.500" fill="#fff" /><circle cx="33" cy="52" r="3.500" fill="#fff" /><circle cx="21.500" cy="52.500" r="1.800" fill="#23364a" /><circle cx="32.500" cy="52.500" r="1.800" fill="#23364a" />
      <path d="M34 78q8 8 14 2l2 10-9 4-9-6Z" fill="#e23d6d" /><circle cx="41" cy="93" r="5" fill="#ffbe0b" />
    </svg>
  )
}

const CONFETTI = ['#ffbe0b', '#e23d6d', '#1c8ee8', '#0a9f63', '#7c4fe0', '#f2701d']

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
            animation: `confetti ${2.2 + (i % 7) * 0.3}s ${(i % 9) * 0.12}s ease-in both`,
          }}
        />
      ))}
    </div>
  )
}
