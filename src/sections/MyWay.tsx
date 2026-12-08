import { useMemo } from 'react'
import { Eyebrow, H2, Section, ZoneTag } from '@/components/ui'
import { MY_LAYOUT, STEPS } from '@/data/steps'
import { money } from '@/lib/format'
import { findOptimum, simulate, stepValue } from '@/lib/sim'

const CUT = [
  {
    title: 'Свободный ответ о цене',
    text: 'Модель отлично пишет «примерно 15 000 ₸» — и в этом проблема. Цена отдаётся только из прайса; если её нет, черновик уходит человеку.',
  },
  {
    title: 'Автоответ на жалобу',
    text: 'Вежливый шаблон на жалобу технически работает и закрывает тикет. Он же отправляет клиента писать отзывы. Убрал целиком, даже черновик.',
  },
  {
    title: 'Запись без подтверждения',
    text: 'Модель умеет создавать запись в расписании. Но гонки за слот и дубли стоят дороже двух минут проверки.',
  },
]

const PROOF = [
  { metric: '−50%', text: 'время обработки документов и обращений', where: 'Astana Hub, команда AI-трансформации: определял, какие шаги модель может вести сама, описывал поведение, граничные случаи и сбои' },
  { metric: '+30%', text: 'операционная эффективность', where: 'Astana Hub: перепроектировал внутренние процессы в BPMN 2.0 и внедрил цифровые инструменты' },
  { metric: '70%', text: 'доля завершённых заказов', where: 'APARU: переписал бизнес-правила бонусов и выплат водителям по данным, проверил релиз по спецификации' },
  { metric: 'KZ', text: 'онбординг-гипотезы раскатаны на все города', where: 'Wolt: A/B-эксперименты, дашборды в Looker Studio, баланс спроса и курьеров' },
]

export function MyWay({ unlocked, onUnlock }: { unlocked: boolean; onUnlock: () => void }) {
  return (
    <Section id="myway">
      <Eyebrow n="04">Как разложил я</Eyebrow>
      <H2>Граница доверия проходит не по возможностям модели, а по цене её ошибки.</H2>
      {unlocked ? (
        <Unlocked />
      ) : (
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-line">
          <div className="pointer-events-none grid gap-2 p-4 opacity-40 blur-sm select-none" aria-hidden="true">
            {STEPS.slice(0, 5).map((s) => (
              <div key={s.id} className="h-14 rounded-xl bg-ink-2" />
            ))}
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="max-w-sm text-pretty">Сначала попробуйте сами — так честнее. Моя раскладка откроется после первого прогона.</p>
            <button type="button" onClick={onUnlock} className="text-sm text-mute underline underline-offset-4 hover:text-paper">
              Показать сразу
            </button>
          </div>
        </div>
      )}
    </Section>
  )
}

function Unlocked() {
  const mine = useMemo(() => simulate(MY_LAYOUT), [])
  // Prove the claim in the visitor's browser instead of asserting it.
  const proof = useMemo(() => {
    const t0 = performance.now()
    const opt = findOptimum()
    const same = STEPS.every((s) => opt.layout[s.id] === MY_LAYOUT[s.id])
    return { ms: Math.round(performance.now() - t0), same, net: opt.result.net }
  }, [])

  return (
    <div className="mt-10">
      <div className="overflow-hidden rounded-2xl border border-line">
        {STEPS.map((s) => (
          <div key={s.id} className="grid gap-2 border-b border-line p-4 last:border-b-0 sm:grid-cols-[2rem_minmax(0,1fr)_7rem_6rem] sm:items-center sm:gap-4">
            <span className="font-mono text-xs text-mute">0{s.id}</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-mute">{s.myReason}</p>
            </div>
            <div>
              <ZoneTag zone={MY_LAYOUT[s.id]} />
            </div>
            <span className="font-mono text-xs text-mute sm:text-right">{money(stepValue(s.id, MY_LAYOUT[s.id]))}</span>
          </div>
        ))}
      </div>

      <p className="mt-5 text-pretty">
        Итог: <span className="font-semibold text-good">{money(mine.net)}</span> на 100 обращений, {(mine.minutesSaved / 60).toFixed(1).replace('.', ',')} ч
        администраторов.{' '}
        {proof.same
          ? `Только что ваш браузер перебрал все 6561 раскладку за ${proof.ms} мс: лучше этой нет.`
          : `Перебор 6561 раскладок нашёл ${money(proof.net)} — модель стоит пересмотреть.`}
      </p>

      <h3 className="mt-14 font-display text-xl font-semibold sm:text-2xl">Убрал из автоматизации, хотя технически работало</h3>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {CUT.map((c) => (
          <div key={c.title} className="reveal rounded-2xl border border-line p-5">
            <p className="font-semibold">
              <span className="mr-2 text-bad line-through decoration-2">{c.title}</span>
            </p>
            <p className="mt-2 text-sm text-mute">{c.text}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-14 font-display text-xl font-semibold sm:text-2xl">Тот же подход — на реальных проектах</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {PROOF.map((p) => (
          <div key={p.where} className="reveal flex gap-5 rounded-2xl border border-line bg-ink-2/60 p-5">
            <span className="font-display text-3xl font-semibold text-ai">{p.metric}</span>
            <div>
              <p className="font-semibold">{p.text}</p>
              <p className="mt-1 text-sm text-mute">{p.where}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
