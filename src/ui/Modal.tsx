import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/** A sheet over the page. The browser's own dialog keeps the focus inside and closes on Escape. */
export function Modal({ label, style, onClose, children }: { label: string; style?: CSSProperties; onClose(): void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    const before = document.activeElement as HTMLElement | null
    if (!dialog?.open) dialog?.showModal()
    dialog?.scrollTo(0, 0) // focusing the first button while the sheet still slides in would leave a long one scrolled down
    return () => before?.focus({ preventScroll: true }) // the browser does this only when the dialog closes itself
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      style={style}
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      className="mx-auto mb-0 mt-auto max-h-[94dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-[2rem] bg-cream text-ink backdrop:bg-ink/60 sm:my-auto sm:rounded-[2rem]"
    >
      <div className="animate-sheet pb-[env(safe-area-inset-bottom)]">{children}</div>
    </dialog>
  )
}
