function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="IPL Matchday home">
          <span className="brand__mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand__name"><strong>IPL</strong> MATCHDAY</span>
        </a>
        <div className="navbar__links">
          <a href="#home">Home</a>
          <a href="#matches">Matches</a>
          <a className="navbar__cta" href="#matches">Book tickets <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
