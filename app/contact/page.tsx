import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import CtaBand from '@/components/CtaBand'
import EnquiryForm from '@/components/EnquiryForm'
import { IMG } from '@/lib/images'
import { SITE } from '@/lib/site'
import styles from './contact.module.css'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Begin a conversation with our Atlanta interior design studio. Book a discovery call, studio visit or on-site walkthrough.',
}

const AFTER = [
  { t: 'We read every enquiry personally', d: 'A senior member of the studio reviews your message and replies within one business day.' },
  { t: 'A short conversation', d: 'We discuss your home, your goals and your timeline, and tell you honestly whether we are the right fit.' },
  { t: 'A tailored proposal', d: 'If we are aligned, you receive a clear scope, fee structure and timeline, with no hidden charges.' },
  { t: 'Your design begins', d: 'We schedule your first working session and introduce the team who will care for your home.' },
]

const TYPES = [
  { t: 'Discovery Call', d: 'Thirty minutes by phone or video to talk through your ideas and see how we might help.' },
  { t: 'Studio Visit', d: 'Visit our Atlanta studio to handle fabrics, stone and finishes, and review portfolio work in person.' },
  { t: 'On-site Walkthrough', d: 'We visit your home to assess light, proportion and possibilities, with notes to take away.' },
]

const FAQS = [
  { q: 'Is the first conversation free?', a: 'Yes. The discovery call carries no charge or obligation. Studio visits and walkthroughs are arranged as part of The Consultation service.' },
  { q: 'What size of project do you take on?', a: 'We work on single rooms through to whole homes and estates. Our pricing page outlines each service in detail.' },
  { q: 'Do you work outside Atlanta?', a: 'Our focus is metro Atlanta. For second homes elsewhere in Georgia, please enquire and we will advise.' },
  { q: 'How soon can we begin?', a: 'Calendars vary through the year. We will give you an honest start window during your first conversation.' },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let us talk about your home"
        lead="Tell us what you are imagining. We will take it from there."
        image={IMG.living3}
        alt="Elegant entry hall with a sculptural console and soft natural light"
        ctas={[{ href: '#enquire', label: 'Send an enquiry' }, { href: '/portfolio', label: 'View our work', variant: 'ghost' }]}
      />

      <section className="section">
        <div className={`container ${styles.layout}`}>
          <div id="enquire">
            <EnquiryForm title="Begin the conversation" subtitle="We reply within one business day." />
          </div>
          <div>
            <span className="eyebrow">The studio</span>
            <h2>Find us in Atlanta</h2>
            <div className={styles.detail}><div className="meta">Location</div>{SITE.city}</div>
            <div className={styles.detail}><div className="meta">Email</div><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div className={styles.detail}><div className="meta">Telephone</div><a href={`tel:${SITE.phone.replace(/[^0-9+]/g, '')}`}>{SITE.phone}</a></div>
            <div className={styles.detail}><div className="meta">Hours</div>{SITE.hours}</div>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/pricing" className="btn btn-outline">View pricing</Link>
              <Link href="/club" className="link-arrow">The Finishing Club</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">After you enquire</span>
            <h2>What happens next</h2>
          </div>
          <div className="grid grid-4">
            {AFTER.map(a => (
              <div key={a.t} className="card">
                <h3>{a.t}</h3>
                <p>{a.d}</p>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 36 }}>
            <Link href="/process" className="btn btn-primary">Read our full process</Link>
            <Link href="/services" className="link-arrow">Explore services</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Ways to begin</span>
            <h2>Choose a consultation</h2>
          </div>
          <div className="grid grid-3">
            {TYPES.map(t => (
              <div key={t.t} className="card">
                <h3>{t.t}</h3>
                <p>{t.d}</p>
                <div style={{ marginTop: 18 }}>
                  <Link href="#enquire" className="link-arrow">Request a {t.t}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <span className="eyebrow">Neighbourhoods</span>
            <h2>Homes we serve</h2>
            <p>We design across metro Atlanta and know the architecture, light and rhythm of each neighbourhood.</p>
            <div className={styles.tags}>
              {SITE.neighborhoods.map(n => <span key={n} className="tag">{n}</span>)}
            </div>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/portfolio/buckhead-residence" className="btn btn-outline">See a Buckhead home</Link>
              <Link href="/journal" className="link-arrow">Read the Journal</Link>
            </div>
          </div>
          <div className={styles.mapBlock}>
            <Photo src={IMG.exterior1} alt="Elegant Atlanta residence exterior at dusk with warm lit windows" ratio="r-4x3" />
            <div className={styles.mapCap}>
              <h3>Atlanta, Georgia</h3>
              <p>Studio visits by appointment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="eyebrow">Questions</span>
            <h2>Before you reach out</h2>
          </div>
          <div className="faq">
            {FAQS.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Your home, thoughtfully realised" text="We would be delighted to hear about it." primary={{ href: '#enquire', label: 'Send an enquiry' }} secondary={{ href: '/portfolio', label: 'View Our Work' }} />
    </>
  )
}
