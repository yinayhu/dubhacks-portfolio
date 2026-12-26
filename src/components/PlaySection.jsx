import './PlaySection.css'
import Footer from './Footer'

function PlaySection() {
  return (
    <section className="play-section" id="play">
      <div className="play-section__arrow" aria-hidden="true">
        ↓
      </div>

      <div className="play-section__content">
        <div className="play-section__copy">
          <h2 className="play-section__title">
            <span lang="zh">玩</span>
            <span>play</span>
          </h2>
          <p>thank you for being here :)</p>
          <p>play a while and make your own mahjong tile!</p>
        </div>

        <div className="play-section__art-area">
          <div className="play-section__placeholder" role="img" aria-label="Placeholder for play doodle artwork">
            <span>Play artwork placeholder</span>
          </div>
          <p className="play-section__doodle-note" aria-hidden="true">
            ← doodle here!
          </p>
        </div>
      </div>

      <Footer />
    </section>
  )
}

export default PlaySection
