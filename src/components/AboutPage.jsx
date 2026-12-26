import './AboutPage.css'

function AboutPage() {
  return (
    <main className="about-page">
      <h1 className="about-page__heading">
        about <span lang="zh">我</span>
      </h1>

      <div className="about-page__layout">
        <section className="about-page__portrait" aria-label="Portrait">
          <h2 className="about-page__name about-page__name--top">vina hu</h2>

          <div className="about-page__photo">
            <div className="about-page__photo-placeholder">
              <span>mahjong picture of me</span>
            </div>
            <span className="about-page__star" aria-hidden="true">★</span>
          </div>

          <h2 className="about-page__name about-page__name--bottom">(胡玥佳依)</h2>
        </section>

        <section className="about-page__copy" aria-label="About Yina">
          <p>
            hi! i'm yina—a computer science student, artist, and creator at heart.
            i want to explore the intersection of technology and art to build
            products that serve real people :)
          </p>
          <p>
            i've always been an artist—doodling, crafting, designing, but i've
            also always loved logic and problem solving. my love for art + stem
            brought me to computer science—technological innovation blended with
            artistic creativity.
          </p>
          <p>
            my mission is to bring humanity to computer science, design for users,
            and add more whimsy to the everyday &lt;3
          </p>

          <p>other things i love:</p>
          <ul>
            <li>knitting, sewing, &amp; crocheting my own clothes</li>
            <li>handmade ceramics</li>
            <li>vlogging &amp; poetry (a sentimental girl at heart)</li>
            <li>matcha lattes &amp; sweet treats</li>
            <li>fun interactive software</li>
          </ul>
        </section>
      </div>
    </main>
  )
}

export default AboutPage
