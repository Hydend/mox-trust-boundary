import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { initSmoothScroll } from '@/lib/smooth-scroll'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'
import { Nav } from '@/sections/Nav'
import { Stack } from '@/sections/Stack'
import { Workflow } from '@/sections/Workflow'
import { Walk } from '@/walk/Walk'

export default function App() {
  const main = useRef<HTMLElement>(null)

  useEffect(() => initSmoothScroll(), [])

  // Fade-in for section content as it enters the viewport.
  useGSAP(
    () => {
      ScrollTrigger.batch('.reveal', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }),
      })
    },
    { scope: main },
  )

  return (
    <>
      <Nav />
      <main ref={main}>
        <Hero />
        <Walk />
        <Workflow />
        <Stack />
      </main>
      <Footer />
    </>
  )
}
