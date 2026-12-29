import Link from 'next/link'
import Photo from './Photo'

type Cta = { href: string; label: string; variant?: 'light' | 'ghost' }

type PageHeroProps = {
  eyebrow?: string
  title: string
  lead?: string
  image: string
  alt: string
  ctas?: Cta[]
  tall?: boolean
}

export default function PageHero({ eyebrow, title, lead, image, alt, ctas = [], tall }: PageHeroProps) {
  return (
    <section className={`page-hero${tall ? ' tall' : ''}`}>
      <Photo src={image} alt={alt} priority sizes="100vw" />
      <div className="container page-hero-inner">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {ctas.length > 0 && (
          <div className="row">
            {ctas.map(c => (
              <Link key={c.href + c.label} href={c.href} className={`btn ${c.variant === 'ghost' ? 'btn-ghost-light' : 'btn-light'}`}>
                {c.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
