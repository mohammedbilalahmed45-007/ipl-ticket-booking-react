function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow--one" aria-hidden="true" />
      <div className="hero-glow hero-glow--two" aria-hidden="true" />
      <div className="hero-content page-shell">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> THE SEASON. THE STADIUM. THE ROAR.</p>
          <h1>Every match is<br />a <span>moment.</span></h1>
          <p className="hero-description">
            Your front-row seat to the biggest cricket show on earth.
            Find your match and be part of the action.
          </p>
          <a className="primary-button" href="#matches">
            Book your tickets <span aria-hidden="true">→</span>
          </a>
          <div className="hero-proof">
            <span className="proof-stars" aria-label="Five stars">★★★★★</span>
            <span>Cricket, live and unforgettable</span>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="stadium-ring stadium-ring--outer" />
          <div className="stadium-ring stadium-ring--inner" />
          <div className="hero-ball">
            <span className="hero-ball__seam" />
          </div>
          <div className="hero-art__label">
            <span>THE GAME</span>
            <strong>IS ON</strong>
          </div>
          <span className="hero-art__spark hero-art__spark--one">✦</span>
          <span className="hero-art__spark hero-art__spark--two">✦</span>
        </div>
      </div>
      <div className="hero-bottom page-shell">
        <span>INDIAN PREMIER LEAGUE</span>
        <span className="hero-bottom__line" />
        <span>ONE GAME. A MILLION HEARTBEATS.</span>
      </div>
    </section>
  )
}

export default Hero
