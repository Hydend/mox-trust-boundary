import { Eyebrow, H2, Section } from '@/components/ui'
import { CHECKS, SPLIT, STAGES, STAGES_NOTE, TOKENS, TOOLS } from '@/data/workflow'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="reveal mt-14">
      <h3 className="mb-5 font-mono text-xs tracking-widest text-mute uppercase">{title}</h3>
      {children}
    </div>
  )
}

export function Workflow() {
  const total = STAGES.reduce((s, x) => s + x.minutes, 0)
  return (
    <Section id="workflow">
      <Eyebrow n="02">AI Workflow</Eyebrow>
      <H2>Как это сделано: процесс, а не только результат</H2>
      <p className="reveal mt-5 max-w-2xl text-mute">
        Всё приложение написано в Claude Code. Ниже — что делал агент, что решал я, как проверялся результат и сколько это заняло. Полная версия —
        в AI_WORKLOG.md в репозитории.
      </p>

      <Block title="Инструменты, модели, MCP">
        <ul className="grid gap-2 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.name} className="rounded-xl border border-line p-4">
              <p className="font-semibold">{t.name}</p>
              <p className="mt-1 text-sm text-mute">{t.note}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Кто что делал">
        <div className="grid gap-3 md:grid-cols-2">
          {([['Я', SPLIT.me, 'text-paper'], ['AI-агент', SPLIT.ai, 'text-ai']] as const).map(([who, items, cls]) => (
            <div key={who} className="rounded-2xl border border-line bg-ink-2/60 p-5">
              <p className={`font-display font-semibold ${cls}`}>{who}</p>
              <ul className="mt-3 grid gap-2 text-sm text-mute">
                {items.map((x) => (
                  <li key={x} className="flex gap-2">
                    <span className={cls}>—</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Промпты и ошибки AI">
        <p className="max-w-2xl text-sm text-mute">
          Ключевые промпты, как ставился контекст и все ошибки модели с исправлениями — в{' '}
          <a
            href="https://github.com/Hydend/mox-trust-boundary/blob/main/AI_WORKLOG.md"
            target="_blank"
            rel="noreferrer"
            className="text-paper underline decoration-ai underline-offset-4 hover:decoration-paper"
          >
            AI_WORKLOG.md
          </a>
          .
        </p>
      </Block>

      <Block title="Как проверялся результат">
        <ul className="grid gap-2 text-sm">
          {CHECKS.map((c) => (
            <li key={c} className="flex gap-3 rounded-xl border border-line p-4">
              <span className="text-good">✓</span>
              {c}
            </li>
          ))}
        </ul>
      </Block>

      <Block title={`Время · ${total} мин работы агента`}>
        <div className="grid gap-2">
          {STAGES.map((s) => (
            <div key={s.stage} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 text-sm">
              <div>
                <p>{s.stage}</p>
                <div className="mt-1.5 h-1.5 rounded-full bg-line">
                  <div className="h-full rounded-full bg-ai" style={{ width: `${(s.minutes / total) * 100}%` }} />
                </div>
              </div>
              <span className="font-mono text-xs text-mute">{s.minutes} мин</span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-mute">{STAGES_NOTE}</p>
        <p className="mt-2 text-sm text-mute">{TOKENS}</p>
      </Block>
    </Section>
  )
}
