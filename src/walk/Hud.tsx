import { useRef } from 'react'
import { ALL_SKILLS, ALLEY as COMPANIES, REASONS, type ReasonId } from '@/data/career'
import { gsap, useGSAP } from '@/lib/gsap'

type Props = {
  stops: number
  active: number | null
  visited: Set<string>
  skills: number
  reasons: Set<ReasonId>
  activeLabel: string | null
  onGo: (i: number) => void
  onEnter: () => void
}

export function Hud({ stops, active, visited, skills, reasons, activeLabel, onGo, onEnter }: Props) {
  const bag = useRef<HTMLDivElement>(null)

  // Bounce the backpack whenever new skills land in it.
  useGSAP(() => {
    if (skills) gsap.fromTo(bag.current, { scale: 1.25 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' })
  }, [skills])

  return (
    <>
      <div className="absolute inset-x-0 top-16 z-20 px-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center gap-2 rounded-2xl bg-ink/75 p-2 pl-3 text-paper shadow-xl backdrop-blur-md sm:gap-4 sm:pl-4">
          {/* Route: one dot per building, click to walk there */}
          <ol className="flex min-w-0 flex-1 items-center">
            {Array.from({ length: stops }, (_, i) => {
              const c = COMPANIES[i]
              const done = c ? visited.has(c.id) : false
              const isActive = active === i
              return (
                <li key={i} className="flex min-w-0 flex-1 items-center last:flex-none">
                  <button
                    type="button"
                    onClick={() => onGo(i)}
                    title={c ? `${c.project ? 'Проект' : c.year} · ${c.name}` : 'Офис MOX'}
                    aria-label={`Идти к: ${c ? c.name : 'офис MOX'}${done ? ', посещено' : ''}`}
                    className={`relative flex shrink-0 before:absolute before:-inset-2.5 before:content-[''] sm:before:-inset-1.5 items-center justify-center rounded-full border-2 font-mono text-[10px] transition ${
                      c?.project ? 'size-2.5 sm:size-4' : 'size-4 sm:size-7'
                    } ${isActive ? 'scale-125 border-paper' : 'border-line'}`}
                    style={{ background: done ? c!.color : c ? 'transparent' : '#9b8cff33' }}
                  >
                    <span className="hidden sm:inline">{c ? (c.project ? '' : c.year.slice(2)) : 'M'}</span>
                  </button>
                  {i < stops - 1 && <span className={`h-0.5 min-w-0.5 flex-1 sm:mx-0.5 rounded ${done ? 'bg-paper/70' : 'bg-line'}`} />}
                </li>
              )
            })}
          </ol>

          <div ref={bag} id="hud-bag" className="flex shrink-0 items-center gap-1.5 rounded-xl bg-check/15 px-2.5 py-1.5" title="Скиллы в рюкзаке">
            <span className="block h-4 w-3 rounded-[3px] bg-check" aria-hidden="true" />
            <span className="font-mono text-xs">
              {skills}
              <span className="text-mute">/{ALL_SKILLS.length}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1" title="Причины работать со мной" role="list" aria-label="Причины работать со мной">
            {(Object.keys(REASONS) as ReasonId[]).map((id) => (
              <span
                key={id}
                role="listitem"
                aria-label={`Причина ${REASONS[id].n}: ${reasons.has(id) ? 'собрана' : 'ещё не найдена'}`}
                className={`reason-slot flex size-6 items-center justify-center rounded-md border font-mono text-[11px] transition ${
                  reasons.has(id) ? 'border-transparent bg-good text-ink' : 'border-line text-mute'
                }`}
              >
                {REASONS[id].n}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-[3%] z-20 flex justify-center px-4">
        {activeLabel ? (
          <button
            type="button"
            onClick={onEnter}
            className="enter-btn rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-ink shadow-2xl transition hover:bg-white"
          >
            {activeLabel === 'офис MOX' ? 'Подойти к двери MOX' : `Зайти в ${activeLabel}`} →
          </button>
        ) : (
          <p className="rounded-full bg-ink/70 px-4 py-2 font-mono text-[11px] text-paper/80 backdrop-blur">
            листайте вниз или нажмите на здание · {reasons.size}/3 причин
          </p>
        )}
        <span className="sr-only" aria-live="polite">
          Собрано причин: {reasons.size} из 3
        </span>
      </div>
    </>
  )
}
