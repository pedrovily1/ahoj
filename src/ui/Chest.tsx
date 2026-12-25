/** One gem of the heap, cut like GemIcon. */
function Gem({ x, y, size = 1, turn = 0 }: { x: number; y: number; size?: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size}) translate(-16 -16)`}>
      <path d="M10 4h12l7 8-13 17L3 12Z" fill="#e23d6d" stroke="#fff" strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M10 5 4.500 12H11ZM22 5l5.500 7H21Z" fill="#f2608a" />
      <path d="M10.500 5h11L21 12H11Z" fill="#ff9cb8" />
      <path d="M11 12h10l-5 15Z" fill="#c42a58" />
    </g>
  )
}

function Coin({ x, y, tilt = 1 }: { x: number; y: number; tilt?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${tilt})`}>
      <circle cy="4" r="15" fill="#d99100" />
      <circle r="15" fill="#ffbe0b" />
      <circle r="9.500" fill="#ffd95e" />
    </g>
  )
}

const Rivets = ({ at }: { at: [number, number][] }) => at.map(([x, y]) => (
  <g key={`${x} ${y}`}><circle cx={x} cy={y + 1.5} r="4" fill="#d99100" /><circle cx={x} cy={y} r="3.500" fill="#fff3c9" /></g>
))

function ClosedLid() {
  return (
    <g className="chest-lid">
      <path d="M24 112V88c0-38 22-58 54-58h84c32 0 54 20 54 58v24Z" fill="#c97a3d" />
      <path d="M31 66C39 42 55 30 78 30h84c23 0 39 12 47 36Z" fill="#e09a58" />
      <path d="M24.500 82c.8-6 2-11 4-16h183c2 5 3.200 10 4 16Z" fill="#b56a32" opacity="0.55" />
      <path d="M46 46h148M27 71h186" stroke="#8a4b22" strokeWidth="3" />
      {/* bands follow the curve of the lid */}
      <path d="M54 112V84c0-24 4-42 14-54h20c-8 12-10 30-10 54v28ZM186 112V84c0-24-4-42-14-54h-20c8 12 10 30 10 54v28Z" fill="#ffbe0b" />
      <path d="M68 112V84c0-24 3-42 12-54h8c-8 12-10 30-10 54v28ZM186 112V84c0-24-4-42-14-54h-7c8 12 11 30 11 54v28Z" fill="#f0a500" />
      <path d="m96 77.500 8 7-8 7M112 77.500l8 7-8 7-8-7ZM128 77.500l8 7-8 7-8-7ZM144 77.500l-8 7 8 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <Rivets at={[[65, 58], [175, 58], [65, 90], [175, 90]]} />
      <path d="M24 98h192a6 6 0 0 1 6 6v10H18v-10a6 6 0 0 1 6-6Z" fill="#ffbe0b" />
      <path d="M24 98h192a6 6 0 0 1 6 5H18a6 6 0 0 1 6-5Z" fill="#ffd95e" />
      <path d="M18 112h204" stroke="#d99100" strokeWidth="3" />
    </g>
  )
}

function OpenLid() {
  return (
    <>
      <path d="M22 116 36 28c2-14 12-22 26-22h116c14 0 24 8 26 22l14 88Z" fill="#ffbe0b" />
      <path d="M36 28c2-14 12-22 26-22h116c14 0 24 8 26 22l-3 2c-3-10-11-16-23-16H62c-12 0-20 6-23 16Z" fill="#ffd95e" />
      <path d="M35 116 47 32c1-8 7-13 16-13h114c9 0 15 5 16 13l12 84Z" fill="#69391c" />
      <path d="M35 116 41 74h158l6 42Z" fill="#542b13" />
      <path d="M45 46h150M41 74h158" stroke="#43210d" strokeWidth="3" />
      <path d="M68 19h20l-8 97H54ZM172 19h-20l8 97h26Z" fill="#8a4b22" />
      {/* the heap */}
      <path d="M34 122C42 92 78 72 120 72s78 20 86 50Z" fill="#f0a500" />
      <Coin x={62} y={98} tilt={0.8} /><Coin x={180} y={98} tilt={0.8} /><Coin x={102} y={76} tilt={0.85} /><Coin x={146} y={80} tilt={0.8} />
      <Gem x={82} y={82} size={1.15} turn={-16} /><Gem x={164} y={84} size={1.1} turn={18} /><Gem x={124} y={68} size={1.45} turn={4} />
      <Gem x={48} y={108} size={1.05} turn={-24} /><Gem x={194} y={108} size={1.05} turn={22} />
      <Coin x={120} y={104} tilt={0.8} /><Coin x={76} y={112} tilt={0.75} />
      <Gem x={100} y={102} size={1.25} turn={-8} /><Gem x={148} y={103} size={1.3} turn={12} /><Coin x={174} y={114} tilt={0.75} />
    </>
  )
}

