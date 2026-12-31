import { useLayoutEffect, useMemo, useRef, useState, type ReactNode, type KeyboardEvent } from 'react'
import { landmarks } from '../content/landmarks'
import { mixedHints } from '../engine/vocab'
import { drawMood } from '../reminders/moods'
import type { PathNode, Progress, Section, Unit } from '../types'
import { unitPaint } from './colors'
import { calm, showChest, useFlights } from './gems'
import { GuidebookDialog } from './GuidebookDialog'
import { DEPTH, FAR, HILLS, RIBBON } from './horizon'
import { LockIcon } from './Icons'
import { AHEAD, lasts, layOut, poseAt, route, stopAt, type Pose, type Stop, type Way } from './journey'
import { Flag, FolkChest, Path, Post, StitchIcon, Sun, Town } from './JourneyArt'
import { Shapes } from './MoodStork'
import { computeSectionSummaries, initialSectionIndex, nextSlot, stopContent, stopState } from './path'
import { SectionPicker } from './SectionPicker'
import { Tappable } from './Tappable'

/** The stop where the stork was last seen, so that it can walk on from there after a lesson. */
let lastSeen: string | undefined

const LEG = [84, 112]

/** The stork from the side, with legs that walk and wings that open for a jump. */
function Traveller() {
  const still = drawMood('happy').slice(2)
  const open = drawMood('welcome').slice(2, 20) // without the confetti
  return (
    <svg viewBox="0 0 200 230" width="120" height="138" className="overflow-visible" aria-hidden="true">
      <g data-part="legs">
        {LEG.map((x) => <g key={x} data-part="leg"><path d={`M${x} 172v46m-9 1h22`} fill="none" stroke="#ef4b3c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></g>)}
      </g>
      <g data-part="tucked" opacity="0"><path d="M88 176 76 196 60 192M112 176l-8 22H88" fill="none" stroke="#ef4b3c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g data-part="body">
        <g data-part="still"><Shapes shapes={still} /></g>
        <g data-part="open" opacity="0"><Shapes shapes={open} /></g>
      </g>
    </svg>
  )
}

/** Puts the stork into a pose, straight in the page: this runs for every frame of a walk. */
function pose(bird: HTMLElement, shadow: HTMLElement, { kind, x, y, done, x0 }: Pose, from: number, to: number) {
  const part = (name: string) => bird.querySelectorAll<SVGGElement>(`[data-part=${name}]`)
  const walking = kind === 'walk'
  const flying = kind === 'hop' && done > 0.06 && done < 0.92
  const beat = (x - x0) / 15
  const lean = kind === 'hop' ? -10 * Math.cos(Math.PI * done) : walking ? Math.sin(beat) * 1.5 : 0
  const press = kind === 'land' ? 0.1 * Math.sin(Math.PI * done) : 0
  bird.style.transform = `translate(${x}px, ${-y}px) rotate(${lean}deg) scale(${1 + press}, ${1 - press})`
  part('leg').forEach((leg, i) => {
    const at = beat + i * Math.PI
    leg.setAttribute('transform', walking ? `translate(0 ${-Math.max(0, Math.cos(at)) * 7}) rotate(${-Math.sin(at) * 24} ${LEG[i]} 172)` : '')
  })
  part('body')[0].setAttribute('transform', walking ? `translate(0 ${-Math.abs(Math.sin(beat)) * 4})` : '')
  for (const [name, shown] of [['legs', !flying], ['tucked', flying], ['still', !flying], ['open', flying]] as const) {
    part(name)[0].setAttribute('opacity', shown ? '1' : '0')
  }
  const ground = kind === 'hop' ? (done < 0.5 ? from : to) : y
  shadow.style.transform = `translate(${x}px, ${-ground}px) scale(${kind === 'hop' ? 1 - 0.5 * Math.sin(Math.PI * done) : 1})`
  shadow.style.opacity = kind === 'hop' && done > 0.2 && done < 0.8 ? '0' : '1'
}

/** Drawing units are pixels on a scene this tall; other sizes grow or shrink to fit. */
const SCENE = 440
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v))

