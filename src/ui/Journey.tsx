import { memo, useEffectEvent, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type KeyboardEvent, type TouchEvent } from 'react'
import { landmarks } from '../content/landmarks'
import { mixedHints } from '../engine/vocab'
import { drawMood } from '../reminders/moods'
import type { PathNode, Progress, Section, Unit } from '../types'
import { unitPaint } from './colors'
import { calm, showChest, useFlights } from './gems'
import { GuidebookDialog } from './GuidebookDialog'
import { DEPTH, RIBBON } from './horizon'
import { BookIcon, LockIcon, MapIcon } from './Icons'
import { AHEAD, greeting, lasts, layOut, poseAt, route, stopAt, type Pose, type Stop, type Way } from './journey'
import { dusk, FRONT, LANDS, noon } from './journey-lands'
import { mouseDrag, parallax, restAt, whenStill } from './journey-motion'
import { Cloth, Gate, NearPillar, UnitNumbers } from './journey-path'
import { Flag, FolkChest, Path, Post, StitchIcon, Sun, Town } from './JourneyArt'
import { Life, Villagers } from './JourneyLife'
import { Front } from './JourneyWorld'
import { Shapes } from './MoodStork'
import { Stork } from './Stork'
import { computeSectionSummaries, initialSectionIndex, nextSlot, stopContent, stopState } from './path'
import { SectionPicker } from './SectionPicker'
import { Tappable } from './Tappable'

/** The stop where the stork was last seen, so that it can walk on from there after a lesson. */
let lastSeen: string | undefined

const LEG = [84, 112]

/** Big drawings that stay the same while flag after flag passes. */
const Behind = memo(Town)
const Along = memo(Path)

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
function pose(bird: HTMLElement, shadow: HTMLElement, { kind, x, y, done, x0 }: Pose, from: number, to: number, hurried = false) {
  const part = (name: string) => bird.querySelectorAll<SVGGElement>(`[data-part=${name}]`)
  const walking = kind === 'walk'
  const gliding = kind === 'glide'
  const flying = (kind === 'hop' && done > 0.06 && done < 0.92) || (gliding && done < 0.96)
  const beat = (x - x0) / 15
  // In a glide the beak goes down with the slope and up again to brake. The wings beat twice, then stay out.
  const dive = Math.sin(Math.PI * done)
  const lean = kind === 'hop' ? -10 * Math.cos(Math.PI * done) : gliding ? 42 * dive - 14 : walking ? Math.sin(beat) * 1.5 + (hurried ? 9 : 0) : 0
  const press = kind === 'land' ? 0.12 * dive : gliding && done < 0.4 ? 0.07 * Math.sin(10 * Math.PI * done) : 0
  bird.style.transform = `translate(${x}px, ${-y}px) rotate(${lean}deg) scale(${1 + press}, ${1 - press})`
  part('leg').forEach((leg, i) => {
    const at = beat + i * Math.PI
    leg.setAttribute('transform', walking ? `translate(0 ${-Math.max(0, Math.cos(at)) * 7}) rotate(${-Math.sin(at) * 24} ${LEG[i]} 172)` : '')
  })
  part('body')[0].setAttribute('transform', walking ? `translate(0 ${-Math.abs(Math.sin(beat)) * 4})` : '')
  part('tucked')[0].setAttribute('transform', gliding ? `rotate(${40 * dive} 100 172)` : '') // legs trail behind
  for (const [name, shown] of [['legs', !flying], ['tucked', flying], ['still', !flying], ['open', flying]] as const) {
    part(name)[0].setAttribute('opacity', shown ? '1' : '0')
  }
  const air = kind === 'hop' || gliding
  const ground = gliding ? to : air ? (done < 0.5 ? from : to) : y
  shadow.style.transform = `translate(${x}px, ${-ground}px) scale(${air ? 1 - 0.5 * dive : 1})`
  shadow.style.opacity = air && done > (gliding ? 0 : 0.2) && done < 0.8 ? '0' : '1'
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
  header(toStork: ReactNode, thread: ReactNode): ReactNode
}

