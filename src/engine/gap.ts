// "Fill in: "To je ___ dom." (a big house)": many choices ask for the missing word of a sentence.

export const GAP = '___'

export interface Gap {
  task: string // what to do, in English
  line: string // the sentence, with GAP where the word goes
  hint?: string // what the sentence or the word means
}

/** The parts of a fill-in question, or null for any other question and for the few that are worded in their own way. */
export function gapOf(prompt: string): Gap | null {
  if (prompt.split(GAP).length !== 2) return null
  const [, body, hint] = prompt.match(/^(.*?)(?:\s*\(([^()]*)\))?$/s)!
  // The task ends with a colon, or stands before a quoted sentence.
  const [, lead = '', rest] = body.match(/^([^_]*?):\s+(.*)$/s) ?? body.match(/^([^"_]+?)\s+(".*")$/s) ?? ['', '', body]
  const line = rest.replace(/^"([^"]*)"$/, '$1')
  if (!line.includes(GAP) || (line.includes('"') && !line.startsWith('"'))) return null
  return { task: /^(Complete|Fill in)?$/.test(lead) ? 'Fill the gap' : lead, line, ...(hint && { hint }) }
}

export const fill = (line: string, word: string) => line.replace(GAP, () => word)
