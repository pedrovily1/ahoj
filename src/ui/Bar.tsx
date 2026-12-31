/** A plain bar that fills up. */
export function Bar({ value, max, label, color = 'var(--color-wine)' }: {
  value: number; max: number; label: string; color?: string
}) {
  const shown = Math.max(0, Math.min(value, max))
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={shown}
      className="my-1 h-3 min-w-0 flex-1 overflow-hidden rounded-full bg-seam/70"
    >
      <span
        className="block h-full rounded-full transition-[width] duration-500"
        style={{ width: `${(shown / (max || 1)) * 100}%`, background: color }}
      />
    </div>
  )
}
