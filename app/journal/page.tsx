import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'
import { POSTS } from '@/lib/journal'
import JournalGrid from './JournalGrid'
import styles from './journal.module.css'

export const metadata: Metadata = {
  title: 'The Journal',
  description: 'Design notes, sourcing guidance and practical advice from an Atlanta luxury interior design studio.',
}

export default function JournalPage() {
  const [featured, ...rest] = POSTS
  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Notes from the studio"
        lead="Considered writing on colour, materials, sourcing and the quiet craft of making a home."
        image={IMG.living9}
        alt="Bright reading corner with an armchair, books and layered neutral textiles"
        ctas={[{ href: '/portfolio', label: 'View our work' }, { href: '/contact', label: 'Book a consultation', variant: 'ghost' }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.featured}>
            <Link href={`/journal/${featured.slug}`}>
              <Photo src={featured.image} alt={featured.title} ratio="r-4x3" />
            </Link>
            <div>
              <span className="eyebrow">Featured / {featured.category}</span>
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <div className="row">
                <Link href={`/journal/${featured.slug}`} className="btn btn-primary">Read the article</Link>
                <Link href="/services" className="link-arrow">Explore services</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">All articles</span>
            <h2>Ideas and guidance</h2>
          </div>
          <JournalGrid posts={rest} />
        </div>
      </section>

      <section className="section">
        <div className="container split reverse">
          <Photo src={IMG.detail2} alt="Designer's desk with fabric swatches, stone samples and a material board" ratio="r-4x3" />
          <div>
            <span className="eyebrow">Plan with us</span>
            <h2>Read it, then see it in your home</h2>
            <p>Every article here comes from real projects across Atlanta. If something resonates, we would be glad to talk it through for your own house.</p>
            <div className="row" style={{ marginTop: 20 }}>
              <Link href="/pricing" className="btn btn-outline">View pricing</Link>
              <Link href="/process" className="link-arrow">How we work</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className={styles.news}>
            <span className="eyebrow">Stay in touch</span>
            <h2>The monthly sourcing digest</h2>
            <p>Finishing Club members receive a curated monthly note on new arrivals, antique finds and studio discoveries.</p>
            <div className="row" style={{ justifyContent: 'center', marginTop: 20 }}>
              <Link href="/club" className="btn btn-light">Discover the Finishing Club</Link>
              <Link href="/contact" className="btn btn-ghost-light">Ask the studio</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Ready to begin your own project?" text="Speak with our studio about your Atlanta home." />
    </>
  )
}
