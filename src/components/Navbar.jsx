import { useEffect, useState } from 'react'
import { getInitials, hasRealValue } from '../data/profile.js'

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    )
  }

  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export default function Navbar({
  name,
  brandMark,
  links = [],
  theme,
  onToggleTheme,
  cvUrl,
  githubUrl,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const brandLabel = hasRealValue(name) ? name.trim() : 'Portofolio'
  const markLines =
    Array.isArray(brandMark) && brandMark.length === 2 ? brandMark : [getInitials(name)]

  const hasCv = hasRealValue(cvUrl)
  const hasGithub = hasRealValue(githubUrl)

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="navbar-wrap">
      <div className="container">
        <div className="navbar-pill">
          <a className="brand" href="#beranda" onClick={() => setMenuOpen(false)}>
            <span
              className={`brand-mark ${markLines.length === 2 ? 'is-stacked' : ''}`}
              aria-hidden="true"
            >
              {markLines.map((line) => (
                <span key={line} className="brand-mark-line">
                  {line}
                </span>
              ))}
            </span>
            <span className="brand-name">{brandLabel}</span>
          </a>

          {links.length > 0 && (
            <nav
              id="nav-menu"
              className={`nav-links ${menuOpen ? 'is-open' : ''}`}
              aria-label="Navigasi utama"
            >
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}

          <div className="navbar-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
            >
              <ThemeIcon theme={theme} />
            </button>

            {hasCv ? (
              <a
                className="pill-cta"
                href={cvUrl.trim()}
                download="CV-Ahmad-Raihan-Arifianza.pdf"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>Download CV</span>
              </a>
            ) : (
              hasGithub && (
                <a
                  className="pill-cta"
                  href={githubUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              )
            )}

            {links.length > 0 && (
              <button
                type="button"
                className="nav-toggle"
                aria-expanded={menuOpen}
                aria-controls="nav-menu"
                aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? 'Tutup' : 'Menu'}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
