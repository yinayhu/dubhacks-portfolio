import './IntroPage.css'

function IntroPage({ onEnter, isTransitioning }) {
  return (
    <main className={`intro-page${isTransitioning ? ' intro-page--transitioning' : ''}`}>
      <div className="intro-page__content">
        <h1 className="intro-page__heading">hi, my name is</h1>

        <div className="intro-page__name">
          <img
            className="intro-page__letter intro-page__letter--y"
            src="/assets/intro/intro_Y.png"
            alt="Y"
          />
          <img
            className="intro-page__letter intro-page__letter--i"
            src="/assets/intro/intro_I.png"
            alt="I"
          />
          <img
            className="intro-page__letter intro-page__letter--n"
            src="/assets/intro/intro_N.png"
            alt="N"
          />
          <img
            className="intro-page__letter intro-page__letter--a"
            src="/assets/intro/intro_A.png"
            alt="A"
          />
        </div>

        <p className="intro-page__description">
          exploring the intersection of technology and art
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
