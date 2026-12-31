// How the journey moves under a finger or a mouse. Everything here works on the page itself, not through React.

/** Where a swipe ends: on a flag when one is near, otherwise wherever it ran out. All in pixels of scrolling. */
export function restAt(flags: number[], left: number, reach: number): number {
  const near = flags.reduce((best, f) => (Math.abs(f - left) < Math.abs(best - left) ? f : best), Infinity)
  return Math.abs(near - left) < reach ? near : left
}

/**
 * Ties the layers behind the path to the scrolling, so that the browser moves both together, even while the page is busy.
 * Older browsers cannot; they get nothing back, and the layers must be moved for every scroll event.
 */
export function parallax(scroller: HTMLElement, layers: Iterable<Element>, shift: (layer: Element, left: number) => string) {
  if (!('ScrollTimeline' in window)) return undefined
  const timeline = new ScrollTimeline({ source: scroller, axis: 'x' })
  const end = scroller.scrollWidth - scroller.clientWidth
  const moves = Array.from(layers, (layer) => layer.animate({ transform: [shift(layer, 0), shift(layer, end)] }, { timeline, fill: 'both' }))
  return () => moves.forEach((move) => move.cancel())
}

/** Calls back when the scrolling has come to rest and no finger holds it. */
export function whenStill(scroller: HTMLElement, call: () => void) {
  const stop = new AbortController()
  const { signal } = stop
  if ('onscrollend' in window) scroller.addEventListener('scrollend', call, { signal })
  else {
    let timer = 0
    let held = false
    const wait = () => { clearTimeout(timer); if (!held) timer = window.setTimeout(call, 160) }
    scroller.addEventListener('scroll', wait, { signal })
    scroller.addEventListener('touchstart', () => { held = true; clearTimeout(timer) }, { signal, passive: true })
    for (const end of ['touchend', 'touchcancel']) scroller.addEventListener(end, () => { held = false; wait() }, { signal })
    signal.addEventListener('abort', () => clearTimeout(timer))
  }
  return () => stop.abort()
}

/** Lets a mouse pull the journey along and throw it, as a finger does by itself. */
export function mouseDrag(scroller: HTMLElement, grab: () => void, release: (left: number) => void) {
  const stop = new AbortController()
  const { signal } = stop
  let from: { x: number; left: number } | undefined
  let dragged = false
  let speed = 0 // pixels per ms
  let last = { x: 0, time: 0 }
  scroller.addEventListener('pointerdown', (e) => {
    dragged = false
    if (e.pointerType !== 'mouse' || e.button) return
    from = { x: e.clientX, left: scroller.scrollLeft }
    last = { x: e.clientX, time: e.timeStamp }
    speed = 0
  }, { signal })
  scroller.addEventListener('pointermove', (e) => {
    if (!from) return
    if (!dragged) {
      if (Math.abs(e.clientX - from.x) < 6) return
      dragged = true
      scroller.setPointerCapture(e.pointerId)
      grab()
    }
    scroller.scrollLeft = from.left + from.x - e.clientX
    const time = Math.max(1, e.timeStamp - last.time)
    speed += ((last.x - e.clientX) / time - speed) * Math.min(1, time / 40)
    last = { x: e.clientX, time: e.timeStamp }
  }, { signal })
  const drop = (e: PointerEvent) => {
    if (from && dragged) release(scroller.scrollLeft + (e.timeStamp - last.time < 60 ? speed * 320 : 0))
    from = undefined
  }
  scroller.addEventListener('pointerup', drop, { signal })
  scroller.addEventListener('pointercancel', drop, { signal })
  // Letting go over a flag is not a click on it.
  scroller.addEventListener('click', (e) => { if (dragged) e.stopPropagation() }, { signal, capture: true })
  return () => stop.abort()
}
