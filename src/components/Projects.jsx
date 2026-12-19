import { useEffect, useRef, useState } from 'react'
import { hasRealValue } from '../data/profile.js'

function ProjectVisual({ project }) {
  const [imgError, setImgError] = useState(false)
  const hasScreenshot = hasRealValue(project.screenshotUrl)
  const altText = hasRealValue(project.screenshotAlt)
    ? project.screenshotAlt
    : `Screenshot ${project.title}`

  if (project.visualType === 'phone') {
    return (
      <div className="project-stage stage-phone">
        <span className="stage-ambient stage-ambient-gold" aria-hidden="true" />
        <svg
          className="finance-motif"
          viewBox="0 0 360 440"
          fill="none"
          aria-hidden="true"
        >
          <line x1="24" y1="88" x2="336" y2="88" stroke="currentColor" strokeWidth="1" opacity="0.22" />
          <line x1="24" y1="196" x2="336" y2="196" stroke="currentColor" strokeWidth="1" opacity="0.14" />
          <line x1="24" y1="304" x2="336" y2="304" stroke="currentColor" strokeWidth="1" opacity="0.18" />
          <rect x="34" y="256" width="10" height="48" rx="3" fill="currentColor" opacity="0.22" />
          <rect x="52" y="226" width="10" height="78" rx="3" fill="currentColor" opacity="0.16" />
          <rect x="304" y="138" width="10" height="58" rx="3" fill="currentColor" opacity="0.2" />
          <rect x="322" y="110" width="10" height="86" rx="3" fill="currentColor" opacity="0.28" />
          <path
            d="M28 340 C95 316, 145 270, 210 250 C268 232, 304 168, 336 132"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            opacity="0.32"
          />
          <circle cx="336" cy="132" r="3.5" fill="currentColor" opacity="0.55" />
        </svg>

        <div className="mockup-phone">
          <div className="phone-notch" aria-hidden="true" />
          <div className="phone-screen">
            {hasScreenshot && !imgError ? (
              <img
                src={project.screenshotUrl}
                alt={altText}
                className="mockup-img mockup-img-phone"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="mockup-error" role="alert">
                <span>
                  {imgError
                    ? `Gagal memuat gambar: ${project.screenshotUrl}`
                    : `Asset gambar belum tersedia untuk ${project.title}.`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (project.visualType === 'showcase') {
    const tone = project.stageTone || 'mpv'
    const isEv = tone === 'ev'
    const hasBadge = hasRealValue(project.visualBadge)
    const ambientClass =
      tone === 'ev'
        ? 'stage-ambient-ev'
        : tone === 'berithung'
          ? 'stage-ambient-gold'
          : 'stage-ambient-mpv'

    return (
      <div className={`project-stage stage-showcase stage-showcase-${tone}`}>
        <span className={`stage-ambient ${ambientClass}`} aria-hidden="true" />
        {isEv && <span className="ev-energy-line" aria-hidden="true" />}

        <div className="showcase-frame">
          {hasBadge && <span className="showcase-badge">{project.visualBadge}</span>}
          {hasScreenshot && !imgError ? (
            <img
              src={project.screenshotUrl}
              alt={altText}
              className="mockup-img mockup-img-showcase"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="mockup-error" role="alert">
              <span>
                {imgError
                  ? `Gagal memuat gambar: ${project.screenshotUrl}`
                  : `Asset gambar belum tersedia untuk ${project.title}.`}
              </span>
            </div>
          )}
        </div>
      </div>
    )
  }

  if (project.visualType === 'browser') {
    return (
      <div className="project-stage stage-browser">
        <span className="stage-ambient stage-ambient-ev" aria-hidden="true" />
        <span className="ev-energy-line" aria-hidden="true" />

        <div className="mockup-browser">
          <div className="browser-bar" aria-hidden="true">
            <span className="browser-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="browser-address">mobilitiq.app</span>
            <span className="browser-ev-dot" />
          </div>
          <div className="browser-viewport">
            {hasScreenshot && !imgError ? (
              <img
                src={project.screenshotUrl}
                alt={altText}
                className="mockup-img mockup-img-browser"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="mockup-error" role="alert">
                <span>
                  {imgError
                    ? `Gagal memuat gambar: ${project.screenshotUrl}`
                    : `Asset gambar belum tersedia untuk ${project.title}.`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (project.visualType === 'mpv') {
    // Visual ini merupakan conceptual mockup berbasis HTML dan CSS, bukan screenshot aplikasi asli.
    return (
      <div className="project-stage stage-mpv">
        <span className="stage-ambient stage-ambient-mpv" aria-hidden="true" />

        <div className="mockup-mpv">
          <div className="mpv-titlebar" aria-hidden="true">
            <span className="mpv-window-title">mpv · Custom Configuration</span>
            <span className="mpv-config-tag">CONCEPTUAL SHOWCASE</span>
          </div>

          <div className="mpv-viewport">
            {hasScreenshot && !imgError ? (
              <img
                src={project.screenshotUrl}
                alt={altText}
                className="mockup-img mockup-img-mpv"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                className="mpv-scene"
                role="img"
                aria-label="Conceptual mockup desktop MPV Media Player dengan adegan senja sinematik, filter video, GLSL shader aktif, subtitle Bahasa Indonesia, dan kontrol pemutaran"
              >
                <div className="mpv-backdrop" aria-hidden="true">
                  <span className="mpv-sun-orb" />
                  <span className="mpv-horizon-glow" />
                  <span className="mpv-light-ray" />
                  <span className="mpv-ridge mpv-ridge-far" />
                  <span className="mpv-ridge mpv-ridge-mid" />
                  <span className="mpv-ridge mpv-ridge-near" />
                  <span className="mpv-water" />
                  <span className="mpv-vignette" />
                </div>

                <div className="mpv-hud-row" aria-hidden="true">
                  <div className="mpv-osd">
                    <span>VIDEO FILTER: ACTIVE</span>
                    <span>GLSL SHADER: ACTIVE</span>
                    <span>SUBTITLE: ID</span>
                  </div>
                </div>

                <div className="mpv-subtitle-box" aria-hidden="true">
                  <p className="mpv-subtitle">
                    &ldquo;Pengalaman menonton lebih tajam dengan filter dan subtitle Bahasa
                    Indonesia.&rdquo;
                  </p>
                </div>

                <div className="mpv-osc" aria-hidden="true">
                  <span className="mpv-play-icon" />
                  <span className="mpv-time">00:18:42</span>
                  <span className="mpv-progress">
                    <span className="mpv-progress-fill" />
                  </span>
                  <span className="mpv-time">00:42:15</span>
                  <svg
                    className="mpv-vol-icon"
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  </svg>
                  <span className="mpv-badge">SUB: ID</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return null
}

function ProjectCard({ project, displayIndex, isFeatured, isVisible, cardRef }) {
  const num = hasRealValue(project.number)
    ? project.number.trim()
    : String(displayIndex + 1).padStart(2, '0')
  const hasDemo = hasRealValue(project.demoUrl)
  const hasRepo = hasRealValue(project.repoUrl)
  const highlights = Array.isArray(project.highlights)
    ? project.highlights.filter((item) => hasRealValue(item))
    : []
  const techList = Array.isArray(project.tech)
    ? project.tech.filter((item) => hasRealValue(item))
    : []

  return (
    <article
      ref={cardRef}
      data-project-index={displayIndex}
      style={{ transitionDelay: `${displayIndex * 80}ms` }}
      className={`project-card ${isFeatured ? 'project-featured' : 'project-supporting'} ${
        isFeatured && project.visualType === 'showcase' ? 'is-wide-showcase' : ''
      } ${isVisible ? 'is-visible' : ''}`}
    >
      <ProjectVisual project={project} />

      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-number">{num}</span>
          {hasRealValue(project.category) && (
            <span className="project-category">{project.category}</span>
          )}
          {isFeatured && <span className="project-featured-tag">FEATURED</span>}
        </div>

        <h3 className="project-title">{project.title}</h3>

        {hasRealValue(project.description) && (
          <p className="project-description">{project.description}</p>
        )}

        {highlights.length > 0 && (
          <div className="project-highlights">
            <p className="project-sub-label">
              {hasRealValue(project.highlightsLabel) ? project.highlightsLabel : 'Fitur utama'}
            </p>
            <ul className={`highlight-list ${isFeatured ? 'is-two-col' : ''}`}>
              {highlights.map((item) => (
                <li key={item} className="highlight-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {(techList.length > 0 || hasRepo || hasDemo) && (
          <div className="project-footer">
            {techList.length > 0 && (
              <ul className="tech-tags" aria-label={`Teknologi pada ${project.title}`}>
                {techList.map((tech) => (
                  <li key={tech} className="tech-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            {(hasRepo || hasDemo) && (
              <div className="project-links">
                {hasDemo && (
                  <a
                    href={project.demoUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Live Demo
                  </a>
                )}
                {hasRepo && (
                  <a
                    href={project.repoUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${hasDemo ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                  >
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects({ projects = [], indexLabel = '03' }) {
  const cardRefs = useRef([])
  const [visibleCards, setVisibleCards] = useState(() => new Set())

  useEffect(() => {
    if (projects.length === 0) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setVisibleCards(new Set(projects.map((_, idx) => idx)))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const index = Number(entry.target.dataset.projectIndex)
          setVisibleCards((prev) => {
            if (prev.has(index)) return prev
            const next = new Set(prev)
            next.add(index)
            return next
          })
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    )

    cardRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [projects.length])

  if (projects.length === 0) return null

  const featuredProjects = projects
    .map((project, idx) => ({ project, idx }))
    .filter(({ project }) => Boolean(project.featured))

  const supportingProjects = projects
    .map((project, idx) => ({ project, idx }))
    .filter(({ project }) => !project.featured)

  return (
    <section id="proyek" className="section section-bordered">
      <div className="container">
        <div className="stack-header">
          <div>
            <p className="section-index">{indexLabel}</p>
            <h2 className="section-title">
              Proyek <em className="about-serif">Pilihan</em>
            </h2>
          </div>
          <p className="section-lead">
            Berbagai karya dengan bentuk dan tantangan berbeda: aplikasi mobile personal, platform
            web akademik, serta kustomisasi pemutar media desktop.
          </p>
        </div>

        <div className="project-showcase">
          {featuredProjects.map(({ project, idx }) => (
            <ProjectCard
              key={project.title}
              project={project}
              displayIndex={idx}
              isFeatured
              isVisible={visibleCards.has(idx)}
              cardRef={(el) => {
                cardRefs.current[idx] = el
              }}
            />
          ))}

          {supportingProjects.length > 0 && (
            <div className="project-grid">
              {supportingProjects.map(({ project, idx }) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  displayIndex={idx}
                  isFeatured={false}
                  isVisible={visibleCards.has(idx)}
                  cardRef={(el) => {
                    cardRefs.current[idx] = el
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
