import type { Metadata } from 'next'
import Link from 'next/link'
import Photo from '@/components/Photo'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'
import { PROJECTS } from '@/lib/projects'
import styles from './home.module.css'

export const metadata: Metadata = {
  title: 'Maison Rinūude | Luxury Interior Design in Atlanta',
  description:
    'Maison Rinūude is an Atlanta residential interior design studio creating calm, richly layered homes in Buckhead, Inman Park, Alpharetta and Midtown.',
}

const stats = [
  { value: '140+', label: 'Homes completed' },
  { value: '12 years', label: 'Designing in Atlanta' },
  { value: '60+', label: 'Trade workrooms and makers' },
  { value: '94%', label: 'Clients who refer us' },
]

const services = [
  {
    title: 'Full-Service Design',
    text: 'Architecture-level planning, every finish, furnishing and light fitting specified, purchased and installed for the whole home.',
    href: '/services',
    cta: 'Explore full-service',
  },
  {
    title: 'Single-Room Studio',
    text: 'A complete scheme for one room that matters most: the primary suite, a living room, a library or a dining space.',
    href: '/services',
    cta: 'Explore the studio',
  },
  {
    title: 'Consultation',
    text: 'Two focused hours in your home with a senior designer, followed by a written direction for palette, layout and budget.',
    href: '/pricing',
    cta: 'See consultation fees',
  },
  {
    title: 'Bespoke Furniture and Sourcing',
    text: 'Sofas, tables and cabinetry made to your dimensions in North Carolina and Italian workrooms, bought at trade pricing.',
    href: '/services',
    cta: 'View sourcing',
  },
  {
    title: 'Installation and Styling',
    text: 'One coordinated week in which the house is delivered, placed, hung, dressed and photographed ready to live in.',
    href: '/process',
    cta: 'See installation week',
  },
]

const reasons = [
  'Trade access to more than sixty workrooms, mills and stone yards, passed on at studio pricing',
  'One point of contact, a named project manager from first walkthrough to final styling',
  'Installation week: the whole home delivered, placed and dressed in five working days',
  'Two-year care: annual visits, repairs and re-styling included after handover',
]

const steps = [
  { title: 'Discovery', text: 'We walk the home, listen to how you live and agree a clear brief and budget.' },
  { title: 'Concept', text: 'Layouts, palette, material boards and a first look at the key rooms.' },
  { title: 'Sourcing', text: 'Furniture, lighting and finishes selected, priced and ordered through the trade.' },
  { title: 'Installation', text: 'Delivery, placement, art hanging and styling completed in a single week.' },
  { title: 'Care', text: 'Walkthrough at handover, then two years of follow-up visits and support.' },
]

const testimonials = [
  {
    q: 'They kept every promise about timing and budget, and the house still feels like ours. Nothing is showy, everything is considered.',
    by: 'Caroline, Buckhead',
  },
  {
    q: 'Our Inman Park townhome kept its brick and heart-pine character, yet it feels entirely new. The installation week was seamless.',
    by: 'Marcus, Inman Park',
  },
  {
    q: 'Forty vendors, one project manager, no chaos. I have never seen a build this size run so quietly.',
    by: 'Priya, Alpharetta',
  },
]

const articles = [
  {
    slug: 'planning-a-whole-home-palette',
    title: 'How to plan a whole-home palette',
    text: 'Start with light, stone and wood, then add colour in layers rather than rooms.',
    img: IMG.detail4,
    alt: 'Soft neutral living room with layered textiles',
  },
  {
    slug: 'trade-only-sourcing-explained',
    title: 'Trade-only sourcing explained',
    text: 'What the trade actually is, why it matters, and what it saves on a full home.',
    img: IMG.detail1,
    alt: 'Hand-finished furniture detail in a showroom',
  },
  {
    slug: 'preparing-your-home-for-installation-week',
    title: 'Preparing your home for installation week',
    text: 'A short checklist for access, storage and what to keep clear before delivery day.',
    img: IMG.living9,
    alt: 'Bright empty living space ready for furnishing',
  },
]

