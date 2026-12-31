import { backdrop, drawMood, sun, suns, type Group, type Mood, type Path, type Shape } from '../reminders/moods'
import type { AppIcon } from '../reminders/plan'
import { ribbon, sceneOf } from '../reminders/scenes'

const Line = ({ d, fill = 'none', stroke, width, alpha }: Path) => (
  <path d={d} fill={fill} stroke={stroke} strokeWidth={width} opacity={alpha} strokeLinecap="round" strokeLinejoin="round" />
)
const isGroup = (s: Shape): s is Group => 'children' in s

export function Shapes({ shapes }: { shapes: Shape[] }) {
  return shapes.map((s, i) => (isGroup(s) ? (
    <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.turn}) scale(${s.flip ? -1 : 1} 1)`}>
      {s.children.map((c, j) => <Line key={j} {...c} />)}
    </g>
  ) : <Line key={i} {...s} />))
}

const Drawing = ({ mood }: { mood: Mood }) => <Shapes shapes={drawMood(mood)} />

/** The stork in one of the moods of the reminders. */
export const MoodStork = ({ mood, className = 'h-32' }: { mood: Mood; className?: string }) => (
  <svg viewBox="-22 -19 252 252" className={className} aria-hidden="true"><Drawing mood={mood} /></svg>
)

const ICON_MOODS = { happy: 'welcome', worried: 'nervous', frozen: 'frozen', sad: 'sad', asleep: 'silent' } as const

/** The app icon as a phone shows it. */
export function AppIconPicture({ icon, className = 'h-16 w-16' }: { icon: AppIcon; className?: string }) {
  if (icon === 'normal') return <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className={`rounded-[24%] ${className}`} />
  const mood = ICON_MOODS[icon]
  // The middle two thirds of the drawing, as in art/moods.mjs.
  return (
    <svg viewBox="37.700 -25.300 174.600 174.600" className={`rounded-[24%] ${className}`} style={{ background: backdrop[mood] }} aria-hidden="true">
      <g transform="translate(-6 -69)"><Shapes shapes={sun(suns[mood], 262)} /></g>
      <Drawing mood={mood} />
    </svg>
  )
}

/** The widget as android/src/main/res/layout/widget.xml shows it. */
export function WidgetPicture({ mood, text, streak }: { mood: Mood; text: string; streak: number }) {
  return (
    <div className={`relative flex h-36 overflow-hidden rounded-3xl pl-1.5 pr-3 ${mood === 'silent' ? 'text-white' : ''}`} style={{ background: backdrop[mood] }}>
      <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {sceneOf(mood).paths.map((s, i) => <Line key={i} {...s} />)}
      </svg>
      <div className="absolute inset-x-0 top-0 h-24" style={{ background: `linear-gradient(${backdrop[mood]}c8, ${backdrop[mood]}90 60%, ${backdrop[mood]}00)` }} />
      <svg viewBox="0 0 600 16" preserveAspectRatio="xMidYMid slice" className="absolute inset-x-0 bottom-0 h-4 w-full" aria-hidden="true"><Shapes shapes={ribbon} /></svg>
      <MoodStork mood={mood} className="relative mb-2 mt-auto h-30 w-30 shrink-0" />
      <div className="relative min-w-0 pt-3">
        <p className="text-2xl font-extrabold leading-tight">{streak === 0 ? 'Ahoj!' : streak === 1 ? '1 day' : `${streak} days`}</p>
        <p className="font-extrabold leading-tight">{text}</p>
      </div>
    </div>
  )
}
