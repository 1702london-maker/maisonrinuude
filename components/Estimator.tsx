'use client'

import { useState } from 'react'

const ROOMS = [
  { name: 'Living Room',    low: 4500,  high: 8000  },
  { name: 'Primary Suite',  low: 5000,  high: 10000 },
  { name: 'Kitchen',        low: 6000,  high: 14000 },
  { name: 'Dining Room',    low: 3500,  high: 7000  },
  { name: 'Home Office',    low: 3000,  high: 6000  },
  { name: 'Guest Bedroom',  low: 2500,  high: 5000  },
  { name: 'Primary Bath',   low: 4000,  high: 9000  },
  { name: 'Outdoor Living', low: 5000,  high: 12000 },
  { name: 'Foyer / Entry',  low: 2000,  high: 4500  },
]

function fmt(n: number) {
  return `$${(n / 1000).toFixed(0)}k`
}

interface EstimatorProps {
  onEnquire: () => void
}

export default function Estimator({ onEnquire }: EstimatorProps) {
  const [selected, setSelected] = useState<Set<number>>(new Set())

  const toggle = (i: number) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const totalLow  = Array.from(selected).reduce((s, i) => s + ROOMS[i].low,  0)
  const totalHigh = Array.from(selected).reduce((s, i) => s + ROOMS[i].high, 0)

  return (
    <section className="estimator" id="estimator">
      <div className="section-label">Budget Tool</div>
      <h2 className="section-heading">Room-by-room estimator</h2>
      <p className="section-sub">
        Select the rooms you&apos;d like to transform to build a preliminary investment range.
      </p>

      <div className="estimator-layout">
        <div className="estimator-rooms">
          <div className="room-label">Select rooms</div>
          <div className="room-grid">
            {ROOMS.map((r, i) => (
              <button
                key={r.name}
                className={`room-btn${selected.has(i) ? ' active' : ''}`}
                onClick={() => toggle(i)}
              >
                <span className="room-btn-name">{r.name}</span>
                <span className="room-btn-range">{fmt(r.low)} – {fmt(r.high)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="estimator-panel">
          <div className="panel-label">Your selection</div>
          <div className="panel-rooms-list">
            {selected.size === 0
              ? <p className="panel-empty">No rooms selected yet.</p>
              : Array.from(selected).map(i => (
                <div className="panel-room-item" key={i}>
                  <span>{ROOMS[i].name}</span>
                  <span>{fmt(ROOMS[i].low)} – {fmt(ROOMS[i].high)}</span>
                </div>
              ))
            }
          </div>

          {selected.size > 0 && (
            <>
              <hr className="panel-divider" />
              <div className="panel-total-label">Estimated Investment</div>
              <div className="panel-total">{fmt(totalLow)} – {fmt(totalHigh)}</div>
              <p className="panel-note">Design fees only. Furniture &amp; materials billed separately.</p>
              <button className="btn-enquire-panel" onClick={onEnquire}>Enquire Now</button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
