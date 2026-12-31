import { createContext } from 'react'
import type { StorkPose } from './Stork'

/** How the stork of a lesson reacts to what the learner is doing. */
export const Reaction = createContext<StorkPose>('stand')
