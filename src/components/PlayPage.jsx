import './PlayPage.css'
import { useEffect, useState } from 'react'

const playImageModules = import.meta.glob('../assets/play/**/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const playImagesBySubsection = Object.entries(playImageModules).reduce(
  (imagesBySubsection, [path, url]) => {
    const supportedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.avif']
    const extension = path.slice(path.lastIndexOf('.')).toLowerCase()
    if (!supportedExtensions.includes(extension)) return imagesBySubsection

    const assetsMarker = '/assets/play/'
    const markerIndex = path.lastIndexOf(assetsMarker)
    if (markerIndex === -1) return imagesBySubsection

    const [section, subsection, filename, ...extraParts] = path
      .slice(markerIndex + assetsMarker.length)
      .split('/')
    if (!section || !subsection || !filename || extraParts.length > 0) return imagesBySubsection

    const key = `${section}/${subsection}`
    if (!imagesBySubsection[key]) imagesBySubsection[key] = []
    imagesBySubsection[key].push(url)
    return imagesBySubsection
  },
  {}
)

Object.values(playImagesBySubsection).forEach((images) => {
  images.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
})

const sections = [
  {
    title: 'fiber art',
    id: 'fiber-arts',
    subsections: ['knitting', 'crocheting', 'sewing'],
  },
  {
    title: 'physical art',
    id: 'physical-art',
    subsections: ['ceramics', 'crafts', 'murals & paintings'],
  },
  {
    title: 'media',
    id: 'media',
    subsections: ['books', 'poetry', 'photography', 'music'],
  },
  {
    title: 'food',
    id: 'food',
    subsections: ['matcha & coffee', 'baking'],
  },
]

const imageBlurbs = {
  'knitting/0': 'loving my sandok cable sweater so far',
  'knitting/1': 'loving my sandok cable sweater so far',
  'knitting/2': '"we have arcteryx beanies at home"',
  'knitting/3': 'my fav classic navy top',
  'knitting/4': 'my fav classic navy top',

  'crocheting/0': 'my biggest filet crochet project yet!',
  'crocheting/1': '',
  'crocheting/3': 'aren\'t the flowers so cute?',

  'sewing/0': 'my first pair of pants :)',
  'sewing/1': 'still getting the hang of it!',

  'ceramics/0': 'monet\'s water lilies',
  'ceramics/1': 'monet\'s water lilies',
  'ceramics/2': 'my favorite starry night <3',
  'ceramics/3': 'the cutest bear candle holder!',

  'crafts/0': 'first time linoprinting! the star children from howl\'s moving castle',
  'crafts/1': 'my parents\' zodiac signs as felt plushies!',
  'crafts/2': 'cross-stitchinggg so cool',
  'crafts/3': 'cute in theory but inconvenient in practice',
  'crafts/4': 'welcome to college :)',
  'crafts/5': 'custom photobook for my sis\'s bday--peep THE shinaya holding baby me in the bottom right',

  'murals-paintings/0': 'fav mural i did: space themed w/ each physics unit as a constellation!',
  'murals-paintings/1': 'freshman year dorm wall!',
  'murals-paintings/2': 'poseidon-themed mural! do you know what MMXXVI means? ;)',
  'murals-paintings/4': 'mother\'s day gift of her favorite flowers',
  'murals-paintings/5': 'a painting of my poetry book cover in honor of publishing! :\') loving koromebi technique',

  'books/0': 'beautiful book about friendships, talent, money, fame, art, life',
  'books/1': 'both amazing reads + better bc they were 20% off!',
  'books/2': 'such a cool perspective on marriage and love',
  'books/3': 'can you tell the odyssey got me in a chokehold this was fabulous',

  'poetry/0': 'published my very first poetry book this past summer :) feeling proud',
  'poetry/1': 'ty shin for the pics',
  'poetry/2': 'published my very first poetry book this past summer :) feeling proud',
  'poetry/3': '3 years of writing poetry!',

  'photography/0': '@ denny field',
  'photography/3': '@ legion of honor in sf',
  'photography/13': '@ twice sold tales',
  'photography/16': '@ seattle ferris wheel',
  'photography/19': '@ mason lake',
  'photography/21': '@ farine cafe',
  'photography/23': '@ lake ingalls',

  'music/0': 'went to role model concert best ever',
  'music/2': 'was my top album on spotify wrapped',
  'music/3': 'perfect no notes',
  'music/4': 'whimsy, sparkles, and glittery pink',
  'music/5': 'the man the myth the meatslab my love',

  'matcha-coffee/0': 'before home cafe!',
  'matcha-coffee/3': 'after home cafe...',

  'baking/0': 'homemade mango sticky rice YUM',
  'baking/1': 'no-bake yuzu cheesecake best thing ever',
}

