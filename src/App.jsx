import './App.css'
import { useEffect, useRef, useState } from 'react'
import IntroPage from './components/IntroPage'
import LandingPage from './components/LandingPage'
import Navbar from './components/Navbar'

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
      <Navbar />
      <LandingPage onRevisitIntro={revisitIntro} />
      <div id="projects" className="page-anchor page-anchor--end" aria-hidden="true" />
      <div id="why-dh" className="page-anchor page-anchor--end" aria-hidden="true" />
      <div id="play" className="page-anchor page-anchor--end" aria-hidden="true" />
    </div>
  )
}

export default App
