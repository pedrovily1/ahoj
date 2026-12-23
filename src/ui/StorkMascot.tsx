/** Small original inline SVG mascot: a friendly Slovak spring stork. */
export function StorkMascot({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft sky badge background */}
      <circle cx="24" cy="24" r="22" className="fill-sky-100" />
      {/* Stork body */}
      <ellipse cx="22" cy="30" rx="11" ry="8" className="fill-white stroke-slate-300" strokeWidth="1.5" />
      {/* Wing tip */}
      <path d="M13 30c3-4 9-5 14-2-3 4-9 6-14 2Z" className="fill-slate-800" />
      {/* Emerald spring scarf */}
      <path d="M24 22c3.5 0 6 1.5 6.5 3.5-2.5 1.5-6 1.5-8.5 0 .5-2 1-3.5 2-3.5Z" className="fill-emerald-500" />
      {/* Neck and head */}
      <path d="M25 23c0-5 1.5-10 5-11" className="stroke-white" strokeWidth="6" strokeLinecap="round" />
      <circle cx="30" cy="14" r="5.5" className="fill-white stroke-slate-300" strokeWidth="1.5" />
      {/* Friendly eye */}
      <circle cx="31.5" cy="13.2" r="1.3" className="fill-slate-900" />
      {/* Warm amber/rose beak */}
      <path d="M35 13.5l8 1.5-8 2.2v-3.7Z" className="fill-amber-400 stroke-rose-500" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  )
}
