import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'
import { PROJECTS } from '@/lib/projects'
import PortfolioGrid from './PortfolioGrid'
import s from './portfolio.module.css'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Residences, estates and penthouses designed by Maison Rinūude across Atlanta, Buckhead, Alpharetta and beyond.',
}

const ROOMS = [
  { cls: s.t1, src: IMG.living1, label: 'Living rooms', alt: 'Living room with bouclé seating and limestone fireplace' },
  { cls: s.t2, src: IMG.kitchen1, label: 'Kitchens', alt: 'Kitchen with honed stone island and oiled oak cabinetry' },
  { cls: s.t3, src: IMG.bedroom3, label: 'Primary suites', alt: 'Primary bedroom with linen drapery and plaster walls' },
  { cls: s.t4, src: IMG.detail2, label: 'Details', alt: 'Sculptural lamp and ceramic detail on a console' },
  { cls: s.t5, src: IMG.living7, label: 'Skyline rooms', alt: 'Penthouse living room with charcoal anchors and city glass' },
  { cls: s.t6, src: IMG.detail4, label: 'Libraries', alt: 'Reading corner with a lounge chair and layered rug' },
  { cls: s.t7, src: IMG.bedroom2, label: 'Guest rooms', alt: 'Guest bedroom in bone linen and smoked oak' },
]

export default function PortfolioPage() {
  const featured = PROJECTS.find(p => p.slug === 'alpharetta-estate') ?? PROJECTS[0]

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Homes we have designed across Atlanta"
        lead="Residences, estates and penthouses shaped around the people who live in them, from Buckhead to Alpharetta."
        image={IMG.living5}
        alt="Generously proportioned living room by Maison Rinūude with limestone and oak"
        ctas={[
          { href: '/contact', label: 'Begin Your Project' },
          { href: '/process', label: 'How We Work', variant: 'ghost' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className={s.intro}>
            <span className="eyebrow">The work</span>
            <h2>Quiet rooms, built to last</h2>
            <p className="lead">
              Every home here began with a conversation about how the family actually lives. We then spent months on
              the unseen decisions: trade-only sourcing, custom millwork, plaster finishes and a single, carefully
              managed installation week.
            </p>
          </div>
          <div className={s.stats}>
            <div className="stat"><div className="stat-value">120+</div><div className="stat-label">Homes completed</div></div>
            <div className="stat"><div className="stat-value">14</div><div className="stat-label">Years in Atlanta</div></div>
            <div className="stat"><div className="stat-value">40+</div><div className="stat-label">Trade workrooms</div></div>
            <div className="stat"><div className="stat-value">1 week</div><div className="stat-label">Typical installation</div></div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Selected projects</span>
            <h2>Browse by type of home</h2>
            <p className="lead">Filter the collection, then open any project for the full story, scope and materials.</p>
          </div>
          <PortfolioGrid projects={PROJECTS} />
          <div className="row" style={{ marginTop: 48 }}>
            <Link href="/contact" className="btn btn-primary">Discuss Your Home</Link>
            <Link href="/pricing" className="btn btn-outline">View Investment Levels</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Photo src={featured.hero} alt={`Exterior of ${featured.title} in ${featured.location}`} ratio="r-4x3" />
          <div>
            <span className="eyebrow">Featured project</span>
            <h2>{featured.title}</h2>
            <p className="lead">{featured.story[0]}</p>
            <p className="lead">{featured.story[1]}</p>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href={`/portfolio/${featured.slug}`} className="btn btn-primary">Read the Full Story</Link>
              <Link href="/services" className="link-arrow">Our design services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Rooms we design</span>
            <h2>From the first room to the last detail</h2>
            <p className="lead">A glimpse across living spaces, kitchens, suites and the small objects that hold a room together.</p>
          </div>
          <div className={s.mosaic}>
            {ROOMS.map(r => (
              <figure key={r.label} className={`${s.tile} ${r.cls}`}>
                <Photo src={r.src} alt={r.alt} sizes="(max-width: 900px) 100vw, 50vw" />
                <figcaption>{r.label}</figcaption>
              </figure>
            ))}
          </div>
          <div className={s.linkRow}>
            <Link href="/services" className="link-arrow">Explore our services</Link>
            <Link href="/journal" className="link-arrow">Read the journal</Link>
            <Link href="/club" className="link-arrow">Join the Club</Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Client voices</span>
            <h2>What our clients say</h2>
          </div>
          <div className="grid grid-2">
            <div className="card card-dark">
              <p className="quote">We had stopped believing the house could feel this calm. The installation week was the most seamless thing we have ever witnessed.</p>
              <div className="quote-by">Homeowners, Buckhead</div>
            </div>
            <div className="card card-dark">
              <p className="quote">Every piece was made for us. Guests ask where things are from and the honest answer is that you cannot buy them.</p>
              <div className="quote-by">Homeowners, Alpharetta</div>
            </div>
          </div>
          <div className="row" style={{ marginTop: 36 }}>
            <Link href="/about" className="btn btn-ghost-light">Meet the Studio</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Our approach</span>
            <h2>Considered from the first sketch</h2>
            <p className="lead">
              We design in phases: discovery, concept, specification, procurement and installation. You see every
              material in person before it is ordered, and one project manager owns the schedule from first drawing
              to final styling.
            </p>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/process" className="btn btn-primary">See Our Process</Link>
              <Link href="/services" className="btn btn-outline">Our Services</Link>
            </div>
          </div>
          <Photo src={IMG.studio1} alt="Designers reviewing material samples and drawings in the studio" ratio="r-4x3" />
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className={s.strip}>
            <div>
              <h3>Start your project</h3>
              <p className="muted">Tell us about your home and we will respond within two working days.</p>
            </div>
            <div className="row">
              <Link href="/contact" className="btn btn-primary">Book a Consultation</Link>
              <Link href="/pricing" className="btn btn-outline">See Pricing</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let us design the home you have imagined"
        text="Begin with a private consultation in our Atlanta studio or at your residence."
      />
    </>
  )
}
