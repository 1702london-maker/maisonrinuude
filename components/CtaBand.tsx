import Link from 'next/link'

type CtaBandProps = {
  title: string
  text?: string
  primary?: { href: string; label: string }
  secondary?: { href: string; label: string }
}

export default function CtaBand({
  title,
  text,
  primary = { href: '/contact', label: 'Book a Consultation' },
  secondary = { href: '/portfolio', label: 'View Our Work' },
}: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="container">
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        <div className="row">
          <Link href={primary.href} className="btn btn-light">{primary.label}</Link>
          <Link href={secondary.href} className="btn btn-ghost-light">{secondary.label}</Link>
        </div>
      </div>
    </section>
  )
}
