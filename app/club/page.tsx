import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import CtaBand from '@/components/CtaBand'
import EnquiryForm from '@/components/EnquiryForm'
import { IMG } from '@/lib/images'
import styles from './club.module.css'

export const metadata: Metadata = {
  title: 'The Finishing Club',
  description: 'An annual membership for Atlanta homeowners: quarterly styling visits, priority scheduling, trade pricing and a concierge for every finishing detail.',
}

const BENEFITS = [
  { t: 'Quarterly styling visit', d: 'A designer visits your home each season to refresh, edit and refine, from rearranging a console to introducing seasonal florals and textiles.' },
  { t: 'Priority scheduling', d: 'Members are placed at the front of our calendar for installations, sourcing appointments and small projects.' },
  { t: 'Trade pricing passed through', d: 'Wholesale pricing from our trade-only vendors is passed to you at cost, with our fee shown separately and clearly.' },
  { t: 'Monthly sourcing digest', d: 'A short, curated note each month with new arrivals, antique finds and studio discoveries chosen for your home.' },
  { t: 'Concierge vendor introductions', d: 'Trusted upholsterers, framers, stone fabricators, painters and art advisors, introduced personally and vetted by us.' },
  { t: 'Twenty-four hour response', d: 'Every message to the studio receives a considered reply within one business day, often sooner.' },
]

const SEASONS = [
  { t: 'Winter', d: 'We review the home after the holidays, edit what has accumulated and plan the year ahead, including any larger pieces with long lead times.' },
  { t: 'Spring', d: 'Lighter textiles, fresh florals and outdoor rooms. Porches, patios and garden rooms receive the same attention as the interior.' },
  { t: 'Summer', d: 'Sourcing season. We travel to showrooms, review fabrics and prepare commissions for autumn delivery.' },
  { t: 'Autumn', d: 'Layers return: throws, lamplight, art and hospitality details ahead of the entertaining season.' },
]

const FOR = [
  'Homeowners who have completed a project and want it to stay beautiful',
  'Busy families who value a trusted second pair of eyes',
  'New residents who want a well-edited home without a full renovation',
  'Collectors who add art, antiques and objects across the year',
]

const FAQS = [
  { q: 'What does membership cost?', a: 'The Finishing Club is 750 dollars per month on an annual membership. After the first six months, you may cancel with thirty days notice.' },
  { q: 'Do I need to have worked with the studio before?', a: 'No. Many members join after a project with us, but we welcome new homeowners too. We begin with a home review to understand your space and priorities.' },
  { q: 'Are purchases included in the fee?', a: 'Furnishings and objects are purchased separately, at trade pricing passed through at cost. Your membership covers our time, visits, sourcing and introductions.' },
  { q: 'How are styling visits scheduled?', a: 'We agree the visits at the start of the year and confirm each one a few weeks ahead. Additional visits can be arranged at a member rate.' },
  { q: 'Can I use the club for a second home?', a: 'Yes, provided it is within our Atlanta service area. We can discuss arrangements for homes elsewhere in Georgia.' },
]

