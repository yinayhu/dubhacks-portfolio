import './App.css'

function App() {
  return (
    <div className="landing-page">
      <nav className="navigation" aria-label="Primary navigation">
        <a className="brand" href="#">Northstar</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main className="hero">
        <p className="eyebrow">Creative studio</p>
        <h1>Ideas made clear.</h1>
        <p className="subtitle">
          We create thoughtful digital experiences that help ambitious brands
          connect, communicate, and grow.
        </p>
        <a className="cta" href="#work">Explore our work</a>
      </main>
    </div>
  )
}

export default App
