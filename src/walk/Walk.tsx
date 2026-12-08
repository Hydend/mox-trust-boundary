import { useEffect, useMemo, useRef, useState } from 'react'
import { ALLEY as COMPANIES, type ReasonId } from '@/data/career'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { getLenis } from '@/lib/smooth-scroll'
import { Building } from '@/walk/Building'
import { Character } from '@/walk/Character'
import { Hud } from '@/walk/Hud'
import { Interior } from '@/walk/Interior'
import { Office } from '@/walk/Office'

const STOPS = COMPANIES.length + 1 // + MOX office at the end of the alley

type Geo = { vw: number; vh: number; seg: number; charX: number; centers: number[]; distance: number; mobile: boolean }

function measure(): Geo {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const mobile = vw < 700
  const seg = Math.round(Math.min(620, Math.max(280, vw * (mobile ? 0.78 : 0.42))))
  const charX = Math.round(vw * (mobile ? 0.48 : 0.3))
  // Big buildings are a full segment apart; pavilions of the project quarter sit closer together.
  const centers: number[] = []
  for (let i = 0; i < STOPS; i++) {
    if (i === 0) {
      centers.push(charX + seg * 0.95)
      continue
    }
    const a = COMPANIES[i - 1]?.project
    const b = COMPANIES[i]?.project
    centers.push(centers[i - 1] + seg * (a && b ? 0.62 : a || b ? 0.88 : 1))
  }
  return { vw, vh, seg, charX, centers, distance: centers[STOPS - 1] - charX, mobile }
}

// Deterministic skyline + trees so the scene is identical on every visit.
const SKYLINE = Array.from({ length: 60 }, (_, i) => ({ w: 40 + ((i * 37) % 70), h: 0.12 + (((i * 53) % 100) / 100) * 0.22 }))