const faqs = [
  {
    q: 'Where do you work?',
    a: 'Primarily in Atlanta and its neighbourhoods, including Buckhead, Inman Park, Midtown, Sandy Springs, Roswell and Alpharetta. We travel across Georgia and the Southeast for select commissions.',
  },
  {
    q: 'What does a project typically cost?',
    a: 'Design fees are set per scope and published on our pricing page. Furnishings are purchased at trade pricing and itemised transparently, so you always see what each piece costs.',
  },
  {
    q: 'How long does a whole-home project take?',
    a: 'Most homes take between six and ten months from concept approval to installation week. Estates with architectural work run longer, and we agree a timeline before we begin.',
  },
  {
    q: 'Can you work with furniture and art we already own?',
    a: 'Yes. We catalogue what you love, restore or reupholster where it makes sense, and design the new pieces around it.',
  },
  {
    q: 'Do you offer a smaller engagement?',
    a: 'A single-room studio project or a two-hour consultation is a good first step, and many clients extend into a full home afterwards.',
  },
]

export default function HomePage() {
  const featured = [...PROJECTS]
    .sort((a, b) => parseInt(b.size.replace(/,/g, ''), 10) - parseInt(a.size.replace(/,/g, ''), 10))
    .slice(0, 3)

  return (
    <>
      <PageHero
        tall
        eyebrow="Residential interior design, Atlanta"
        title="Interiors for Atlanta's finest homes"
        lead="Calm, richly layered rooms in limestone, oiled oak and wool, designed, sourced and installed by a single studio."
        image={IMG.living1}
        alt="Serene living room with limestone fireplace and bouclé seating"
        ctas={[
          { href: '/contact', label: 'Book a Consultation' },
          { href: '/portfolio', label: 'View Portfolio', variant: 'ghost' },
        ]}
      />

      <section className={styles.strip}>
        <div className="container">
          <div className="grid grid-4">
            {stats.map(s => (
              <div className="stat" key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="stack">
            <span className="eyebrow">The studio</span>
            <h2>Homes that feel quiet, generous and entirely yours</h2>
            <p className="lead">
              Maison Rinūude designs private residences for families who value restraint. We work in honed limestone,
              hand-troweled plaster, bouclé and charcoal metals, and we never repeat a room.
            </p>
            <p className="lead">
              From a historic Inman Park townhome to an eleven-thousand-square-foot Alpharetta estate, every project is
              led by a senior designer and delivered by one project manager.
            </p>
            <div className="row">
              <Link href="/about" className="btn btn-primary">Meet the Studio</Link>
              <Link href="/process" className="link-arrow">How we work</Link>
            </div>
          </div>
          <div className={styles.mosaic}>
            <Photo src={IMG.living2} alt="Layered neutral sitting room with sculptural lighting" ratio="r-3x4" className={styles.mosaicTall} />
            <Photo src={IMG.detail2} alt="Curated vignette of ceramics on an oak console" ratio="r-1x1" />
            <Photo src={IMG.bedroom1} alt="Primary bedroom with linen bedding and soft daylight" ratio="r-1x1" />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Selected work</span>
            <h2>Recent residences across Atlanta</h2>
            <p className="lead">A look at three homes, each designed around the way the family lives.</p>
          </div>
          <div className="grid grid-3">
            {featured.map(p => (
              <Link key={p.slug} href={`/portfolio/${p.slug}`} className="media-card">
                <Photo src={p.hero} alt={`${p.title}, ${p.location}`} ratio="r-4x3" />
                <div className="meta">{p.location} | {p.size}</div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </Link>
            ))}
          </div>
          <div className={styles.sectionFoot}>
            <Link href="/portfolio" className="btn btn-outline">View the Full Portfolio</Link>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Services</span>
            <h2>A level of service for every kind of home</h2>
            <p className="lead">Begin with a conversation or commission the entire house. The standard of craft is the same.</p>
          </div>
          <div className="grid grid-3">
            {services.map(s => (
              <div className={`card ${styles.serviceCard}`} key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <Link href={s.href} className="link-arrow">{s.cta}</Link>
              </div>
            ))}
            <div className={`card card-dark ${styles.serviceCard}`}>
              <div>
                <h3>Not sure where to start?</h3>
                <p>Tell us about the home and we will recommend the right engagement.</p>
              </div>
              <Link href="/contact" className="btn btn-light btn-sm">Speak with a Designer</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split reverse">
          <div className="stack">
            <span className="eyebrow">The difference</span>
            <h2>Designed with the discipline of a build</h2>
            <p className="lead">
              A beautiful room is the visible part. Behind it sit purchasing, scheduling and quality control that most
              studios hand to the client.
            </p>
            <ul className="check-list">
              {reasons.map(r => <li key={r}>{r}</li>)}
            </ul>
            <div className="row">
              <Link href="/services" className="btn btn-primary">Our Services</Link>
              <Link href="/pricing" className="link-arrow">Understand pricing</Link>
            </div>
          </div>
          <Photo src={IMG.kitchen1} alt="Kitchen with honed stone counters and charcoal cabinetry" ratio="r-4x3" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our process</span>
            <h2>From first walkthrough to the final cushion</h2>
          </div>
          <div className={styles.steps}>
            {steps.map(s => (
              <div className={styles.step} key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className={styles.sectionFoot}>
            <Link href="/process" className="btn btn-outline">See the Full Process</Link>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container grid grid-3">
          <Photo src={IMG.living6} alt="Dining room with oak table and linen drapery" ratio="r-3x4" />
          <Photo src={IMG.bedroom3} alt="Restful bedroom in tonal greys" ratio="r-3x4" />
          <Photo src={IMG.detail3} alt="Close view of plaster wall and brushed metal sconce" ratio="r-3x4" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Client words</span>
            <h2>Trusted by Atlanta families</h2>
          </div>
          <div className={styles.quotes}>
            {testimonials.map(t => (
              <figure className={styles.quoteBlock} key={t.by}>
                <blockquote className="quote">{t.q}</blockquote>
                <figcaption className="quote-by">{t.by}</figcaption>
              </figure>
            ))}
          </div>
          <div className={`${styles.sectionFoot} center row`}>
            <Link href="/portfolio" className="link-arrow">Read the project stories</Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className={styles.clubGrid}>
            <div>
              <span className="eyebrow">The Finishing Club</span>
              <h2>Ongoing care for a home you have already finished</h2>
              <p className="lead">
                A private membership for Maison Rinūude homes: seasonal restyling, priority access to new trade pieces
                and a designer on call.
              </p>
              <ul className={`check-list ${styles.clubPerks}`}>
                <li>Seasonal visits to refresh textiles, florals and art</li>
                <li>First look at limited workroom pieces</li>
                <li>Priority scheduling for repairs and additions</li>
              </ul>
              <div className="row">
                <Link href="/club" className="btn btn-light">Discover the Club</Link>
                <Link href="/contact" className="btn btn-ghost-light">Ask About Membership</Link>
              </div>
            </div>
            <Photo src={IMG.living7} alt="Evening living room lit by lamps and a low fire" ratio="r-4x3" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Journal</span>
            <h2>Notes from the studio</h2>
            <p className="lead">Practical guidance on materials, sourcing and living with design.</p>
          </div>
          <div className="grid grid-3">
            {articles.map(a => (
              <Link key={a.title} href={`/journal/${a.slug}`} className="media-card">
                <Photo src={a.img} alt={a.alt} ratio="r-4x3" />
                <div className={styles.articleMeta}>Journal</div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Link>
            ))}
          </div>
          <div className={styles.sectionFoot}>
            <Link href="/journal" className="btn btn-outline">Read the Journal</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Questions</span>
            <h2>Before you begin</h2>
          </div>
          <div className={`faq ${styles.faqWrap}`}>
            {faqs.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className={`${styles.sectionFoot} center row`}>
            <Link href="/contact" className="link-arrow">Ask us something else</Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let us begin with a conversation"
        text="Share a little about your home and we will arrange a private consultation at the property."
        primary={{ href: '/contact', label: 'Book a Consultation' }}
        secondary={{ href: '/portfolio', label: 'View Our Work' }}
      />
    </>
  )
}
