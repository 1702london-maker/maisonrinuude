const ADDONS = [
  {
    name: 'Art Curation',
    price: 'From $1,200',
    desc: 'Sourcing original works and prints through our gallery partners to complete your space.',
  },
  {
    name: 'Styling & Accessories',
    price: 'From $800',
    desc: 'Final-layer styling: books, objects, greenery, and curated accents for the photoshoot-ready finish.',
  },
  {
    name: 'Window Treatments',
    price: 'From $950',
    desc: 'Custom drapery, shades, and hardware design, measured and installed.',
  },
  {
    name: 'Lighting Design',
    price: 'From $1,500',
    desc: 'Full fixture plan including ambient, task, and accent layers with trade sourcing.',
  },
  {
    name: 'Color Consultation',
    price: '$650',
    desc: 'Whole-home palette strategy with paint specifications and finish recommendations.',
  },
  {
    name: 'Virtual Design',
    price: 'From $1,100',
    desc: 'Remote-first design package with 3D renders and a complete purchasing guide.',
  },
]

export default function Addons() {
  return (
    <section className="addons" id="addons">
      <div className="section-label">Enhancements</div>
      <h2 className="section-heading">Add-on services</h2>
      <div className="addons-grid">
        {ADDONS.map(a => (
          <div className="addon" key={a.name}>
            <div className="addon-name">{a.name}</div>
            <div className="addon-price">{a.price}</div>
            <p className="addon-desc">{a.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
