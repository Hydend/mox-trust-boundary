import { useEffect, useRef, useState } from 'react'
import { REASONS, type Company } from '@/data/career'
import { gsap, useGSAP } from '@/lib/gsap'
import { getLenis } from '@/lib/smooth-scroll'

type Props = {
  company: Company
  firstVisit: boolean
  reasonNew: boolean
  reasonsCount: number
  onCollect: () => void
  onClose: () => void
}

/** Modal focus: move focus inside on open, keep Tab inside, give it back to the opener on close. */
export function useDialogFocus(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const el = root.current
    const focusables = () => [...(el?.querySelectorAll<HTMLElement>('button, a[href]') ?? [])]
    // The dialog fades in from visibility:hidden, which cannot take focus: wait for it.
    let tries = 0
    const t = setInterval(() => {
      const first = focusables()[0]
      first?.focus({ preventScroll: true })
      if (++tries > 20 || (first && document.activeElement === first)) clearInterval(t)
    }, 100)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearInterval(t)
      document.removeEventListener('keydown', onKey)
      opener?.focus?.({ preventScroll: true })
    }
  }, [root])
}

/** Lock page scroll (Lenis + native) while a room is open. */
export function useScrollLock() {
  useEffect(() => {
    const lenis = getLenis()
    lenis?.stop()
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = prev
    }
  }, [])
}

