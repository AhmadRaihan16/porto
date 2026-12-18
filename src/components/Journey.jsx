import { useEffect, useRef, useState } from 'react'
import { hasRealValue } from '../data/profile.js'

function getStatusVariant(status) {
  if (!hasRealValue(status)) return ''
  const upper = status.trim().toUpperCase()
  if (upper.startsWith('CURRENTLY')) return 'is-live'
  if (upper === 'EXPLORING') return 'is-exploring'
  if (upper === 'COMPLETED') return 'is-completed'
  return ''
}

export default function Journey({ items = [], indexLabel = '04' }) {
  const itemRefs = useRef([])
  const [visibleItems, setVisibleItems] = useState(() => new Set())

  useEffect(() => {
    if (items.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setVisibleItems(new Set(items.map((_, idx) => idx)))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number(entry.target.dataset.journeyIndex)
          setVisibleItems((prev) => {
            if (prev.has(index)) return prev
            const next = new Set(prev)
            next.add(index)
            return next
          })
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -6% 0px' }
    )

    itemRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [items.length])

  if (items.length === 0) return null

  return (
    <section id="perjalanan" className="section section-bordered">
      <div className="container journey-layout">
        <div className="journey-aside">
          <div className="about-eyebrow-row">
            <span className="section-index">{indexLabel}</span>
            <span className="about-eyebrow">LEARNING LOG</span>
          </div>

          <h2 className="section-title">
            Perjalanan <em className="about-serif">Belajar</em>
          </h2>

          <p className="section-lead">
            Perkembangan perjalanan belajar dan pengalaman teknis dari awal mengenal pemrograman,
            memahami sistem informasi, hingga membangun proyek nyata.
          </p>

          <span className="journey-accent-rule" aria-hidden="true" />
        </div>

        <ol className="journey-timeline">
          {items.map((item, idx) => {
            const isVisible = visibleItems.has(idx)
            const hasStatus = hasRealValue(item.status)
            const statusVariant = getStatusVariant(item.status)
            const isLive = statusVariant === 'is-live'
            const topics = Array.isArray(item.topics)
              ? item.topics.filter((topic) => hasRealValue(topic))
              : []

            return (
              <li
                key={item.title}
                ref={(el) => {
                  itemRefs.current[idx] = el
                }}
                data-journey-index={idx}
                style={{ transitionDelay: `${Math.min(idx * 65, 260)}ms` }}
                className={`journey-milestone ${isVisible ? 'is-visible' : ''}`}
              >
                <span
                  className={`journey-dot ${isLive ? 'is-active' : ''}`}
                  aria-hidden="true"
                />

                <div className={`journey-card ${isLive ? 'is-current-card' : ''}`}>
                  <div className="journey-meta">
                    <span className="journey-num">{String(idx + 1).padStart(2, '0')}</span>
                    {hasStatus && (
                      <span className={`journey-status ${statusVariant}`}>
                        {isLive && <span className="journey-live-dot" aria-hidden="true" />}
                        {item.status}
                      </span>
                    )}
                  </div>

                  <h3 className="journey-title">{item.title}</h3>

                  {hasRealValue(item.detail) && (
                    <p className="journey-detail">{item.detail}</p>
                  )}

                  {topics.length > 0 && (
                    <ul className="journey-topics" aria-label={`Topik pada ${item.title}`}>
                      {topics.map((topic) => (
                        <li key={topic} className="journey-topic">
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
