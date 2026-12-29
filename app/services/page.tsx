import type { Metadata } from 'next'
import Link from 'next/link'
import Photo from '@/components/Photo'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Full-service interior design, single-room design, consultations, bespoke furniture, window treatments, art curation and installation management for Atlanta homes.',
}

const services = [
  {
    t: 'Full-Service Interior Design',
    p: 'A complete design of your home, from architecture and layout to the last lamp. One team draws, sources, manages and installs, so the finished house feels like a single idea.',
    list: ['Space planning and architectural input', 'Material, colour and lighting schemes', 'Custom furniture and millwork design', 'Procurement and contractor coordination'],
    img: IMG.living1, alt: 'Full-service living room design with limestone and oak', link: { href: '/pricing', label: 'View Pricing' },
  },
  {
    t: 'Single-Room Studio Design',
    p: 'For a living room, primary suite or kitchen that needs to be resolved properly. You receive the same drawings and trade access as a full home, scoped to one space.',
    list: ['Concept and furniture plan', 'Specified finishes and fabrics', 'Sourcing and ordering', 'Styled installation'],
    img: IMG.bedroom1, alt: 'Primary bedroom designed as a single-room project', link: { href: '/contact', label: 'Enquire About a Room' },
  },
  {
    t: 'Design Consultation',
    p: 'A focused session on site or by video. We assess the space, edit your pieces and leave you with a written direction you can execute with your own team.',
    list: ['Walkthrough of the home', 'Written recommendations and palette', 'Furniture layout guidance', 'Referrals to trusted trades'],
    img: IMG.living4, alt: 'Designer consultation in a bright Atlanta living room', link: { href: '/contact', label: 'Book a Consultation' },
  },
  {
    t: 'Bespoke Furniture and Sourcing',
    p: 'Sofas, tables and beds made to your measure in Southeastern workrooms, alongside antiques and trade-only pieces that you will not find in a showroom.',
    list: ['Custom upholstery in bouclé, linen and wool', 'Oiled oak and stone tables', 'Antique and vintage sourcing', 'Quality checks before delivery'],
    img: IMG.detail5, alt: 'Bespoke furniture detail with fine upholstery', link: { href: '/pricing', label: 'See What Is Included' },
  },
  {
    t: 'Window Treatments and Lighting',
    p: 'Soft layers and considered light give a room its evening character. We design drapery, shades and fixtures together, so the whole scheme glows rather than glares.',
    list: ['Drapery, Roman shades and sheers', 'Lighting plans and layered scenes', 'Charcoal bronze and blackened steel fixtures', 'Measure, fabricate and hang'],
    img: IMG.living7, alt: 'Room with floor-length drapery and layered lighting', link: { href: '/portfolio', label: 'See Finished Rooms' },
  },
  {
    t: 'Art Curation and Styling',
    p: 'Art makes a house personal. We source from galleries and artists, frame and hang with care, and style shelves, tables and beds until every surface feels intentional.',
    list: ['Gallery and artist introductions', 'Framing and conservation', 'Hanging plans and installation', 'Final styling with books and objects'],
    img: IMG.detail2, alt: 'Styled shelf with art and ceramics', link: { href: '/journal', label: 'Read Styling Notes' },
  },
  {
    t: 'Installation and Project Management',
    p: 'Our project manager runs receiving, contractors and installation week. You step into a home that is complete, styled and ready to live in.',
    list: ['Warehouse receiving and inspection', 'Contractor scheduling and site visits', 'Installation week management', 'Walkthrough and punch list closeout'],
    img: IMG.living10, alt: 'Finished and installed living room ready for the family', link: { href: '/process', label: 'See Our Process' },
  },
]

const clients = [
  { t: 'New build', d: 'We join early to guide finishes, lighting and joinery before the contractor orders anything.' },
  { t: 'Renovation', d: 'We reshape circulation and rework older Inman Park, Decatur and Buckhead homes with respect for what stays.' },
  { t: 'Relocation', d: 'Moving to Atlanta from elsewhere, we furnish and style remotely, so the house is ready on arrival.' },
  { t: 'Second home', d: 'We design lake, mountain and city retreats that are durable, calm and easy to close up.' },
]

