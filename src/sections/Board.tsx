import { useEffect, useLayoutEffect, useRef } from 'react'
import { Eyebrow, H2, Section, ZONE_STYLE } from '@/components/ui'
import { STEPS, ZONES, type Step, type Zone } from '@/data/steps'
import { Draggable, Flip, gsap } from '@/lib/gsap'
import { STEP_VOLUME } from '@/lib/sim'

type Props = {
  layout: Partial<Record<number, Zone>>
  onChange: (next: Partial<Record<number, Zone>>) => void
  onRun: () => void
  attempts: number
}

export function Board({ layout, onChange, onRun, attempts }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const flipState = useRef<Flip.FlipState | null>(null)
  const placed = STEPS.filter((s) => layout[s.id]).length
  const ready = placed === STEPS.length

  const flipTween = useRef<gsap.core.Timeline | null>(null)

  // Capture card positions before React moves them, then animate from there.
  // A running flip is finished first so its inline transforms never leak into the next state.
  const move = (patch: Partial<Record<number, Zone>>) => {
    flipTween.current?.progress(1)
    flipState.current = Flip.getState(root.current!.querySelectorAll('[data-flip-id]'))
    onChange({ ...layout, ...patch })
  }

  useLayoutEffect(() => {
    const state = flipState.current
    if (!state) return
    flipState.current = null
    const cards = root.current!.querySelectorAll('[data-flip-id]')
    flipTween.current = Flip.from(state, {
      targets: cards,
      duration: 0.55,
      ease: 'power3.inOut',
      absolute: true,
      onComplete: () => {
        gsap.set(cards, { clearProps: 'transform,translate,rotate,scale' })
        flipTween.current = null
      },
    })
  }, [layout])

  // Desktop drag & drop. On touch devices the buttons on each card do the job:
  // dragging inside a scrolling page on a phone fights with the scroll.
  // Plain effect + kill(): no context revert, which used to restore stale transforms mid-flip.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const zones = () => [...root.current!.querySelectorAll<HTMLElement>('[data-zone]')]
    // Draggable's pointerX/Y are page coordinates; elementsFromPoint needs viewport ones.
    const zoneAt = (e: PointerEvent | MouseEvent | TouchEvent) => {
      const p = 'clientX' in e ? e : e.changedTouches[0]
      return document.elementsFromPoint(p.clientX, p.clientY).find((el) => el instanceof HTMLElement && el.dataset.zone) as HTMLElement | undefined
    }

    const instances = Draggable.create(root.current!.querySelectorAll('.card'), {
      type: 'x,y',
      zIndexBoost: true,
      onPress() {
        this.target.classList.add('is-dragging')
      },
      onDrag() {
        const over = zoneAt(this.pointerEvent)
        zones().forEach((z) => (z.dataset.over = String(z === over)))
      },
      onRelease() {
        const card = this.target as HTMLElement
        card.classList.remove('is-dragging')
        zones().forEach((z) => (z.dataset.over = 'false'))
        const over = zoneAt(this.pointerEvent)?.dataset.zone
        const id = Number(card.dataset.step)
        if (over && over !== 'pool' && over !== layout[id]) move({ [id]: over as Zone })
        else gsap.to(card, { x: 0, y: 0, duration: 0.35, ease: 'power3.out' })
      },
    })
    return () => instances.forEach((d) => d.kill())
  }, [layout])

  const pool = STEPS.filter((s) => !layout[s.id])

  return (
    <Section id="board">
      <Eyebrow n="02">Бонус · тренажёр «Граница доверия»</Eyebrow>
      <H2>У клиники поток обращений в мессенджерах. Администраторы тонут. Автоматизируйте — но решите, кому доверить каждый шаг.</H2>
      <p className="reveal mt-5 max-w-2xl text-mute">
        Так я работал в Astana Hub: важно не что модель умеет, а где ей нельзя доверять. Попробуйте сами.
        Перетащите карточку в зону или нажмите кнопку на ней. Под каждым шагом указано, сколько раз он встречается в потоке из 100 обращений
        и сколько минут на нём тратит администратор.
      </p>

      <div ref={root} className="mt-10">
        <div
          data-zone="pool"
          className={`zone rounded-2xl border border-dashed border-line p-3 transition-colors sm:p-4 ${pool.length ? '' : 'hidden'}`}
        >
          <p className="mb-3 px-1 font-mono text-xs text-mute">Не распределено · {pool.length}</p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {pool.map((s) => (
              <Card key={s.id} step={s} zone={undefined} onPick={(z) => move({ [s.id]: z })} />
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {ZONES.map((z) => {
            const cards = STEPS.filter((s) => layout[s.id] === z.id)
            return (
              <div key={z.id} data-zone={z.id} className="zone min-h-40 rounded-2xl border border-line bg-ink-2/60 p-3 transition-colors sm:p-4">
                <div className="mb-3 flex items-start justify-between gap-3 px-1">
                  <div>
                    <p className={`font-display text-base font-semibold ${ZONE_STYLE[z.id].text}`}>{z.title}</p>
                    <p className="mt-1 text-xs text-mute">{z.hint}</p>
                  </div>
                  <span className="font-mono text-xs text-mute">{cards.length}</span>
                </div>
                <div className="grid gap-2">
                  {cards.map((s) => (
                    <Card key={s.id} step={s} zone={z.id} onPick={(next) => move({ [s.id]: next })} />
                  ))}
                  {!cards.length && <p className="rounded-xl border border-dashed border-line px-3 py-6 text-center text-xs text-mute">Пусто</p>}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="button"
          disabled={!ready}
          onClick={onRun}
          className="rounded-full bg-ai px-7 py-4 font-semibold text-ink transition enabled:hover:brightness-110 disabled:cursor-not-allowed disabled:bg-line disabled:text-mute"
        >
          {ready ? 'Запустить на 100 обращениях' : `Осталось разложить: ${STEPS.length - placed}`}
        </button>
        <div className="flex gap-4 text-sm">
          {placed > 0 && (
            <button type="button" className="text-mute underline-offset-4 hover:text-paper hover:underline" onClick={() => move(Object.fromEntries(STEPS.map((s) => [s.id, undefined])))}>
              Сбросить
            </button>
          )}
          {attempts > 0 && <span className="font-mono text-mute">попыток: {attempts}</span>}
        </div>
      </div>
    </Section>
  )
}

function Card({ step, zone, onPick }: { step: Step; zone: Zone | undefined; onPick: (z: Zone) => void }) {
  return (
    <article
      data-flip-id={`step-${step.id}`}
      data-step={step.id}
      className="card relative flex flex-col justify-between gap-3 rounded-xl border border-line bg-ink p-3 select-none [@media(pointer:fine)]:cursor-grab"
    >
      <div className="flex gap-3">
        <span className="font-mono text-xs text-mute">0{step.id}</span>
        <div>
          <p className="text-sm leading-snug font-semibold">{step.title}</p>
          <p className="mt-1 font-mono text-[11px] text-mute">
            {STEP_VOLUME[step.id]} из 100 · {String(step.minutes).replace('.', ',')} мин
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1" role="group" aria-label={`Зона для шага ${step.id}`}>
        {ZONES.map((z) => {
          const active = zone === z.id
          const s = ZONE_STYLE[z.id]
          return (
            <button
              key={z.id}
              type="button"
              aria-pressed={active}
              title={z.title}
              onClick={() => !active && onPick(z.id)}
              className={`rounded-md border px-1 py-2 font-mono text-[11px] transition ${
                active ? `${s.bg} border-transparent text-ink` : 'border-line text-mute hover:border-paper hover:text-paper'
              }`}
            >
              {s.short}
            </button>
          )
        })}
      </div>
    </article>
  )
}
