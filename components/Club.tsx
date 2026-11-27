'use client'

const PERKS = [
  'Quarterly styling refresh visit',
  'Priority scheduling on new rooms',
  'Trade pricing passed through',
  'Monthly sourcing digest',
  'Concierge vendor introductions',
  '24-hr email response guarantee',
]

const STATS = [
  { label: 'Average annual savings',      val: '$4,200+' },
  { label: 'Trade discount passed through', val: '15–40%' },
  { label: 'Response time guarantee',     val: '24 hrs'  },
  { label: 'Members currently enrolled',  val: '24'      },
]

interface ClubProps {
  onJoin: () => void
}

export default function Club({ onJoin }: ClubProps) {
  return (
    <section className="club" id="club">
      <div className="club-inner">
        <div>
          <div className="section-label" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Membership
          </div>
          <h2 className="club-heading">The Finishing Club</h2>
          <p className="club-body">
            An ongoing design relationship for the home that keeps evolving. Seasonal
            updates, priority access, and a dedicated design eye — always.
          </p>
          <div className="club-price">
            $750<span style={{ fontSize: '18px' }}>/mo</span>
          </div>
          <p className="club-price-note">Annual membership · Cancel anytime after 6 months</p>
          <ul className="club-perks">
            {PERKS.map(p => <li key={p}>{p}</li>)}
          </ul>
          <button className="btn-primary" onClick={onJoin}>Join the Club</button>
        </div>

        <div>
          <div className="club-stats">
            <div className="club-stats-title">Member Benefits</div>
            {STATS.map(s => (
              <div className="club-stat-row" key={s.label}>
                <span className="club-stat-label">{s.label}</span>
                <span className="club-stat-val">{s.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
