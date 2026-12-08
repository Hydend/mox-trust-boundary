import { Eyebrow, H2, Section } from '@/components/ui'

const STACK = [
  { group: 'Frontend', items: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS 4'], why: 'React нужен ради useGSAP и компонентов React Bits; Vite — быстрая сборка и выгрузка в один HTML-файл.' },
  { group: 'Анимации и скролл', items: ['GSAP 3.15: ScrollTrigger, timeline', 'Lenis', '@gsap/react'], why: 'ScrollTrigger закрепляет сцену и превращает прокрутку в шаги персонажа, параллакс и смену дня и ночи. Timeline двигает двери, навыки в рюкзак и гирлянду квартала. Lenis сглаживает прокрутку и синхронизирован с тикером GSAP.' },
  { group: 'Готовые компоненты', items: ['React Bits: BlurText, ClickSpark', 'motion (зависимость React Bits)'], why: 'Ставятся исходниками, поэтому их можно править: BlurText переписан под валидную разметку. Неиспользуемые компоненты удалены из проекта.' },
  { group: 'Backend и данные', items: ['Нет'], why: 'Прогулка целиком на клиенте, данные — из резюме и описаний моих проектов. Живых вызовов модели нет — поэтому API-ключей в коде нет не потому, что спрятаны, а потому что их нет по устройству.' },
  { group: 'Хостинг', items: ['Один статический index.html', 'GitHub — исходники', 'Google Fonts'], why: 'Сборка vite-plugin-singlefile: весь JS и CSS внутри одного файла, снаружи грузятся только шрифты Google Fonts. Деплоится на любой статический хостинг: Vercel, Netlify, GitHub Pages.' },
  { group: 'AI и среда', items: ['Claude Code', 'Claude Opus 5.5', 'MCP: встроенный браузер', 'Субагент Claude Code', 'shadcn CLI, gh'], why: 'Подробно — в разделе AI Workflow выше.' },
]

export function Stack() {
  return (
    <Section id="stack">
      <Eyebrow n="03">Стек</Eyebrow>
      <H2>Ровно столько технологий, сколько нужно одной аллее</H2>
      <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {STACK.map((s) => (
          <div key={s.group} className="reveal flex flex-col rounded-2xl border border-line p-5">
            <p className="font-mono text-xs tracking-widest text-mute uppercase">{s.group}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {s.items.map((i) => (
                <li key={i} className="rounded-md bg-ink-2 px-2 py-1 text-sm">
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-mute">{s.why}</p>
          </div>
        ))}
      </div>
      <p className="reveal mt-8 max-w-3xl text-sm text-mute">
        Что осознанно не стал делать: живой вызов модели («спросите ИИ-версию меня»). Это второй этап и только через
        serverless-функцию с ключом на сервере. Сначала — основной сценарий без единой точки отказа.
      </p>
    </Section>
  )
}
