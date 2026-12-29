import type { Metadata } from 'next'
import Link from 'next/link'
import Photo from '@/components/Photo'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'
import s from './process.module.css'

export const metadata: Metadata = {
  title: 'Our Process',
  description: 'How a Maison Rinūude interior unfolds in Atlanta, from the first conversation to installation week and long-term care.',
}

type Phase = {
  id: string
  name: string
  image: string
  alt: string
  intro: string
  we: string
  you: string
  items: string[]
  cta: { href: string; label: string }
}

const PHASES: Phase[] = [
  {
    id: 'discovery',
    name: 'Discovery',
    image: IMG.living32,
    alt: 'Living room designed by Maison Rinūude',
    intro: 'Every commission begins at the house itself. We walk each room with you, study how the light moves from morning to evening, and listen for how your household actually lives rather than how it is meant to look.',
    we: 'We measure and photograph the home, review architectural drawings, and hold a long conversation about routines, collections, entertaining and the rooms you avoid.',
    you: 'An honest account of what is not working, images that appeal to you, and a sense of the investment you are prepared to make.',
    items: ['Measured site survey and photographic record', 'Written design brief in your own words', 'Preliminary scope and priorities by room'],
    cta: { href: '/contact', label: 'Begin with a Consultation' },
  },
  {
    id: 'proposal',
    name: 'Proposal',
    image: IMG.lighting4,
    alt: 'Statement chandelier lighting',
    intro: 'Before any design fee is committed, you receive a clear proposal. It sets out scope, the package that suits it, a realistic schedule and a budget range for furnishings, so there are no surprises later.',
    we: 'We translate the brief into a fixed design fee, a furnishings budget range and a calendar that accounts for custom lead times.',
    you: 'Review the proposal, ask every question you have, and sign when the scope feels right.',
    items: ['Fixed design fee and payment schedule', 'Furnishings budget range by room', 'Project calendar with key decision dates'],
    cta: { href: '/pricing', label: 'Review Our Packages' },
  },
  {
    id: 'concept',
    name: 'Concept and Design Development',
    image: IMG.furniture4,
    alt: 'Furniture and styling detail',
    intro: 'Here the interior takes shape. We present a concept built on material, proportion and light, then refine it with you through floor plans, elevations, bespoke millwork drawings and full-scale samples.',
    we: 'Space planning, material palettes, lighting layouts, custom furniture drawings and a curated selection of every piece in each room.',
    you: 'Respond to the concept in person, handle the samples, and tell us what feels right and what does not. We revise until it does.',
    items: ['Room-by-room concept presentation', 'Floor plans, elevations and lighting plans', 'Material and finish boards with physical samples', 'Itemized furnishings schedule'],
    cta: { href: '/services', label: 'Explore Our Services' },
  },
  {
    id: 'sourcing',
    name: 'Sourcing and Procurement',
    image: IMG.library4,
    alt: 'Library with built-in shelving',
    intro: 'Most of what we specify is available only through the trade. We order directly from workrooms, ateliers and showrooms, inspect everything on arrival, and manage every delivery so nothing reaches your home until it is right.',
    we: 'Place orders, track lead times, receive and inspect goods at our Atlanta warehouse, and commission artisans for upholstery, stone and cabinetry.',
    you: 'Approve the final schedule and deposits. We handle the rest, and keep you informed of any change in timing.',
    items: ['Purchase orders at trade pricing', 'Quality inspection on receipt', 'Climate-controlled warehousing until install', 'Single consolidated delivery schedule'],
    cta: { href: '/pricing', label: 'See How Furnishings Are Billed' },
  },
  {
    id: 'installation',
    name: 'Installation Week',
    image: IMG.living33,
    alt: 'Living room designed by Maison Rinūude',
    intro: 'A dedicated team arrives with everything at once. Furniture is placed, drapery hung, art mounted and shelves styled, usually within a single week. You walk back into a finished home.',
    we: 'Coordinate movers, installers, upholsterers and art handlers, place each piece, and finish every vignette with books, ceramics and flowers.',
    you: 'Stay away if you can. The reveal is better when everything is in place, and we are glad to host it with you.',
    items: ['Full placement and styling', 'Window treatments hung and tailored', 'Art and mirrors mounted', 'Punch list resolved before we leave'],
    cta: { href: '/portfolio', label: 'See Finished Homes' },
  },
  {
    id: 'care',
    name: 'Care and Follow-up',
    image: IMG.bedroom12,
    alt: 'Bedroom designed by Maison Rinūude',
    intro: 'A finished home continues to change. We return after the first month to adjust, resolve anything that needs attention, and remain available as your family, art and needs evolve.',
    we: 'A walkthrough thirty days after installation, care guidance for every material, and ongoing access through our Finishing Club.',
    you: 'Live in the rooms and tell us what you notice. The best refinements come from daily use.',
    items: ['Follow-up visit and adjustments', 'Care guide for stone, wood and textiles', 'Priority access to future rooms and seasonal refreshes'],
    cta: { href: '/club', label: 'Discover the Finishing Club' },
  },
]