export function Interior({ company: c, onCollect, onClose, ...initial }: Props) {
  // Freeze what the visit looked like on entry: collecting skills updates the parent mid-visit.
  const [{ firstVisit, reasonNew, reasonsCount }] = useState(initial)
  const root = useRef<HTMLDivElement>(null)
  const collected = useRef(!firstVisit)
  // Flying chip clones live in <body>; the context revert on close would freeze them mid-air.
  const ghosts = useRef<HTMLElement[]>([])
  useEffect(() => () => ghosts.current.forEach((g) => g.remove()), [])
  useScrollLock()
  useDialogFocus(root)

  const collect = () => {
    if (collected.current) return
    collected.current = true
    onCollect()
  }

  const close = () => {
    collect()
    const q = gsap.utils.selector(root)
    gsap
      .timeline({ onComplete: onClose })
      .to(q('.room'), { autoAlpha: 0, y: 20, duration: 0.25 })
      .to(q('.door-l'), { xPercent: 0, duration: 0.45, ease: 'power3.in' }, 0.1)
      .to(q('.door-r'), { xPercent: 0, duration: 0.45, ease: 'power3.in' }, 0.1)
      .to(root.current, { autoAlpha: 0, duration: 0.25 })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline()
      tl.from(root.current, { autoAlpha: 0, duration: 0.2 })
        .to(q('.door-l'), { xPercent: -100, duration: 0.8, ease: 'power3.inOut' }, 0.15)
        .to(q('.door-r'), { xPercent: 100, duration: 0.8, ease: 'power3.inOut' }, 0.15)
        .from(q('.room'), { autoAlpha: 0, y: 40, scale: 0.97, duration: 0.6, ease: 'power3.out' }, 0.55)
        .from(q('.room-item'), { autoAlpha: 0, y: 16, stagger: 0.06, duration: 0.45 }, 0.75)
        .from(q('.metric'), { scale: 0.6, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)' }, 0.85)
      if (reasonNew) tl.from(q('.reason-banner'), { autoAlpha: 0, scale: 0.9, y: 20, duration: 0.6, ease: 'back.out(1.8)' }, '>-0.1')

      // Skills fly from the room into the backpack in the HUD.
      if (firstVisit) {
        tl.add(() => {
          const bag = document.getElementById('hud-bag')?.getBoundingClientRect()
          if (!bag) return collect()
          const chips = q('.skill-chip') as HTMLElement[]
          chips.forEach((chip, i) => {
            const r = chip.getBoundingClientRect()
            const ghost = chip.cloneNode(true) as HTMLElement
            Object.assign(ghost.style, { position: 'fixed', left: `${r.left}px`, top: `${r.top}px`, margin: '0', zIndex: '80', pointerEvents: 'none' })
            document.body.appendChild(ghost)
            ghosts.current.push(ghost)
            gsap.to(ghost, {
              x: bag.left + bag.width / 2 - r.left - r.width / 2,
              y: bag.top + bag.height / 2 - r.top - r.height / 2,
              scale: 0.2,
              autoAlpha: 0.2,
              duration: 0.9,
              delay: i * 0.08,
              ease: 'power2.in',
              onComplete: () => ghost.remove(),
            })
          })
          gsap.delayedCall(0.9 + chips.length * 0.08, collect)
        }, '+=0.4')
      }
    },
    { scope: root },
  )

  const reason = c.reason ? REASONS[c.reason] : null

  return (
    <div ref={root} className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label={c.name}>
      <div className="absolute inset-0 bg-ink/90 backdrop-blur-sm" onClick={close} />
      <div className="door-l pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2" style={{ background: c.color }} />
      <div className="door-r pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2" style={{ background: c.color }} />

      <div className="relative flex h-full items-start justify-center overflow-y-auto p-3 pt-16 sm:items-center sm:p-6" data-lenis-prevent>
        <article className="room relative w-full max-w-3xl rounded-3xl border border-line bg-ink-2 p-5 shadow-2xl sm:p-8">
          <button type="button" onClick={close} className="absolute top-4 right-4 rounded-full border border-line px-3 py-1.5 text-xs text-mute hover:text-paper">
            ← на аллею
          </button>
          <p className="room-item pr-24 font-mono text-xs tracking-widest text-mute uppercase">
            {c.period} · {c.kind}
          </p>
          <h3 className="room-item mt-2 pr-24 font-display text-2xl font-semibold sm:text-4xl" style={{ color: c.accent }}>
            {c.name}
          </h3>
          <p className="room-item mt-1 text-paper/90">{c.role}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_auto]">
            <ul className="grid gap-2.5 text-sm">
              {c.did.map((d) => (
                <li key={d} className="room-item flex gap-3">
                  <span style={{ color: c.accent }}>→</span>
                  {d}
                </li>
              ))}
            </ul>
            <div className="metric flex flex-col justify-center rounded-2xl p-5 text-center sm:w-48" style={{ background: `${c.color}33` }}>
              <span className="font-display text-4xl font-bold" style={{ color: c.accent }}>
                {c.metric.value}
              </span>
              <span className="mt-1 text-xs text-mute">{c.metric.label}</span>
            </div>
          </div>

          {c.stack && (
            <div className="room-item mt-6">
              <p className="mb-2 font-mono text-xs tracking-widest text-mute uppercase">Стек</p>
              <div className="flex flex-wrap gap-1.5">
                {c.stack.map((s) => (
                  <span key={s} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-paper/85">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="room-item mt-6">
            <p className="mb-2 font-mono text-xs tracking-widest text-mute uppercase">{firstVisit ? 'Забираю в рюкзак' : 'Уже в рюкзаке'}</p>
            <div className="flex flex-wrap gap-1.5">
              {c.skills.map((s) => (
                <span key={s} className="skill-chip rounded-full bg-check px-3 py-1 text-xs font-semibold text-ink">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {reason && (
            <div className="reason-banner mt-6 rounded-2xl border-2 border-good/60 bg-good/10 p-4">
              <p className="font-mono text-xs text-good">
                {reasonNew ? `Открыта причина ${reasonsCount} из 3` : `Причина №${reason.n}`}
              </p>
              <p className="mt-1 font-display text-lg font-semibold">{reason.title}</p>
              <p className="mt-1 text-sm text-mute">{reason.text}</p>
            </div>
          )}

          <div className="room-item mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={close} className="rounded-full bg-paper px-5 py-3 text-sm font-semibold text-ink hover:bg-white">
              Идти дальше →
            </button>
          </div>
        </article>
      </div>
    </div>
  )
}
