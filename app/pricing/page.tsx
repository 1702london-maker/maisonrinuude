import type { Metadata } from 'next'
import Link from 'next/link'
import Photo from '@/components/Photo'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'
import Estimator from './Estimator'
import s from './pricing.module.css'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent design fees for Atlanta interior design: consultation, single room, residence and estate packages, plus add-on services.',
}

const PACKAGES = [
  { name: 'The Consultation', price: '$850', sub: 'Two-hour session', featured: false, cta: 'Book a Consultation', items: ['Two hours in your home with a senior designer', 'Written recommendations within five business days', 'Paint, finish and layout guidance', 'Credit toward a larger package within 60 days'] },
  { name: 'The Studio', price: '$4,500', sub: 'One room', featured: false, cta: 'Start a Room', items: ['Concept, plans and elevations', 'Full furnishings and lighting specification', 'Trade sourcing and procurement', 'Installation and styling day'] },
  { name: 'The Residence', price: '$18,000', sub: 'Up to five rooms', featured: true, cta: 'Begin Your Residence', items: ['Whole-home design cohesion', 'Custom millwork and furniture drawings', 'Window treatments and lighting design', 'Installation week with full styling', 'Thirty-day follow-up visit'] },
  { name: 'The Estate', price: '$32,000', sub: 'Unlimited rooms', featured: false, cta: 'Discuss an Estate', items: ['Every room, indoors and out', 'Architect and builder coordination', 'Art curation and collection planning', 'Phased installation and seasonal refresh', 'Complimentary Finishing Club year'] },
]

const ROWS: [string, boolean[]][] = [
  ['Site visit and measured survey', [true, true, true, true]],
  ['Concept and mood boards', [false, true, true, true]],
  ['Floor plans and elevations', [false, true, true, true]],
  ['Trade sourcing and pricing', [false, true, true, true]],
  ['Custom millwork drawings', [false, false, true, true]],
  ['Installation and styling', [false, true, true, true]],
  ['Builder and architect coordination', [false, false, true, true]],
  ['Art curation', [false, false, false, true]],
  ['Finishing Club membership', [false, false, false, true]],
]

const ADDONS = [
  { name: 'Art Curation', from: 'From $1,200', text: 'Sourcing original works from Southern galleries and emerging artists, framed and hung to your plan.' },
  { name: 'Styling', from: 'From $800', text: 'Books, ceramics, florals and layered objects, arranged to finish each room.' },
  { name: 'Window Treatments', from: 'From $950', text: 'Linen drapery, Roman shades and motorized systems, measured and installed by our workroom.' },
  { name: 'Lighting Design', from: 'From $1,500', text: 'Layered lighting plans from sconces to dimmers, coordinated with your electrician.' },
  { name: 'Color Consultation', from: '$650', text: 'A tested palette for plaster, paint and trim, sampled on your walls in your light.' },
  { name: 'Virtual Design', from: 'From $1,100', text: 'Complete design direction delivered remotely, for homes outside Atlanta or on tight timelines.' },
]

