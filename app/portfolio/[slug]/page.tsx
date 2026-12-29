import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageHero from '@/components/PageHero'
import Photo from '@/components/Photo'
import CtaBand from '@/components/CtaBand'
import { IMG } from '@/lib/images'
import { PROJECTS, getProject } from '@/lib/projects'
import s from '../portfolio.module.css'

export function generateStaticParams() {
  return PROJECTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return { title: 'Project not found' }
  return { title: `${p.title}`, description: p.summary }
}

const QUOTES: Record<string, { text: string; by: string }> = {
  'buckhead-residence': { text: 'The house finally feels like us, only calmer. We walk in and exhale.', by: 'Homeowners, Buckhead' },
  'inman-park-townhome': { text: 'They respected the brick and the old pine floors, and somehow made everything feel new.', by: 'Homeowners, Inman Park' },
  'alpharetta-estate': { text: 'Forty vendors, one installation week, and not a single detail out of place.', by: 'Homeowners, Alpharetta' },
  'midtown-penthouse': { text: 'Our collection has never looked better. The rooms hold the art without competing with it.', by: 'Collector, Midtown' },
  'sandy-springs-retreat': { text: 'Beautiful and genuinely indestructible. The dogs have tested everything.', by: 'Homeowners, Sandy Springs' },
  'roswell-modern': { text: 'Smaller house, bigger feeling. Every object in it was chosen for a reason.', by: 'Homeowners, Roswell' },
}

const MATERIALS: Record<string, string[]> = {
  Residence: ['Honed limestone', 'Oiled white oak', 'Bouclé and wool', 'Hand-troweled plaster', 'Brushed brass hardware'],
  Estate: ['Cut limestone', 'Smoked oak millwork', 'Silk and mohair', 'Venetian plaster', 'Bronze and blackened steel'],
  Penthouse: ['Honed marble', 'Charcoal lacquer', 'Acoustic wool', 'Smoked glass', 'Blackened steel'],
  Studio: ['Oak veneer built-ins', 'Lime wash', 'Natural linen', 'Matte stone', 'Opal glass'],
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()

  const quote = QUOTES[p.slug] ?? QUOTES['buckhead-residence']
  const materials = MATERIALS[p.type]
  const others = PROJECTS.filter(x => x.slug !== p.slug).slice(0, 3)
  const extra = [IMG.detail9, IMG.detail3]
  const imgs = [...p.gallery, ...extra].slice(0, 6)

  return (
    <>
      <PageHero
        eyebrow={`${p.type} / ${p.location}`}
        title={p.title}
        lead={p.summary}
        image={p.hero}
        alt={`${p.title} main living space`}
        tall
        ctas={[
          { href: '/contact', label: 'Plan a Similar Home' },
          { href: '/portfolio', label: 'All Projects', variant: 'ghost' },
        ]}
      />

      <section className="section-sm">
        <div className="container">
          <div className={s.facts}>
            <div><div className={s.factLabel}>Location</div><div className={s.factValue}>{p.location}</div></div>
            <div><div className={s.factLabel}>Completed</div><div className={s.factValue}>{p.year}</div></div>
            <div><div className={s.factLabel}>Size</div><div className={s.factValue}>{p.size}</div></div>
            <div><div className={s.factLabel}>Type</div><div className={s.factValue}>{p.type}</div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">The story</span>
            <h2>About this home</h2>
            {p.story.map(t => <p key={t} className="lead">{t}</p>)}
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/process" className="btn btn-primary">How We Work</Link>
              <Link href="/services" className="link-arrow">Services</Link>
            </div>
          </div>
          <Photo src={p.gallery[0]} alt={`Interior detail inside ${p.title}`} ratio="r-3x4" />
        </div>
      </section>

      <section className="section section-white">
        <div className="container split">
          <div>
            <span className="eyebrow">Scope of work</span>
            <h2>What we delivered</h2>
            <ul className="check-list" style={{ marginTop: 24 }}>
              {p.scope.map(i => <li key={i}>{i}</li>)}
            </ul>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href="/pricing" className="btn btn-outline">Investment Levels</Link>
            </div>
          </div>
          <Photo src={p.gallery[1] ?? p.hero} alt={`Furnishings and finishes in ${p.title}`} ratio="r-4x3" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Gallery</span>
            <h2>Inside {p.title}</h2>
          </div>
          <div className={s.gallery}>
            {imgs.map((src, i) => (
              <Photo key={src + i} src={src} alt={`${p.title} interior view, ${p.location}`} ratio={i === 0 ? 'r-16x9' : 'r-4x3'} sizes="(max-width: 900px) 100vw, 60vw" />
            ))}
          </div>
          <div className={s.linkRow}>
            <Link href="/journal" className="link-arrow">Behind the scenes in the journal</Link>
            <Link href="/club" className="link-arrow">Join the Club</Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className={s.pull}>
            <p className="quote">{quote.text}</p>
            <div className="quote-by">{quote.by}</div>
            <div className="row center" style={{ marginTop: 32 }}>
              <Link href="/about" className="btn btn-ghost-light">About the Studio</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <Photo src={p.gallery[2] ?? p.hero} alt={`Material palette detail in ${p.title}`} ratio="r-4x3" />
          <div>
            <span className="eyebrow">Materials and palette</span>
            <h2>Tactile, quiet, honest</h2>
            <p className="lead">A restrained palette of charcoal and white, warmed by texture rather than colour. Each material was sampled in the room before it was ordered.</p>
            <ul className="check-list" style={{ marginTop: 20 }}>
              {materials.map(m => <li key={m}>{m}</li>)}
            </ul>
            <div className={s.swatches}>
              <span className="swatch"><span className={s.dot} style={{ background: '#2b2b2a' }} />Charcoal</span>
              <span className="swatch"><span className={s.dot} style={{ background: '#ffffff' }} />White</span>
              <span className="swatch"><span className={s.dot} style={{ background: '#d9d9d6' }} />Stone</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">More projects</span>
            <h2>Continue exploring</h2>
          </div>
          <div className="grid grid-3">
            {others.map(o => (
              <Link key={o.slug} href={`/portfolio/${o.slug}`} className="media-card">
                <Photo src={o.hero} alt={`${o.title} in ${o.location}`} ratio="r-4x3" sizes="(max-width: 900px) 100vw, 33vw" />
                <div className="meta">{o.location} / {o.type}</div>
                <h3>{o.title}</h3>
                <p>{o.summary}</p>
              </Link>
            ))}
          </div>
          <div className="row" style={{ marginTop: 40 }}>
            <Link href="/portfolio" className="btn btn-outline">Back to Portfolio</Link>
            <Link href="/contact" className="btn btn-primary">Talk to a Designer</Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Planning a similar home?"
        text="Tell us about your house and how you live in it. We will suggest a path and a realistic investment."
        primary={{ href: '/contact', label: 'Book a Consultation' }}
        secondary={{ href: '/pricing', label: 'View Pricing' }}
      />
    </>
  )
}
