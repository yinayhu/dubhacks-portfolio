import './App.css'
import { useEffect, useRef, useState } from 'react'
import DesignArtSection from './components/DesignArtSection'
import IntroPage from './components/IntroPage'
import LandingPage from './components/LandingPage'
import Navbar from './components/Navbar'
import PlaySection from './components/PlaySection'
import ProjectsSection from './components/ProjectsSection'

function App() {
  const [showLanding, setShowLanding] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const transitionTimer = useRef(null)

  useEffect(() => {
    return () => {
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
  }

  if (!showLanding) {
    return (
      <IntroPage
        onEnter={enterLandingPage}
        isTransitioning={isTransitioning}
      />
    )
  }

  return (
    <div className="landing-page landing-page--entered">
      <main className="landing-page__main">
        <Navbar />
        <LandingPage onRevisitIntro={revisitIntro} />
        <ProjectsSection />
        <DesignArtSection />
        <span id="why-dh" className="page-anchor" aria-hidden="true" />
        <PlaySection />
      </main>
    </div>
  )
}

export default App
