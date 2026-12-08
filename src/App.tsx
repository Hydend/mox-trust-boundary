import { useEffect, useRef, useState } from 'react'
import type { Zone } from '@/data/steps'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { simulate, type Layout, type Result } from '@/lib/sim'
import { initSmoothScroll, scrollToId } from '@/lib/smooth-scroll'
import { Board } from '@/sections/Board'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'
import { MyWay } from '@/sections/MyWay'
import { Nav } from '@/sections/Nav'
import { Run } from '@/sections/Run'
import { Stack } from '@/sections/Stack'
import { Workflow } from '@/sections/Workflow'
import { Walk } from '@/walk/Walk'

export default function App() {
  const [layout, setLayout] = useState<Partial<Record<number, Zone>>>({})
  const [result, setResult] = useState<Result | null>(null)
  const [history, setHistory] = useState<number[]>([])
  const [unlocked, setUnlocked] = useState(false)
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
    { scope: main, dependencies: [unlocked], revertOnUpdate: true },
  )

  const run = () => {
    const r = simulate(layout as Layout)
    setResult(r)
    setHistory((h) => [...h, r.net])
    setUnlocked(true)
    requestAnimationFrame(() => scrollToId('run'))
  }

  const reveal = () => {
    setUnlocked(true)
    requestAnimationFrame(() => scrollToId('myway'))
  }

  return (
    <>
      <Nav attempts={history.length} />
      <main ref={main}>
        <Hero />
        <Walk onTrainer={() => setTimeout(() => scrollToId('board'), 60)} />
        <Board layout={layout} onChange={setLayout} onRun={run} attempts={history.length} />
        <Run result={result} runId={history.length} history={history} onReveal={reveal} />
        <MyWay unlocked={unlocked} onUnlock={reveal} />
        <Workflow />
        <Stack />
      </main>
      <Footer />
    </>
  )
}
