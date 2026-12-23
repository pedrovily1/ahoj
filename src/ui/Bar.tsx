/** Chunky progress bar with a glossy highlight. Gold unless told otherwise. */
export function Bar({ value, max, label, color = 'var(--color-gold)', className = 'h-4' }: {
  value: number
  max: number
  label: string
  color?: string
  className?: string
}) {
  const shown = Math.max(0, Math.min(value, max))
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={shown}
      className={`min-w-0 flex-1 overflow-hidden rounded-full bg-line ${className}`}
    >
      <div
        className="relative h-full rounded-full transition-[width] duration-500"
        style={{ width: `${(shown / (max || 1)) * 100}%`, background: color }}
      >
        {shown > 0 && <span className="absolute inset-x-2 top-[22%] h-[26%] rounded-full bg-white/45" />}
      </div>
    </div>
  )
}
