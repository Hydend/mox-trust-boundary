import type { ReactNode } from 'react'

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

