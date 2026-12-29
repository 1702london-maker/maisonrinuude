import type { Metadata } from 'next'
import Link from 'next/link'
import Photo from '@/components/Photo'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Maison Rinūude is an Atlanta residential interior design studio working across Buckhead, Inman Park, Alpharetta and Midtown. Meet the studio, our principles and our trade partners.',
}

const values = [
  { t: 'Considered', d: 'Every room begins with how the household lives, then moves to proportion, light and material. Nothing is added until it earns its place.' },
  { t: 'Collaborative', d: 'Clients are part of the design conversation from the first walkthrough. We present clearly, edit honestly and decide together.' },
  { t: 'Craft', d: 'We favour honed limestone, oiled oak, lime plaster and hand-finished metals, made by workrooms we know by name.' },
  { t: 'Care', d: 'We protect your schedule, budget and home. Installation week is managed down to the last cushion and the last picture hook.' },
]

const team = [
  { n: 'Adaeze Okonkwo', r: 'Founder and Principal Designer', b: 'Leads concept, architecture and client direction on every residence. Previously designed hospitality interiors before opening the studio in Atlanta.', img: IMG.portrait1 },
  { n: 'Julian Mercer', r: 'Director of Design', b: 'Oversees drawings, millwork detailing and specification. Known for resolving difficult plans in older Inman Park and Decatur homes.', img: IMG.portrait2 },
  { n: 'Camille Laurent', r: 'Head of Sourcing and Procurement', b: 'Manages trade accounts, antique dealers and custom workrooms, and keeps lead times honest from order through delivery.', img: IMG.studio1 },
  { n: 'Marcus Bell', r: 'Project and Installation Manager', b: 'Coordinates contractors, receiving and the install week, so every piece arrives, fits and is styled as drawn.', img: IMG.detail9 },
]

