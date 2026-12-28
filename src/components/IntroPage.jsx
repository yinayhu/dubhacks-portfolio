import { useEffect, useRef, useState } from 'react'
import './IntroPage.css'

function IntroPage({ onEnter, isTransitioning }) {
  const [flippedTiles, setFlippedTiles] = useState([])
  const slogans = [
    'exploring the intersection of technology and art',
    'lover of creativity, child of wonder',
    'approaching life with curiosity',
    'adding whimsy to the little moments',
    'curating my corner of the internet',
    'technological innovation blended with artistic creativity',
    'i love mahjong - let\u2019s play!',
    'always noticing the small details',
  ]
  const [currentSlogan, setCurrentSlogan] = useState(slogans[0])
  const [typedSlogan, setTypedSlogan] = useState('')
  const isTypingRef = useRef(true)

  const tiles = [
    { letter: 'Y', modifier: 'y', front: '/assets/intro/intro_Y.png', back: '/assets/intro/intro_Hu.png' },
    { letter: 'I', modifier: 'i', front: '/assets/intro/intro_I.png', back: '/assets/intro/intro_Yue.png' },
    { letter: 'N', modifier: 'n', front: '/assets/intro/intro_N.png', back: '/assets/intro/intro_Jia.png' },
    { letter: 'A', modifier: 'a', front: '/assets/intro/intro_A.png', back: '/assets/intro/intro_Yi.png' },
  ]

  const toggleTile = (letter) => {
    setFlippedTiles((current) =>
      current.includes(letter)
        ? current.filter((tileLetter) => tileLetter !== letter)
        : [...current, letter]
    )
  }

  useEffect(() => {
    let characterIndex = 0
    setTypedSlogan('')
    isTypingRef.current = true

    const typingTimer = window.setInterval(() => {
      characterIndex += 1
      setTypedSlogan(currentSlogan.slice(0, characterIndex))

      if (characterIndex >= currentSlogan.length) {
        window.clearInterval(typingTimer)
        isTypingRef.current = false
      }
    }, 35)

    return () => window.clearInterval(typingTimer)
  }, [currentSlogan])

  const changeSlogan = () => {
    if (isTypingRef.current) {
      return
    }

    isTypingRef.current = true
    setCurrentSlogan((previousSlogan) => {
      const alternatives = slogans.filter((slogan) => slogan !== previousSlogan)
      return alternatives[Math.floor(Math.random() * alternatives.length)]
    })
  }

  return (
    <main className={`intro-page${isTransitioning ? ' intro-page--transitioning' : ''}`}>
      <div className="intro-page__content">
        <h1 className="intro-page__heading">hi, my name is</h1>

        <div className="intro-page__name">
          <img className="intro-page__star intro-page__star--left" src="/assets/intro/star.png" alt="" aria-hidden="true" />
          {tiles.map((tile) => {
            const isFlipped = flippedTiles.includes(tile.letter)
            return (
              <button
                className={`intro-page__tile intro-page__tile--${tile.modifier}${isFlipped ? ' intro-page__tile--flipped' : ''}`}
                type="button"
                key={tile.letter}
                onClick={() => toggleTile(tile.letter)}
                aria-label={`${tile.letter} tile${isFlipped ? ', showing character; click to show letter' : '; click to show character'}`}
                aria-pressed={isFlipped}
              >
                <span className="intro-page__tile-inner">
                  <span className="intro-page__tile-face intro-page__tile-face--front">
                    <img src={tile.front} alt={tile.letter} />
                  </span>
                  <span className="intro-page__tile-face intro-page__tile-face--back">
                    <img src={tile.back} alt="" />
                  </span>
                </span>
              </button>
            )
          })}
          <img className="intro-page__star intro-page__star--right" src="/assets/intro/star.png" alt="" aria-hidden="true" />
        </div>

        <p
          className="intro-page__description"
          onPointerMove={changeSlogan}
          aria-label={`Slogan: ${currentSlogan}`}
        >
          <span aria-hidden="true">{typedSlogan}</span>
          <span className="intro-page__description-caret" aria-hidden="true" />
        </p>
        <p className="intro-page__subline">and.. i want to join dubhacks ;)</p>
        <button
          className="intro-page__button"
          type="button"
          onClick={onEnter}
          disabled={isTransitioning}
        >
          here&rsquo;s what i bring to the table &rarr;
        </button>
      </div>
    </main>
  )
}

export default IntroPage