export default function ClubPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="The Finishing Club"
        lead="A year-round design relationship for homes that deserve continued care. Seasonal styling, trade access and a studio on call."
        image={IMG.living6}
        alt="Softly styled living room with layered neutral textiles and a low linen sofa"
        ctas={[{ href: '#join', label: 'Join the club' }, { href: '/pricing', label: 'See all pricing', variant: 'ghost' }]}
      />

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">What it is</span>
            <h2>A designer for the life of your home</h2>
            <p className="lead">A finished home is not a finished story. Seasons change, collections grow and families evolve.</p>
            <p>The Finishing Club keeps our studio close after the installation is complete. Members receive scheduled styling visits, early access to sourcing and a team that already knows their home, their palette and their preferences.</p>
            <div className="row" style={{ marginTop: 24 }}>
              <Link href="#join" className="btn btn-primary">Enquire about membership</Link>
              <Link href="/services" className="link-arrow">Explore our services</Link>
            </div>
          </div>
          <Photo src={IMG.detail5} alt="Styled console with ceramics and fresh stems in a quiet hallway" ratio="r-4x3" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Membership benefits</span>
            <h2>Considered attention, every season</h2>
          </div>
          <div className="grid grid-3">
            {BENEFITS.map(b => (
              <div key={b.t} className="card">
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="#join" className="btn btn-primary">Request an invitation</Link>
            <Link href="/process" className="btn btn-outline">How we work</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">A year with the club</span>
            <h2>The rhythm of the seasons</h2>
          </div>
          <div className={styles.seasons}>
            {SEASONS.map(s => (
              <div key={s.t} className={styles.season}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/portfolio" className="link-arrow">See homes we have styled</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split reverse">
          <Photo src={IMG.bedroom3} alt="Calm primary bedroom with layered bedding and soft lamplight" ratio="r-4x3" />
          <div>
            <span className="eyebrow">Who it is for</span>
            <h2>For homes that are loved and lived in</h2>
            <ul className="check-list">
              {FOR.map(f => <li key={f}>{f}</li>)}
            </ul>
            <div className="row" style={{ marginTop: 24 }}>
              <Link href="/contact" className="btn btn-outline">Talk to the studio</Link>
              <Link href="/about" className="link-arrow">Meet the team</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our members</span>
            <h2>A quietly loyal community</h2>
          </div>
          <div className="grid grid-4">
            <div className="stat"><div className="stat-value">94%</div><div className="stat-label">Renew after year one</div></div>
            <div className="stat"><div className="stat-value">4</div><div className="stat-label">Styling visits each year</div></div>
            <div className="stat"><div className="stat-value">24 hr</div><div className="stat-label">Response time</div></div>
            <div className="stat"><div className="stat-value">$750</div><div className="stat-label">Per month</div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Comparison</span>
            <h2>With the club and without</h2>
          </div>
          <div className={styles.compare}>
            <div className="card card-dark">
              <h3>With the club</h3>
              <ul className="check-list">
                <li>Scheduled seasonal visits from your designer</li>
                <li>Trade pricing on every purchase</li>
                <li>Priority access to installation dates</li>
                <li>A trusted network of craftspeople on call</li>
              </ul>
            </div>
            <div className="card">
              <h3>Without the club</h3>
              <ul className="check-list">
                <li>Projects booked as needed, subject to availability</li>
                <li>Retail pricing or hourly consultation fees</li>
                <li>Vendor searches handled on your own</li>
                <li>Decisions made without a consistent eye</li>
              </ul>
            </div>
          </div>
          <div className="row" style={{ marginTop: 36 }}>
            <Link href="#join" className="btn btn-primary">Join the Finishing Club</Link>
            <Link href="/pricing" className="link-arrow">Compare with project pricing</Link>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container" style={{ maxWidth: 820, textAlign: 'center' }}>
          <p className="quote">The club turned our finished house into a home that keeps improving. Each visit brings something small that makes the whole place feel considered.</p>
          <p className="quote-by">Club member, Buckhead</p>
          <div className="row" style={{ justifyContent: 'center', marginTop: 28 }}>
            <Link href="/portfolio/buckhead-residence" className="btn btn-outline">View the Buckhead Residence</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>About membership</h2>
          </div>
          <div className="faq">
            {FAQS.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="row" style={{ marginTop: 32 }}>
            <Link href="/journal" className="link-arrow">Read the Journal</Link>
          </div>
        </div>
      </section>

      <section className="section" id="join">
        <div className="container split">
          <div>
            <span className="eyebrow">Join</span>
            <h2>Begin your membership</h2>
            <p>Tell us a little about your home. We will arrange a short home review and confirm the details of your year ahead.</p>
            <p className="muted">Annual membership at 750 dollars per month. Cancel after the first six months.</p>
            <Photo src={IMG.living10} alt="Sunlit living room with a curated arrangement of books and objects" ratio="r-4x3" />
          </div>
          <EnquiryForm title="Request an invitation" subtitle="We reply within one business day." defaultService="The Finishing Club" />
        </div>
      </section>

      <CtaBand
        title="Keep your home beautiful, year after year"
        text="Join a studio that stays with you long after installation day."
        primary={{ href: '#join', label: 'Join the club' }}
        secondary={{ href: '/contact', label: 'Speak to the studio' }}
      />
    </>
  )
}