function slugify(value) {
  return value.toLowerCase().replace(/&/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

function getImageBlurb(subsection, subsectionId, index) {
  const key = `${subsectionId}/${index}`
  if (Object.prototype.hasOwnProperty.call(imageBlurbs, key)) {
    return imageBlurbs[key]
  }
  return `a little moment from ${subsection}`
}

function PlayPage() {
  const [activeSubsection, setActiveSubsection] = useState('')
  const [imageHoverLabel, setImageHoverLabel] = useState(null)

  const showImageBlurb = (subsection, subsectionId, index, event) => {
    const blurb = getImageBlurb(subsection, subsectionId, index)

    if (!blurb) {
      setImageHoverLabel(null)
      return
    }

    setImageHoverLabel({
      blurb,
      x: event.clientX,
      y: event.clientY,
    })
  }

  const moveImageBlurb = (event) => {
    setImageHoverLabel((current) => current ? {
      ...current,
      x: event.clientX,
      y: event.clientY,
    } : null)
  }

  const navigateTo = (event, id) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  useEffect(() => {
    const subsectionIds = sections.flatMap((section) =>
      section.subsections.map((subsection) =>
        `${section.id}-${slugify(subsection)}`
      )
    )

    const updateActiveSubsection = () => {
      const marker = 160
      let current = subsectionIds[0] ?? ''

      for (const id of subsectionIds) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= marker) {
          current = id
        }
      }

      setActiveSubsection(current)
    }

    updateActiveSubsection()
    const hashTarget = window.location.hash.slice(1)
    if (subsectionIds.includes(hashTarget)) {
      window.requestAnimationFrame(() => {
        document.getElementById(hashTarget)?.scrollIntoView({ block: 'start' })
        updateActiveSubsection()
      })
    }
    let scrollFrame = null
    const handleScroll = () => {
      if (scrollFrame !== null) return
      scrollFrame = window.requestAnimationFrame(() => {
        updateActiveSubsection()
        scrollFrame = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updateActiveSubsection)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateActiveSubsection)
      if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame)
    }
  }, [])

  return (
    <main className="play-page">
      <header className="play-page__header">
        <h1>玩 play</h1>
        <p>my hobbies, interests, things that fill my cup outside of work :)</p>
      </header>

      <div className="play-page__layout">
        <aside className="play-page__index" aria-label="Play categories">
          {sections.map((section) => (
            <section className="play-page__section" key={section.title}>
              <h2>{section.title}</h2>
              <ul>
                {section.subsections.map((subsection) => {
                  const id = `${section.id}-${slugify(subsection)}`
                  return (
                    <li key={subsection}>
                      <a
                        className={activeSubsection === id ? 'play-page__subsection-link--active' : ''}
                        href={`#${id}`}
                        onClick={(event) => navigateTo(event, id)}
                        aria-current={activeSubsection === id ? 'location' : undefined}
                      >
                        {subsection}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </aside>

        <section className="play-page__gallery" aria-label="Hobby and interest gallery">
          {sections.map((section) => (
            <section className="play-page__gallery-section" id={section.id} key={section.title}>
              <h2>{section.title}</h2>
              {section.subsections.map((subsection) => {
                const subsectionId = slugify(subsection)
                const id = `${section.id}-${subsectionId}`
                const images = playImagesBySubsection[`${section.id}/${subsectionId}`] ?? []
                return (
                  <div className="play-page__subsection" key={subsection}>
                    <h3 id={id}>{subsection}</h3>
                    <div className="play-page__gallery-grid">
                      {images.length > 0
                        ? images.map((image, index) => (
                            <figure
                              className="play-page__image"
                              key={image}
                              data-image={image}
                              data-no-caption={!getImageBlurb(subsection, subsectionId, index)}
                              onMouseEnter={(event) => showImageBlurb(subsection, subsectionId, index, event)}
                              onMouseMove={moveImageBlurb}
                              onMouseLeave={() => setImageHoverLabel(null)}
                            >
                              <img
                                className="play-page__image-file"
                                src={image}
                                alt={`${subsection} image ${index + 1}`}
                                loading="lazy"
                              />
                            </figure>
                          ))
                        : [0, 1].map((item) => (
                            <figure
                              className="play-page__image"
                              key={item}
                              data-no-caption={!getImageBlurb(subsection, subsectionId, item)}
                              onMouseEnter={(event) => showImageBlurb(subsection, subsectionId, item, event)}
                              onMouseMove={moveImageBlurb}
                              onMouseLeave={() => setImageHoverLabel(null)}
                            >
                              <div className="play-page__image-placeholder" role="img" aria-label={`${subsection} image placeholder ${item + 1}`}>
                                <span>image placeholder</span>
                              </div>
                            </figure>
                          ))}
                    </div>
                  </div>
                )
              })}
            </section>
          ))}
        </section>
      </div>
      {imageHoverLabel && (
        <div
          className="play-page__image-hover-label"
          style={{
            left: `${imageHoverLabel.x}px`,
            top: `${imageHoverLabel.y}px`,
          }}
          aria-hidden="true"
        >
          {imageHoverLabel.blurb}
        </div>
      )}
    </main>
  )
}

export default PlayPage
