import { Fragment } from 'react'
import { getInitials, hasRealValue } from '../data/profile.js'

export default function Hero({ profile, hasProjects, hasContact, hasAbout }) {
  const hasName = hasRealValue(profile.name)
  const displayShortName = hasRealValue(profile.shortName)
    ? profile.shortName.trim()
    : hasName
      ? profile.name.trim().split(/\s+/)[0]
      : 'Raihan'
  const hasPhoto = hasRealValue(profile.photoUrl)
  const emblemLines =
    Array.isArray(profile.brandMark) && profile.brandMark.length === 2
      ? profile.brandMark
      : [getInitials(profile.name)]
  const hasGithub = hasRealValue(profile.contact?.github)
  const hasCv = hasRealValue(profile.cvUrl)

  const statusItems = Array.isArray(profile.heroStatus)
    ? profile.heroStatus.filter((item) => hasRealValue(item))
    : []

  const orbitNodes = Array.isArray(profile.orbitStack)
    ? profile.orbitStack.filter((node) => node && hasRealValue(node.label))
    : []

  const capsuleItems = Array.isArray(profile.techCapsule?.items)
    ? profile.techCapsule.items.filter((item) => hasRealValue(item))
    : []

  const marqueeItems = Array.isArray(profile.marqueeItems)
    ? profile.marqueeItems.filter((item) => item && hasRealValue(item.text))
    : []

  return (
    <section id="beranda" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>
              {hasName ? `${profile.name.trim().toUpperCase()} · INFORMATION SYSTEMS` : 'INFORMATION SYSTEMS'}
            </span>
          </p>

          <h1 className="hero-title">
            I&apos;m {displayShortName},{' '}
            <em className="hero-serif">an aspiring software developer</em> passionate about
            building <em className="hero-serif">digital solutions</em> for everyday problems.
          </h1>

          {statusItems.length > 0 && (
            <div className="hero-meta-bar" aria-label="Ringkasan status">
              {statusItems.map((status, idx) => {
                const isLast = idx === statusItems.length - 1
                return (
                  <Fragment key={status}>
                    {idx > 0 && <span className="meta-divider" aria-hidden="true" />}
                    {isLast ? (
                      <span className="meta-active">
                        <span className="meta-dot" aria-hidden="true" />
                        {status}
                      </span>
                    ) : (
                      <span>{status}</span>
                    )}
                  </Fragment>
                )
              })}
            </div>
          )}

          <p className="hero-intro">{profile.intro}</p>

          {(hasProjects || hasContact || hasAbout || hasGithub || hasCv) && (
            <div className="hero-actions">
              {hasProjects && (
                <a className="btn btn-primary" href="#proyek">
                  Lihat Proyek
                </a>
              )}
              {hasContact ? (
                <a className="btn btn-secondary" href="#kontak">
                  Hubungi Saya
                </a>
              ) : (
                hasAbout && (
                  <a className="btn btn-secondary" href="#tentang">
                    Tentang Saya
                  </a>
                )
              )}
              {hasCv ? (
                <a
                  className="btn btn-secondary"
                  href={profile.cvUrl.trim()}
                  download="CV-Ahmad-Raihan-Arifianza.pdf"
                >
                  Download CV
                </a>
              ) : (
                hasGithub && (
                  <a
                    className="btn btn-secondary"
                    href={profile.contact.github.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )
              )}
            </div>
          )}
        </div>

        <aside className="hero-orbit-column" aria-label="Visual profil dan stack teknologi">
          <div className="orbit-stage">
            <div className="orbit-ring orbit-ring-outer" aria-hidden="true">
              <span className="orbit-dot orbit-dot-sand" />
            </div>
            <div className="orbit-ring orbit-ring-mid" aria-hidden="true">
              <span className="orbit-dot orbit-dot-terra" />
            </div>
            <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />

            {orbitNodes.map((node) => (
              <span key={node.label} className={`orbit-node node-${node.position}`}>
                {node.label}
              </span>
            ))}

            <div className="orbit-center">
              <div className="orbit-photo-ring">
                {hasPhoto ? (
                  <img
                    src={profile.photoUrl}
                    alt={
                      hasName
                        ? `Foto profil ${profile.name.trim()}`
                        : 'Foto profil pemilik portofolio'
                    }
                    className="orbit-photo"
                  />
                ) : (
                  <div
                    className="orbit-emblem"
                    aria-label={
                      hasName
                        ? `Monogram ${emblemLines.join('')} untuk ${profile.name.trim()}`
                        : 'Monogram ARAZ'
                    }
                  >
                    <span className="orbit-emblem-inner">
                      {emblemLines.map((line) => (
                        <span key={line} className="orbit-emblem-line">
                          {line}
                        </span>
                      ))}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {capsuleItems.length > 0 && (
            <div className="orbit-stack-pill" aria-label="Ringkasan tech stack utama">
              {hasRealValue(profile.techCapsule?.label) && (
                <span className="orbit-pill-label">{profile.techCapsule.label}</span>
              )}
              <p className="orbit-pill-items">{capsuleItems.join(' · ')}</p>
            </div>
          )}
        </aside>
      </div>

      {marqueeItems.length > 0 && (
        <div className="hero-marquee" aria-label="Fokus dan minat utama">
          <div className="marquee-track">
            <div className="marquee-group">
              {marqueeItems.map((item) => (
                <Fragment key={`a-${item.text}`}>
                  <span
                    className={`marquee-item ${
                      item.style === 'serif' ? 'marquee-serif' : 'marquee-sans'
                    }`}
                  >
                    {item.text}
                  </span>
                  <span className="marquee-sep" aria-hidden="true" />
                </Fragment>
              ))}
            </div>
            <div className="marquee-group" aria-hidden="true">
              {marqueeItems.map((item) => (
                <Fragment key={`b-${item.text}`}>
                  <span
                    className={`marquee-item ${
                      item.style === 'serif' ? 'marquee-serif' : 'marquee-sans'
                    }`}
                  >
                    {item.text}
                  </span>
                  <span className="marquee-sep" aria-hidden="true" />
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
