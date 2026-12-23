import { install, isApple, useInstall } from '../install'
import { bigKey, paint } from './colors'

export function InstallCard() {
  const { installed, prompt, offline } = useInstall()
  if (installed && !offline) return null
  return (
    <section aria-labelledby="install-heading" className="rounded-3xl border-2 border-line p-4">
      <h2 id="install-heading" className="text-2xl font-extrabold">{installed ? 'Ready for offline use' : 'Put Ahoj on your home screen'}</h2>
      <div className="mt-1 space-y-2 font-semibold leading-snug text-soft">
        {!installed && (prompt ? (
          <p>Open it like any other app, without the browser around it.</p>
        ) : isApple() ? (
          <>
            <p>In Safari, tap Share, then "Add to Home Screen".</p>
            <p>The home screen app starts with no progress. Save a backup below first, then restore it there.</p>
          </>
        ) : (
          <p>Open your browser's menu and choose "Install" or "Add to Home screen".</p>
        ))}
        {offline && <p>All lessons are saved on this device, so they work without internet. Speaking exercises may still need it.</p>}
      </div>
      {!installed && prompt && (
        <button type="button" className={`${bigKey} mt-4`} style={paint('leaf')} onClick={() => void install()}>Install Ahoj</button>
      )}
    </section>
  )
}
