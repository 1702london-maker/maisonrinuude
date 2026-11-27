'use client'

import { useState, useRef } from 'react'

const PACKAGES = [
  {
    name: 'The Studio',
    tagline: 'Single-room transformation with full design direction.',
    price: '$4,500',
    rooms: '1 room',
    badge: null,
    featured: false,
    features: ['Concept development', 'Space planning', 'Curated FF&E selections', 'Two revision rounds', 'Vendor coordination'],
  },
  {
    name: 'The Residence',
    tagline: 'Full-home design for principal living areas.',
    price: '$18,000',
    rooms: 'Up to 5 rooms',
    badge: 'Most Popular',
    featured: true,
    features: ['Everything in Studio', 'Full-home concept board', 'Custom furniture sourcing', 'Contractor liaison', 'Installation oversight', 'Post-install walkthrough'],
  },
  {
    name: 'The Estate',
    tagline: 'Comprehensive design management for the whole property.',
    price: '$32,000',
    rooms: 'Unlimited rooms',
    badge: null,
    featured: false,
    features: ['Everything in Residence', 'Architectural detailing', 'Trade-only purchasing', 'Dedicated project manager', 'Monthly site visits', 'Two-year follow-up service'],
  },
  {
    name: 'The Consultation',
    tagline: 'Expert direction for the self-directed client.',
    price: '$850',
    rooms: '2-hour session',
    badge: null,
    featured: false,
    features: ['On-site walkthrough', 'Written design brief', 'Vendor recommendations', 'Layout guidance', 'Follow-up call'],
  },
]

const ROOMS = [
  { name: 'Living Room', low: 4500, high: 8000 },
  { name: 'Primary Suite', low: 5000, high: 10000 },
  { name: 'Kitchen', low: 6000, high: 14000 },
  { name: 'Dining Room', low: 3500, high: 7000 },
  { name: 'Home Office', low: 3000, high: 6000 },
  { name: 'Guest Bedroom', low: 2500, high: 5000 },
  { name: 'Primary Bath', low: 4000, high: 9000 },
  { name: 'Outdoor Living', low: 5000, high: 12000 },
  { name: 'Foyer / Entry', low: 2000, high: 4500 },
]

const ADDONS = [
  { name: 'Art Curation', price: 'From $1,200', desc: 'Sourcing original works and prints through our gallery partners to complete your space.' },
  { name: 'Styling & Accessories', price: 'From $800', desc: 'Final-layer styling: books, objects, greenery, and curated accents for the photoshoot-ready finish.' },
  { name: 'Window Treatments', price: 'From $950', desc: 'Custom drapery, shades, and hardware design, measured and installed.' },
  { name: 'Lighting Design', price: 'From $1,500', desc: 'Full fixture plan including ambient, task, and accent layers with trade sourcing.' },
  { name: 'Color Consultation', price: '$650', desc: 'Whole-home palette strategy with paint specifications and finish recommendations.' },
  { name: 'Virtual Design', price: 'From $1,100', desc: 'Remote-first design package with 3D renders and a complete purchasing guide.' },
]

const COMPARE_ROWS = [
  { feature: 'Initial consultation', studio: true, residence: true, estate: true },
  { feature: 'Space planning & layout', studio: true, residence: true, estate: true },
  { feature: 'Full concept presentation', studio: false, residence: true, estate: true },
  { feature: 'Custom furniture sourcing', studio: false, residence: true, estate: true },
  { feature: 'Trade-only purchasing', studio: false, residence: false, estate: true },
  { feature: 'Contractor liaison', studio: false, residence: true, estate: true },
  { feature: 'Dedicated project manager', studio: false, residence: false, estate: true },
  { feature: 'Post-install walkthrough', studio: false, residence: true, estate: true },
  { feature: 'Two-year follow-up service', studio: false, residence: false, estate: true },
]

function formatRange(low: number, high: number) {
  return `$${(low / 1000).toFixed(0)}k – $${(high / 1000).toFixed(0)}k`
}