const trade = [
  { t: 'Workrooms and upholsterers', d: 'Custom sofas, banquettes and bedheads are built by small Southeastern workrooms, with frames inspected before fabric is cut.' },
  { t: 'Millworkers and cabinetmakers', d: 'Oak joinery, library walls and kitchens are drawn in-house and built by craftsmen who visit site before fabrication begins.' },
  { t: 'Stone and plaster', d: 'Honed limestone, marble slabs and lime plaster are selected in person, with samples held in your light before anything is cut.' },
  { t: 'Lighting and metalwork', d: 'Charcoal bronze, blackened steel and hand-blown glass fixtures are specified for the room, then commissioned and tested.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The Studio"
        title="A quiet studio for considered homes"
        lead="Maison Rinūude designs residences in Atlanta that feel calm, layered and entirely personal, from the first drawing to the final styled shelf."
        image={IMG.living3}
        alt="Calm living room with limestone fireplace and linen seating designed by Maison Rinūude"
        ctas={[
          { href: '/contact', label: 'Book a Consultation' },
          { href: '/portfolio', label: 'View Our Work', variant: 'ghost' },
        ]}
      />

      <section className="section section-white">
        <div className="container split">
          <Photo src={IMG.portrait1} alt="Portrait of the founder and principal designer of Maison Rinūude" ratio="r-3x4" />
          <div className="stack">
            <span className="eyebrow">Our Story</span>
            <h2>Designed slowly, lived in for decades</h2>
            <p className="lead">
              The studio was founded in Atlanta after years designing hospitality interiors, where every detail is tested by daily use. That discipline now shapes our private residences: rooms that look composed and still welcome a family, a dog and a Sunday crowd.
            </p>
            <p className="lead">
              We take on a small number of homes each year, from Buckhead estates to Inman Park townhomes, so the principals stay close to every decision.
            </p>
            <div className="row">
              <Link href="/portfolio" className="btn btn-primary">Explore the Portfolio</Link>
              <Link href="/process" className="link-arrow">See How We Work</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Philosophy</span>
            <h2>What guides every project</h2>
          </div>
          <div className="grid grid-4">
            {values.map(v => (
              <div key={v.t} className="card">
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="/services" className="btn btn-outline">Our Services</Link>
            <Link href="/pricing" className="link-arrow">Understand Our Fees</Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="grid grid-4">
            <div className="stat"><div className="stat-value">Over 120</div><div className="stat-label">Residences completed</div></div>
            <div className="stat"><div className="stat-value">Over 60</div><div className="stat-label">Trade partners</div></div>
            <div className="stat"><div className="stat-value">Eight</div><div className="stat-label">Atlanta neighbourhoods served</div></div>
            <div className="stat"><div className="stat-value">Most</div><div className="stat-label">Clients return for a second home</div></div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Team</span>
            <h2>The people behind the rooms</h2>
            <p className="lead">A small, senior studio. You work directly with the designers who draw, source and install your home.</p>
          </div>
          <div className="grid grid-4">
            {team.map(m => (
              <div key={m.n} className="media-card">
                <Photo src={m.img} alt={`${m.n}, ${m.r} at Maison Rinūude`} ratio="r-3x4" sizes="(max-width: 900px) 100vw, 25vw" />
                <h3>{m.n}</h3>
                <div className="meta">{m.r}</div>
                <p>{m.b}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="/contact" className="btn btn-primary">Meet the Studio</Link>
            <Link href="/journal" className="link-arrow">Read the Journal</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Trade Partners</span>
            <h2>Made by people we know</h2>
            <p className="lead">Our access to workrooms, stone yards and antique dealers is built over years. It means better pricing, truer quality and furniture no retail floor will show you.</p>
          </div>
          <div className="split">
            <div className="grid grid-2">
              {trade.map(t => (
                <div key={t.t} className="card">
                  <h3>{t.t}</h3>
                  <p>{t.d}</p>
                </div>
              ))}
            </div>
            <Photo src={IMG.detail5} alt="Craftsman detail of upholstery and joinery from a trade workroom" ratio="r-4x3" />
          </div>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="/services" className="btn btn-outline">Bespoke Furniture and Sourcing</Link>
            <Link href="/club" className="link-arrow">Join the Finishing Club</Link>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid grid-3">
            <Photo src={IMG.kitchen1} alt="Kitchen with oiled oak cabinetry and stone worktops" ratio="r-4x3" />
            <Photo src={IMG.bedroom3} alt="Restful bedroom with bouclé headboard and soft linen" ratio="r-4x3" />
            <Photo src={IMG.detail3} alt="Detail of plaster wall and sculptural lighting" ratio="r-4x3" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div className="stack">
            <span className="eyebrow">Recognition</span>
            <h2>Press and publications</h2>
            <p className="lead">Our work has been featured in regional and trade publications covering Southern interiors, architecture and craft. Selected projects are available to editors on request.</p>
            <div className="row">
              <Link href="/journal" className="btn btn-primary">Visit the Journal</Link>
              <Link href="/contact" className="link-arrow">Press Enquiries</Link>
            </div>
          </div>
          <div>
            <span className="eyebrow">Service Area</span>
            <div className="row" style={{ marginTop: 8 }}>
              {SITE.neighborhoods.map(n => <span key={n} className="tag">{n}</span>)}
            </div>
            <p className="lead">Based in {SITE.city}, we travel for second homes and relocations across the Southeast.</p>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container split">
          <Photo src={IMG.living6} alt="Finished family living room in Atlanta with layered neutral textures" ratio="r-4x3" />
          <div>
            <p className="quote">
              They listened longer than any designer we had met, and the house now feels like us on our best day. Installation week was seamless.
            </p>
            <div className="quote-by">Homeowners, Buckhead</div>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/portfolio/buckhead-residence" className="btn btn-outline">See This Residence</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Begin with a conversation about your home"
        text="Tell us about the house, the household and the way you want it to feel. We will advise on scope and next steps."
        primary={{ href: '/contact', label: 'Book a Consultation' }}
        secondary={{ href: '/portfolio', label: 'View Our Work' }}
      />
    </>
  )
}
