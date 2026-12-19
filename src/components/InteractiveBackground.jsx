import { useEffect, useRef } from 'react'
import { createParticleEngine } from '../utils/particleEngine.js'

export default function InteractiveBackground({ theme = 'dark' }) {
  const canvasRef = useRef(null)
  const auroraRef = useRef(null)
  const themeRef = useRef(theme)
  const engineRef = useRef(null)

  useEffect(() => {
    themeRef.current = theme
    engineRef.current?.refreshTheme?.()
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = createParticleEngine({
      canvas,
      auroraEl: auroraRef.current,
      getTheme: () => themeRef.current,
    })
    engineRef.current = engine

    return () => {
      engine.destroy()
      engineRef.current = null
    }
  }, [])

  return (
    <div className="interactive-bg" aria-hidden="true">
      <div className="aurora-layer" ref={auroraRef}>
        <span className="aurora-blob aurora-blob-cursor" />
        <span className="aurora-blob aurora-blob-top" />
        <span className="aurora-blob aurora-blob-bottom" />
      </div>
      <canvas ref={canvasRef} className="particle-canvas" />
    </div>
  )
}
