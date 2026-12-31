import { Fragment, useState } from 'react'
import { speak } from '../engine/speech'
import type { Hint } from '../engine/vocab'

/** Text whose Slovak words can be tapped: each is spoken, and its meaning appears on the line below. */
export function Tappable({ parts }: { parts: Hint[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const shown = open === null ? undefined : parts[open]
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && !part.plain && !parts[i - 1].plain && ' '}
          {part.en ? (
            <button
              type="button"
              lang="sk"
              onClick={() => { speak(part.text); setOpen(i) }}
              className={`border-b-2 text-left ${open === i ? 'border-solid border-current' : 'border-dotted border-[color-mix(in_srgb,currentColor_45%,transparent)]'}`}
            >
              {part.text}
            </button>
          ) : part.text}
        </Fragment>
      ))}
      <span role="status" lang="en" className="block font-sans text-base font-semibold leading-snug">
        {shown && <><span lang="sk">{shown.text.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')}</span> = {shown.en}</>}
      </span>
    </>
  )
}
