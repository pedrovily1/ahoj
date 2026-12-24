import { Fragment, useState } from 'react'
import { speak } from '../engine/speech'
import type { Hint } from '../engine/vocab'

/** Text whose Slovak words can be tapped: each is spoken, and its meaning appears on the line below. */
export function Tappable({ parts }: { parts: Hint[] }) {
  const [open, setOpen] = useState<Hint | null>(null)
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && !part.plain && !parts[i - 1].plain && ' '}
          {part.en ? (
            <button
              type="button"
              lang="sk"
              onClick={() => { speak(part.text); setOpen(part) }}
              className="border-b-2 border-dotted border-[color-mix(in_srgb,currentColor_45%,transparent)] text-left"
            >
              {part.text}
            </button>
          ) : part.text}
        </Fragment>
      ))}
      <span role="status" lang="en" className="block font-sans text-base font-semibold leading-snug">
        {open && <><span lang="sk">{open.text.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')}</span> = {open.en}</>}
      </span>
    </>
  )
}
