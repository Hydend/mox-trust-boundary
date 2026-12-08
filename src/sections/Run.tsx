import { useRef } from 'react'
import CountUp from '@/components/CountUp'
import DecryptedText from '@/components/DecryptedText'
import { Eyebrow, H2, Section, ZoneTag } from '@/components/ui'
import { STEPS } from '@/data/steps'
import { money, num, plainMoney, plural } from '@/lib/format'
import { gsap, useGSAP } from '@/lib/gsap'
import { scrollToId } from '@/lib/smooth-scroll'
import { BEST_NET, type DotState, type Result } from '@/lib/sim'

const DOT: Record<DotState, { cls: string; label: string }> = {
  auto: { cls: 'bg-ai', label: 'закрыл ИИ сам' },
  assisted: { cls: 'bg-check', label: 'ИИ + клик человека' },
  human: { cls: 'bg-human', label: 'вёл человек' },
  error: { cls: 'bg-bad', label: 'ошибка дошла до клиента' },
}

type Props = { result: Result | null; runId: number; history: number[]; onReveal: () => void }

export function Run({ result, runId, history, onReveal }: Props) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!result) return
      const dots = gsap.utils.toArray<HTMLElement>('.dot')
      const tl = gsap.timeline()
      tl.set(dots, { backgroundColor: '#2a2a31', scale: 0.4 })
        .to(dots, { scale: 1, duration: 0.25, stagger: { each: 0.008, from: 'start' }, ease: 'back.out(2)' })
        .to(dots, { backgroundColor: (i: number) => COLOR[result.dots[i]], duration: 0.2, stagger: 0.012 }, 0.15)
        .fromTo('.result-block', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '-=0.4')
    },
    { scope: root, dependencies: [runId] },
  )

  return (
    <Section id="run">
      <div ref={root}>
        <Eyebrow n="03">Прогон</Eyebrow>
        <H2>100 обращений через вашу раскладку</H2>

        {!result && (
          <p className="reveal mt-5 max-w-xl text-mute">
            Разложите все восемь шагов выше и запустите. Каждая точка — одно обращение: запись, вопрос о цене или жалоба.
          </p>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,340px)_1fr]">
          <div>
            <div className="grid grid-cols-10 gap-1.5 sm:gap-2" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => (
                <span key={i} className={`dot aspect-square rounded-full ${result ? '' : 'bg-line'}`} />
              ))}
            </div>
            {result && (
              <ul className="result-block mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                {(Object.keys(DOT) as DotState[]).map((k) => (
                  <li key={k} className="flex items-center gap-2 text-mute">
                    <span className={`size-2.5 rounded-full ${DOT[k].cls}`} />
                    <span className="font-mono text-paper">{result.counts[k]}</span> {DOT[k].label}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {result && <Report key={runId} result={result} history={history} onReveal={onReveal} />}
        </div>
      </div>
    </Section>
  )
}

const COLOR: Record<DotState, string> = { auto: '#9b8cff', assisted: '#f2b84b', human: '#d9d5cc', error: '#ff5d50' }

function verdict(r: Result) {
  if (r.net === BEST_NET)
    return `Это лучший возможный результат: перебор всех 6561 раскладок не нашёл выше. И всё равно ${r.errors} ${plural(r.errors, 'ошибка дошла', 'ошибки дошли', 'ошибок дошло')} до клиентов. Ноль ошибок не цель: цель — чтобы ломалось только то, что дешевле починить, чем предотвратить.`
  if (r.minutesSaved === 0) return 'Ничего не сломалось. И ничего не автоматизировано: администраторы всё так же тонут.'
  if (r.net < 0) return 'Автоматизация обходится клинике дороже, чем экономит. Самые дорогие ошибки случились там, где модели доверили слишком много.'
  const pct = Math.round((r.net / BEST_NET) * 100)
  return `${pct}% от лучшего возможного результата. Близко, но где-то граница доверия проведена не там.`
}

function Report({ result: r, history, onReveal }: { result: Result; history: number[]; onReveal: () => void }) {
  const tiles = [
    { label: 'Сэкономлено времени администраторов', node: <CountUp to={r.minutesSaved / 60} decimals={1} decimalMark="," duration={1.2} suffix=" ч" trigger="load" /> },
    { label: 'Ошибок дошло до клиентов', node: <CountUp to={r.errors} duration={1.2} trigger="load" />, bad: r.errors > 0 },
    { label: 'Цена этих ошибок', node: <CountUp to={r.errorCost} duration={1.2} separator=" " suffix=" ₸" trigger="load" />, bad: r.errorCost > 0 },
    {
      label: 'Итог: экономия минус ошибки',
      node: <CountUp to={Math.abs(r.net)} duration={1.2} separator=" " prefix={r.net < 0 ? '−' : r.net > 0 ? '+' : ''} suffix=" ₸" trigger="load" />,
      big: true,
      bad: r.net < 0,
    },
  ]

  return (
    <div className="min-w-0">
      <div className="grid grid-cols-2 gap-2">
        {tiles.map((t) => (
          <div key={t.label} className={`result-block rounded-2xl border border-line p-4 ${t.big ? 'bg-ink-2' : ''}`}>
            <p className="text-xs text-mute">{t.label}</p>
            <p className={`mt-2 font-display text-lg font-semibold whitespace-nowrap tabular-nums min-[400px]:text-xl sm:text-3xl ${t.bad ? 'text-bad' : t.big ? 'text-good' : ''}`}>{t.node}</p>
          </div>
        ))}
      </div>

      <p className="result-block mt-5 text-pretty">{verdict(r)}</p>

      {r.failures.length > 0 && (
        <div className="result-block mt-8">
          <p className="mb-3 font-mono text-xs tracking-widest text-mute uppercase">Что сломалось</p>
          <ul className="grid gap-2">
            {r.failures.map((f) => (
              <li key={`${f.stepId}-${f.zone}`} className="rounded-xl border border-line p-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <DecryptedText
                    text={`ШАГ 0${f.stepId} · ${f.count} ${plural(f.count, 'раз', 'раза', 'раз')} · −${num(f.cost)} ₸`}
                    animateOn="view"
                    sequential
                    speed={30}
                    className="text-bad"
                    encryptedClassName="text-mute"
                  />
                  <ZoneTag zone={f.zone} />
                </div>
                <p className="mt-2 text-sm text-paper/90">{f.story}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {r.missed.length > 0 && (
        <div className="result-block mt-6 rounded-xl border border-dashed border-line p-4 text-sm">
          <p className="mb-2 font-mono text-xs tracking-widest text-mute uppercase">Ушло вручную, хотя модель справилась бы</p>
          <ul className="grid gap-1 text-mute">
            {r.missed.map((m) => (
              <li key={m.stepId}>
                <span className="text-paper">{STEPS[m.stepId - 1].title}</span> — {m.minutes} мин администратора
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="result-block mt-8 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => scrollToId('board')} className="rounded-full border border-paper px-6 py-3 text-sm font-semibold transition hover:bg-paper hover:text-ink">
          Переложить и запустить снова
        </button>
        <button type="button" onClick={onReveal} className="rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white">
          Как разложил я →
        </button>
      </div>

      <div className="result-block mt-6">
        <p className="font-mono text-xs text-mute">
          Попытка {history.length}. Лучший возможный итог: {money(BEST_NET)}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {history.map((n, i) => (
            <span key={i} className={`rounded-md border border-line px-2 py-1 font-mono text-[11px] ${n === BEST_NET ? 'text-good' : n < 0 ? 'text-bad' : 'text-paper'}`}>
              #{i + 1} {n === 0 ? plainMoney(0) : money(n)}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
