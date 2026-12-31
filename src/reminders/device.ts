// The Android app's side of the reminders (android/phone.js). A browser has none of it.

/** One item for the test page: shown after `in` seconds. */
export interface TestItem { in: number; title?: string; text?: string; mood?: string; group?: string; look?: string }

export interface Device {
  setPlan(plan: string): void
  takeSent(): string // reminders shown since the last call
  mayNotify(): boolean
  askNotify(): Promise<boolean>
  notifySettings(): void
  onTime(): boolean // may set exact alarms
  askOnTime(): void
  askPlace(): Promise<[lat: number, lon: number] | null>
  addWidget(): boolean
  test(items: string): void
  testLook(look: string): void
}

declare global {
  interface Window { ahojPhone?: { reminders?: Device } }
}

export const device = (): Device | undefined => globalThis.window?.ahojPhone?.reminders
