import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Education from './components/Education.jsx'
import Learning from './components/Learning.jsx'
import Projects from './components/Projects.jsx'
import Journey from './components/Journey.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import InteractiveBackground from './components/InteractiveBackground.jsx'
import WelcomeIntro from './components/WelcomeIntro.jsx'
import { hasAnyContact, hasRealValue, profile } from './data/profile.js'

const THEME_STORAGE_KEY = 'araz-portfolio-theme'

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ponytail: abaikan jika storage dibatasi browser
  }
  return 'dark'
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // ponytail: Lenis gerakkan scroll native sehingga position:sticky & timeline About tetap sinkron
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
    })

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href')
      if (!hash || hash === '#') return
      const target = document.querySelector(hash)
      if (!target) return
      event.preventDefault()
      lenis.scrollTo(target, { offset: -88 })
      window.history.pushState(null, '', hash)
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  const hasAbout =
    Array.isArray(profile.about?.chapters) && profile.about.chapters.length > 0

  const hasEducation = hasRealValue(profile.education?.institution)

  const techCategories = Array.isArray(profile.techCategories)
    ? profile.techCategories.filter(
        (cat) => cat && hasRealValue(cat.title) && Array.isArray(cat.items) && cat.items.length > 0
      )
    : []

  const projectItems = Array.isArray(profile.projects)
    ? profile.projects.filter((item) => item && hasRealValue(item.title))
    : []

  const journeyItems = Array.isArray(profile.journey)
    ? profile.journey.filter((item) => item && hasRealValue(item.title))
    : []

  const hasContact = hasAnyContact(profile.contact)

  const navLinks = [
    { href: '#beranda', label: 'Beranda' },
    hasAbout && { href: '#tentang', label: 'Tentang' },
    hasEducation && { href: '#education', label: 'Education' },
    techCategories.length > 0 && { href: '#eksplorasi', label: 'Eksplorasi' },
    projectItems.length > 0 && { href: '#proyek', label: 'Proyek' },
    journeyItems.length > 0 && { href: '#perjalanan', label: 'Perjalanan' },
    hasContact && { href: '#kontak', label: 'Kontak' },
  ].filter(Boolean)

  let sectionNum = 0
  const nextIndex = () => String(++sectionNum).padStart(2, '0')

  return (
    <>
      <WelcomeIntro />
      <InteractiveBackground theme={theme} />

      <div className="page">
        <a className="skip-link" href="#konten-utama">
          Lewati ke konten utama
        </a>

      <Navbar
        name={profile.name}
        brandMark={profile.brandMark}
        links={navLinks}
        theme={theme}
        onToggleTheme={toggleTheme}
        cvUrl={profile.cvUrl}
        githubUrl={profile.contact?.github}
      />

      <main id="konten-utama">
        <Hero
          profile={profile}
          hasProjects={projectItems.length > 0}
          hasContact={hasContact}
          hasAbout={hasAbout}
        />
        {hasAbout && <About about={profile.about} indexLabel={nextIndex()} />}
        {hasEducation && <Education education={profile.education} indexLabel={nextIndex()} />}
        {techCategories.length > 0 && (
          <Learning
            categories={techCategories}
            coreTech={profile.coreTech}
            indexLabel={nextIndex()}
          />
        )}
        {projectItems.length > 0 && <Projects projects={projectItems} indexLabel={nextIndex()} />}
        {journeyItems.length > 0 && <Journey items={journeyItems} indexLabel={nextIndex()} />}
        {hasContact && <Contact contact={profile.contact} indexLabel={nextIndex()} />}
      </main>

      <Footer name={profile.name} links={navLinks} contact={profile.contact} />
      </div>
    </>
  )
}
