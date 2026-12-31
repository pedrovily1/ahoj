/** A bar of cross-stitch that fills up. `rest` colours the stitches still to do. */
export function Bar({ value, max, label, color = 'var(--color-wine)', rest = 'var(--color-seam)' }: {
  value: number; max: number; label: string; color?: string; rest?: string
}) {
  const shown = Math.max(0, Math.min(value, max))
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={shown}
      className="relative h-5 min-w-0 flex-1"
    >
      <span className="crosses absolute inset-0" style={{ background: rest }} />
      <span
        className="crosses absolute inset-y-0 left-0 transition-[width] duration-500"
        style={{ width: `${(shown / (max || 1)) * 100}%`, background: color }}
      />
    </div>
  )
}
