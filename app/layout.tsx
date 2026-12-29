import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: { default: 'Maison Rinūude | Luxury Interior Design in Atlanta', template: '%s | Maison Rinūude' },
  description: 'Luxury residential interior design and decorating in Atlanta. Full-service design, bespoke furniture, trade sourcing and white-glove installation.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
