import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { loadUnit } from '../content'
import { hush, lacksSlovakVoice, readAloud, speak } from '../engine/speech'
import { hints } from '../engine/vocab'
import type { GuideTip } from '../types'
import { SpeakerIcon } from './Icons'
import { Stork } from './Stork'
import { Tappable } from './Tappable'

/** Keeps the line being read on screen, with room for the next one. */
const follow = (line: HTMLElement | null) => { line?.scrollIntoView({ block: 'nearest' }) }

/** The stork's story on a unit's postcard. Takes its colour from --c. */
export function Story({ unitId }: { unitId: string }) {
  const [story, setStory] = useState<GuideTip[] | 'failed' | null>(null)
  const [reading, setReading] = useState(-1) // the line being read aloud
  const stop = useRef(() => {})

  useEffect(() => {
    loadUnit(unitId).then((unit) => setStory(unit.story), () => setStory('failed'))
  }, [unitId])

  useEffect(() => {
    // Every other button on this screen makes a sound of its own or leaves, so a tap on one ends the reading.
    // Capturing, because it must end before that sound cuts the line off.
    const tap = (e: MouseEvent) => { if ((e.target as Element).closest('button')) stop.current() }
    document.addEventListener('click', tap, true)
    return () => {
      document.removeEventListener('click', tap, true)
      stop.current()
      hush()
    }
  }, [])

  function retry() {
    setStory(null)
    loadUnit(unitId).then((unit) => setStory(unit.story), () => {
      // Some browsers remember a failed download, and a new version has new file names. A reload solves both.
      if (navigator.onLine) location.reload()
      else setStory('failed')
    })
  }

  // The same height for both, so the postcard doesn't jump when the story arrives.
  if (story === null || story === 'failed') {
    return (
      <div role="status" className="min-h-96 bg-white p-5 text-center font-semibold">
        {story ? (
          <>
            <p>The story didn't load. Check your internet connection.</p>
            <button type="button" onClick={retry} className="px-3 py-2 font-display text-lg font-bold text-sky-deep">Try again</button>
          </>
        ) : <p className="animate-late text-soft">Loading…</p>}
      </div>
    )
  }
  if (story.length === 0) return null

  const voice = !lacksSlovakVoice()
  return (
    <section aria-labelledby="story-heading" className="bg-white px-4 pb-6 pt-4 wrap-anywhere">
      <div className="flex items-center gap-3">
        <Stork pose="read" className="h-20 shrink-0" />
        <h3 id="story-heading" className="text-2xl font-extrabold leading-tight">A story from the stork</h3>
      </div>
      {voice && (
        <div className="sticky top-0 z-10 -mx-4 bg-white px-4 pb-4 pt-3">
          <button
            type="button"
            onClick={() => {
              if (reading < 0) stop.current = readAloud(story.map((line) => line.sk), setReading)
              else hush()
            }}
            className="key flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-2.5 font-display text-lg font-bold leading-6 text-white"
          >
            {reading < 0 ? <><SpeakerIcon />Read aloud</> : <><span aria-hidden="true" className="h-4 w-4 rounded-xs bg-current" />Stop</>}
          </button>
        </div>
      )}
      <ol className={`space-y-3 ${voice ? '' : 'mt-4'}`}>
        {story.map(({ sk, en }, i) => {
          const now = i === reading
          return (
            <li
              key={i}
              ref={now ? follow : undefined}
              aria-current={now || undefined}
              className={`flex w-fit scroll-mb-60 scroll-mt-24 items-start gap-3 rounded-3xl rounded-bl-md py-3 pr-5 ${voice ? 'pl-3' : 'pl-5'} ${
                now ? 'bg-(--c) text-white' : 'bg-[color-mix(in_srgb,var(--c)_13%,white)]'
              }`}
            >
              {voice && (
                <button
                  type="button"
                  onClick={() => speak(sk)}
                  aria-label={`Listen to ${sk}`}
                  className={`key grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${now ? 'text-(--d)' : 'text-white'}`}
                  style={now ? ({ '--c': '#fff' } as CSSProperties) : undefined}
                >
                  <SpeakerIcon />
                </button>
              )}
              <div className="min-w-0">
                <p className="font-display text-xl font-bold leading-tight"><Tappable parts={hints(sk)} /></p>
                <details>
                  <summary className="w-fit cursor-pointer py-1.5 text-[15px] font-bold leading-5">English</summary>
                  <p className="text-base font-semibold leading-snug">{en}</p>
                </details>
              </div>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-[15px] font-semibold leading-snug text-soft">No fluent speaker has checked this story yet.</p>
    </section>
  )
}
