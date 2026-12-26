import { useEffect, useRef, useState } from 'react'
import './DesignArtSection.css'

const galleryItems = [
  { id: 1, title: 'Artwork 1' },
  { id: 2, title: 'Artwork 2' },
  { id: 3, title: 'Artwork 3' },
  { id: 4, title: 'Artwork 4' },
  { id: 5, title: 'Artwork 5' },
]

const middleIndex = Math.floor(galleryItems.length / 2)

function DesignArtSection() {
  const [activeIndex, setActiveIndex] = useState(middleIndex)
  const wallRef = useRef(null)
  const hasInitialScrolledRef = useRef(false)

  const scrollToIndex = (index, behavior = 'smooth') => {
    const wall = wallRef.current
    const panel = wall?.querySelector(`[data-gallery-index="${index}"]`)

    if (!wall || !panel) {
      return
    }

    wall.scrollTo({
      left: panel.offsetLeft - (wall.clientWidth - panel.offsetWidth) / 2,
      behavior,
    })
  }

  useEffect(() => {
    scrollToIndex(activeIndex, hasInitialScrolledRef.current ? 'smooth' : 'auto')
    hasInitialScrolledRef.current = true
  }, [activeIndex])

  const showPrevious = () => {
    setActiveIndex((current) => Math.max(0, current - 1))
  }

  const showNext = () => {
    setActiveIndex((current) => Math.min(galleryItems.length - 1, current + 1))
  }

  const chooseIndicator = (itemIndex) => {
    setActiveIndex(itemIndex)
  }

  return (
    <section className="design-art" id="design-art">
      <header className="design-art__header">
        <h2>design &amp; art</h2>
        <p>playground for creativity</p>
      </header>

      <div className="design-art__gallery">
        <button
          className="design-art__arrow design-art__arrow--previous"
          type="button"
          onClick={showPrevious}
          aria-label="Show previous artwork"
          disabled={activeIndex === 0}
        >
          &lt;
        </button>

        <div
          className="design-art__wall"
          ref={wallRef}
          aria-live="polite"
        >
          {galleryItems.map((item, index) => (
            <div
              className={`design-art__panel${
                index === activeIndex ? ' design-art__panel--active' : ''
              }`}
              key={`${item.id}-${index}`}
              data-gallery-index={index}
            >
              <span>{item.title}</span>
              <small>picture placeholder</small>
            </div>
          ))}
        </div>

        <button
          className="design-art__arrow design-art__arrow--next"
          type="button"
          onClick={showNext}
          aria-label="Show next artwork"
          disabled={activeIndex === galleryItems.length - 1}
        >
          &gt;
        </button>
      </div>

      <div className="design-art__indicators" aria-label="Choose artwork">
        {galleryItems.map((item, index) => (
          <button
            className={`design-art__indicator${
              index === activeIndex ? ' design-art__indicator--active' : ''
            }`}
            type="button"
            key={item.id}
            onClick={() => chooseIndicator(index)}
            aria-label={`Show ${item.title}`}
            aria-current={index === activeIndex ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  )
}

export default DesignArtSection
