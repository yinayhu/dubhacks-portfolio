import MahjongTable from './MahjongTable'
import './LandingPage.css'

function LandingPage({ onRevisitIntro }) {
  return (
    <section className="landing-page-content" id="about">
      <button
        className="landing-page-content__revisit"
        type="button"
        onClick={onRevisitIntro}
      >
        &larr; revisit intro
      </button>
      <h1 className="landing-page-content__heading">
        here&rsquo;s what i bring to the table:
      </h1>

      <div className="landing-page-content__composition">
        <img
          className="landing-page-content__star landing-page-content__star--work"
          id="landing-star-work"
          src="/assets/landing/landing_work.png"
          alt=""
        />
        <img
          className="landing-page-content__star landing-page-content__star--team"
          id="landing-star-team"
          src="/assets/landing/landing_team.png"
          alt=""
        />
        <img
          className="landing-page-content__star landing-page-content__star--detail"
          id="landing-star-detail"
          src="/assets/landing/landing_detail.png"
          alt=""
        />
        <img
          className="landing-page-content__star landing-page-content__star--whimsy"
          id="landing-star-whimsy"
          src="/assets/landing/landing_whimsy.png"
          alt=""
        />

        <MahjongTable />
      </div>

      <div className="landing-page-content__footer">
        <p>skills/programs/languages list:</p>
        <p>scroll to learn more about me &amp; my projects!</p>
      </div>
    </section>
  )
}

export default LandingPage
