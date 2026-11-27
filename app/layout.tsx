import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Maison Rinūude — Design + Decorating | Atlanta',
  description: 'Atlanta\'s premier residential interior design studio. Full-service design, bespoke sourcing, and white-glove project management for discerning homes.',
  openGraph: {
    title: 'Maison Rinūude — Design + Decorating',
    description: 'Premium residential interior design in Atlanta.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
