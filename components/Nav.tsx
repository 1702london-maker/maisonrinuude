'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { NAV_LINKS, SITE } from '@/lib/site'

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>{SITE.name}</Link>
          <div className="nav-links">
            {NAV_LINKS.map(l => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''}>{l.label}</Link>
            ))}
          </div>
          <div className="nav-actions">
            <a href={`tel:${SITE.phone.replace(/[^\d]/g, '')}`} className="nav-phone">{SITE.phone}</a>
            <Link href="/contact" className="btn btn-primary btn-sm">Book a Call</Link>
            <button className="nav-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </nav>
      <div className={`nav-mobile${open ? ' open' : ''}`}>
        {NAV_LINKS.map(l => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <Link href="/contact" onClick={() => setOpen(false)}>Book a Consultation</Link>
      </div>
    </>
  )
}
