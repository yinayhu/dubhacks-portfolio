import './App.css'
import { useEffect, useRef, useState } from 'react'
import CustomCursor from './components/CustomCursor'
import DesignArtSection from './components/DesignArtSection'
import IntroPage from './components/IntroPage'
import LandingPage from './components/LandingPage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProjectsSection from './components/ProjectsSection'
import AboutPage from './components/AboutPage'
import WhyDubHacksPage from './components/WhyDubHacksPage'
import PlayPage from './components/PlayPage'

const playAnchorHashes = new Set([
  '#fiber-arts',
  '#physical-art',
  '#documenting',
  '#media',
  '#food',
])

function App() {
  const initialHash = window.location.hash
  const [showLanding, setShowLanding] = useState(
    initialHash === '#about' ||
    initialHash === '#why-dh' ||
    initialHash === '#play' ||
    [...playAnchorHashes].some((anchor) => initialHash === anchor || initialHash.startsWith(`${anchor}-`)) ||
    Boolean(initialHash && initialHash !== '#')
  )
  const [page, setPage] = useState(
    initialHash === '#about'
      ? 'about'
      : initialHash === '#why-dh'
        ? 'why-dh'
        : initialHash === '#play'
          ? 'play'
        : [...playAnchorHashes].some((anchor) => initialHash === anchor || initialHash.startsWith(`${anchor}-`))
          ? 'play'
        : 'landing'
  )
  const [isTransitioning, setIsTransitioning] = useState(false)
  const transitionTimer = useRef(null)

  useEffect(() => {
    const syncRoute = () => {
      if (window.location.hash === '#about') {
        setShowLanding(true)
        setPage('about')
        window.scrollTo({ top: 0 })
      } else if (window.location.hash === '#why-dh') {
        setShowLanding(true)
        setPage('why-dh')
        window.scrollTo({ top: 0 })
      } else if (window.location.hash === '#play') {
        setShowLanding(true)
        setPage('play')
        window.scrollTo({ top: 0 })
      } else if ([...playAnchorHashes].some((anchor) => window.location.hash === anchor || window.location.hash.startsWith(`${anchor}-`))) {
        setShowLanding(true)
        setPage('play')
      } else if (window.location.hash) {
        setShowLanding(true)
        setPage('landing')
      }
    }

    window.addEventListener('hashchange', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current)
      }
    }
  }, [])

  const enterLandingPage = () => {
    if (isTransitioning) {
      return
    }

    setIsTransitioning(true)
    transitionTimer.current = window.setTimeout(() => {
      setShowLanding(true)
      setIsTransitioning(false)
    }, 300)
  }

  const revisitIntro = () => {
    setShowLanding(false)
    setPage('landing')
  }

  const handleNavLink = (event, link) => {
    if (link.href === '#about') {
      event.preventDefault()
      if (window.location.hash !== '#about') {
        window.location.hash = 'about'
      } else {
        setShowLanding(true)
        setPage('about')
      }
      return
    }

    if (link.href === '#why-dh') {
      event.preventDefault()
      if (window.location.hash !== '#why-dh') {
        window.location.hash = 'why-dh'
      } else {
        setShowLanding(true)
        setPage('why-dh')
      }
      return
    }

    if (link.href === '#play') {
      event.preventDefault()
      if (window.location.hash !== '#play') {
        window.location.hash = 'play'
      } else {
        setShowLanding(true)
        setPage('play')
      }
      return
    }

    if (page === 'about' || page === 'why-dh' || page === 'play') {
      event.preventDefault()
      setPage('landing')
      setShowLanding(true)
      window.location.hash = link.href.slice(1)
    }
  }

  let pageContent

  if (!showLanding) {
    pageContent = (
      <IntroPage
        onEnter={enterLandingPage}
        isTransitioning={isTransitioning}
      />
    )
  } else if (page === 'about') {
    pageContent = (
      <div className="about-route">
        <Navbar onLinkClick={handleNavLink} onRevisitIntro={revisitIntro} />
        <AboutPage />
        <Footer />
      </div>
    )
  } else if (page === 'why-dh') {
    pageContent = (
      <div className="why-dh-route">
        <Navbar onLinkClick={handleNavLink} onRevisitIntro={revisitIntro} />
        <WhyDubHacksPage />
        <Footer />
      </div>
    )
  } else if (page === 'play') {
    pageContent = (
      <div className="play-route">
        <Navbar onLinkClick={handleNavLink} onRevisitIntro={revisitIntro} />
        <PlayPage />
        <Footer />
      </div>
    )
  } else {
    pageContent = (
      <div className="landing-page landing-page--entered">
        <main className="landing-page__main">
          <Navbar onLinkClick={handleNavLink} onRevisitIntro={revisitIntro} />
          <LandingPage />
          <ProjectsSection />
          <DesignArtSection />
          <Footer />
        </main>
      </div>
    )
  }

  return (
    <>
      <CustomCursor />
      {pageContent}
    </>
  )
}

export default App
