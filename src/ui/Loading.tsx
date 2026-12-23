import { bigKey, paint } from './colors'
import { Stork } from './Stork'

/** Covers the screen while a unit downloads. Fast downloads finish before it fades in. */
export function Loading({ failed, retry, onCancel }: { failed: boolean; retry(): void; onCancel(): void }) {
  return (
    <div
      role={failed ? 'alertdialog' : 'status'}
      aria-label={failed ? 'The lesson did not load' : 'Loading'}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-white px-6 text-center ${failed ? '' : 'animate-late'}`}
    >
      <Stork pose={failed ? 'sad' : 'read'} className="h-48" />
      {failed ? (
        <>
          <h2 className="text-3xl font-extrabold leading-tight">This didn't load</h2>
          <p className="max-w-80 text-lg font-semibold leading-snug">Check your internet connection. Your progress is safe.</p>
          <div className="mt-4 grid w-full max-w-sm gap-2">
            {/* Online, a reload also picks up a newer version of the app, whose files have new names. */}
            <button type="button" autoFocus className={bigKey} style={paint('leaf')} onClick={() => (navigator.onLine ? location.reload() : retry())}>
              Try again
            </button>
            <button type="button" className="py-3 font-display text-lg font-bold text-sky-deep" onClick={onCancel}>Back to the path</button>
          </div>
        </>
      ) : (
        <p className="font-display text-xl font-bold">Loading…</p>
      )}
    </div>
  )
}
