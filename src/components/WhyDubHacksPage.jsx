import { useState } from 'react'
import './WhyDubHacksPage.css'

const tiles = [
  {
    id: 'dh',
    label: 'why DH',
    heading: 'why dubhacks?',
    placeholder: 'dubhacks picture / logo',
  },
  {
    id: 'design',
    label: 'why design',
    heading: 'why design?',
    placeholder: 'design picture placeholder',
  },
  {
    id: 'tech',
    label: 'why tech',
    heading: 'why tech?',
    placeholder: 'tech picture placeholder',
  },
]

const tileCopy = {
  dh: [
    `dubhacks '26 was my first hackathon ever, and it was a great
    experience! i loved the adorable theme, art, and design that branded
    the entire event, as well as the intuitive user-facing interfaces that
    made such a large event flow smoothly.`,
    `being in leadership in high school has taught me the beauty of being
    part of such a hardworking, passionate, supportive community, working
    together behind the scenes to bring such an amazing event to life :)`,
    `my experience made me want to be a part of the team that makes this all
    happen, helping empower the next generation of builders and creators.`,
  ],
  design: [
    `when i first saw the dubhacks website, i fell in love. i was in awe with
    the fun, playful design--interactive elements, intricate easter eggs, and 
    personable characters--that was also intuitive for users.`,
    `i've always loved art, graphic design, and making events engaging through
    visuals. i want to use my creative skills in brand and product design,
    focused on creating a cohesive brand identity instead of just isolated
    graphics.`,
    `design team is the perfect place for me to help build products that foster
    community, design intuitive & functional systems, and bring whimsy to the 
    little moments.`,
  ],
  tech: [
    `tech (and logistics) are the backbone of user experience at such a large
    event, and i was constantly blown away at how intuitive the software was--
    the prize checkout, the judging system, even the discord bots all helped
    streamline complicated processes.`,
    `seeing these systems in play made me even more interested in designing
    systems made for real people to use.`,
    `i'm passionate about exploring how humanity intersects with technology,
    so the opportunity to branch out of isolated frontend projects and code
    full-stack systems tailored to improving real users' experience is perfect
    for me!`,
  ],
}

function WhyDubHacksPage() {
  const [frontTile, setFrontTile] = useState('dh')
  const activeTile = tiles.find((tile) => tile.id === frontTile)

  return (
    <section className="why-dh" id="why-dh" aria-labelledby="why-dh-heading">
      <div className="why-dh__copy" aria-live="polite">
        <h1 id="why-dh-heading">
          <span lang="zh">目标</span> {activeTile.heading}
        </h1>

        <div className="why-dh__paragraphs">
          {tileCopy[frontTile].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="why-dh__visual" aria-label="Why DubHacks tiles">
        <p className="why-dh__prompt">click each tile<br />to learn more!</p>
        <div className="why-dh__stack">
          {tiles.map((tile) => (
            <button
              type="button"
              key={tile.id}
              className={`why-dh__tile why-dh__tile--${tile.id}${
                frontTile === tile.id ? ' why-dh__tile--front' : ''
              }`}
              onClick={() => setFrontTile(tile.id)}
              aria-pressed={frontTile === tile.id}
              aria-label={`Bring ${tile.label} tile to the front`}
            >
              <span className="why-dh__tile-placeholder">{tile.placeholder}</span>
            </button>
          ))}

          {tiles.map((tile) => (
            <button
              type="button"
              key={`${tile.id}-star`}
              className={`why-dh__star why-dh__star--${tile.id}${
                frontTile === tile.id ? ' why-dh__star--active' : ''
              }`}
              onClick={() => setFrontTile(tile.id)}
              aria-label={`Bring ${tile.label} tile to the front`}
            >
              {tile.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyDubHacksPage
