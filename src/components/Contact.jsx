import { useEffect, useRef, useState } from 'react'
import { hasRealValue } from '../data/profile.js'

function ContactIcon({ type, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  if (type === 'linkedin') {
    return (
      <svg {...common}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  }

  if (type === 'instagram') {
    return (
      <svg {...common}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (type === 'email') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <polyline points="3 7 12 13 21 7" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M9 19c-4.5 1.4-4.5-2.3-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.5-.6 1.2-.5 2V21" />
    </svg>
  )
}

export default function Contact({ contact, indexLabel = '05' }) {
  const hasLinkedin = hasRealValue(contact?.linkedin)
  const hasInstagram = hasRealValue(contact?.instagram)
  const hasEmail = hasRealValue(contact?.email)
  const hasGithub = hasRealValue(contact?.github)

  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!hasLinkedin && !hasInstagram && !hasEmail && !hasGithub) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setIsVisible(true)
      return
    }

    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasLinkedin, hasInstagram, hasEmail, hasGithub])

  if (!hasLinkedin && !hasInstagram && !hasEmail && !hasGithub) return null

  const socialCircles = [
    hasLinkedin && {
      key: 'linkedin',
      label: 'LinkedIn',
      href: contact.linkedin.trim(),
      external: true,
    },
    hasInstagram && {
      key: 'instagram',
      label: 'Instagram',
      href: contact.instagram.trim(),
      external: true,
    },
    hasEmail && {
      key: 'email',
      label: 'Email',
      href: `mailto:${contact.email.trim()}`,
      external: false,
    },
  ].filter(Boolean)

  return (
    <section id="kontak" className="section section-bordered contact-section">
      <div className="container" ref={sectionRef}>
        <div className={`contact-card-shell ${isVisible ? 'is-visible' : ''}`}>
          <span className="contact-orb contact-orb-left" aria-hidden="true" />
          <span className="contact-orb contact-orb-right" aria-hidden="true" />

          <div className="contact-inner">
            <div className="contact-eyebrow-row">
              <span className="section-index">{indexLabel}</span>
              <span className="contact-eyebrow">LET&apos;S TALK</span>
            </div>

            <h2 className="contact-headline">
              Have a project
              <br />
              <em className="about-serif">in mind?</em>
              <span className="contact-headline-sub">Let&apos;s build it together.</span>
            </h2>

            <p className="contact-lead">
              Saya terbuka untuk kolaborasi, peluang magang, serta diskusi seputar pengembangan
              web, Android, dan teknologi.
            </p>

            {(socialCircles.length > 0 || hasGithub) && (
              <div className="contact-cta-row" aria-label="Tautan kontak dan media sosial">
                {socialCircles.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="social-circle-btn"
                    aria-label={item.label}
                    title={item.label}
                  >
                    <ContactIcon type={item.key} size={20} />
                  </a>
                ))}

                {hasGithub && (
                  <a
                    href={contact.github.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary contact-btn"
                  >
                    <ContactIcon type="github" size={18} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
