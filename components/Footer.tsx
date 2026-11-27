const SERVICES = [
  'Full-Service Design',
  'Single-Room Projects',
  'The Finishing Club',
  'Virtual Design',
]

const STUDIO = [
  'Atlanta, Georgia',
  'By appointment only',
  'studio@maisonrinuude.com',
]

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div>
          <div className="footer-logo">Maison Rinūude</div>
          <div className="footer-tagline">Design + Decorating · Atlanta</div>
        </div>

        <div>
          <div className="footer-col-title">Services</div>
          <ul className="footer-links">
            {SERVICES.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>

        <div>
          <div className="footer-col-title">Studio</div>
          <ul className="footer-links">
            {STUDIO.map(s => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </footer>

      <div className="footer-bottom">
        <span>© 2025 Maison Rinūude. All rights reserved.</span>
        <span>Privacy Policy · Terms</span>
      </div>
    </>
  )
}
