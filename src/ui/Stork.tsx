import type { ReactNode } from 'react'

export type StorkPose = 'stand' | 'wave' | 'cheer' | 'read' | 'sleep' | 'sad'

const WING = 'M0 0C-20 4-44 22-58 50c14 2 24-2 30-8-2 8-1 14 2 19 9-4 15-11 17-18 2 6 6 10 11 12C12 40 14 12 0 0Z'
const TIPS = 'M-58 50c14 2 24-2 30-8-2 8-1 14 2 19 9-4 15-11 17-18 2 6 6 10 11 12 2-5 4-10 5-16-24-8-42-6-57-2Z'

function Wing({ x, y, turn, flip, waving }: { x: number; y: number; turn: number; flip?: boolean; waving?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1) rotate(${turn})`}>
      <g style={waving ? { animation: 'wave 0.9s ease-in-out infinite' } : undefined}>
        <path d={WING} fill="#fff" stroke="#c9d9e6" strokeWidth="4" strokeLinejoin="round" />
        <path d={TIPS} fill="#23364a" />
      </g>
    </g>
  )
}

/** The Ahoj mascot. Draw props (chest, flame…) as children in the same 200×230 space. */
export function Stork({ pose = 'stand', className = 'h-40', children }: {
  pose?: StorkPose
  className?: string
  children?: ReactNode
}) {
  const closed = pose === 'sleep' || pose === 'cheer'
  const open = pose === 'wave' || pose === 'cheer'
  return (
    <svg viewBox="0 0 200 230" overflow="visible" className={className} aria-hidden="true">
      <ellipse cx="98" cy="221" rx="56" ry="7" fill="#23364a" opacity="0.13" />
      {/* legs */}
      <g stroke="#ef4b3c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M84 176v42m-9 1h22" />
        <path d="M112 176v42m-9 1h22" />
      </g>
      {/* tail */}
      <path d="M58 128c-18 0-32 8-42 20 10 4 18 4 24 2-3 5-4 10-3 14 14 0 26-8 33-18Z" fill="#23364a" />
      {pose === 'cheer' && <Wing x={66} y={122} turn={82} />}
      {/* body and neck */}
      <path d="M98 94c34 0 54 20 54 46 0 28-24 46-54 46s-54-18-54-46c0-28 22-46 54-46Z" fill="#fff" stroke="#c9d9e6" strokeWidth="4" />
      <path d="M62 160c14 18 52 22 78 2-6 14-22 22-42 22-16 0-30-8-36-24Z" fill="#e6eff6" />
      <path d="M94 122V54h36v68Z" fill="#fff" />
      <path d="M94 104V60M130 104V80" stroke="#c9d9e6" strokeWidth="4" strokeLinecap="round" />
      {/* head */}
      <path d="M88 34c-10-4-16-2-20 4 8 0 12 4 16 10M92 24c-6-8-13-9-19-6 7 3 9 8 12 14" fill="#fff" stroke="#c9d9e6" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="114" cy="48" r="34" fill="#fff" stroke="#c9d9e6" strokeWidth="4" />
      <path d="M96 78h32v12H96Z" fill="#fff" />
      {/* beak */}
      {open && <path d="M142 56c14 2 26 8 36 16-14 4-28 2-38-4Z" fill="#c9301f" />}
      <path d={open ? 'M141 36c20 2 40 8 53 19-18 6-38 7-53 5-4-8-4-17 0-24Z' : 'M141 38c20 3 40 10 53 20-18 7-38 8-53 5-4-8-4-18 0-25Z'} fill="#ef4b3c" />
      <path d="M144 41c14 2 28 6 38 11-14-1-28-3-39-4Z" fill="#ff8574" />
      {/* face */}
      <circle cx="104" cy="66" r="7" fill="#ffb9ae" />
      {closed ? (
        <path d={pose === 'cheer' ? 'M112 48q8-11 16 0' : 'M112 46q8 8 16 0'} fill="none" stroke="#23364a" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <g style={{ transformOrigin: '121px 46px', animation: 'blink 4.5s infinite' }}>
          <ellipse cx="121" cy="46" rx="9.5" ry="11" fill="#23364a" />
          <circle cx="124.500" cy="41.500" r="3.600" fill="#fff" />
        </g>
      )}
      {pose === 'sad' && <path d="M108 32l16-6" stroke="#23364a" strokeWidth="5" strokeLinecap="round" />}
      {/* scarf */}
      <path d="M106 104c-4 16-8 30-17 40l20 8c7-14 10-30 10-46Z" fill="var(--color-leaf-deep)" />
      <rect x="86" y="88" width="52" height="20" rx="10" fill="var(--color-leaf)" />
      <path d="m94 98 5-5 5 5 5-5 5 5 5-5 5 5 5-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {/* near wing */}
      {pose === 'wave' ? <Wing x={62} y={124} turn={78} waving />
        : pose === 'cheer' ? <Wing x={138} y={124} turn={76} flip />
          : <Wing x={108} y={118} turn={pose === 'read' ? -22 : 4} />}
      {pose === 'read' && (
        <g>
          <path d="M104 134l38 9 38-9v44l-38 9-38-9Z" fill="var(--color-berry)" />
          <path d="M108 131l34 8v42l-34-8ZM176 131l-34 8v42l34-8Z" fill="#fff" stroke="#c9d9e6" strokeWidth="2" />
          <path d="M115 144l20 5m-20 5 20 5m-20 5 14 3M169 144l-20 5m20 5-20 5m20 5-14 3" stroke="#9fb4c5" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {pose === 'sleep' && (
        <g fill="var(--color-sky)" fontFamily="var(--font-display)" fontWeight="800">
          <text x="150" y="30" fontSize="24">z</text>
          <text x="168" y="16" fontSize="16">z</text>
        </g>
      )}
      {children}
    </svg>
  )
}

/** Stork in a speech exchange: the mascot on the left, whatever they say on the right. */
export function StorkSays({ pose, children, className = 'h-32' }: { pose?: StorkPose; children: ReactNode; className?: string }) {
  return (
    <div className="flex items-center gap-4">
      <Stork pose={pose} className={`${className} shrink-0`} />
      <div className="relative min-w-0 flex-1 rounded-2xl border-2 border-line bg-white px-4 py-3">
        <span aria-hidden="true" className="absolute -left-[9px] top-6 h-4 w-4 rotate-45 border-b-2 border-l-2 border-line bg-white" />
        {children}
      </div>
    </div>
  )
}
