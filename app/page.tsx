'use client'

import { useRef } from 'react'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Process from '@/components/Process'
import Packages from '@/components/Packages'
import Compare from '@/components/Compare'
import Estimator from '@/components/Estimator'
import Addons from '@/components/Addons'
import Club from '@/components/Club'
import Booking from '@/components/Booking'
import Footer from '@/components/Footer'

export default function HomePage() {
  const bookingRef = useRef<HTMLElement>(null)

  const scrollToBooking = () =>
    bookingRef.current?.scrollIntoView({ behavior: 'smooth' })

  const scrollToPackages = () =>
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Nav />
      <Hero onBooking={scrollToBooking} onPackages={scrollToPackages} />
      <Process />
      <Packages onSelect={scrollToBooking} />
      <Compare />
      <Estimator onEnquire={scrollToBooking} />
      <Addons />
      <Club onJoin={scrollToBooking} />
      <Booking ref={bookingRef} />
      <Footer />
    </>
  )
}
