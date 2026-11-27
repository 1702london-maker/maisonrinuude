'use client'

export default function Nav() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="nav">
      <span className="nav-logo">Maison Rinūude</span>
      <ul className="nav-links">
        <li><a href="#process" onClick={e => { e.preventDefault(); scrollTo('process') }}>Process</a></li>
        <li><a href="#packages" onClick={e => { e.preventDefault(); scrollTo('packages') }}>Packages</a></li>
        <li><a href="#estimator" onClick={e => { e.preventDefault(); scrollTo('estimator') }}>Estimator</a></li>
        <li>
          <a
            href="#booking"
            className="nav-cta"
            onClick={e => { e.preventDefault(); scrollTo('booking') }}
          >
            Book a Call
          </a>
        </li>
      </ul>
    </nav>
  )
}
