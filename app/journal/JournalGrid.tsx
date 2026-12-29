'use client'

import { useState } from 'react'
import Link from 'next/link'
import Photo from '@/components/Photo'
import type { Post } from '@/lib/journal'

export default function JournalGrid({ posts }: { posts: Post[] }) {
  const cats = ['All', ...Array.from(new Set(posts.map(p => p.category)))]
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? posts : posts.filter(p => p.category === active)
  return (
    <>
      <div className="tabs">
        {cats.map(c => (
          <button key={c} type="button" className={`tab${c === active ? ' active' : ''}`} onClick={() => setActive(c)}>{c}</button>
        ))}
      </div>
      <div className="grid grid-3">
        {shown.map(p => (
          <Link key={p.slug} href={`/journal/${p.slug}`} className="media-card">
            <Photo src={p.image} alt={p.title} ratio="r-4x3" />
            <div className="meta">{p.category} / {p.date}</div>
            <h3>{p.title}</h3>
            <p>{p.excerpt}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
