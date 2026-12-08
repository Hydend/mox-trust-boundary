import { scrollToId } from '@/lib/smooth-scroll'

const LINKS = [
  ['board', 'Тренажёр'],
  ['myway', 'Как я'],
  ['formox', 'Для MOX'],
  ['workflow', 'AI Workflow'],
  ['stack', 'Стек'],
] as const

export function Nav({ attempts }: { attempts: number }) {
  return (
    <nav className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-5 sm:px-8">
        <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="flex shrink-0 items-center gap-2 font-display text-sm font-semibold">
          <span className="flex gap-0.5" aria-hidden="true">
            <span className="h-4 w-2 rounded-sm bg-ai" />
            <span className="h-4 w-2 rounded-sm bg-paper" />
          </span>
          <span className="hidden sm:inline">Граница доверия</span>
        </button>
        {/* w-max + ml-auto: right-aligned on desktop, scrollable from the first link on phones. */}
        <div className="-mr-5 min-w-0 flex-1 overflow-x-auto pr-5 [scrollbar-width:none] sm:mr-0 sm:pr-0">
          <div className="ml-auto flex w-max gap-1">
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToId(id)
              }}
              className="shrink-0 rounded-full px-3 py-1.5 text-xs whitespace-nowrap text-mute transition hover:bg-ink-2 hover:text-paper"
            >
              {label}
            </a>
          ))}
          </div>
        </div>
        {attempts > 0 && <span className="hidden shrink-0 font-mono text-[11px] text-mute md:inline">попыток: {attempts}</span>}
      </div>
    </nav>
  )
}
