'use client'

interface HeroProps {
  onBooking: () => void
  onPackages: () => void
}

export default function Hero({ onBooking, onPackages }: HeroProps) {
  return (
    <section className="hero" id="home">
      <span className="hero-tag">Atlanta · Residential Design</span>
      <h1>
        Interiors designed<br />
        with <em>intention</em>
      </h1>
      <p className="hero-desc">
        Maison Rinūude creates considered, livable interiors for Atlanta&apos;s most
        discerning homes — from full-residence transformations to curated
        single-room studies.
      </p>
      <div className="hero-ctas">
        <button className="btn-primary" onClick={onBooking}>Book a Consultation</button>
        <button className="btn-ghost" onClick={onPackages}>View Packages</button>
      </div>
      <div className="hero-stats">
        <div>
          <div className="hero-stat-num">120+</div>
          <div className="hero-stat-label">Projects Completed</div>
        </div>
        <div>
          <div className="hero-stat-num">12 yr</div>
          <div className="hero-stat-label">In Atlanta Market</div>
        </div>
        <div>
          <div className="hero-stat-num">98%</div>
          <div className="hero-stat-label">Client Satisfaction</div>
        </div>
      </div>
    </section>
  )
}
