import Link from 'next/link'
import { NAV_LINKS, SITE } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">{SITE.name}</div>
            <p>{SITE.tagline}. Residential interior design for discerning homes across Atlanta and North Georgia.</p>
            <form className="footer-news" action="/contact">
              <input type="email" name="email" placeholder="Email for the journal" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              {NAV_LINKS.slice(0, 4).map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              {NAV_LINKS.slice(4).map(l => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/contact">Book a Consultation</Link></li>
            </ul>
          </div>
          <div>
            <h4>Visit</h4>
            <ul>
              <li>{SITE.city}</li>
              <li>By appointment</li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={`tel:${SITE.phone.replace(/[^\d]/g, '')}`}>{SITE.phone}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 {SITE.name}. All rights reserved.</span>
          <span>Serving {SITE.neighborhoods.slice(0, 5).join(', ')} and beyond</span>
        </div>
      </div>
    </footer>
  )
}
