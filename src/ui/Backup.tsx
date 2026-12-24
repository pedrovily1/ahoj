import { useRef, useState } from 'react'
import type { BackupSummary, Progress } from '../types'
import { bigKey, paint } from './colors'
import { Modal } from './Modal'

/** False when the learner closed the phone's share sheet instead of saving. */
async function saveFile(text: string, name = 'progress') {
  const d = new Date()
  const day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
  const file = new File([text], `ahoj-${name}-${day}.json`, { type: 'application/json' })
  // Phones that can share the file (iPhones) let the learner choose where to keep it; an app on their home screen cannot download.
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return true
    } catch (e) {
      if ((e as Error).name === 'AbortError') return false
    }
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
  return true
}

const facts = (s: BackupSummary) => `${s.lessonsDone} ${s.lessonsDone === 1 ? 'lesson' : 'lessons'}, ${s.xp} XP, ${s.streak} day streak`

/** Picks a backup file, shows what is in it, and replaces the progress only after a yes. */
export function RestoreButton({ progress, className, children }: { progress: Progress; className: string; children: string }) {
  const input = useRef<HTMLInputElement>(null)
  const [picked, setPicked] = useState<{ text: string; summary: BackupSummary | null } | null>(null)
  const close = () => setPicked(null)

  async function read(file: File | undefined) {
    if (!file) return
    const text = await file.text().catch(() => '')
    setPicked({ text, summary: progress.checkBackup(text) })
  }

  return (
    <>
      <button type="button" className={className} onClick={() => input.current?.click()}>{children}</button>
      <input ref={input} type="file" accept=".json,application/json" hidden aria-label="Backup file"
        onChange={(e) => {
          void read(e.target.files?.[0])
          e.target.value = '' // so the same file can be picked again
        }} />
      {picked && (
        <Modal label="Restore a backup" onClose={close}>
          <div className="space-y-4 p-5 text-left">
            {picked.summary ? (
              <>
                <h2 className="text-3xl font-extrabold leading-tight">Restore this backup?</h2>
                <dl className="space-y-3 text-lg font-semibold leading-snug">
                  <div><dt className="font-extrabold">In the backup</dt><dd>{facts(picked.summary)}</dd></div>
                  <div><dt className="font-extrabold">On this device now</dt><dd>{facts(progress)}</dd></div>
                </dl>
                <p className="font-semibold text-soft">The backup replaces everything on this device. You can't undo this.</p>
                <button type="button" className={bigKey} style={paint('leaf')} onClick={() => { progress.restore(picked.text); close() }}>Restore</button>
                <button type="button" className="w-full py-2 font-display text-lg font-bold text-sky-deep" onClick={close}>Cancel</button>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-extrabold leading-tight">That isn't an Ahoj backup</h2>
                <p className="text-lg font-semibold leading-snug">Pick a file named like ahoj-progress-2026-12-23.json. Nothing has changed.</p>
                <button type="button" className={bigKey} style={paint('leaf')} onClick={close}>OK</button>
              </>
            )}
          </div>
        </Modal>
      )}
    </>
  )
}

/** Shown while a damaged save is set aside. It can be deleted only once it is saved as a file. */
export function DamagedSave({ progress }: { progress: Progress }) {
  const [saved, setSaved] = useState(false)
  const { original } = progress
  if (!original) return null
  return (
    <div className="rounded-2xl bg-[#fff0c2] p-4 text-left text-[15px] font-semibold leading-snug">
      <p>Part of your saved progress was damaged. Ahoj kept everything it could read. The original is still here, in case something is missing.</p>
      <div className="mt-1 flex flex-wrap gap-x-6 font-display font-bold text-sky-deep">
        <button type="button" className="py-1" onClick={() => void saveFile(original, 'original').then(setSaved)}>Save the original as a file</button>
        {saved && <button type="button" className="py-1" onClick={progress.deleteOriginal}>Delete it from this device</button>}
      </div>
    </div>
  )
}

const small = 'tile rounded-2xl px-4 py-2.5 font-display text-lg font-bold text-sky-deep'

export function BackupCard({ progress }: { progress: Progress }) {
  return (
    <section aria-labelledby="backup-heading" className="rounded-3xl border-2 border-line p-4">
      <h2 id="backup-heading" className="text-2xl font-extrabold">Back up your progress</h2>
      <p className="mb-3 mt-1 font-semibold leading-snug text-soft">
        Your progress is only on this device. Save a file to keep it safe or move it to another one.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className={small} onClick={() => void saveFile(progress.backup())}>Save a backup</button>
        <RestoreButton progress={progress} className={small}>Restore</RestoreButton>
      </div>
      {progress.original && <div className="mt-4"><DamagedSave progress={progress} /></div>}
    </section>
  )
}
