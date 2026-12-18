import { useEffect, useRef, useState } from 'react'
import { hasRealValue } from '../data/profile.js'

export default function Footer({ name, links = [], contact }) {
  const sigRef = useRef(null)
  const [sigVisible, setSigVisible] = useState(false)

  const displayName = hasRealValue(name) ? name.trim() : 'Ahmad Raihan Arifianza'
  const hasGithub = hasRealValue(contact?.github)
  const hasInstagram = hasRealValue(contact?.instagram)
  const hasLinkedin = hasRealValue(contact?.linkedin)
  const hasEmail = hasRealValue(contact?.email)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setSigVisible(true)
      return
    }

    const node = sigRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSigVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <p className="footer-heading">IDENTITAS</p>
            <ul className="footer-list">
              <li className="footer-owner">{displayName}</li>
              <li>Mahasiswa Sistem Informasi</li>
              <li>Indonesia</li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">NAVIGATION</p>
            <ul className="footer-list">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">SOCIALS</p>
            <ul className="footer-list">
              {hasGithub && (
                <li>
                  <a
                    href={contact.github.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    GitHub
                  </a>
                </li>
              )}
              {hasInstagram && (
                <li>
                  <a
                    href={contact.instagram.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    Instagram
                  </a>
                </li>
              )}
              {hasLinkedin && (
                <li>
                  <a
                    href={contact.linkedin.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
              {hasEmail && (
                <li>
                  <a href={`mailto:${contact.email.trim()}`} className="footer-link">
                    Email
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">EDITION</p>
            <ul className="footer-list">
              <li>Version 2026</li>
              <li>Built with React &amp; Vite</li>
              <li>Personal Portfolio</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-signature-band" ref={sigRef}>
        <div className="container">
          <div className={`footer-signature-wrap ${sigVisible ? 'is-visible' : ''}`}>
            <p className="footer-signature" aria-hidden="true">
              RAIH<em className="signature-accent">A</em>N
            </p>
            <p className="footer-copyright">
              &copy; 2026 {displayName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