/** The painted treasure chest. Inside `chest-fuse` (index.css) its lid jumps and light leaks out. */
export function Chest({ open, dim, className = 'h-22 w-22' }: { open: boolean; dim?: boolean; className?: string }) {
  return (
    <svg data-chest viewBox="0 0 240 216" overflow="visible" className={`${className} ${dim ? 'opacity-45 grayscale' : ''}`} aria-hidden="true">
      <ellipse cx="120" cy="205" rx="106" ry="8" fill="#23364a" opacity="0.16" />
      {open ? <OpenLid /> : <><path d="M30 84h180v34H30Z" fill="#fff6c8" /><ClosedLid /></>}
      <path d="M40 194h28v10a4 4 0 0 1-4 4H48a4 4 0 0 1-4-4ZM172 194h28l-4 10a4 4 0 0 1-4 4h-16a4 4 0 0 1-4-4Z" fill="#69391c" />
      {/* planks */}
      <path d="M24 114h192l-6 78a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8Z" fill="#a85f2c" />
      <path d="M24 114h192l-1.500 20h-189Z" fill="#8a4b22" />
      <path d="M27.500 160h185L210 192a8 8 0 0 1-8 8H38a8 8 0 0 1-8-8Z" fill="#96521f" />
      <path d="M27.500 160h185" stroke="#7d4524" strokeWidth="3" />
      <path d="M36 143h12M192 147h14M90 141h10M142 151h10M96 191h18" stroke="#c97a3d" strokeWidth="3" strokeLinecap="round" />
      {/* bands and corners */}
      <path d="M54 122h24l1 78H57ZM186 122h-24l-1 78h22Z" fill="#ffbe0b" />
      <path d="M68 122h10l1 78H69ZM186 122h-10l-1 78h8Z" fill="#f0a500" />
      <path d="M28 168c14 0 22 10 22 32H38a8 8 0 0 1-8-8ZM212 168c-14 0-22 10-22 32h12a8 8 0 0 0 8-8Z" fill="#ffbe0b" />
      {/* carved like the houses of Čičmany */}
      <path d="m88 172 8 8-8 8M104 172l8 8-8 8-8-8ZM120 172l8 8-8 8-8-8ZM136 172l8 8-8 8-8-8ZM152 172l-8 8 8 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <Rivets at={[[66, 142], [174, 142], [66, 180], [174, 180], [38, 189], [202, 189]]} />
      <path d="M18 113h204v7a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z" fill="#ffbe0b" /><path d="M18 119h204v1a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z" fill="#d99100" />
      {/* heart lock */}
      <path d="M120 164c-20-12-31-24-31-39 0-12 8-19 17-19 6 0 11 3 14 8 3-5 8-8 14-8 9 0 17 7 17 19 0 15-11 27-31 39Z" fill="#d99100" />
      <path d="M120 158c-17-11-26-21-26-34 0-9 6-14 13-14 6 0 10 3 13 9 3-6 7-9 13-9 7 0 13 5 13 14 0 13-9 23-26 34Z" fill="#ffd95e" />
      <path d="M120 158c17-11 26-21 26-34 0-9-6-14-13-14-6 0-10 3-13 9Z" fill="#ffbe0b" />
      <circle cx="120" cy="128" r="6" fill="#69391c" /><path d="M117.500 130h5l2.500 13h-10Z" fill="#69391c" />
    </svg>
  )
}
