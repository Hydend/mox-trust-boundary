import { Eyebrow, H2, Section, ZoneTag } from '@/components/ui'
import type { Zone } from '@/data/steps'

export const IDEAS: { title: string; text: string; split: { zone: Zone; what: string }[] }[] = [
  {
    title: 'Агент-брифер вместо первого созвона',
    text: 'Клиент заполняет бриф в диалоге: агент задаёт уточняющие вопросы, ловит противоречия и отдаёт команде структурированную сводку.',
    split: [
      { zone: 'ai', what: 'вопросы, структура, сводка' },
      { zone: 'human', what: 'решение, браться ли за проект' },
    ],
  },
  {
    title: 'Черновик коммерческого предложения',
    text: 'Из брифа и шаблонов студии собирается КП: состав работ, этапы, похожие кейсы. Менеджер правит, а не пишет с нуля.',
    split: [
      { zone: 'ai', what: 'состав работ и кейсы' },
      { zone: 'check', what: 'формулировки и этапы' },
      { zone: 'human', what: 'цена и сроки — всегда' },
    ],
  },
  {
    title: 'RAG по архиву прошлых проектов',
    text: '«Сколько заняла похожая задача и где мы ошиблись в оценке?» Ответ со ссылками на проекты. Ответ без источника не показывается.',
    split: [
      { zone: 'ai', what: 'поиск и ссылки на источники' },
      { zone: 'human', what: 'финальная оценка бюджета' },
    ],
  },
]

export function ForMox() {
  return (
    <Section id="formox">
      <Eyebrow n="04">Что бы я сделал у вас</Eyebrow>
      <H2>Три идеи для MOX — и где в каждой проходит граница</H2>
      <p className="reveal mt-5 max-w-2xl text-mute">
        Я не знаю ваших процессов изнутри, поэтому это гипотезы, а не план. Первым делом я бы проверил их на реальных данных студии.
      </p>
      <div className="mt-10 grid gap-3 lg:grid-cols-3">
        {IDEAS.map((idea, i) => (
          <article key={idea.title} className="reveal flex flex-col rounded-2xl border border-line bg-ink-2/60 p-6">
            <span className="font-mono text-xs text-mute">0{i + 1}</span>
            <h3 className="mt-3 font-display text-lg leading-snug font-semibold">{idea.title}</h3>
            <p className="mt-3 text-sm text-mute">{idea.text}</p>
            <ul className="mt-auto grid gap-2 pt-6">
              {idea.split.map((s) => (
                <li key={s.what} className="flex items-center justify-between gap-3 text-sm">
                  <span>{s.what}</span>
                  <ZoneTag zone={s.zone} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