interface SceneProps {
  way: Way
  section: Section
  next: string | undefined
  done: ReadonlySet<string>
  /** The stop to show at first. */
  start: number
  focus: number
  onFocus(index: number): void
  before?: Section
  after?: Section
  onRegion(step: 1 | -1): void
  /** Back to the region of the next stop, which may lie behind this one. */
  onStork(): void
  storkBehind: boolean
  /** The place and its links. The button back to the stork goes among them. */
  header(toStork: ReactNode): ReactNode
}

function Scene({ way, section, next, done, start, focus, onFocus, before, after, onRegion, onStork, storkBehind, header }: SceneProps) {
  const { land } = section
  const box = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const layers = useRef<HTMLDivElement>(null)
  const sun = useRef<HTMLDivElement>(null)
  const bird = useRef<HTMLDivElement>(null)
  const shadow = useRef<HTMLDivElement>(null)
  const stitched = useRef<HTMLDivElement>(null)
  /** While the page itself moves the view, scrolling does not choose a stop. */
  const steering = useRef(false)
  const middle = useRef(way.stops[start].stand + AHEAD)
  const [size, setSize] = useState<{ width: number; scale: number }>()
  const [near, setNear] = useState({ from: 0, to: 0 })
  const [turned, setTurned] = useState<string>()
  const opening = useFlights().chest !== null

  const nextAt = way.stops.findIndex((s) => s.slot === next)
  // The stork is in this region when the next stop is, or when there is nothing left to do.
  const here = next === undefined ? way.stops.length - 1 : nextAt

  const scale = size?.scale ?? 1
  // A wide screen sees past both ends of the path, so there is more land there. Otherwise the first and last stop could not come to the middle.
  const first = way.stops[0].stand + AHEAD
  const last = way.stops[way.stops.length - 1].stand + AHEAD
  const margin = size ? Math.max(0, Math.ceil(size.width / 2 / scale - Math.min(first, way.width - last))) : 0

  /** Moves everything behind the path, and draws only the units in sight. */
  function settle() {
    const el = scroller.current!
    const half = el.clientWidth / 2
    middle.current = (el.scrollLeft + half) / scale - margin
    for (const layer of layers.current!.children as HTMLCollectionOf<HTMLElement>) {
      layer.style.transform = `translate3d(${half - middle.current * scale * Number(layer.dataset.depth)}px, 0, 0) scale(${scale})`
    }
    sun.current!.style.left = `${18 + 62 * (middle.current / way.width)}%`
    const reach = half / scale / DEPTH.town + 300
    const from = way.stretches.findIndex((s) => s.end > middle.current - reach)
    const to = way.stretches.findLastIndex((s) => s.start < middle.current + reach)
    setNear((old) => (old.from === from && old.to === to ? old : { from, to }))
  }

  /** Centres the view. A walk outlives the render it began in, so it reads the size from the page. */
  function look(at: number) {
    const el = scroller.current!
    const beyond = Number(el.dataset.margin)
    el.scrollLeft = ((at + beyond) / (way.width + 2 * beyond)) * el.scrollWidth - el.clientWidth / 2
  }

  useLayoutEffect(() => {
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = box.current!
      setSize({ width, scale: clamp(height / SCENE, 0.62, width < 600 ? 1.3 : 1.7) })
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(box.current!)
    return () => watch.disconnect()
  }, [])

  // A new size keeps the same place in view.
  useLayoutEffect(() => {
    if (!size) return
    look(middle.current)
    settle()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the size matters
  }, [size])

  // The stork stands at the next stop. After a lesson or a chest it walks there first, and the view goes along.
  useLayoutEffect(() => {
    if (here < 0 || opening || !size) return
    const goal = way.stops[here]
    const { stand } = goal
    const place = (p: Pose, a = 0, b = 0) => {
      pose(bird.current!, shadow.current!, p, a, b)
      stitched.current!.style.width = `${p.x}px`
    }
    const at = way.stops.findIndex((s) => s.slot === lastSeen)
    const from = at >= 0 ? way.stops[at].stand : 60
    const steps = at >= 0 ? here - at + (next === undefined ? 1 : 0) : here === 0 && lastSeen ? 1 : 0
    const seen = () => {
      lastSeen = next ?? 'the end'
      if (next === undefined) stitched.current!.style.width = '100%'
    }
    const rest: Pose = { kind: 'stand', x: stand, y: 0, done: 1, x0: stand }
    if (steps < 1 || steps > 3 || calm()) {
      place(rest)
      if (at >= 0 && steps !== 0) {
        look(stand + AHEAD)
        onFocus(here)
      }
      seen()
      return
    }
    const legs = route(way, from, stand)
    const length = lasts(legs)
    const wait = 0.45 // the flag turns red first
    let began = 0
    let last = 0
    let frame = 0
    let follow = true
    const el = scroller.current!
    const letGo = () => { follow = false; steering.current = false }
    steering.current = true
    place({ kind: 'stand', x: from, y: 0, done: 1, x0: from })
    let view = from + AHEAD
    look(view)
    const step = (now: number) => {
      if (!began) {
        began = last = now
        setTurned(way.stops[at]?.slot)
        onFocus(here)
      }
      const time = (now - began) / 1000 - wait
      let passed = Math.max(0, time)
      const leg = legs.find((l) => { if (passed < l.time) return true; passed -= l.time; return false })
      // After the very last lesson there is nowhere left to walk: only the flag turns.
      const p = time <= 0 || !legs.length ? { kind: 'stand' as const, x: from, y: 0, done: 1, x0: from } : poseAt(legs, time)
      place(p, leg?.from.y, leg?.to.y)
      if (follow) {
        view += (p.x + AHEAD - view) * (1 - Math.exp((last - now) / 110))
        look(view)
      }
      last = now
      if (time < length + (follow ? 0.4 : 0)) {
        frame = requestAnimationFrame(step)
        return
      }
      if (follow) {
        look(stand + AHEAD)
        onFocus(here)
      }
      steering.current = false
      seen()
    }
    frame = requestAnimationFrame(step)
    el.addEventListener('pointerdown', letGo)
    el.addEventListener('wheel', letGo, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      steering.current = false
      el.removeEventListener('pointerdown', letGo)
      el.removeEventListener('wheel', letGo)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a new size must not start the walk again
  }, [way, next, opening, !size])

  function onScroll() {
    settle()
    if (steering.current) return
    const at = stopAt(way.stops, middle.current)
    if (at !== focus) onFocus(at)
  }

  function goTo(index: number) {
    onFocus(index)
    steering.current = true
    const el = scroller.current!
    const left = (way.stops[index].stand + AHEAD + margin) * scale - el.clientWidth / 2
    const free = () => { steering.current = false }
    if (Math.abs(el.scrollLeft - left) < 2) return free()
    el.scrollTo({ left, behavior: calm() ? 'auto' : 'smooth' })
    setTimeout(free, 700)
  }

  /** The path is one stop for Tab, or it would take a whole region of flags to reach the button below. Arrows walk along it, up to the signposts. */
  function onArrow(e: KeyboardEvent<HTMLOListElement>) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    const stop = step && e.currentTarget.querySelector<HTMLElement>(`[data-stop="${focus + step}"]`)
    if (!stop) return
    e.preventDefault()
    stop.focus({ preventScroll: true })
  }

  const shown = way.stretches.slice(near.from, near.to + 1)
  const layer = 'absolute bottom-0 left-0 h-0 origin-bottom-left will-change-transform'
  const horizon = (depth: number, { image, width }: { image: string; width: number }) => (
    <div data-depth={depth} className={layer}>
      <div className="absolute bottom-10 h-65" style={{ left: -width * 4, width: width * 8 + way.width * depth + 1200, backgroundImage: image }} />
    </div>
  )
  const sign = 'absolute bottom-10 h-28 w-48 -translate-x-1/2'
  const board = 'relative mx-auto block max-w-full border-2 border-ink bg-ochre px-3 py-2 font-bold leading-tight text-ink'
  // Still readable and easy to tap where the scene is small.
  const legible = { fontSize: Math.max(17, 14 / scale), minHeight: 44 / scale }
  const stitchedAll = next !== undefined && done.has(way.stops[0].slot)

  return (
    <div ref={box} className="relative min-h-0 min-w-0 flex-1 overflow-hidden">
      <div ref={sun} className="[@media(max-height:660px)]:hidden absolute top-[max(7.5rem,24%)] -ml-9" aria-hidden="true"><Sun className="sun h-18 w-18" /></div>
      <div ref={layers} className="absolute inset-0" aria-hidden="true">
        {horizon(DEPTH.far, FAR[land])}
        {horizon(DEPTH.hills, HILLS)}
        <div data-depth={DEPTH.town} className={layer}>{shown.map((s) => <Town key={s.unit.id} stretch={s} land={land} />)}</div>
      </div>

      <div ref={scroller} data-margin={margin} onScroll={onScroll} className="journey-scroll absolute inset-0 overflow-x-auto overflow-y-hidden">
        <div className="relative h-full" style={{ width: (way.width + 2 * margin) * scale }}>
          <div className="absolute bottom-0 left-0 h-full origin-bottom-left" style={{ width: way.width, transform: `scale(${scale}) translateX(${margin}px)` }}>
            <div className="absolute bottom-0 left-0 h-10" style={{ width: way.width + margin, backgroundImage: RIBBON.ahead }} />
            <div className="absolute bottom-0 right-full h-10 bg-right" style={{ width: margin, backgroundImage: here < 0 && !stitchedAll ? RIBBON.ahead : RIBBON.done }} />
            <div
              ref={stitched}
              className="absolute bottom-0 left-0 h-10"
              style={{ backgroundImage: RIBBON.done, ...(here < 0 && { width: stitchedAll ? way.width : 0 }) }}
            />
            {shown.map((s) => <Path key={s.unit.id} stretch={s} land={land} />)}
            {before && (
              <div className={sign} style={{ left: 110 }}>
                <Post />
                <button type="button" tabIndex={focus === 0 ? 0 : -1} onClick={() => onRegion(-1)} aria-label={`Return to ${before.title}`} className={board} style={legible}>← {before.title}</button>
              </div>
            )}
            <ol onKeyDown={onArrow}>
              {shown.flatMap((stretch) => stretch.stops).map((stop) => {
                const index = way.stops.indexOf(stop)
                const state = stopState(stop.slot, section.units[stop.unitIndex], next, done)
                const { heading, title } = stopContent(stop, section.units[stop.unitIndex], state, done)
                const chest = stop.node.kind === 'chest'
                return (
                  <li key={stop.slot}>
                    <button
                      type="button"
                      data-stop={index}
                      tabIndex={index === focus ? 0 : -1}
                      aria-label={`${heading}: ${title}, ${state}`}
                      aria-current={state === 'current' ? 'step' : undefined}
                      aria-pressed={index === focus}
                      onClick={() => goTo(index)}
                      onFocus={(e) => { if (e.target.matches(':focus-visible')) goTo(index) }}
                      className={`journey-stop absolute bottom-10 origin-bottom transition-transform duration-300 ${chest ? 'h-[66px] w-18 -ml-9' : 'h-34 w-21 -ml-[42px]'} ${state === 'current' ? 'scale-110' : index === focus ? '' : 'scale-90'}`}
                      style={{ left: stop.x }}
                    >
                      {index === focus && index !== here && (
                        <svg viewBox="0 0 20 12" className="absolute -top-5 left-1/2 h-3 w-5 -translate-x-1/2" aria-hidden="true"><path d="M0 0H20L10 12Z" fill="var(--color-wine)" /></svg>
                      )}
                      {chest ? <FolkChest state={state} /> : <Flag pattern={stop.pattern} state={state} turn={stop.slot === turned} />}
                    </button>
                  </li>
                )
              })}
            </ol>
            {after && (
              <div className={sign} style={{ left: way.width - 115 }}>
                <Post />
                <button type="button" tabIndex={focus === way.stops.length - 1 ? 0 : -1} onClick={() => onRegion(1)} aria-label={`On to ${after.title}`} className={board} style={legible}>{after.title} →</button>
              </div>
            )}
            <div className={here < 0 ? 'hidden' : 'pointer-events-none absolute bottom-[35px] left-0'}>
              <div ref={shadow} className="absolute bottom-0 -ml-9 h-2 w-18 rounded-[50%] bg-ink/15" />
              {/* The feet of the drawing are at 98,219 of 200×230. */}
              <div ref={bird} className="absolute bottom-0 left-0 h-0 w-0">
                <div className="absolute" style={{ left: -59, bottom: -6 }}><Traveller /></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {header(focus !== here && (
        <button
          type="button"
          onClick={() => (here < 0 ? onStork() : goTo(here))}
          className="ml-auto h-11 animate-pop whitespace-nowrap rounded-xl border-2 border-ink bg-cream px-3 text-[15px] font-bold text-ink"
        >
          {(here < 0 ? storkBehind : focus > here) ? '← To the stork' : 'To the stork →'}
        </button>
      ))}
    </div>
  )
}

