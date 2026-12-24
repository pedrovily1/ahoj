import { useEffect, useState } from 'react'
import { loadUnit } from '../content'
import { begunPool, begunUnits } from '../course'
import { lacksSlovakVoice, speak } from '../engine'
import { normalize, stripMarks } from '../engine/check'
import { wordsOf } from '../engine/review'
import type { Progress, Section, Word } from '../types'
import { bigKey, paint } from './colors'
import { countWords, nextReview } from './helpers'
import { SpeakerIcon } from './Icons'
import { Stork } from './Stork'

const plain = (text: string) => stripMarks(normalize(text))

/** Six steps, from new to known for good. */
function Strength({ step }: { step: number }) {
  return (
    <span role="img" aria-label={`Strength ${step + 1} of 6`} className="flex shrink-0 items-end gap-0.5">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`w-1.5 rounded-full ${i <= step ? 'bg-leaf' : 'bg-line'}`} style={{ height: 8 + i * 3 }} />
      ))}
    </span>
  )
}

export function ReviewScreen({ progress, sections, onStart }: { progress: Progress; sections: Section[]; onStart(): void }) {
  const [words, setWords] = useState<Word[] | 'failed' | null>(null)
  const [attempt, setAttempt] = useState(0)
  const [search, setSearch] = useState('')
  const { completed, words: plans, due, wordsAdded } = progress

  useEffect(() => {
    let gone = false
    Promise.all(begunUnits(sections, completed).map((u) => loadUnit(u.id))).then((units) => {
      if (gone) return
      const found = wordsOf(begunPool(units, completed))
      setWords(found)
      const keys = new Set(found.map((w) => w.key))
      const lost = due.filter((key) => !keys.has(key))
      if (lost.length) progress.postpone(lost)
    }, () => { if (!gone) setWords('failed') })
    return () => { gone = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `progress` is new on every render; its words don't change the download
  }, [sections, completed, attempt])

  const learned = Array.isArray(words) ? words.filter((w) => w.key in plans).sort((a, b) => plans[a.key].due.localeCompare(plans[b.key].due)) : []
  const wanted = plain(search)
  const shown = wanted ? learned.filter((w) => plain(w.sk).includes(wanted) || plain(w.en).includes(wanted)) : learned
  const voice = !lacksSlovakVoice()
  const waiting = words === null || !wordsAdded
  const today = progress.calendar[progress.calendar.length - 1].day

  return (
    <>
      <header className="relative overflow-hidden bg-leaf-deep text-white">
        <span className="folk absolute inset-0 opacity-10" aria-hidden="true" />
        <div className="relative flex items-end justify-between gap-2 px-4 pt-5">
          <div className="pb-7">
            <h1 className="text-4xl font-extrabold leading-none">Review</h1>
            <p className="mt-2 max-w-56 text-[17px] font-bold leading-snug">Words come back just before you would forget them.</p>
          </div>
          <Stork pose="read" className="-mb-1 h-36 shrink-0" />
        </div>
      </header>

      <div className="space-y-7 px-4 py-6">
        {words === 'failed' ? (
          <div role="status" className="text-center font-semibold">
            <p>Your words didn&apos;t load. Check your internet connection.</p>
            <button type="button" className="px-3 py-2 font-display text-lg font-bold text-sky-deep"
              onClick={() => { setWords(null); setAttempt(attempt + 1) }}>Try again</button>
          </div>
        ) : waiting ? <p role="status" className="animate-late text-center font-semibold text-soft">Loading…</p>
        : learned.length === 0 ? (
          <p className="rounded-3xl bg-[#d3f3e2] p-5 text-center text-lg font-bold leading-snug">
            No words yet. Finish your first lesson, and the words you learned will appear here.
          </p>
        ) : <>
          <section aria-labelledby="due-heading" className="rounded-3xl bg-[#d3f3e2] p-5 text-center">
            <h2 id="due-heading" className="text-2xl font-extrabold leading-tight">
              {due.length ? `${countWords(due.length)} to review` : 'All done for today!'}
            </h2>
            {due.length ? (
              <button type="button" onClick={onStart} className={`${bigKey} mt-4`} style={paint('leaf')}>Start review</button>
            ) : <p className="mt-1 text-base font-bold">Next: {nextReview(learned.map((w) => plans[w.key].due), today)}.</p>}
          </section>

          <section aria-labelledby="words-heading">
            <h2 id="words-heading" className="mb-2 flex items-baseline justify-between text-2xl font-extrabold">
              Your words <span className="text-lg font-bold text-soft">{learned.length}</span>
            </h2>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search your words"
              placeholder="Search in Slovak or English" autoComplete="off"
              className="mb-3 w-full rounded-2xl border-2 border-line bg-white px-4 py-3 text-base font-semibold" />
            <p role="status" className="font-semibold text-soft">{wanted && !shown.length ? 'No word matches.' : ''}</p>
            {shown.length > 0 && <ul className="divide-y-2 divide-line rounded-3xl border-2 border-line">
              {shown.map((w) => (
                <li key={w.key} className="flex items-center gap-3 px-4 py-2.5 [contain-intrinsic-size:auto_4.250rem] [content-visibility:auto]">
                  {voice && (
                    <button type="button" onClick={() => speak(w.sk)} aria-label={`Listen to ${w.sk}`}
                      className="key grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white" style={paint('sky')}>
                      <SpeakerIcon />
                    </button>
                  )}
                  <span className="min-w-0 flex-1 wrap-anywhere">
                    <span lang="sk" className="block font-display text-lg font-bold leading-tight">{w.sk}</span>
                    <span className="block text-[15px] font-semibold leading-snug text-soft">{w.en}</span>
                  </span>
                  <Strength step={plans[w.key].step} />
                </li>
              ))}
            </ul>}
          </section>
        </>}
      </div>
    </>
  )
}