const FAQ = [
  { q: 'What is the payment schedule?', a: 'Design fees are billed in three parts: half at signing, a quarter at concept approval and the balance at the start of procurement. Furnishings are invoiced separately as orders are placed.' },
  { q: 'Is a deposit required?', a: 'Yes. Design fees begin with a deposit that reserves your place in our calendar. Furnishings carry deposits of fifty to seventy percent, set by each workroom.' },
  { q: 'Do I receive trade pricing?', a: 'We pass through trade pricing where agreements allow, and itemize every purchase so you see exactly what each piece costs. Our compensation is the design fee and a transparent handling charge.' },
  { q: 'Can fees be applied if I upgrade packages?', a: 'The Consultation fee is credited toward any larger package signed within sixty days, and a Studio can be upgraded to a Residence with the fee already paid applied.' },
  { q: 'What happens if the project grows?', a: 'We re-scope in writing before any additional work begins. You are never billed for work you have not approved.' },
]

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear fees for considered design"
        lead="Four packages and a handful of specialist services, each priced openly, so the investment is understood before the first sketch."
        image={IMG.living5}
        alt="Elegant living room with sculptural lighting and limestone surfaces in an Atlanta residence"
        ctas={[
          { href: '/contact', label: 'Book a Consultation' },
          { href: '/process', label: 'See Our Process', variant: 'ghost' },
        ]}
      />

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Packages</span>
            <h2>Choose the scale of your project</h2>
            <p className="lead">Design fees cover our time, drawings and project management. Furnishings are quoted separately and approved by you.</p>
          </div>
          <div className={s.pkgs}>
            {PACKAGES.map(p => (
              <div key={p.name} className={`card ${s.pkg} ${p.featured ? `card-dark ${s.feat}` : ''}`}>
                <span className={s.sub}>{p.sub}</span>
                <h3>{p.name}</h3>
                <div className={s.price}>{p.price}</div>
                <ul className="check-list">{p.items.map(i => <li key={i}>{i}</li>)}</ul>
                <Link href="/contact" className={`btn ${p.featured ? 'btn-light' : 'btn-outline'}`}>{p.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Compare</span>
            <h2>What each package includes</h2>
          </div>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead>
                <tr><th scope="col">Service</th>{PACKAGES.map(p => <th key={p.name} scope="col">{p.name}</th>)}</tr>
              </thead>
              <tbody>
                {ROWS.map(([label, v]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {v.map((x, i) => <td key={i} className={x ? s.yes : s.no}>{x ? 'Included' : 'Not included'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="row" style={{ marginTop: 32 }}>
            <Link href="/contact" className="btn btn-primary">Find My Package</Link>
            <Link href="/services" className="link-arrow">Read the full service list</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Room Estimator</span>
            <h2>Build an estimate room by room</h2>
            <p className="lead">Select the rooms you are considering to see an indicative design fee range. We confirm a fixed fee after Discovery.</p>
          </div>
          <Estimator />
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Add-on Services</span>
            <h2>Specialist work, priced individually</h2>
          </div>
          <div className={s.addons}>
            {ADDONS.map(a => (
              <div key={a.name} className={s.addon}>
                <span className={`${s.sub}`}>{a.from}</span>
                <h3>{a.name}</h3>
                <p>{a.text}</p>
                <Link href="/contact" className="link-arrow">Enquire</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Photo src={IMG.detail3} alt="Hand-finished linen drapery and oiled oak side table in soft daylight" ratio="r-4x3" />
          <div>
            <span className="eyebrow">Finishing Club</span>
            <h2>Ongoing care for $750 per month</h2>
            <p className="lead">For clients who want their home to keep evolving: seasonal refreshes, styling visits, sourcing on request and priority access to our calendar.</p>
            <ul className="check-list" style={{ marginTop: 24 }}>
              <li>Quarterly styling visits to your home</li>
              <li>Sourcing for new pieces at trade pricing</li>
              <li>Priority scheduling for new rooms</li>
            </ul>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/club" className="btn btn-outline">Explore the Club</Link>
              <Link href="/contact" className="link-arrow">Join the waitlist</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Understanding Your Investment</span>
            <h2>What is and is not included</h2>
          </div>
          <div className={s.two}>
            <div>
              <h3>Included in design fees</h3>
              <ul className="check-list" style={{ marginTop: 16 }}>
                <li>Design concept, drawings and specifications</li>
                <li>Sourcing, ordering and tracking of every item</li>
                <li>Project portal and weekly updates</li>
                <li>Installation coordination and styling</li>
              </ul>
            </div>
            <div>
              <h3>Billed separately</h3>
              <ul className="check-list" style={{ marginTop: 16 }}>
                <li>Furniture, lighting, rugs, art and accessories, at trade pricing</li>
                <li>Contractors, painters, electricians and installers</li>
                <li>Freight, warehousing and white-glove delivery</li>
                <li>Travel beyond metro Atlanta, billed at cost</li>
              </ul>
            </div>
          </div>
          <p className="lead" style={{ maxWidth: 720, marginTop: 32 }}>Furnishings are invoiced from an itemized schedule you approve. Nothing is ordered until you have signed off on the piece, the price and the lead time.</p>
          <div className="row" style={{ marginTop: 28 }}>
            <Link href="/process" className="btn btn-primary">Read the Full Process</Link>
            <Link href="/portfolio" className="link-arrow">Browse finished homes</Link>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Fees and payment</h2>
          </div>
          <div className="faq" style={{ maxWidth: 820 }}>
            {FAQ.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
          <div className="row" style={{ marginTop: 32 }}>
            <Link href="/contact" className="btn btn-outline">Request a Written Proposal</Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let us shape a proposal around your home"
        text="Share the rooms and the timeline. We will return a clear scope, fee and calendar within one business day."
        primary={{ href: '/contact', label: 'Book a Consultation' }}
        secondary={{ href: '/portfolio', label: 'View Our Work' }}
      />
    </>
  )
}
