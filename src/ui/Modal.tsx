import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** A sheet over the page. The browser's own dialog keeps the focus inside and closes on Escape. */
export function Modal({ label, style, onClose, children }: { label: string; style?: CSSProperties; onClose(): void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog?.open) dialog?.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      style={style}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      className="mx-auto mb-0 mt-auto max-h-[94dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white text-ink backdrop:bg-ink/60 sm:my-auto sm:rounded-[2rem]"
    >
      <div className="animate-sheet pb-[env(safe-area-inset-bottom)]">{children}</div>
    </dialog>
  )
}
