import { useEffect, useRef, useState } from 'react'
import { hasRealValue } from '../data/profile.js'

export default function About({ about, indexLabel = '01' }) {
  const chapters = Array.isArray(about?.chapters)
    ? about.chapters.filter((chapter) => chapter && hasRealValue(chapter.title))
    : []

  const timelineRef = useRef(null)
  const stepRefs = useRef([])
  const [lineProgress, setLineProgress] = useState(0)
  const [visibleSteps, setVisibleSteps] = useState(() => new Set())

  useEffect(() => {
    if (chapters.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setLineProgress(1)
      setVisibleSteps(new Set(chapters.map((_, idx) => idx)))
      return
    }

    // ponytail: rAF + IntersectionObserver murni tanpa library animasi tambahan
    let rafId = 0
    const updateProgress = () => {
      rafId = 0
      const el = timelineRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const triggerY = window.innerHeight * 0.72
      const raw = (triggerY - rect.top) / Math.max(rect.height * 0.85, 1)
      setLineProgress(Math.min(1, Math.max(0, raw)))
    }

    const handleScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number(entry.target.dataset.stepIndex)
          setVisibleSteps((prev) => {
            if (prev.has(index)) return prev
            const next = new Set(prev)
            next.add(index)
            return next
          })
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' }
    )

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      observer.disconnect()
    }
  }, [chapters.length])

  if (chapters.length === 0) return null

  return (
    <section id="tentang" className="section section-bordered">
      <div className="container about-grid">
        <div className="about-sticky">
          <div className="about-eyebrow-row">
            <span className="section-index">{indexLabel}</span>
            {hasRealValue(about?.eyebrow) && (
              <span className="about-eyebrow">{about.eyebrow}</span>
            )}
          </div>

          <h2 className="about-headline">
            Beyond the <em className="about-serif">Code.</em>
          </h2>

          {hasRealValue(about?.quote) && <p className="about-quote">{about.quote}</p>}
        </div>

        <div className="story-timeline" ref={timelineRef}>
          <div className="story-rail" aria-hidden="true">
            <span
              className="story-rail-fill"
              style={{ transform: `scaleY(${lineProgress})` }}
            />
          </div>

          <ol className="story-list">
            {chapters.map((chapter, idx) => {
              const isVisible = visibleSteps.has(idx)
              const stepNum = hasRealValue(chapter.number)
                ? chapter.number
                : String(idx + 1).padStart(2, '0')

              return (
                <li
                  key={chapter.title}
                  ref={(el) => {
                    stepRefs.current[idx] = el
                  }}
                  data-step-index={idx}
                  className={`story-step ${isVisible ? 'is-visible' : ''}`}
                >
                  <span className="story-node" aria-hidden="true" />

                  <div className="story-meta">
                    <span className="story-num" aria-hidden="true">
                      {stepNum}
                    </span>
                    <span className="story-label">
                      {stepNum} / {chapter.label}
                    </span>
                  </div>

                  <h3 className="story-title">{chapter.title}</h3>
                  {hasRealValue(chapter.description) && (
                    <p className="story-desc">{chapter.description}</p>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
