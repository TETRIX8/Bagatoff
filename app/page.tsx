'use client'

import { useCallback, useState } from 'react'
import Intro from '@/components/intro'
import SmoothScroll from '@/components/smooth-scroll'
import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Categories from '@/components/categories'
import Services from '@/components/services'
import Products from '@/components/products'
import Lookbook from '@/components/lookbook'
import Footer from '@/components/footer'

export default function Page() {
  const [introDone, setIntroDone] = useState(false)
  const handleIntroComplete = useCallback(() => setIntroDone(true), [])

  return (
    <SmoothScroll>
      {!introDone && <Intro onComplete={handleIntroComplete} />}

      <div id="top" />
      <Navbar started={introDone} />

      <main>
        {/* Hero stays pinned — following sections slide over it like cinema panels */}
        <Hero started={introDone} />

        <div className="relative z-10 shadow-[0_-60px_120px_rgba(0,0,0,0.9)]">
          <Categories />
          <Services />
          <Products />
          <Lookbook />
        </div>
      </main>

      <Footer />
    </SmoothScroll>
  )
}