export function Walk() {
  const scene = useRef<HTMLDivElement>(null)
  const st = useRef<ScrollTrigger | null>(null)
  const [geo, setGeo] = useState<Geo>(() => measure())
  const [active, setActive] = useState<number | null>(null)
  const [open, setOpen] = useState<number | null>(null)
  const [visited, setVisited] = useState<Set<string>>(new Set())
  const [skills, setSkills] = useState<Set<string>>(new Set())
  const [reasons, setReasons] = useState<Set<ReasonId>>(new Set())
  const activeRef = useRef<number | null>(null)

  useEffect(() => {
    let t = 0
    const onResize = () => {
      clearTimeout(t)
      t = window.setTimeout(() => {
        const next = measure()
        // Mobile browsers fire resize when the address bar hides: ignore height-only changes.
        setGeo((g) => (g.vw === next.vw && Math.abs(g.vh - next.vh) < 160 ? g : next))
      }, 150)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const sceneH = geo.vh
  const charH = Math.round(Math.min(150, Math.max(92, sceneH * 0.17)))
  const worldW = geo.centers[STOPS - 1] + geo.vw

  useGSAP(
    () => {
      const q = gsap.utils.selector(scene)
      const [legA, legB, armA, armB] = q('.leg-a, .leg-b, .arm-a, .arm-b') as Element[]
      gsap.set([legA, legB], { svgOrigin: '40 98' })
      gsap.set([armA, armB], { svgOrigin: '41 63' })

      const walk = gsap
        .timeline({ repeat: -1, yoyo: true, paused: true, defaults: { duration: 0.3, ease: 'sine.inOut' } })
        .fromTo(legA, { rotation: -26 }, { rotation: 26 }, 0)
        .fromTo(legB, { rotation: 26 }, { rotation: -26 }, 0)
        .fromTo(armA, { rotation: 24 }, { rotation: -24 }, 0)
        .fromTo(armB, { rotation: -20 }, { rotation: 20 }, 0)
        .fromTo(q('.character .body'), { y: 0 }, { y: -3, duration: 0.15, repeat: 1, yoyo: true }, 0)

      const d = geo.distance
      const tl = gsap.timeline({ defaults: { ease: 'none', duration: 1 } })
      tl.to(q('.layer-world'), { x: -d }, 0)
        .to(q('.layer-far'), { x: -d * 0.22 }, 0)
        .to(q('.layer-mid'), { x: -d * 0.55 }, 0)
        .to(q('.layer-front'), { x: -d * 1.35 }, 0)
        .to(
          scene.current,
          {
            keyframes: {
              // RGB interpolation from blue straight to orange passes through grey,
              // so the afternoon goes through lavender instead.
              '--sky-top': ['#f6b388', '#8cc6f2', '#6aaeea', '#b9a3e6', '#f0905e', '#463578', '#0c0f2e'],
              '--sky-bot': ['#fde3c4', '#e2f2ff', '#d8ecff', '#f1dcf3', '#fdd3a0', '#d9789b', '#2b2152'],
              '--ink-on-sky': ['#3a2a22', '#1d2b40', '#1d2b40', '#2d2440', '#3a2018', '#f4eefc', '#f4eefc'],
            },
          },
          0,
        )
        .fromTo(scene.current, { '--night': 0 }, { '--night': 1, duration: 0.35 }, 0.55)
        .to(q('.sun'), { x: geo.vw * 0.55 }, 0)
        .to(q('.sun'), { keyframes: { y: [0, -geo.vh * 0.12, -geo.vh * 0.1, geo.vh * 0.14] } }, 0)
        .to(q('.sun'), { autoAlpha: 0, duration: 0.12 }, 0.7)
        .fromTo(q('.moon, .stars'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0.78)

      let last = 0
      let idle = 0
      const character = q('.character-wrap')[0]
      tl.eventCallback('onUpdate', () => {
        const p = tl.progress()
        const x = -p * d
        // Which building is in front of the walker?
        let hit: number | null = null
        geo.centers.forEach((c, i) => {
          if (Math.abs(c + x - geo.charX) < geo.seg * 0.3) hit = i
        })
        if (hit !== activeRef.current) {
          activeRef.current = hit
          setActive(hit)
        }
        // Walk cycle follows scroll speed; turn around when scrolling back.
        const delta = p - last
        if (Math.abs(delta) > 0.00005) {
          gsap.set(character, { scaleX: delta < 0 ? -1 : 1 })
          walk.timeScale(gsap.utils.clamp(0.7, 2.4, Math.abs(delta) * 900)).play()
          clearTimeout(idle)
          idle = window.setTimeout(() => {
            walk.pause()
            gsap.to(walk, { progress: 0.5, duration: 0.25 })
          }, 120)
        }
        last = p
      })

      st.current = ScrollTrigger.create({
        trigger: scene.current,
        start: 'top top',
        end: () => `+=${Math.round(d * 1.25)}`,
        pin: true,
        scrub: 0.7,
        animation: tl,
        invalidateOnRefresh: true,
      })
      walk.progress(0.5)
      return () => clearTimeout(idle)
    },
    { scope: scene, dependencies: [geo], revertOnUpdate: true },
  )

  // Teleport to a stop: scroll so that its building is in front of the walker.
  const goTo = (i: number, onArrive?: () => void) => {
    const t = st.current
    if (!t) return
    const y = t.start + ((geo.centers[i] - geo.charX) / geo.distance) * (t.end - t.start)
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y, { duration: 1.6, force: true, onComplete: onArrive })
    else {
      window.scrollTo({ top: y, behavior: 'smooth' })
      if (onArrive) setTimeout(onArrive, 900)
    }
  }

  // Clicking a building far away walks to it first, then opens the door.
  const enter = (i: number) => {
    if (i !== activeRef.current) {
      goTo(i, () => setOpen(i))
      return
    }
    setOpen(i)
  }

  const collect = (i: number) => {
    const c = COMPANIES[i]
    setVisited((v) => new Set(v).add(c.id))
    setSkills((s) => new Set([...s, ...c.skills]))
    if (c.reason) setReasons((r) => new Set(r).add(c.reason!))
  }

  const moxIndex = STOPS - 1
  const locked = reasons.size < 3
  const activeCompany = active !== null && active < COMPANIES.length ? COMPANIES[active] : null
  const bubble = useMemo(() => {
    if (active === null) return null
    if (activeCompany) return activeCompany.quote
    return locked ? `Дверь откроется, когда соберу три причины. Пока: ${reasons.size} из 3.` : 'Три причины собраны. Захожу?'
  }, [active, activeCompany, locked, reasons.size])

  return (
    <section id="walk" className="relative">
      <div
        ref={scene}
        className="scene relative h-[100svh] overflow-hidden"
        style={{ background: 'linear-gradient(180deg, var(--sky-top) 0%, var(--sky-bot) 78%)' }}
      >
        {/* Sky */}
        <div className="stars pointer-events-none absolute inset-0 opacity-0" aria-hidden="true">
          {Array.from({ length: 70 }, (_, i) => (
            <span
              key={i}
              className="star absolute block size-[2px] rounded-full bg-white"
              style={{ left: `${(i * 137) % 100}%`, top: `${(i * 71) % 55}%`, animationDelay: `${(i % 7) * 0.4}s` }}
            />
          ))}
        </div>
        <div className="sun pointer-events-none absolute left-[12%] size-24 rounded-full" aria-hidden="true" />
        <div className="moon pointer-events-none absolute top-[9%] right-[14%] size-16 rounded-full opacity-0" aria-hidden="true" />

        {/* Far skyline */}
        <div className="layer-far pointer-events-none absolute bottom-[22%] left-0 flex items-end gap-1 opacity-60" style={{ width: worldW }} aria-hidden="true">
          {SKYLINE.map((b, i) => (
            <span key={i} className="far-b block shrink-0 rounded-t-sm" style={{ width: b.w, height: sceneH * b.h }} />
          ))}
        </div>

        {/* Trees */}
        <div className="layer-mid pointer-events-none absolute bottom-[21%] left-0 h-0" style={{ width: worldW }} aria-hidden="true">
          {Array.from({ length: Math.ceil(worldW / (geo.seg * 0.5)) }, (_, i) => (
            <span key={i} className="tree absolute bottom-0" style={{ left: i * geo.seg * 0.5 + geo.seg * 0.25, ['--s' as string]: 0.8 + ((i * 3) % 4) * 0.12 }}>
              <span className="trunk" />
              <span className="crown" />
            </span>
          ))}
        </div>

        {/* Buildings + alley */}
        <div className="layer-world absolute inset-y-0 left-0" style={{ width: worldW }}>
          <div className="alley absolute inset-x-0 bottom-0 h-[22%]" />
          <div className="absolute inset-x-0 bottom-[22%]">
            {geo.centers.map((c, i) => {
              const isMox = i === moxIndex
              const company = isMox ? ('mox' as const) : COMPANIES[i]
              const w = geo.seg * (isMox ? 0.7 : COMPANIES[i].project ? 0.44 : 0.6)
              const h = sceneH * (isMox ? 0.5 : COMPANIES[i].height)
              return (
                <Building
                  key={i}
                  company={company}
                  left={c - w / 2}
                  width={w}
                  height={h}
                  active={active === i}
                  visited={!isMox && visited.has(COMPANIES[i].id)}
                  locked={isMox && locked}
                  onEnter={() => enter(i)}
                />
              )
            })}
          </div>
          <div className="absolute bottom-[6%] font-mono text-[11px] tracking-widest text-black/35 uppercase" style={{ left: geo.charX + 40 }}>
            Старт · 2021 →
          </div>
          <Quarter geo={geo} sceneH={sceneH} />
        </div>

        {/* Walker */}
        <div className="pointer-events-none absolute bottom-[7%] z-10" style={{ left: geo.charX - (charH * 80) / 170 / 2 }}>
          {bubble && (
            <p
              key={bubble}
              className="bubble absolute bottom-full left-1/2 mb-3 w-[min(70vw,260px)] -translate-x-[20%] rounded-2xl bg-white px-4 py-3 text-sm leading-snug text-[#1b1a22] shadow-xl"
            >
              {bubble}
            </p>
          )}
          <div className="character-wrap">
            <Character height={charH} />
          </div>
        </div>

        {/* Lamps */}
        <div className="layer-front pointer-events-none absolute bottom-0 left-0 h-0" style={{ width: worldW * 1.4 }} aria-hidden="true">
          {Array.from({ length: Math.ceil((worldW * 1.4) / (geo.seg * 0.9)) }, (_, i) => (
            <span key={i} className="lamp absolute bottom-0" style={{ left: i * geo.seg * 0.9 + geo.seg * 0.6, height: sceneH * 0.34 }}>
              <span className="lamp-light" />
            </span>
          ))}
        </div>

        <Hud
          stops={geo.centers.length}
          active={active}
          visited={visited}
          skills={skills.size}
          reasons={reasons}
          onGo={goTo}
          onEnter={() => active !== null && setOpen(active)}
          activeLabel={activeCompany ? (activeCompany.project ? `проект «${activeCompany.name}»` : activeCompany.name) : active === moxIndex ? 'офис MOX' : null}
        />
      </div>

      {open !== null && open < COMPANIES.length && (
        <Interior
          company={COMPANIES[open]}
          firstVisit={!visited.has(COMPANIES[open].id)}
          reasonNew={!!COMPANIES[open].reason && !reasons.has(COMPANIES[open].reason!)}
          reasonsCount={reasons.size + (COMPANIES[open].reason && !reasons.has(COMPANIES[open].reason!) ? 1 : 0)}
          onCollect={() => collect(open)}
          onClose={() => setOpen(null)}
        />
      )}
      {open === moxIndex && (
        <Office
          reasons={reasons}
          onClose={() => setOpen(null)}
          onGo={(id) => {
            setOpen(null)
            // Wait for the modal to unmount: lenis.start() resets any scroll started before it.
            setTimeout(() => goTo(COMPANIES.findIndex((c) => c.reason === id)), 60)
          }}
        />
      )}
    </section>
  )
}


/** Gate and a string of lights over the project quarter. */
function Quarter({ geo, sceneH }: { geo: Geo; sceneH: number }) {
  const idx = COMPANIES.map((c, i) => (c.project ? i : -1)).filter((i) => i >= 0)
  if (!idx.length) return null
  const from = geo.centers[idx[0]] - geo.seg * 0.36
  const to = geo.centers[idx[idx.length - 1]] + geo.seg * 0.36
  const width = to - from
  const bulbs = Math.max(8, Math.round(width / 46))
  const top = sceneH * 0.36
  return (
    <div className="pointer-events-none absolute bottom-[22%]" style={{ left: from, width, height: top }} aria-hidden="true">
      <span className="gate-post left-0" />
      <span className="gate-post right-0" />
      <span className="gate-sign absolute -top-3 left-0 -translate-x-1/2 -translate-y-full rounded-md px-3 py-1.5 font-display text-[clamp(10px,1.2vw,14px)] font-semibold whitespace-nowrap">
        Квартал проектов →
      </span>
      {Array.from({ length: bulbs + 1 }, (_, i) => {
        const t = i / bulbs
        const sag = 4 * t * (1 - t) * 34 // parabola: the garland hangs between the posts
        return <span key={i} className="bulb absolute size-2.5 -translate-x-1/2 rounded-full" style={{ left: `${t * 100}%`, top: sag, animationDelay: `${(i % 4) * 0.35}s` }} />
      })}
    </div>
  )
}
