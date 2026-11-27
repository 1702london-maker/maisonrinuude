'use client'

const PACKAGES = [
  {
    name: 'The Studio',
    tagline: 'Single-room transformation with full design direction.',
    price: '$4,500',
    rooms: '1 room',
    badge: null,
    featured: false,
    features: [
      'Concept development',
      'Space planning',
      'Curated FF&E selections',
      'Two revision rounds',
      'Vendor coordination',
    ],
  },
  {
    name: 'The Residence',
    tagline: 'Full-home design for principal living areas.',
    price: '$18,000',
    rooms: 'Up to 5 rooms',
    badge: 'Most Popular',
    featured: true,
    features: [
      'Everything in Studio',
      'Full-home concept board',
      'Custom furniture sourcing',
      'Contractor liaison',
      'Installation oversight',
      'Post-install walkthrough',
    ],
  },
  {
    name: 'The Estate',
    tagline: 'Comprehensive design management for the whole property.',
    price: '$32,000',
    rooms: 'Unlimited rooms',
    badge: null,
    featured: false,
    features: [
      'Everything in Residence',
      'Architectural detailing',
      'Trade-only purchasing',
      'Dedicated project manager',
      'Monthly site visits',
      'Two-year follow-up service',
    ],
  },
  {
    name: 'The Consultation',
    tagline: 'Expert direction for the self-directed client.',
    price: '$850',
    rooms: '2-hour session',
    badge: null,
    featured: false,
    features: [
      'On-site walkthrough',
      'Written design brief',
      'Vendor recommendations',
      'Layout guidance',
      'Follow-up call',
    ],
  },
]

interface PackagesProps {
  onSelect: (name: string) => void
}

export default function Packages({ onSelect }: PackagesProps) {
  return (
    <section className="packages" id="packages">
      <div className="section-label">Investment</div>
      <h2 className="section-heading">Design packages</h2>
      <p className="section-sub">
        Transparent, all-inclusive pricing. No hourly surprises — just a clear investment in your home.
      </p>
      <div className="packages-grid">
        {PACKAGES.map(pkg => (
          <div className={`pkg${pkg.featured ? ' featured' : ''}`} key={pkg.name}>
            {pkg.badge && <span className="pkg-badge">{pkg.badge}</span>}
            <div className="pkg-name">{pkg.name}</div>
            <p className="pkg-tagline">{pkg.tagline}</p>
            <div className="pkg-price">{pkg.price}</div>
            <div className="pkg-rooms">{pkg.rooms}</div>
            <hr className="pkg-divider" />
            <ul className="pkg-features">
              {pkg.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <button className="btn-pkg" onClick={() => onSelect(pkg.name)}>
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
