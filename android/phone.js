// Runs before Ahoj inside the Android app. Android's web view has no voice, no speech recognition and no way to
// save a file, so this offers the browser's own functions and passes the work to HomeActivity.java.
(() => {
  const phone = window.AhojPhone
  const later = (f) => setTimeout(f, 0)

  // Voice
  const saying = new Map()
  let ids = 0
  const ended = (id, kind) => {
    const u = saying.get(id)
    saying.delete(id)
    u?.[kind]?.({ type: kind.slice(2) })
  }
  class Utterance {
    lang = ''
    rate = 1
    volume = 1
    voice = null
    onend = null
    onerror = null
    constructor(text) { this.text = text }
  }
  const voices = { yes: [{ lang: 'sk-SK', name: 'Android' }], no: [{ lang: 'en', name: 'No Slovak voice' }], wait: [] }
  const synth = {
    get speaking() { return saying.size > 0 },
    getVoices: () => voices[phone.voice()],
    speak(u) {
      const id = ++ids
      saying.set(id, u)
      if (u.volume === 0 || !u.text.trim()) later(() => ended(id, 'onend'))
      else phone.speak(id, u.text, u.rate)
    },
    cancel() {
      phone.hush()
      for (const id of [...saying.keys()]) later(() => ended(id, 'onerror'))
    },
  }
  Object.defineProperty(window, 'speechSynthesis', { value: synth })
  window.SpeechSynthesisUtterance = Utterance

  // Speech recognition
  let listener = null
  class Recognition {
    lang = ''
    maxAlternatives = 1
    onresult = null
    onerror = null
    onend = null
    start() {
      listener = this
      phone.listen()
    }
    abort() {
      if (listener !== this) return
      listener = null
      phone.stopListening()
    }
  }
  // Under both names, and instead of any that the web view has: only the phone's own one works here.
  for (const name of ['SpeechRecognition', 'webkitSpeechRecognition']) {
    Object.defineProperty(window, name, { value: phone.canListen() ? Recognition : undefined })
  }

  // Saving a backup: the phone asks where to put it.
  let saved = null
  navigator.canShare = (data) => !!data?.files?.length
  navigator.share = async ({ files }) => {
    const text = await files[0].text()
    if (!(await new Promise((done) => {
      saved = done
      phone.save(files[0].name, text)
    }))) throw new DOMException('Not saved', 'AbortError')
  }

  // It is already an app, so there is nothing to install.
  Object.defineProperty(navigator, 'standalone', { value: true })
  Object.defineProperty(navigator, 'onLine', { get: () => phone.online() })

  // Reminders, the widget and the app icon, for src/reminders/device.ts
  let answer = null
  let place = null
  const reminders = {
    setPlan: (plan) => phone.setPlan(plan),
    takeSent: () => phone.takeSent(),
    mayNotify: () => phone.mayNotify(),
    askNotify: () => new Promise((done) => { answer = done; phone.askNotify() }),
    notifySettings: () => phone.notifySettings(),
    onTime: () => phone.onTime(),
    askOnTime: () => phone.askOnTime(),
    askPlace: () => new Promise((done) => { place = done; phone.askPlace() }),
    addWidget: () => phone.addWidget(),
    test: (list) => phone.test(list),
    testLook: (look) => phone.testLook(look),
  }

  // Called by HomeActivity.
  window.ahojPhone = {
    reminders,
    answered(yes) { answer?.(yes) },
    located(at) { place?.(at) },
    said: (id, ok) => ended(id, ok ? 'onend' : 'onerror'),
    heard(guesses, error) {
      const r = listener
      listener = null
      if (guesses) r?.onresult?.({ results: [guesses.map((transcript) => ({ transcript }))] })
      else r?.onerror?.({ error })
      r?.onend?.()
    },
    saved(ok) {
      saved?.(ok)
      saved = null
    },
    /** The phone's back button. False when there is nothing to go back from. */
    back() {
      const dialog = document.querySelector('dialog[open]')
      if (dialog) dialog.close()
      else if (document.querySelector('[role="dialog"]')) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      else {
        const button = document.querySelector('[aria-label^="Back to"], [data-back]')
        button?.click()
        return !!button
      }
      return true
    },
  }
})()
