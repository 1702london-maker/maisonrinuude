import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Photo from '@/components/Photo'
import CtaBand from '@/components/CtaBand'
import { POSTS, getPost } from '@/lib/journal'
import styles from '../journal.module.css'

export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return { title: `${post.title}`, description: post.excerpt }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const related = POSTS.filter(p => p.slug !== post.slug).slice(0, 3)
  const mid = Math.ceil(post.body.length / 2)
  const pull = post.body[0].paragraphs[0].split('. ')[0] + '.'

  return (
    <>
      <header className={styles.articleHead}>
        <span className="eyebrow">{post.category}</span>
        <h1>{post.title}</h1>
        <div className={styles.metaLine}>
          <span>{post.date}</span>
          <span>{post.readTime}</span>
          <span>Maison Rinūude Studio</span>
        </div>
        <div className="row" style={{ justifyContent: 'center', marginTop: 22 }}>
          <Link href="/journal" className="link-arrow">All articles</Link>
          <Link href="/contact" className="link-arrow">Book a consultation</Link>
        </div>
      </header>
      <div className="container" style={{ maxWidth: 1100 }}>
        <Photo src={post.image} alt={post.title} ratio="r-16x9" priority sizes="100vw" />
      </div>

      <article className={styles.body}>
        {post.body.slice(0, mid).map((s, i) => (
          <section key={i}>
            {s.heading && <h2>{s.heading}</h2>}
            {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
          </section>
        ))}

        <div className={styles.pull}>
          <p className="quote" style={{ marginBottom: 0 }}>{pull}</p>
        </div>

        <div className={styles.inline} style={{ marginTop: 40 }}>
          <h3>Planning something similar?</h3>
          <p>Tell us about your home and we will suggest where to begin.</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <Link href="/contact" className="btn btn-primary">Book a consultation</Link>
            <Link href="/pricing" className="btn btn-outline">View pricing</Link>
          </div>
        </div>

        {post.body.slice(mid).map((s, i) => (
          <section key={i}>
            {s.heading && <h2>{s.heading}</h2>}
            {s.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
          </section>
        ))}

        <div className="row" style={{ marginTop: 32 }}>
          <Link href="/services" className="link-arrow">Our services</Link>
          <Link href="/club" className="link-arrow">The Finishing Club</Link>
          <Link href="/portfolio" className="link-arrow">Portfolio</Link>
        </div>
      </article>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Continue reading</span>
            <h2>Related articles</h2>
          </div>
          <div className="grid grid-3">
            {related.map(r => (
              <Link key={r.slug} href={`/journal/${r.slug}`} className="media-card">
                <Photo src={r.image} alt={r.title} ratio="r-4x3" />
                <div className="meta">{r.category} / {r.readTime}</div>
                <h3>{r.title}</h3>
                <p>{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Let us bring these ideas into your home"
        text="Begin with a conversation about your space, your timeline and your taste."
        primary={{ href: '/contact', label: 'Book a Consultation' }}
        secondary={{ href: '/pricing', label: 'View Pricing' }}
      />
    </>
  )
}
