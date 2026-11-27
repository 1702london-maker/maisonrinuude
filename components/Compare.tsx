const ROWS = [
  { feature: 'Initial consultation',       studio: true,  residence: true,  estate: true  },
  { feature: 'Space planning & layout',    studio: true,  residence: true,  estate: true  },
  { feature: 'Full concept presentation',  studio: false, residence: true,  estate: true  },
  { feature: 'Custom furniture sourcing',  studio: false, residence: true,  estate: true  },
  { feature: 'Trade-only purchasing',      studio: false, residence: false, estate: true  },
  { feature: 'Contractor liaison',         studio: false, residence: true,  estate: true  },
  { feature: 'Dedicated project manager',  studio: false, residence: false, estate: true  },
  { feature: 'Post-install walkthrough',   studio: false, residence: true,  estate: true  },
  { feature: 'Two-year follow-up service', studio: false, residence: false, estate: true  },
]

export default function Compare() {
  return (
    <section className="compare">
      <div className="section-label">Compare</div>
      <h2 className="section-heading">What&apos;s included</h2>
      <table className="compare-table">
        <thead>
          <tr>
            <th></th>
            <th><span className="pkg-col-head">Studio</span></th>
            <th className="featured-col"><span className="pkg-col-head">Residence</span></th>
            <th><span className="pkg-col-head">Estate</span></th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(r => (
            <tr key={r.feature}>
              <td>{r.feature}</td>
              <td>{r.studio    ? <span className="check">✓</span> : <span className="dash">—</span>}</td>
              <td className="featured-col">{r.residence ? <span className="check">✓</span> : <span className="dash">—</span>}</td>
              <td>{r.estate    ? <span className="check">✓</span> : <span className="dash">—</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