/** The signs of the unit's stops: stitched in red once done. */
function Signs({ stops, next, done }: { stops: Stop[]; next: string | undefined; done: ReadonlySet<string> }) {
  return (
    <span className="flex min-w-0 flex-1 justify-end gap-0.5" aria-hidden="true">
      {stops.map((s) => (
        <span key={s.slot} className={`max-w-4 flex-1 ${done.has(s.slot) ? 'text-wine' : s.slot === next ? 'text-ochre' : 'text-seam'}`}>
          <StitchIcon pattern={s.pattern} className="block h-4 w-full" />
        </span>
      ))}
    </span>
  )
}

const ACTION = { start: 'Poďme! Start', open: 'Open the chest', again: 'Practice again' }

export function Home(props: {
  sections: Section[]
  progress: Progress
  dev: boolean
  returnTo?: string // slot to come back to after a developer-mode lesson
  onStart(node: PathNode, unit: Unit, slot: string, dev?: boolean): void
  loadGuidebook(unit: Unit, show: (full: Unit) => void): void
  /** The streak, shown beside the name of the place. */
  children: ReactNode
}) {
  const { sections, progress, dev, returnTo, onStart, loadGuidebook, children } = props
  const next = nextSlot(sections, progress.completed)
  const done = useMemo(() => new Set(progress.completed), [progress.completed])
  const [sectionIndex, setSectionIndex] = useState(() => {
    const back = sections.findIndex((s) => layOut(s).stops.some((stop) => stop.slot === returnTo))
    return back >= 0 ? back : initialSectionIndex(sections, progress.completed)
  })
  const home = initialSectionIndex(sections, progress.completed)
  const section = sections[sectionIndex]
  const way = useMemo(() => layOut(section), [section])
  const find = (slot: string | undefined) => way.stops.findIndex((s) => s.slot === slot)
  /** Where to look first: the next stop, or the very end once everything is done. */
  const [start, setStart] = useState(() => (next === undefined && !returnTo ? way.stops.length - 1 : Math.max(0, find(returnTo) >= 0 ? find(returnTo) : find(next))))
  const [focus, setFocus] = useState(start)
  const [mapOpen, setMapOpen] = useState(false)
  const [guidebook, setGuidebook] = useState<Unit | null>(null)

  // The panel moves on with the stork when a chest has been opened.
  const [shownNext, setShownNext] = useState(next)
  if (next !== shownNext) {
    setShownNext(next)
    if (find(next) >= 0) setFocus(find(next))
  }

  function visit(index: number, end = false) {
    const target = layOut(sections[index]).stops
    const at = target.findIndex((s) => s.slot === next)
    const first = end ? target.length - 1 : Math.max(0, at)
    setSectionIndex(index)
    setStart(first)
    setFocus(first)
    setMapOpen(false)
    window.scrollTo(0, 0)
  }

  if (mapOpen) {
    return (
      <SectionPicker
        summaries={computeSectionSummaries(sections, progress.completed)}
        completed={progress.completed}
        selectedIndex={sectionIndex}
        onClose={() => { setStart(focus); setMapOpen(false) }}
        onSelect={visit}
      />
    )
  }

  const stop = way.stops[focus]
  const unit = section.units[stop.unitIndex]
  const state = stopState(stop.slot, unit, next, done)
  const { heading, title, action, note } = stopContent(stop, unit, state, done)
  const chest = stop.node.kind === 'chest'
  const link = 'inline-flex h-11 items-center text-[15px] font-bold text-wine underline decoration-2 underline-offset-4'

  return (
    <div className="mx-[calc(50%-50vw)] flex h-[calc(100dvh-5rem-env(safe-area-inset-bottom))] min-h-[30rem] flex-col bg-cream text-ink lg:mx-[calc(50%-50vw+7.5rem)] lg:h-dvh rail:mx-[calc(50%-50vw+2.75rem+env(safe-area-inset-left)/2)] rail:h-dvh rail:min-h-0 rail:flex-row">
      <Scene
        key={section.id}
        way={way}
        section={section}
        next={next}
        done={done}
        start={start}
        focus={focus}
        onFocus={setFocus}
        before={sections[sectionIndex - 1]}
        after={sections[sectionIndex + 1]}
        onRegion={(step) => visit(sectionIndex + step, step < 0)}
        onStork={() => visit(home)}
        storkBehind={home < sectionIndex}
        header={(toStork) => (
          <header className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-lg px-5 pt-4 [&_button]:pointer-events-auto">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="folk-type text-balance text-[27px] leading-[1.1]">{landmarks[unit.id].place.split(',')[0]}</h1>
                <p className="mt-1 font-mono text-[14px] leading-snug text-soft">Unit {stop.unitIndex + 1} · {unit.title}</p>
              </div>
              {children}
            </div>
            <div className="flex flex-wrap items-center gap-x-4">
              <button type="button" onClick={() => setMapOpen(true)} className={link}>Journey map</button>
              {unit.ready && (
                <button type="button" onClick={() => loadGuidebook(unit, setGuidebook)} aria-label={`Open guidebook for ${unit.title}`} className={link}>Guidebook</button>
              )}
              {toStork}
            </div>
          </header>
        )}
      />

      <section aria-label="Your stop" className="mx-auto w-full max-w-lg shrink-0 px-6 pb-5 pt-4 rail:flex rail:w-72 rail:flex-col rail:justify-center rail:overflow-y-auto">
        <div className="flex rail:flex-wrap items-center justify-between gap-3">
          <p className="whitespace-nowrap font-mono text-[14px] text-soft">{heading}</p>
          <Signs stops={way.stretches[stop.unitIndex].stops} next={next} done={done} />
        </div>
        <h2 className={`folk-type mt-1 min-h-9 leading-[1.2] ${title.length > 20 ? `text-[23px] ${title.length > 24 ? 'max-[359px]:text-[19px]' : ''}` : 'text-[29px]'}`} aria-live="polite">
          <Tappable key={stop.slot} parts={mixedHints(title)} />
        </h2>
        {action ? (
          <button
            type="button"
            onClick={() => onStart(stop.node, unit, stop.slot)}
            className={`stitched mt-3 ${action === 'again' ? 'stitched-quiet' : ''}`}
          >
            {ACTION[action]}
          </button>
        ) : (
          <p className="mt-3 flex min-h-15 items-center gap-2 rounded-xl border-2 border-dashed border-[#d8c78e] px-4 text-[16px] font-semibold leading-snug">
            {state === 'locked' && <LockIcon className="h-5 w-5 shrink-0 text-soft" />}
            {note}
          </p>
        )}
        {dev && (
          <button
            type="button"
            onClick={() => (chest ? showChest(progress.gems, progress.gems + 30) : onStart(stop.node, unit, stop.slot, true))}
            className="mt-2 h-11 w-full rounded-xl border-2 border-ink text-[15px] font-bold"
          >
            {chest ? 'Developer: test opening, nothing saved' : 'Developer: open this lesson, nothing saved'}
          </button>
        )}
      </section>

      {guidebook && (
        <GuidebookDialog
          unit={guidebook}
          dev={dev}
          sectionTitle={section.title}
          unitNumber={section.units.findIndex((u) => u.id === guidebook.id) + 1}
          colors={unitPaint(section.units.findIndex((u) => u.id === guidebook.id), true)}
          onClose={() => setGuidebook(null)}
        />
      )}
    </div>
  )
}
