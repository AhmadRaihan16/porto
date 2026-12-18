import { useEffect, useRef, useState } from 'react'
import { hasRealValue } from '../data/profile.js'

const MONO_MARKS = {
  JavaScript: 'JS',
  TypeScript: 'TS',
  PHP: 'PHP',
  Python: 'PY',
  Java: 'JV',
  'C#': 'C#',
}

function TechIcon({ name }) {
  if (MONO_MARKS[name]) {
    return (
      <span className="stack-icon stack-icon-mono" aria-hidden="true">
        {MONO_MARKS[name]}
      </span>
    )
  }

  const common = {
    className: 'stack-icon',
    width: 15,
    height: 15,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'React.js':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'Next.js':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 16V8l7.5 9.5M15 8v5" />
        </svg>
      )
    case 'HTML':
      return (
        <svg {...common}>
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="13.5" y1="6" x2="10.5" y2="18" />
        </svg>
      )
    case 'CSS':
      return (
        <svg {...common}>
          <path d="M4 4l1.5 14L12 20l6.5-2L20 4H4z" />
          <path d="M8 9h8l-.6 5.5L12 16l-3.4-1.5" />
        </svg>
      )
    case 'Vite':
      return (
        <svg {...common}>
          <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
        </svg>
      )
    case 'Node.js':
      return (
        <svg {...common}>
          <polygon points="12 2.5 20.5 7.3 20.5 16.7 12 21.5 3.5 16.7 3.5 7.3 12 2.5" />
          <path d="M9.5 15V9l5 6V9" />
        </svg>
      )
    case 'Express.js':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 10h6M7 14h10" />
        </svg>
      )
    case 'NestJS':
      return (
        <svg {...common}>
          <path d="M12 3l8 4v5c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V7l8-4z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      )
    case 'Laravel':
      return (
        <svg {...common}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      )
    case 'Capacitor':
      return (
        <svg {...common}>
          <rect x="6" y="3" width="12" height="18" rx="2.5" />
          <path d="M10 17.5h4" />
        </svg>
      )
    case 'Git':
      return (
        <svg {...common}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M15.8 8.2c-2.5.4-4.5 1.8-6 4.2" />
        </svg>
      )
    case 'GitHub':
      return (
        <svg {...common}>
          <path d="M9 19c-4.5 1.4-4.5-2.3-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.5-.6 1.2-.5 2V21" />
        </svg>
      )
    case 'Docker':
      return (
        <svg {...common}>
          <rect x="4" y="10" width="4" height="4" />
          <rect x="9" y="10" width="4" height="4" />
          <rect x="14" y="10" width="4" height="4" />
          <rect x="9" y="5" width="4" height="4" />
          <path d="M3 15.5c1 3 4 4.5 9 4.5s8-1.5 9-4.5H3z" />
        </svg>
      )
    case 'Redis':
      return (
        <svg {...common}>
          <polygon points="12 4 21 8.5 12 13 3 8.5 12 4" />
          <polyline points="3 12.5 12 17 21 12.5" />
          <polyline points="3 16.5 12 21 21 16.5" />
        </svg>
      )
    default:
      // MySQL, PostgreSQL, MariaDB
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
          <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
        </svg>
      )
  }
}

export default function Learning({ categories = [], coreTech = [], indexLabel = '02' }) {
  const cardRefs = useRef([])
  const [visibleCards, setVisibleCards] = useState(() => new Set())
  const coreSet = new Set(Array.isArray(coreTech) ? coreTech : [])

  useEffect(() => {
    if (categories.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setVisibleCards(new Set(categories.map((_, idx) => idx)))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number(entry.target.dataset.cardIndex)
          setVisibleCards((prev) => {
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

    cardRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [categories.length])

  if (categories.length === 0) return null

  return (
    <section id="eksplorasi" className="section section-bordered">
      <div className="container">
        <div className="stack-header">
          <div>
            <p className="section-index">{indexLabel}</p>
            <h2 className="section-title">
              Teknologi <em className="about-serif">&amp; Eksplorasi</em>
            </h2>
          </div>

          <div className="stack-header-aside">
            <p className="section-lead">
              Berbagai bahasa pemrograman, framework, dan tools yang saya gunakan untuk membangun
              aplikasi, mengeksplorasi teknologi baru, dan mengembangkan solusi digital.
            </p>
            {coreSet.size > 0 && (
              <p className="stack-legend">
                <span className="stack-legend-dot" aria-hidden="true" />
                Aksen gold menandai teknologi yang paling sering digunakan
              </p>
            )}
          </div>
        </div>

        <div className="stack-grid">
          {categories.map((category, idx) => {
            const validItems = Array.isArray(category.items)
              ? category.items.filter((item) => hasRealValue(item))
              : []

            if (validItems.length === 0) return null
            const isVisible = visibleCards.has(idx)
            // ponytail: variasi halus diagonal (01 & 04) agar grid terasa editorial, bukan 4 box identik
            const isDiagonalAccent = idx === 0 || idx === 3

            return (
              <article
                key={category.title}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                data-card-index={idx}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className={`stack-group ${isVisible ? 'is-visible' : ''} ${
                  isDiagonalAccent ? 'is-editorial-accent' : ''
                }`}
              >
                <div className="stack-group-head">
                  <div className="stack-head-left">
                    <span className="stack-group-num">{String(idx + 1).padStart(2, '0')}</span>
                    <div>
                      {hasRealValue(category.tagline) && (
                        <p className="stack-group-tag">{category.tagline}</p>
                      )}
                      <h3 className="stack-group-title">{category.title}</h3>
                    </div>
                  </div>
                  <span className="stack-group-count">{validItems.length}</span>
                </div>

                <ul className="stack-badges" aria-label={category.title}>
                  {validItems.map((tech) => {
                    const isCore = coreSet.has(tech)
                    return (
                      <li key={tech} className={`stack-badge ${isCore ? 'is-core' : ''}`}>
                        <TechIcon name={tech} />
                        <span>{tech}</span>
                      </li>
                    )
                  })}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
