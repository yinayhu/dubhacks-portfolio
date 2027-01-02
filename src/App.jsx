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
import StudyHopperCaseStudy from './components/StudyHopperCaseStudy'

const playAnchorHashes = new Set([
  '#fiber-arts',
  '#physical-art',
  '#documenting',
  '#media',
  '#food',
])

function App() {
  const initialHash = window.location.hash
  const isStudyHopperRoute = initialHash === '#studyhopper' || initialHash.startsWith('#studyhopper-')
  const isWebsiteRoute = initialHash === '#website' || initialHash.startsWith('#website-')
  const [showLanding, setShowLanding] = useState(
    initialHash === '#about' ||
    initialHash === '#why-dh' ||
    initialHash === '#play' ||
    [...playAnchorHashes].some((anchor) => initialHash === anchor || initialHash.startsWith(`${anchor}-`)) ||
    isStudyHopperRoute ||
    isWebsiteRoute ||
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
        : isStudyHopperRoute
          ? 'studyhopper'
        : isWebsiteRoute
          ? 'website'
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
      } else if (window.location.hash === '#studyhopper' || window.location.hash.startsWith('#studyhopper-')) {
        setShowLanding(true)
        setPage('studyhopper')
        const sectionId = window.location.hash.slice(1)
        window.requestAnimationFrame(() => {
          if (sectionId === 'studyhopper') {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant', block: 'start' })
          }
        })
      } else if (window.location.hash === '#website' || window.location.hash.startsWith('#website-')) {
        setShowLanding(true)
        setPage('website')
        const sectionId = window.location.hash.slice(1)
        window.requestAnimationFrame(() => {
          if (sectionId === 'website') {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant', block: 'start' })
          }
        })
      } else if (window.location.hash === '#projects') {
        setShowLanding(true)
        setPage('landing')
        window.requestAnimationFrame(() => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'instant', block: 'start' })
        })
      } else if (window.location.hash) {
        setShowLanding(true)
        setPage('landing')
      }
    }

    window.addEventListener('hashchange', syncRoute)
    syncRoute()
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

    if (link.href === '#projects') {
      event.preventDefault()
      setShowLanding(true)
      setPage('landing')
      if (window.location.hash !== '#projects') {
        window.location.hash = 'projects'
      } else {
        window.requestAnimationFrame(() => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        })
      }
      return
    }

    if (page === 'about' || page === 'why-dh' || page === 'play' || page === 'studyhopper' || page === 'website') {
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
  } else if (page === 'studyhopper') {
    pageContent = (
      <div className="case-study-route">
        <Navbar onLinkClick={handleNavLink} onRevisitIntro={revisitIntro} />
        <StudyHopperCaseStudy
          onAllProjects={() => {
            setPage('landing')
            setShowLanding(true)
            window.location.hash = 'projects'
          }}
        />
        <Footer />
      </div>
    )
  } else if (page === 'website') {
    pageContent = (
      <div className="case-study-route">
        <Navbar onLinkClick={handleNavLink} onRevisitIntro={revisitIntro} />
        <StudyHopperCaseStudy
          routeSlug="website"
          title="how i built this website"
          subtitle="a personal portfolio shaped by mahjong"
          description="The intention behind mahjong, the hours of hand-drawn illustrations, and where AI played a role and where it did not: how I expressed myself through visual and interaction design."
          projectImage="/assets/projects/projects_website.webp"
          projectImageAlt="Personal website project"
          details={[
            { label: 'team', value: 'natalie ju' },
            { label: 'timeline', value: 'ongoing' },
            { label: 'tools', value: 'react, vite, figma, cursor' },
            { label: 'skills', value: 'frontend, visual design, interaction design' },
          ]}
          onAllProjects={() => {
            setPage('landing')
            setShowLanding(true)
            window.location.hash = 'projects'
          }}
        />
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
