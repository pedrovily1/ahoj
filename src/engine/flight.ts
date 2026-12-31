import { useLayoutEffect, useRef, type RefObject } from 'react'
import { calm } from '../ui/gems'

/**
 * Lets tiles fly to where they went. Mark them with `data-fly`, and call the returned function just before the change.
 * A tile is followed by its name, so it may leave one box and turn up in another. `held` names one that a finger carries.
 */
export function useFlight(root: RefObject<HTMLElement | null>, held?: string) {
  const from = useRef<Map<string, DOMRect>>(undefined)
  const flying = useRef<Animation[]>([])
  const tiles = () => [...root.current?.querySelectorAll<HTMLElement>('[data-fly]') ?? []]

  useLayoutEffect(() => {
    const before = from.current
    from.current = undefined
    if (!before) return
    for (const flight of flying.current) flight.cancel()
    const moves = calm() ? [] : tiles().flatMap((tile) => {
      const start = before.get(tile.dataset.fly!)
      if (!start || tile.dataset.fly === held) return []
      const end = tile.getBoundingClientRect()
      const [x, y] = [start.x - end.x, start.y - end.y]
      return Math.hypot(x, y) < 2 ? [] : [{ tile, x, y }]
    })
    flying.current = moves.map(({ tile, x, y }) => tile.animate(
      [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
      { duration: Math.min(280, 160 + Math.hypot(x, y) / 3), easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' },
    ))
  })

  return () => { from.current = new Map(tiles().map((tile) => [tile.dataset.fly!, tile.getBoundingClientRect()])) }
}