function Scene({ way, section, next, done, start, focus, onFocus, before, after, onRegion, onStork, storkBehind, header }: SceneProps) {
  const { land } = section
  const scenery = LANDS[section.id]
  const box = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const layers = useRef<HTMLDivElement>(null)
  const front = useRef<HTMLDivElement>(null)
  const evening = useRef<HTMLDivElement>(null)
  const sun = useRef<HTMLDivElement>(null)
  const glass = useRef<HTMLDivElement>(null)
  const bird = useRef<HTMLDivElement>(null)
  const shadow = useRef<HTMLDivElement>(null)
  const stitched = useRef<HTMLDivElement>(null)
  /** While the page itself moves the view, scrolling does not choose a stop. */
  const steering = useRef(false)
  /** The tapped flag on its way to the middle. */
  const aim = useRef<number>(undefined)
  /** While the view goes along with a walk: how to make the stork hurry, and how to let the view go. */
  const walk = useRef<{ hurry(): void; leave(): void }>(undefined)
  /** Whether the stork has been out of sight, or was never seen; and what stops its greeting. */
  const missed = useRef(lastSeen === undefined)
  const greeted = useRef<() => void>(undefined)
  const tied = useRef<() => void>(undefined)
  const middle = useRef(way.stops[start].stand + AHEAD)
  const [size, setSize] = useState<{ width: number; scale: number }>()
  const [near, setNear] = useState({ from: 0, to: 0 })
  const [turned, setTurned] = useState<string>()
  /** The unit the stork is walking to: its gate opens when the stork comes through. */
  const [arriving, setArriving] = useState<{ unit: number; there: boolean }>()
  /** Where a swipe began at an end of the region. A swipe on from there leads into the next one. */
  const edge = useRef<{ x: number; step: 1 | -1 }>(undefined)
  const opening = useFlights().chest !== null

  const nextAt = way.stops.findIndex((s) => s.slot === next)
  // The stork is in this region when the next stop is, or when there is nothing left to do.
  const here = next === undefined ? way.stops.length - 1 : nextAt

  const scale = size?.scale ?? 1
  // A wide screen sees past both ends of the path, so there is more land there. Otherwise the first and last stop could not come to the middle.
  const first = way.stops[0].stand + AHEAD
  const last = way.stops[way.stops.length - 1].stand + AHEAD
  const margin = size ? Math.max(0, Math.ceil(size.width / 2 / scale - Math.min(first, way.width - last))) : 0

  /** The walk to the next stop is over. */
  const arrived = () => lastSeen === (next ?? 'the end')

  /** Where a layer behind the path stands when the path is scrolled by `left`. */
  const shift = (layer: Element, left: number) => {
    const half = scroller.current!.clientWidth / 2
    return `translate3d(${half - (left + half - margin * scale) * Number((layer as HTMLElement).dataset.depth)}px, 0, 0) scale(${scale})`
  }

  /** The layers behind the path, and the plants in front of it. */
  const planes = () => [...layers.current!.querySelectorAll<HTMLElement>('[data-depth]'), front.current!]

  /** Moves everything behind the path, and draws only the units in sight. */
  function settle() {
    const el = scroller.current!
    const half = el.clientWidth / 2
    middle.current = (el.scrollLeft + half) / scale - margin
    if (!tied.current) for (const layer of planes()) layer.style.transform = shift(layer, el.scrollLeft)
    // A region is one day: the sun climbs, and goes down behind the hills at the end.
    const day = middle.current / way.width
    sun.current!.style.transform = `translate3d(${(0.18 + 0.56 * day) * 2 * half}px, ${(1 - noon(day)) * 175 * scale}px, 0)`
    evening.current!.style.opacity = String(0.28 * dusk(day))
    // The stork looks where you look.
    const aside = middle.current - AHEAD - way.stops[Math.max(0, here)].stand
    bird.current!.toggleAttribute('data-back', aside < -40 && arrived())
    if (Math.abs(aside) > half / scale + 80) missed.current = true
    const reach = half / scale / DEPTH.town + 300
    const from = way.stretches.findIndex((s) => s.end > middle.current - reach)
    const to = way.stretches.findLastIndex((s) => s.start < middle.current + reach)
    setNear((old) => (old.from === from && old.to === to ? old : { from, to }))
  }

  /** Lays the places to tap over what stands behind the path. Only at rest, because nobody taps a moving view. */
  const layGlass = () => { glass.current!.style.transform = `translateX(${middle.current * (1 - DEPTH.town)}px)` }

  /** Centres the view. A walk outlives the render it began in, so it reads the size from the page. */
  function look(at: number) {
    const el = scroller.current!
    const beyond = Number(el.dataset.margin)
    el.scrollLeft = ((at + beyond) / (way.width + 2 * beyond)) * el.scrollWidth - el.clientWidth / 2
  }

  useLayoutEffect(() => {
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = box.current!
      const scale = clamp(height / SCENE, 0.62, width < 600 ? 1.3 : 1.7)
      // The panel below is a little taller for some stops. Measuring again for that would stop a swipe halfway.
      setSize((old) => (old?.width === width && Math.abs(old.scale - scale) < 0.03 ? old : { width, scale }))
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(box.current!)
    return () => watch.disconnect()
  }, [])

  // A new size keeps the same place in view.
  useLayoutEffect(() => {
    if (!size) return
    look(aim.current === undefined ? middle.current : way.stops[aim.current].stand + AHEAD)
    tied.current = parallax(scroller.current!, planes(), shift)
    settle()
    layGlass()
    return () => { tied.current?.(); tied.current = undefined }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the size matters
  }, [size])

  // The stork stands at the next stop. After a lesson or a chest it walks there first, and the view goes along.
  useLayoutEffect(() => {
    if (here < 0 || opening || !size) return
    const goal = way.stops[here]
    const { stand } = goal
    let pace = 1
    const place = (p: Pose, a = 0, b = 0) => {
      pose(bird.current!, shadow.current!, p, a, b, pace > 1)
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
    let time = -wait
    let last = 0
    let frame = 0
    let follow = true
    const gate = way.stops[at]?.unitIndex === goal.unitIndex ? undefined : way.stretches[goal.unitIndex].gate
    let through = gate === undefined
    const el = scroller.current!
    const leave = () => { follow = steering.current = false; walk.current = undefined }
    walk.current = { hurry: () => { pace = 3 }, leave }
    steering.current = true
    holdSnap(true)
    place({ kind: 'stand', x: from, y: 0, done: 1, x0: from })
    let view = from + AHEAD
    look(view)
    const step = (now: number) => {
      if (!last) {
        last = now
        setTurned(way.stops[at]?.slot)
        setArriving(gate === undefined ? undefined : { unit: goal.unitIndex, there: false })
        onFocus(here)
      }
      // It gets going and slows down again. A page that was hidden goes on where it was.
      const ease = time < 0 ? 1 : clamp(0.35 + 2.6 * Math.min(time, length - time), 0.35, 1)
      time += Math.min(0.1, (now - last) / 1000) * pace * (time < length ? ease : 1)
      let passed = Math.max(0, time)
      const leg = legs.find((l) => { if (passed < l.time) return true; passed -= l.time; return false })
      // After the very last lesson there is nowhere left to walk: only the flag turns.
      const p = time <= 0 || !legs.length ? { kind: 'stand' as const, x: from, y: 0, done: 1, x0: from } : poseAt(legs, time)
      place(p, leg?.from.y, leg?.to.y)
      if (!through && p.x > gate!) {
        through = true
        setArriving({ unit: goal.unitIndex, there: true })
      }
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
        leave()
        holdSnap(false)
      }
      seen()
    }
    frame = requestAnimationFrame(step)
    // The browser cancels a touch when it becomes a swipe; a tap only makes the stork hurry.
    el.addEventListener('pointercancel', leave)
    el.addEventListener('wheel', leave, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      if (follow) leave()
      setArriving(undefined)
      el.removeEventListener('pointercancel', leave)
      el.removeEventListener('wheel', leave)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- a new size must not start the walk again
  }, [way, next, opening, !size])

  function onScroll() {
    settle()
    if (steering.current) return
    const at = stopAt(way.stops, middle.current)
    if (at !== focus) onFocus(at)
  }

  /** The browser's pull towards the flags would fight with whatever else moves the view. */
  function holdSnap(on: boolean) {
    scroller.current!.style.scrollSnapType = on ? 'none' : ''
  }

  const leftOf = (stop: Stop) => (stop.stand + AHEAD + margin) * scale - size!.width / 2

  /** Ends a swipe the browser does not end by itself: glides to the flag nearby, if there is one. */
  function glideTo(left: number) {
    const el = scroller.current!
    const to = clamp(restAt(way.stops.map(leftOf), left, el.clientWidth / 3), 0, el.scrollWidth - el.clientWidth)
    if (Math.abs(el.scrollLeft - to) < 2) holdSnap(false)
    else el.scrollTo({ left: to, behavior: calm() ? 'auto' : 'smooth' })
  }

  /** A little jump for joy when the stork sees you again. */
  function greet() {
    missed.current = false
    const { stand } = way.stops[here]
    const legs = greeting(stand)
    let frame = 0
    let began = 0
    const step = (now: number) => {
      const time = (now - (began ||= now)) / 1000
      pose(bird.current!, shadow.current!, poseAt(legs, time), 0, 0)
      if (time < lasts(legs)) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    greeted.current = () => cancelAnimationFrame(frame)
  }

  /** The view belongs to the finger again. */
  function free() {
    if (walk.current) return
    aim.current = undefined
    steering.current = false
  }

  /** Takes the view, from a walk too, to pull it along. */
  function take() {
    walk.current?.leave()
    free()
    holdSnap(true)
  }

  const still = useEffectEvent(() => {
    const el = scroller.current!
    layGlass()
    if (walk.current) return
    // A second tap ends the first one's scrolling halfway, and what is left of a swipe can carry the view off again.
    if (aim.current !== undefined && Math.abs(el.scrollLeft - leftOf(way.stops[aim.current])) > 2) return travel(leftOf(way.stops[aim.current]))
    free()
    if (el.style.scrollSnapType) glideTo(el.scrollLeft)
    if (missed.current && here >= 0 && stopAt(way.stops, middle.current) === here && arrived() && !calm()) greet()
  })
  const grab = useEffectEvent(take)
  const release = useEffectEvent(glideTo)
  useLayoutEffect(() => {
    const el = scroller.current!
    const ends = [whenStill(el, () => still()), mouseDrag(el, () => grab(), (left) => release(left))]
    return () => { ends.forEach((end) => end()); greeted.current?.() }
  }, [])

  /** A long way is one jump: Chrome sometimes drops a smooth scroll across a region. */
  function travel(left: number) {
    const el = scroller.current!
    const far = Math.abs(el.scrollLeft - left) > 3 * el.clientWidth
    el.scrollTo({ left, behavior: far || calm() ? 'auto' : 'smooth' })
  }

  function goTo(index: number) {
    walk.current?.leave()
    onFocus(index)
    const el = scroller.current!
    const left = leftOf(way.stops[index])
    if (Math.abs(el.scrollLeft - left) < 2) return holdSnap(false)
    steering.current = true // until the view is there
    aim.current = index
    travel(left)
  }

  function onTouchStart(e: TouchEvent) {
    const { scrollLeft, scrollWidth, clientWidth } = scroller.current!
    const step = scrollLeft < 2 ? -1 : scrollLeft > scrollWidth - clientWidth - 2 ? 1 : 0
    edge.current = step && (step > 0 ? after : before) ? { x: e.touches[0].clientX, step } : undefined
  }
  function onTouchEnd(e: TouchEvent) {
    const from = edge.current
    if (from && (from.x - e.changedTouches[0].clientX) * from.step > 70) onRegion(from.step)
  }

  /** The path is one stop for Tab, or it would take a whole region of flags to reach the button below. Arrows walk along it, up to the signposts. */
  function onArrow(e: KeyboardEvent<HTMLOListElement>) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    const stop = step && e.currentTarget.querySelector<HTMLElement>(`[data-stop="${focus + step}"]`)
    if (!stop) return
    e.preventDefault()
    stop.focus({ preventScroll: true })
  }

  const storkLeft = here < 0 ? storkBehind : focus > here
  const shown = way.stretches.slice(near.from, near.to + 1)
  const layer = 'absolute bottom-0 left-0 h-0 origin-bottom-left will-change-transform'
  const horizon = (depth: number, { image, width }: { image: string; width: number }) => (
    <div data-depth={depth} className={layer}>
      <div className="absolute bottom-10 h-[330px]" style={{ left: -width * 4, width: width * 8 + way.width * depth + 1200, backgroundImage: image }} />
    </div>
  )
  const sign = 'absolute bottom-10 h-28 w-48 -translate-x-1/2'
  const board = 'relative mx-auto block max-w-full border-2 border-ink bg-ochre px-3 py-2 font-bold leading-tight text-ink'
  // Still readable and easy to tap where the scene is small.
  const legible = { fontSize: Math.max(17, 14 / scale), minHeight: 44 / scale }
  const stitchedAll = next !== undefined && done.has(way.stops[0].slot)

  return (
    <div ref={box} className="relative min-h-0 min-w-0 flex-1 overflow-hidden">
      <div ref={sun} className="[@media(max-height:660px)]:hidden absolute left-0 will-change-transform top-[max(14.5rem,28%)] -ml-9" aria-hidden="true"><Sun className="sun h-18 w-18" /></div>
      <div ref={layers} className="absolute inset-0" aria-hidden="true">
        {horizon(DEPTH.far, scenery.far)}
        {/* The evening glow, over the sky and the mountains but behind the hills. */}
        <div ref={evening} className="absolute inset-0 bg-[#ee8636] opacity-0 will-change-[opacity]" />
        {horizon(DEPTH.hills, scenery.hills)}
        <div data-depth={DEPTH.town} className={layer}>{shown.map((s) => <Behind key={s.unit.id} stretch={s} look={scenery} />)}{shown.map((s) => <Villagers key={s.unit.id} stretch={s} land={land} />)}</div>
      </div>

      <div ref={scroller} data-margin={margin} onScroll={onScroll} onPointerDown={free} onWheel={free} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onClickCapture={() => walk.current?.hurry()} className="journey-scroll absolute inset-0 overflow-x-auto overflow-y-hidden">
        <div className="relative h-full" style={{ width: (way.width + 2 * margin) * scale }}>
          {/* Where a swipe likes to end. */}
          {way.stops.map((s) => <i key={s.slot} className="journey-rest" style={{ left: (s.stand + AHEAD + margin) * scale }} />)}
          <div className="absolute bottom-0 left-0 h-full origin-bottom-left" style={{ width: way.width, transform: `scale(${scale}) translateX(${margin}px)` }}>
            <div className="absolute bottom-0 left-0 h-10" style={{ width: way.width + margin, backgroundImage: RIBBON.ahead }} />
            <div className="absolute bottom-0 right-full h-10 bg-right" style={{ width: margin, backgroundImage: here < 0 && !stitchedAll ? RIBBON.ahead : RIBBON.done }} />
            <div
              ref={stitched}
              className="absolute bottom-0 left-0 h-10"
              style={{ backgroundImage: RIBBON.done, ...(here < 0 && { width: stitchedAll ? way.width : 0 }) }}
            />
            <Life shown={shown} land={land} focus={way.stops[focus]} unitId={section.units[way.stops[focus].unitIndex].id} middle={middle} scale={scale} viewWidth={size?.width ?? 0} margin={margin} glass={glass} />
            {shown.map((s) => <Along key={s.unit.id} stretch={s} look={scenery} />)}
            {shown.map(({ unit, index, gate, stops }) => (
              <Gate
                key={unit.id}
                x={gate}
                open={(done.has(stops[0].slot) || stops[0].slot === next) && (arriving?.unit !== index || arriving.there)}
                turn={arriving?.unit === index && arriving.there}
                over={`Unit ${index + 1}`}
                title={unit.title}
                place={landmarks[unit.id].place.split(',')[0]}
              />
            ))}
            {!after && <Gate x={way.width - 115} open={next === undefined} over="The end" title="Home again" place="Slovakia, all the way round" />}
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
                <div className="journey-stork absolute" style={{ left: -59, bottom: -6 }}><Traveller /></div>
              </div>
            </div>
            {shown.map((s) => <NearPillar key={s.unit.id} x={s.gate} />)}
            {!after && <NearPillar x={way.width - 115} />}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div ref={front} data-depth={FRONT} className={layer}>{shown.map((s) => <Front key={s.unit.id} stretch={s} plant={scenery.plant} />)}</div>
      </div>

      {header(focus !== here && (
        <button
          type="button"
          onClick={() => (here < 0 ? onStork() : goTo(here))}
          className={`flex h-10 w-fit animate-pop items-center gap-2 rounded-full border-2 border-honey bg-cream text-[15px] font-bold ${storkLeft ? 'pl-1 pr-3' : 'pl-3 pr-1 ml-auto flex-row-reverse'}`}
        >
          <span className="relative h-7 w-7 overflow-hidden rounded-full bg-honey"><Stork className="absolute -left-[21px] top-0 h-16 max-w-none" /></span>
          {storkLeft ? '← Back to the stork' : 'On to the stork →'}
        </button>
      ), (
        <UnitNumbers
          units={section.units}
          view={way.stops[focus].unitIndex}
          stork={way.stops[here]?.unitIndex}
          done={(unit) => way.stops.every((s) => section.units[s.unitIndex] !== unit || done.has(s.slot))}
          onUnit={(i) => goTo(way.stops[here]?.unitIndex === i ? here : way.stops.indexOf(way.stretches[i].stops[0]))}
        />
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

  /** The cloth between two regions. Coming from the last lesson of the region before, it already covers the screen. */
  const [cloth, setCloth] = useState<{ to: number; step: 1 | -1; only: boolean } | undefined>(() =>
    lastSeen && next === way.stops[0].slot && sectionIndex > 0 && layOut(sections[sectionIndex - 1]).stops.at(-1)!.slot === lastSeen && !calm()
      ? { to: sectionIndex, step: 1, only: true } : undefined)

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
  const link = 'inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-line bg-cream px-3 text-[15px] font-bold'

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
        onRegion={(step) => (calm() ? visit(sectionIndex + step, step < 0) : setCloth({ to: sectionIndex + step, step, only: false }))}
        onStork={() => visit(home)}
        storkBehind={home < sectionIndex}
        header={(toStork, numbers) => (
          <header className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-lg px-5 pt-4 short:pt-2 rail:pt-4 [&_button]:pointer-events-auto">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="folk-type text-balance text-[27px] leading-[1.1]">{landmarks[unit.id].place.split(',')[0]}</h1>
                <p className="mt-1 font-mono text-[14px] leading-snug text-soft">Unit {stop.unitIndex + 1} · {unit.title}</p>
              </div>
              {children}
            </div>
            {numbers}
            <div className="mb-2 mt-1 flex items-center gap-2">
              <button type="button" onClick={() => setMapOpen(true)} aria-label="Map of the journey" className={link}><MapIcon className="h-5 w-5 text-wine" />Map</button>
              {unit.ready && (
                <button type="button" onClick={() => loadGuidebook(unit, setGuidebook)} aria-label={`Phrases & tips for ${unit.title}`} className={link}><BookIcon className="h-5 w-5 text-wine" />Phrases & tips</button>
              )}
            </div>
            {toStork}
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

      {cloth && (
        <Cloth
          title={sections[cloth.to].title}
          places={sections[cloth.to].units.length}
          step={cloth.step}
          only={cloth.only}
          onCovered={() => visit(cloth.to, cloth.step < 0)}
          onDone={() => setCloth(undefined)}
        />
      )}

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
