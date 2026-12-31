import { useEffect, useState } from 'react'
import { loadUnit } from '../content'
import { begunPool, begunUnits } from '../course'
import { lacksSlovakVoice, speak } from '../engine'
import { normalize, stripMarks } from '../engine/check'
import { wordsOf } from '../engine/review'
import type { Progress, Section, Word } from '../types'
import { bigKey } from './colors'
import { countWords, nextReview } from './helpers'
import { SpeakerIcon } from './Icons'
import { PageScene } from './LessonArt'

const plain = (text: string) => stripMarks(normalize(text))

/** Six stitches, from new to known for good. */
function Strength({ step }: { step: number }) {
  return (
    <span role="img" aria-label={`Strength ${step + 1} of 6`} className="relative h-5 w-[30px] shrink-0">
      <span className="crosses absolute inset-0 bg-seam" />
      <span className="crosses absolute inset-x-0 bottom-0 h-2.5 bg-leaf" style={{ width: Math.min(step + 1, 3) * 10 }} />
      <span className="crosses absolute inset-x-0 top-0 h-2.5 bg-leaf" style={{ width: Math.max(step - 2, 0) * 10 }} />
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

  const headline = words === 'failed' ? 'I can’t find your words' : waiting ? 'One moment…'
    : !learned.length ? 'No words yet' : due.length ? `${countWords(due.length)} to review` : 'All done for today!'

  return (
    <>
      <PageScene title="Review" pose="read">
        <h2 id="due-heading" className="text-2xl leading-tight">{headline}</h2>
        {learned.length > 0 && !due.length && <p className="mt-1 text-[15px] font-semibold leading-snug">Next: {nextReview(learned.map((w) => plans[w.key].due), today)}.</p>}
      </PageScene>

      <div className="space-y-7 px-4 py-6">
        {words === 'failed' ? (
          <div role="status" className="text-center font-semibold">
            <p>Your words didn&apos;t load. Check your internet connection.</p>
            <button type="button" className="px-3 py-2 text-lg font-bold text-wine"
              onClick={() => { setWords(null); setAttempt(attempt + 1) }}>Try again</button>
          </div>
        ) : waiting ? <p role="status" className="animate-late text-center font-semibold text-soft">Loading…</p>
        : learned.length === 0 ? (
          <p className="text-lg font-semibold leading-snug">Finish your first lesson, and the words you learned will appear here. They come back for review just before you would forget them.</p>
        ) : <>
          {due.length > 0 && <button type="button" onClick={onStart} className={bigKey}>Start review</button>}

          <section aria-labelledby="words-heading">
            <h2 id="words-heading" className="flex items-baseline justify-between text-2xl font-extrabold">
              Your words <span className="font-mono text-[15px] text-soft">{learned.length.toLocaleString('en')}</span>
            </h2>
            <p className="mb-3 mt-1 text-[15px] font-semibold leading-snug text-soft">Each comes back just before you would forget it. More green stitches mean you know it better.</p>
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search your words"
              placeholder="Search in Slovak or English" autoComplete="off"
              className="mb-3 w-full rounded-xl border-2 border-seam bg-white px-4 py-3 text-base font-semibold placeholder:text-soft" />
            <p role="status" className="font-semibold text-soft">{wanted && !shown.length ? 'No word matches.' : ''}</p>
            {shown.length > 0 && <ul className="seamed">
              {shown.map((w) => (
                <li key={w.key} className="flex items-center gap-3 py-2.5 [contain-intrinsic-size:auto_4.250rem] [content-visibility:auto]">
                  {voice && (
                    <button type="button" onClick={() => speak(w.sk)} aria-label={`Listen to ${w.sk}`}
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand text-wine transition-transform active:scale-90">
                      <SpeakerIcon />
                    </button>
                  )}
                  <span className="min-w-0 flex-1 wrap-anywhere">
                    <span lang="sk" className="block text-lg font-bold leading-tight">{w.sk}</span>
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
