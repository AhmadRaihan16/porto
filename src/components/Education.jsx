import { useEffect, useRef, useState } from 'react'
import { hasRealValue } from '../data/profile.js'

export default function Education({ education, indexLabel = '02' }) {
  const cardRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  const hasInstitution = hasRealValue(education?.institution)
  const coursework = Array.isArray(education?.coursework)
    ? education.coursework.filter((item) => hasRealValue(item))
    : []

  useEffect(() => {
    if (!hasInstitution) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setIsVisible(true)
      return
    }

    const node = cardRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasInstitution])

  if (!hasInstitution) return null

  return (
    <section id="education" className="section section-bordered">
      <div className="container">
        <div className="education-section-head">
          <div className="about-eyebrow-row">
            <span className="section-index">{indexLabel}</span>
            <span className="about-eyebrow">
              {hasRealValue(education.label) ? education.label : 'EDUCATION'}
            </span>
          </div>
          <h2 className="section-title">
            Academic <em className="about-serif">Background</em>
          </h2>
        </div>

        <article
          ref={cardRef}
          className={`education-card ${isVisible ? 'is-visible' : ''}`}
        >
          <span className="education-glow" aria-hidden="true" />

          <div className="education-content">
            <div className="education-top">
              {hasRealValue(education.period) && (
                <p className="education-period">
                  <span className="education-period-dot" aria-hidden="true" />
                  <span>{education.period}</span>
                </p>
              )}

              <span className="education-top-rule" aria-hidden="true" />

              {hasRealValue(education.gpa) && (
                <span className="education-gpa">GPA {education.gpa}</span>
              )}
            </div>

            <div className="education-identity">
              <h3 className="education-institution">{education.institution}</h3>

              {hasRealValue(education.degree) && (
                <p className="education-degree">
                  <span>{education.degree}</span>
                  {hasRealValue(education.program) && (
                    <span className="education-program"> ({education.program})</span>
                  )}
                </p>
              )}

              {hasRealValue(education.faculty) && (
                <p className="education-faculty">{education.faculty}</p>
              )}
            </div>

            {coursework.length > 0 && (
              <div className="education-coursework">
                <div className="education-coursework-head">
                  <p className="education-sub-label">RELEVANT COURSEWORK</p>
                  <span className="education-course-count" aria-hidden="true">
                    {String(coursework.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className="coursework-grid" aria-label="Relevant Coursework">
                  {coursework.map((course) => (
                    <li key={course} className="coursework-item">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  )
}
