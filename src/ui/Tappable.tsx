import { Fragment, useState, type ReactNode } from 'react'
import { GAP } from '../engine/gap'
import { createPortal } from 'react-dom'
import { speak } from '../engine/speech'
import type { Hint } from '../engine/vocab'

/** The words the learner had wrong. */
const marked = 'rounded-md bg-white px-1.5 py-0.5 text-inherit underline decoration-[3px] underline-offset-4'

/** Without the notes in brackets, which are not Slovak. */
const spoken = (sk: string) => sk.replace(/\(.*\)/, '').trim()

/** Text whose words can be tapped, in both languages: the Slovak is spoken, and the word in the other language appears on the line below. `gap` stands where a word is missing. `below` shows it at the foot of the scene, so nothing moves. */
export function Tappable({ parts, gap, below }: { parts: Hint[]; gap?: ReactNode; below?: boolean }) {
  const [open, setOpen] = useState<number | null>(null)
  const shown = open === null ? undefined : parts[open]
  const pair = shown && <><span lang={shown.en ? 'sk' : 'en'}>{shown.of ?? shown.text.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')}</span> = <span lang={shown.en ? 'en' : 'sk'}>{shown.en ?? shown.sk}</span></>
  const foot = below && document.getElementById('meaning')
  return (
    <>
      {parts.map((part, i) => {
        const Text = part.mark ? 'mark' : 'span'
        return <Fragment key={i}>
          {i > 0 && !part.plain && !parts[i - 1].plain && ' '}
          {part.en || part.sk ? (
            <button
              type="button"
              lang={part.en ? 'sk' : 'en'}
              onClick={() => { speak(part.en ? part.text : spoken(part.sk!)); setOpen(i) }}
              className={`border-b-2 text-left ${open === i || (shown?.group !== undefined && shown.group === part.group) ? 'border-solid border-current' : 'border-dotted border-[color-mix(in_srgb,currentColor_45%,transparent)]'}`}
            >
              <Text className={part.mark ? marked : undefined}>{part.text}</Text>
            </button>
          ) : part.mark ? <mark className={marked}>{part.text}</mark> : gap && part.text.includes(GAP) ? <span className="whitespace-nowrap">{part.text.split(GAP)[0]}{gap}{part.text.split(GAP)[1]}</span> : part.text}
        </Fragment>
      })}
      <span role="status" lang="en" className="block font-sans text-base font-semibold leading-snug">
        {foot ? pair && createPortal(<span key={open} className="animate-pop rounded-full border-2 border-edge bg-white px-3.5 py-0.5">{pair}</span>, foot) : pair}
      </span>
    </>
  )
}
