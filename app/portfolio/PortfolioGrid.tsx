'use client'

import { useState } from 'react'
import Link from 'next/link'
import Photo from '@/components/Photo'
import type { Project } from '@/lib/projects'
import s from './portfolio.module.css'

const FILTERS = ['All', 'Residence', 'Estate', 'Penthouse', 'Studio'] as const

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string>('All')
  const list = active === 'All' ? projects : projects.filter(p => p.type === active)

  return (
    <div>
      <div className="tabs" role="tablist" aria-label="Filter projects by type">
        {FILTERS.map(f => (
          <button key={f} type="button" role="tab" aria-selected={active === f} className={`tab${active === f ? ' active' : ''}`} onClick={() => setActive(f)}>
            {f}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="lead">No projects of this type are published yet. <Link href="/contact" className="link-arrow">Ask about private commissions</Link></p>
      ) : (
        <div className={s.gridWrap}>
          {list.map(p => (
            <Link key={p.slug} href={`/portfolio/${p.slug}`} className="media-card">
              <Photo src={p.hero} alt={`${p.title}, ${p.type.toLowerCase()} interior in ${p.location}`} ratio="r-4x3" />
              <div className="meta">{p.location} / {p.type} / {p.size}</div>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <span className={`link-arrow ${s.cardCta}`}>View project</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
