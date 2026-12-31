import { useEffect, useRef } from 'react'
import { bigKey, paint } from './colors'
import { Stork } from './Stork'

const cover = 'fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-cream px-6 text-center'

/** Covers the screen while a unit downloads. Fast downloads finish before it fades in. */
export function Loading({ failed, retry, onCancel }: { failed: boolean; retry(): void; onCancel(): void }) {
  if (failed) return <Failed retry={retry} onCancel={onCancel} />
  return (
    <div role="status" aria-label="Loading" className={`${cover} animate-late`}>
      <Stork pose="read" className="h-48" />
      <p className="text-xl font-bold">Loading…</p>
    </div>
  )
}

/** The browser's own dialog: it takes the focus, Tab stays on it and Escape goes back. */
function Failed({ retry, onCancel }: { retry(): void; onCancel(): void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    if (!ref.current?.open) ref.current?.showModal()
    return () => before?.focus({ preventScroll: true })
  }, [])
  return (
    <dialog
      ref={ref}
      role="alertdialog"
      aria-label="The lesson did not load"
      onClose={onCancel}
      className={`${cover} m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto py-4 text-ink`}
    >
      <Stork pose="sad" className="h-48 shrink-0 short:h-24" />
      <h2 className="text-3xl font-extrabold leading-tight">This didn't load</h2>
      <p className="max-w-80 text-lg font-semibold leading-snug">Check your internet connection. Your progress is safe.</p>
      <div className="mt-4 grid short:mt-0 w-full max-w-sm gap-2">
        {/* Online, a reload also picks up a newer version of the app, whose files have new names. */}
        <button type="button" className={bigKey} style={paint('wine')} onClick={() => (navigator.onLine ? location.reload() : retry())}>
          Try again
        </button>
        <button type="button" className="py-3 text-lg font-bold text-wine" onClick={onCancel}>Back to the journey</button>
      </div>
    </dialog>
  )
}
