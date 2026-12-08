import type { ReactNode } from 'react'

export type Zone = 'ai' | 'check' | 'human'

export function Section({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl scroll-mt-16 px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      {children}
    </section>
  )
}

export function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="reveal mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-mute uppercase">
      <span className="text-paper">{n}</span>
      <span className="h-px w-8 bg-line" />
      {children}
    </p>
  )
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="reveal font-display text-[clamp(1.5rem,3.6vw,2.9rem)] leading-[1.15] font-semibold text-balance">{children}</h2>
}

export const ZONE_STYLE: Record<Zone, { dot: string; text: string; border: string; bg: string; short: string }> = {
  ai: { dot: 'bg-ai', text: 'text-ai', border: 'border-ai', bg: 'bg-ai', short: 'ИИ' },
  check: { dot: 'bg-check', text: 'text-check', border: 'border-check', bg: 'bg-check', short: 'ИИ + проверка' },
  human: { dot: 'bg-human', text: 'text-human', border: 'border-human', bg: 'bg-human', short: 'Человек' },
}

export function ZoneTag({ zone }: { zone: Zone }) {
  const s = ZONE_STYLE[zone]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[11px] whitespace-nowrap ${s.border} ${s.text}`}>
      <span className={`size-1.5 rounded-full ${s.dot}`} />
      {s.short}
    </span>
  )
}