const FAQ = [
  { q: 'How long does a full residence take?', a: 'A single room is typically complete in three to four months. A full home of five to eight rooms runs eight to twelve months, largely governed by the lead times for custom upholstery, stone and cabinetry.' },
  { q: 'How do you approach budget?', a: 'We ask about budget in Discovery and design to it. Furnishings are itemized and you approve each purchase, so the total never moves without your agreement.' },
  { q: 'Do you work outside Atlanta?', a: 'Yes. We work throughout Georgia and regularly travel for second homes in the Carolinas, Florida and the mountains. Travel is billed at cost and agreed beforehand.' },
  { q: 'Can you work with my architect or contractor?', a: 'Always. We join the project early, review drawings, and coordinate with your builder on electrical, millwork and finish schedules. We can also introduce trusted Atlanta trades.' },
  { q: 'Can I keep pieces I already own?', a: 'Of course. Many of our best rooms begin with an inherited chair or a favorite painting. We assess what stays, what is reupholstered and what is retired.' },
  { q: 'What if I want to change something midway?', a: 'Changes are welcome before orders are placed. Once custom work is in production we will tell you plainly what a revision costs in time and money.' },
]

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="A considered path from first conversation to finished home"
        lead="Six phases, each with a clear purpose, a named deliverable and a person you can call. This is how a Maison Rinūude interior is made."
        image={IMG.living34}
        alt="Living room designed by Maison Rinūude"
        ctas={[
          { href: '/contact', label: 'Book a Consultation' },
          { href: '/pricing', label: 'View Pricing', variant: 'ghost' },
        ]}
      />

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Journey</span>
            <h2>One continuous line, six distinct phases</h2>
            <p className="lead">Choose any phase to read how we work. Timelines below are typical and depend on scope and lead times for custom pieces.</p>
          </div>
          <nav className={s.timeline} aria-label="Process phases">
            {PHASES.map(p => <a key={p.id} href={`#${p.id}`}>{p.name}</a>)}
          </nav>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Typical Timelines</span>
            <h2>How long each engagement takes</h2>
          </div>
          <div className={s.rule}>
            <div><h3>The Consultation</h3><p>One two-hour session, with written recommendations delivered within five business days.</p></div>
            <div><h3>The Studio</h3><p>A single room, from Discovery to installation, in roughly three to four months.</p></div>
            <div><h3>The Residence</h3><p>Up to five rooms, typically six to nine months depending on custom lead times.</p></div>
            <div><h3>The Estate</h3><p>Whole-home commissions run nine to eighteen months, often phased around construction.</p></div>
          </div>
          <div className="row" style={{ marginTop: 36 }}>
            <Link href="/pricing" className="btn btn-primary">Compare Packages</Link>
            <Link href="/services" className="link-arrow">What each service includes</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {PHASES.map((p, i) => (
            <article key={p.id} id={p.id} className={`${s.phase} ${i % 2 ? s.phaseRev : ''}`}>
              <Photo src={p.image} alt={p.alt} ratio="r-4x3" />
              <div>
                <span className="eyebrow">Phase</span>
                <h2 className={s.phaseTitle}>{p.name}</h2>
                <p className="lead" style={{ marginTop: 0 }}>{p.intro}</p>
                <div className={s.cols}>
                  <div><h4>What we do</h4><p>{p.we}</p></div>
                  <div><h4>What we need from you</h4><p>{p.you}</p></div>
                </div>
                <div className={s.deliver}>
                  <h4>Deliverables</h4>
                  <ul className="check-list">{p.items.map(t => <li key={t}>{t}</li>)}</ul>
                </div>
                <div style={{ marginTop: 28 }}>
                  <Link href={p.cta.href} className="link-arrow">{p.cta.label}</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <span className="eyebrow">What to Expect</span>
            <h2>Communication without chasing</h2>
            <p className="lead">You should never wonder where your project stands. Every client has one named point of contact and a private project portal showing orders, approvals and the calendar.</p>
            <ul className="check-list" style={{ marginTop: 24 }}>
              <li>A written update every Friday, covering decisions made and decisions pending</li>
              <li>A shared portal with drawings, selections, invoices and delivery dates</li>
              <li>One lead designer who answers your calls and messages within a business day</li>
              <li>Quarterly design reviews on larger commissions</li>
            </ul>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/contact" className="btn btn-outline">Ask About Our Portal</Link>
              <Link href="/about" className="link-arrow">Meet the studio</Link>
            </div>
          </div>
          <Photo src={IMG.furniture5} alt="Furniture and styling detail" ratio="r-5x4" />
        </div>
      </section>

      <section className="section section-white">
        <div className="container split reverse">
          <div>
            <span className="eyebrow">Your Role</span>
            <h2>Decisive, not overwhelmed</h2>
            <p className="lead">The best projects are a conversation. We ask very little of your time, but we ask for it at the right moments.</p>
            <ul className="check-list" style={{ marginTop: 24 }}>
              <li>Share how you live, and what you want each room to do</li>
              <li>Make decisions within the dates we agree together</li>
              <li>Trust the details to us, and tell us early when something feels wrong</li>
              <li>Keep the budget conversation open and candid</li>
            </ul>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/contact" className="btn btn-primary">Share Your Brief</Link>
              <Link href="/journal" className="link-arrow">Read design notes</Link>
            </div>
          </div>
          <Photo src={IMG.dining5} alt="Dining room with a considered table setting" ratio="r-4x3" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>What clients ask before they begin</h2>
          </div>
          <div className="faq" style={{ maxWidth: 820 }}>
            {FAQ.map(f => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
          <div className="row" style={{ marginTop: 32 }}>
            <Link href="/contact" className="btn btn-outline">Ask Us Directly</Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <Photo src={IMG.living35} alt="Living room designed by Maison Rinūude" ratio="r-4x3" />
          <div>
            <span className="eyebrow">In Their Words</span>
            <p className="quote">They made a hundred decisions feel like one conversation. We walked back into a home that already felt like ours.</p>
            <p className="quote-by">Client, The Buckhead Residence</p>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/portfolio/buckhead-residence" className="btn btn-light">See This Project</Link>
              <Link href="/portfolio" className="btn btn-ghost-light">All Projects</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Begin with a single conversation"
        text="Tell us about your home. We will respond within one business day with a clear next step."
        primary={{ href: '/contact', label: 'Book a Consultation' }}
        secondary={{ href: '/pricing', label: 'View Pricing' }}
      />
    </>
  )
}
