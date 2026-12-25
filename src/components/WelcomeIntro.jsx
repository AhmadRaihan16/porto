import { useEffect, useState } from 'react'

const INTRO_SESSION_KEY = 'araz-intro-seen'
const EXIT_START_MS = 1050
const UNMOUNT_MS = 1450

function shouldShowIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1'
  } catch {
    return false
  }
}

export default function WelcomeIntro() {
  const [phase, setPhase] = useState(() => (shouldShowIntro() ? 'enter' : 'done'))

  useEffect(() => {
    if (phase === 'done') return

    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1')
    } catch {
      // ignore restricted storage
    }

    const exitTimer = window.setTimeout(() => setPhase('exit'), EXIT_START_MS)
    const doneTimer = window.setTimeout(() => setPhase('done'), UNMOUNT_MS)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className={`welcome-intro ${phase === 'exit' ? 'is-exiting' : ''}`}
      aria-hidden="true"
    >
      <div className="welcome-intro-inner">
        <span className="welcome-intro-brand">
          AR<em className="welcome-intro-accent">A</em>Z
        </span>
        <span className="welcome-intro-rule" />
        <span className="welcome-intro-sub">INFORMATION SYSTEMS · DEVELOPER</span>
      </div>
    </div>
  )
}