const faqs = [
  { q: 'How do we begin?', a: 'Book a consultation. We discuss the home, your timeline and budget, then recommend the service that fits.' },
  { q: 'Do you work outside Atlanta?', a: 'Yes. We regularly design second homes and relocations across the Southeast, with site visits scheduled around key milestones.' },
  { q: 'Can I buy through your trade accounts?', a: 'Design clients receive trade pricing where our vendors allow it, shown transparently in each procurement schedule.' },
  { q: 'How long does a full home take?', a: 'Most residences take eight to fourteen months, depending on construction and the lead times of custom pieces.' },
  { q: 'Do you manage contractors?', a: 'We coordinate with your architect and builder, and can manage trades directly under our project management service.' },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Design services for every stage of the home"
        lead="From a single room to a complete residence, each engagement is led by senior designers with full trade access and a managed installation."
        image={IMG.living2}
        alt="Elegant living room with sculptural seating and layered neutrals"
        ctas={[
          { href: '/contact', label: 'Book a Consultation' },
          { href: '/pricing', label: 'View Pricing', variant: 'ghost' },
        ]}
      />

      <section className="section section-white">
        <div className="container split">
          <div className="stack">
            <span className="eyebrow">Overview</span>
            <h2>Seven ways to work with the studio</h2>
            <p className="lead">Choose the level of support your home requires. Each service uses the same standard of drawing, specification and craft, and can grow into a full engagement later.</p>
            <div className="row">
              <Link href="/pricing" className="btn btn-primary">Compare Fees</Link>
              <Link href="/portfolio" className="link-arrow">Browse Projects</Link>
            </div>
          </div>
          <Photo src={IMG.detail1} alt="Close detail of textured fabrics and oak in a finished interior" ratio="r-4x3" />
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.t} className={`section ${i % 2 === 0 ? 'section-alt' : 'section-white'}`}>
          <div className={`container split${i % 2 === 1 ? ' reverse' : ''}`}>
            <Photo src={s.img} alt={s.alt} ratio="r-4x3" />
            <div className="stack">
              <h2>{s.t}</h2>
              <p className="lead">{s.p}</p>
              <ul className="check-list">
                {s.list.map(l => <li key={l}>{l}</li>)}
              </ul>
              <div className="row">
                <Link href={s.link.href} className="btn btn-outline">{s.link.label}</Link>
                <Link href="/contact" className="link-arrow">Start a Conversation</Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who We Work With</span>
            <h2>Homes at every beginning</h2>
          </div>
          <div className="grid grid-4">
            {clients.map(c => (
              <div key={c.t} className="card">
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="/contact" className="btn btn-primary">Tell Us About Your Home</Link>
            <Link href="/about" className="link-arrow">Meet the Studio</Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <div className="stack">
            <span className="eyebrow">Materials and Trade Access</span>
            <h2>Materials chosen for how they age</h2>
            <p className="lead">Honed limestone, oiled oak, lime plaster, bouclé, wool and charcoal metals. We specify materials that soften with use, and we source them through trade accounts that give you quality and value.</p>
            <ul className="check-list">
              <li>Samples reviewed in your own light</li>
              <li>Trade pricing shared openly</li>
              <li>Custom workrooms across the Southeast</li>
              <li>Antique dealers and gallery introductions</li>
            </ul>
            <div className="row">
              <Link href="/club" className="btn btn-light">Join the Finishing Club</Link>
              <Link href="/journal" className="btn btn-ghost-light">Material Notes</Link>
            </div>
          </div>
          <Photo src={IMG.detail8} alt="Close view of natural stone, oak and textured plaster materials" ratio="r-4x3" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <Photo src={IMG.kitchen2} alt="Kitchen with stone surfaces and oak cabinetry on a managed install" ratio="r-4x3" />
          <div className="stack">
            <span className="eyebrow">Our Process</span>
            <h2>A clear path from first call to final styling</h2>
            <p className="lead">We begin with discovery and concept, move through design development and procurement, and finish with a managed installation. You always know what is decided, what is ordered and what arrives next.</p>
            <div className="row">
              <Link href="/process" className="btn btn-primary">Explore the Process</Link>
              <Link href="/pricing" className="link-arrow">Fees and Packages</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Frequently asked</h2>
          </div>
          <div className="faq">
            {faqs.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="row" style={{ marginTop: 32 }}>
            <Link href="/contact" className="btn btn-outline">Ask Us Something Else</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <p className="quote">
              From the first walkthrough to the final styling, everything was handled. The house is calm, warm and unmistakably ours.
            </p>
            <div className="quote-by">Homeowners, Alpharetta</div>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/portfolio/alpharetta-estate" className="btn btn-outline">See the Alpharetta Estate</Link>
            </div>
          </div>
          <Photo src={IMG.exterior1} alt="Exterior of a finished Alpharetta estate" ratio="r-4x3" />
        </div>
      </section>

      <CtaBand
        title="Let us design the home you want to come back to"
        text="Share your plans and timeline. We will recommend the right service and outline next steps."
        primary={{ href: '/contact', label: 'Book a Consultation' }}
        secondary={{ href: '/pricing', label: 'View Pricing' }}
      />
    </>
  )
}
