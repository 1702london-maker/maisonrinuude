'use client'
import { useState } from 'react'
import Link from 'next/link'
import s from './pricing.module.css'

const ROOMS = [
  { name: 'Living Room', lo: 4500, hi: 8000 },
  { name: 'Primary Suite', lo: 5000, hi: 10000 },
  { name: 'Kitchen', lo: 6000, hi: 14000 },
  { name: 'Dining Room', lo: 3500, hi: 7000 },
  { name: 'Home Office', lo: 3000, hi: 6000 },
  { name: 'Guest Bedroom', lo: 2500, hi: 5000 },
  { name: 'Primary Bath', lo: 4000, hi: 9000 },
  { name: 'Outdoor Living', lo: 5000, hi: 12000 },
  { name: 'Foyer', lo: 2000, hi: 4500 },
]

const fmt = (n: number) => '$' + n.toLocaleString('en-US')

export default function Estimator() {
  const [sel, setSel] = useState<string[]>(['Living Room'])
  const toggle = (n: string) => setSel(p => (p.includes(n) ? p.filter(x => x !== n) : [...p, n]))
  const chosen = ROOMS.filter(r => sel.includes(r.name))
  const lo = chosen.reduce((a, r) => a + r.lo, 0)
  const hi = chosen.reduce((a, r) => a + r.hi, 0)

  return (
    <div className={s.est}>
      <div className={s.rooms} role="group" aria-label="Select rooms">
        {ROOMS.map(r => {
          const on = sel.includes(r.name)
          return (
            <button key={r.name} type="button" aria-pressed={on} className={`${s.room} ${on ? s.on : ''}`} onClick={() => toggle(r.name)}>
              <span>{r.name}</span>
              <small>{fmt(r.lo)} to {fmt(r.hi)}</small>
            </button>
          )
        })}
      </div>
      <aside className={s.result} aria-live="polite">
        <h3>Your design fee estimate</h3>
        <div className={s.range}>{chosen.length ? `${fmt(lo)} to ${fmt(hi)}` : 'Select a room'}</div>
        <p>{chosen.length} {chosen.length === 1 ? 'room' : 'rooms'} selected. This estimates design fees only. Furnishings are budgeted separately and approved by you item by item.</p>
        {chosen.length >= 3 && <p style={{ marginTop: 12 }}>With three or more rooms, The Residence or The Estate package is usually the better value.</p>}
        <div className="row" style={{ marginTop: 24 }}>
          <Link href="/contact" className="btn btn-light">Enquire About These Rooms</Link>
          <Link href="/process" className="link-arrow" style={{ color: 'var(--on-dark)' }}>How it works</Link>
        </div>
      </aside>
    </div>
  )
}