export default function HomePage() {
  const [selectedRooms, setSelectedRooms] = useState<Set<number>>(new Set())
  const [modalPkg, setModalPkg] = useState<string | null>(null)
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', service: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState('')
  const bookingRef = useRef<HTMLElement>(null)

  const toggleRoom = (i: number) => {
    setSelectedRooms(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const totalLow = Array.from(selectedRooms).reduce((s, i) => s + ROOMS[i].low, 0)
  const totalHigh = Array.from(selectedRooms).reduce((s, i) => s + ROOMS[i].high, 0)

  const scrollToBooking = () => bookingRef.current?.scrollIntoView({ behavior: 'smooth' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setSubmitted(true)
        showToast('Your enquiry has been received.')
      } else {
        showToast('Something went wrong. Please try again.')
      }
    } catch {
      showToast('Something went wrong. Please try again.')
    }
    setSubmitting(false)
  }

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 4000)
  }

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <span className="nav-logo">Maison Rinūude</span>
        <ul className="nav-links">
          <li><a href="#process">Process</a></li>
          <li><a href="#packages">Packages</a></li>
          <li><a href="#estimator">Estimator</a></li>
          <li><a href="#booking" className="nav-cta">Book a Call</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <span className="hero-tag">Atlanta · Residential Design</span>
        <h1>Interiors designed<br />with <em>intention</em></h1>
        <p className="hero-desc">
          Maison Rinūude creates considered, livable interiors for Atlanta's most discerning homes — from full-residence transformations to curated single-room studies.
        </p>
        <div className="hero-ctas">
          <button className="btn-primary" onClick={scrollToBooking}>Book a Consultation</button>
          <button className="btn-ghost" onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}>View Packages</button>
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

      {/* PROCESS */}
      <section className="process" id="process">
        <div className="section-label">How We Work</div>
        <h2 className="section-heading">A considered process,<br />from first call to final install</h2>
        <div className="process-steps">
          {[
            { n: '01', title: 'Discovery Call', body: 'We learn your vision, lifestyle, and budget — no pressure, no obligation.' },
            { n: '02', title: 'Design Proposal', body: 'A tailored scope and investment outline delivered within 48 hours.' },
            { n: '03', title: 'Concept & Sourcing', body: 'Mood boards, space plans, and curated selections presented in a studio session.' },
            { n: '04', title: 'Procurement', body: 'We handle every order, track every shipment, resolve every issue.' },
            { n: '05', title: 'Installation Day', body: 'Our team manages the reveal from delivery to final styling.' },
          ].map(s => (
            <div className="process-step" key={s.n}>
              <div className="step-num">{s.n}</div>
              <div className="step-title">{s.title}</div>
              <p className="step-body">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="packages" id="packages">
        <div className="section-label">Investment</div>
        <h2 className="section-heading">Design packages</h2>
        <p className="section-sub">Transparent, all-inclusive pricing. No hourly surprises — just a clear investment in your home.</p>
        <div className="packages-grid">
          {PACKAGES.map(pkg => (
            <div className={`pkg${pkg.featured ? ' featured' : ''}`} key={pkg.name}>
              {pkg.badge && <span className="pkg-badge">{pkg.badge}</span>}
              <div className="pkg-name">{pkg.name}</div>
              <p className="pkg-tagline">{pkg.tagline}</p>
              <div className="pkg-price">{pkg.price}</div>
              <div className="pkg-rooms">{pkg.rooms}</div>
              <hr className="pkg-divider" />
              <ul className="pkg-features">
                {pkg.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <button className="btn-pkg" onClick={() => { setModalPkg(pkg.name); scrollToBooking() }}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARE */}
      <section className="compare">
        <div className="section-label">Compare</div>
        <h2 className="section-heading">What's included</h2>
        <table className="compare-table">
          <thead>
            <tr>
              <th></th>
              <th><span className="pkg-col-head">Studio</span></th>
              <th className="featured-col"><span className="pkg-col-head">Residence</span></th>
              <th><span className="pkg-col-head">Estate</span></th>
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map(r => (
              <tr key={r.feature}>
                <td>{r.feature}</td>
                <td>{r.studio ? <span className="check">✓</span> : <span className="dash">—</span>}</td>
                <td className="featured-col">{r.residence ? <span className="check">✓</span> : <span className="dash">—</span>}</td>
                <td>{r.estate ? <span className="check">✓</span> : <span className="dash">—</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ESTIMATOR */}
      <section className="estimator" id="estimator">
        <div className="section-label">Budget Tool</div>
        <h2 className="section-heading">Room-by-room estimator</h2>
        <p className="section-sub">Select the rooms you'd like to transform to build a preliminary investment range.</p>
        <div className="estimator-layout">
          <div className="estimator-rooms">
            <div className="room-label">Select rooms</div>
            <div className="room-grid">
              {ROOMS.map((r, i) => (
                <button
                  key={r.name}
                  className={`room-btn${selectedRooms.has(i) ? ' active' : ''}`}
                  onClick={() => toggleRoom(i)}
                >
                  <span className="room-btn-name">{r.name}</span>
                  <span className="room-btn-range">{formatRange(r.low, r.high)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="estimator-panel">
            <div className="panel-label">Your selection</div>
            <div className="panel-rooms-list">
              {selectedRooms.size === 0
                ? <p className="panel-empty">No rooms selected yet.</p>
                : Array.from(selectedRooms).map(i => (
                  <div className="panel-room-item" key={i}>
                    <span>{ROOMS[i].name}</span>
                    <span>{formatRange(ROOMS[i].low, ROOMS[i].high)}</span>
                  </div>
                ))
              }
            </div>
            {selectedRooms.size > 0 && (
              <>
                <hr className="panel-divider" />
                <div className="panel-total-label">Estimated Investment</div>
                <div className="panel-total">${(totalLow / 1000).toFixed(0)}k – ${(totalHigh / 1000).toFixed(0)}k</div>
                <p className="panel-note">Design fees only. Furniture & materials billed separately.</p>
                <button className="btn-enquire-panel" onClick={scrollToBooking}>Enquire Now</button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="addons" id="addons">
        <div className="section-label">Enhancements</div>
        <h2 className="section-heading">Add-on services</h2>
        <div className="addons-grid">
          {ADDONS.map(a => (
            <div className="addon" key={a.name}>
              <div className="addon-name">{a.name}</div>
              <div className="addon-price">{a.price}</div>
              <p className="addon-desc">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINISHING CLUB */}
      <section className="club" id="club">
        <div className="club-inner">
          <div>
            <div className="section-label" style={{ color: 'rgba(255,255,255,0.3)' }}>Membership</div>
            <h2 className="club-heading">The Finishing Club</h2>
            <p className="club-body">
              An ongoing design relationship for the home that keeps evolving. Seasonal updates, priority access, and a dedicated design eye — always.
            </p>
            <div className="club-price">$750<span style={{ fontSize: '18px' }}>/mo</span></div>
            <p className="club-price-note">Annual membership · Cancel anytime after 6 months</p>
            <ul className="club-perks">
              <li>Quarterly styling refresh visit</li>
              <li>Priority scheduling on new rooms</li>
              <li>Trade pricing passed through</li>
              <li>Monthly sourcing digest</li>
              <li>Concierge vendor introductions</li>
              <li>24-hr email response guarantee</li>
            </ul>
            <button className="btn-primary" onClick={scrollToBooking}>Join the Club</button>
          </div>
          <div>
            <div className="club-stats">
              <div className="club-stats-title">Member Benefits</div>
              {[
                { label: 'Average annual savings', val: '$4,200+' },
                { label: 'Trade discount passed through', val: '15–40%' },
                { label: 'Response time guarantee', val: '24 hrs' },
                { label: 'Members currently enrolled', val: '24' },
              ].map(s => (
                <div className="club-stat-row" key={s.label}>
                  <span className="club-stat-label">{s.label}</span>
                  <span className="club-stat-val">{s.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking" id="booking" ref={bookingRef}>
        <div className="booking-inner">
          <div>
            <h2 className="booking-heading">Begin your<br /><em style={{ fontStyle: 'italic' }}>design journey</em></h2>
            <p className="booking-body">
              Tell us about your project and we'll follow up within one business day to schedule a complimentary discovery call.
            </p>
            <div className="availability-note">
              <span className="avail-dot"></span>
              Accepting new projects for Q1 2025
            </div>
          </div>
          <div>
            {submitted ? (
              <div className="form-success">
                <div className="form-success-icon">✦</div>
                <div className="form-success-msg">Thank you for reaching out.</div>
                <p className="form-success-sub">We'll be in touch within one business day.</p>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <div className="form-title">Enquiry Form</div>
                <div className="form-2col">
                  <div className="form-row">
                    <label>First Name</label>
                    <input required value={formData.firstName} onChange={e => setFormData(p => ({ ...p, firstName: e.target.value }))} />
                  </div>
                  <div className="form-row">
                    <label>Last Name</label>
                    <input required value={formData.lastName} onChange={e => setFormData(p => ({ ...p, lastName: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <label>Email Address</label>
                  <input type="email" required value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="form-row">
                  <label>Phone</label>
                  <input type="tel" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} />
                </div>
                <div className="form-row">
                  <label>Service Interest</label>
                  <select value={formData.service} onChange={e => setFormData(p => ({ ...p, service: e.target.value }))}>
                    <option value="">Select a package</option>
                    <option>The Consultation</option>
                    <option>The Studio</option>
                    <option>The Residence</option>
                    <option>The Estate</option>
                    <option>The Finishing Club</option>
                    <option>Add-on Service</option>
                  </select>
                </div>
                <div className="form-row">
                  <label>Tell us about your project</label>
                  <textarea value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} placeholder="Describe your space, goals, and timeline..." />
                </div>
                <button className="btn-submit" type="submit" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Enquiry'}
                </button>
                <p className="form-note">We respond within one business day.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <div className="footer-logo">Maison Rinūude</div>
          <div className="footer-tagline">Design + Decorating · Atlanta</div>
        </div>
        <div>
          <div className="footer-col-title">Services</div>
          <ul className="footer-links">
            <li>Full-Service Design</li>
            <li>Single-Room Projects</li>
            <li>The Finishing Club</li>
            <li>Virtual Design</li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Studio</div>
          <ul className="footer-links">
            <li>Atlanta, Georgia</li>
            <li>By appointment only</li>
            <li>studio@maisonrinuude.com</li>
          </ul>
        </div>
      </footer>
      <div className="footer-bottom">
        <span>© 2025 Maison Rinūude. All rights reserved.</span>
        <span>Privacy Policy · Terms</span>
      </div>

      {/* TOAST */}
      <div className={`toast${toast ? ' show' : ''}`}>{toast}</div>
    </>
  )
}
