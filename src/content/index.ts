// Every src/content/unitN.ts is picked up automatically, ordered by N, so agents can add units in parallel.
import type { Unit } from '../types'

const modules = import.meta.glob<Record<string, Unit>>('./unit*.ts', { eager: true })
const num = (path: string) => Number(path.match(/unit(\d+)\.ts$/)?.[1])

export const units: Unit[] = Object.keys(modules)
  .filter((path) => Number.isInteger(num(path)))
  .sort((a, b) => num(a) - num(b))
  .flatMap((path) => Object.values(modules[path]))
