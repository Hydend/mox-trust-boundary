import { useEffect, useRef } from 'react'
import { COMPANIES, REASONS, type ReasonId } from '@/data/career'
import { gsap, useGSAP } from '@/lib/gsap'
import { AGENT_SPLIT, STRENGTHS } from '@/data/ideas'
import { MISTAKES, PROMPTS } from '@/data/workflow'
import { useDialogFocus, useScrollLock } from '@/walk/Interior'

type Props = {
  reasons: Set<ReasonId>
  onClose: () => void
  onGo: (id: ReasonId) => void
}

/** The MOX office at the end of the alley: locked until all three reasons are collected. */
export function Office({ reasons, onClose, onGo }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const open = reasons.size >= 3
  const ids = Object.keys(REASONS) as ReasonId[]
  useScrollLock()
  useDialogFocus(root)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const tl = gsap.timeline()
      tl.from(root.current, { autoAlpha: 0, duration: 0.3 })
      if (open) {
        tl.from(q('.light'), { scale: 0, autoAlpha: 0, duration: 1.1, ease: 'expo.out' }, 0)
          .from(q('.o-item'), { autoAlpha: 0, y: 30, stagger: 0.08, duration: 0.6, ease: 'power3.out' }, 0.3)
          .from(q('.reason-card'), { autoAlpha: 0, y: 40, rotateX: -30, transformOrigin: '50% 0%', stagger: 0.15, duration: 0.8, ease: 'back.out(1.6)' }, 0.5)
      } else {
        tl.from(q('.o-item'), { autoAlpha: 0, y: 20, stagger: 0.06, duration: 0.4 }, 0.1).fromTo(q('.lock'), { rotation: -12 }, { rotation: 12, repeat: 5, yoyo: true, duration: 0.08 }, 0.3)
      }
    },
    { scope: root },
  )

  return (
    <div ref={root} className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label="Офис MOX">
      <div className="absolute inset-0 bg-[#0b0a16]/95 backdrop-blur" onClick={onClose} />
      {open && <div className="light pointer-events-none absolute top-0 left-1/2 size-[120vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#9b8cff40,transparent_60%)]" />}

      <div className="relative h-full overflow-y-auto px-4 pt-16 pb-10 sm:px-8" data-lenis-prevent>
        <div className="mx-auto max-w-5xl">
          <div className="flex justify-end">
            <button type="button" onClick={onClose} className="rounded-full border border-line px-3 py-1.5 text-xs text-mute hover:text-paper">
              ← на аллею
            </button>
          </div>

          {!open ? (
            <div className="mx-auto max-w-xl py-10 text-center">
              <div className="lock o-item text-5xl" role="img" aria-label="Закрыто">🔒</div>
              <h3 className="o-item mt-4 font-display text-2xl font-semibold sm:text-3xl">Дверь пока закрыта</h3>
              <p className="o-item mt-3 text-mute">Она откроется, когда я соберу три причины, почему со мной стоит работать. Они спрятаны в зданиях на аллее.</p>
              <ul className="mt-8 grid gap-2 text-left">
                {ids.map((id) => {
                  const r = REASONS[id]
                  const where = COMPANIES.find((c) => c.reason === id)!
                  const has = reasons.has(id)
                  return (
                    <li key={id} className="o-item flex items-center justify-between gap-3 rounded-xl border border-line p-4">
                      <span className="flex items-center gap-3">
                        <span className={`flex size-7 items-center justify-center rounded-md font-mono text-xs ${has ? 'bg-good text-ink' : 'border border-line text-mute'}`}>{r.n}</span>
                        <span className={has ? '' : 'text-mute'}>{has ? r.title : '???'}</span>
                      </span>
                      {!has && (
                        <button type="button" onClick={() => onGo(id)} className="shrink-0 rounded-full bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
                          в {where.name} →
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : (
            <>
              <p className="o-item font-mono text-xs tracking-widest text-ai uppercase">Офис MOX · 2026 · добро пожаловать</p>
              <h3 className="o-item mt-3 max-w-3xl font-display text-[clamp(1.6rem,4vw,3rem)] leading-tight font-semibold text-balance">
                Пять лет, пять компаний, курс EPAM, пять своих проектов и один рюкзак. Вот почему со мной стоит работать.
              </h3>

              <div className="mt-10 grid gap-3 [perspective:900px] lg:grid-cols-3">
                {ids.map((id) => {
                  const r = REASONS[id]
                  return (
                    <article key={id} className="reason-card flex flex-col rounded-2xl border border-good/40 bg-ink-2 p-6">
                      <span className="font-display text-4xl font-bold text-good">{r.n}</span>
                      <h4 className="mt-3 font-display text-lg leading-snug font-semibold">{r.title}</h4>
                      <p className="mt-3 text-sm text-paper/85">{r.text}</p>
                      <p className="mt-auto border-t border-line pt-4 text-xs text-mute">{r.proof}</p>
                    </article>
                  )
                })}
              </div>

              <h4 className="o-item mt-14 font-display text-xl font-semibold sm:text-2xl">Как я строю с ИИ</h4>
              <p className="o-item mt-2 max-w-2xl text-sm text-mute">
                Код пишет агент, а я отвечаю за постановку, границы и проверку. Поэтому результат можно объяснить и защитить.
              </p>

              <div className="mt-5 grid gap-3">
                <article className="o-item flex flex-col rounded-2xl border border-line p-5">
                  <h5 className="font-semibold">Агент для Kommo CRM: кто за что отвечает</h5>
                  <p className="mt-1 text-xs text-mute">мой текущий проект, медицинская клиника</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm lg:max-w-3xl">
                    <div>
                      <p className="mb-2 font-mono text-[11px] tracking-widest text-human uppercase">Я</p>
                      <ul className="grid gap-1.5">
                        {AGENT_SPLIT.me.map((x) => (
                          <li key={x} className="rounded-md bg-ink-2 px-2 py-1.5">{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 font-mono text-[11px] tracking-widest text-ai uppercase">ИИ</p>
                      <ul className="grid gap-1.5">
                        {AGENT_SPLIT.ai.map((x) => (
                          <li key={x} className="rounded-md bg-ai/10 px-2 py-1.5">{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </div>

              <div className="mt-3 grid gap-3 lg:grid-cols-3">
                {STRENGTHS.map((st) => (
                  <article key={st.title} className="o-item flex flex-col rounded-2xl border border-line p-5">
                    <h5 className="font-semibold">{st.title}</h5>
                    <p className="mt-2 text-sm text-mute">{st.text}</p>
                    <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {st.tags.map((t) => (
                        <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-paper/80">{t}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <h4 className="o-item mt-14 font-display text-xl font-semibold sm:text-2xl">Как сделан этот сайт</h4>
              <p className="o-item mt-2 max-w-2xl text-sm text-mute">
                Весь сайт собран в Claude Code. Мои ключевые промпты и ошибки, которые допустил AI и которые я поймал проверкой. Нажмите,
                чтобы раскрыть.
              </p>
              <div className="mt-5 grid gap-3 lg:grid-cols-2">
                <div className="o-item rounded-2xl border border-line p-5">
                  <p className="font-mono text-[11px] tracking-widest text-ai uppercase">Промпты · {PROMPTS.length}</p>
                  <ul className="mt-3 grid gap-2">
                    {PROMPTS.map((pr) => (
                      <li key={pr.title}>
                        <details className="group rounded-xl bg-ink-2 px-4 py-3 [overflow-wrap:anywhere]">
                          <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden">
                            <span className="mr-2 inline-block text-ai transition group-open:rotate-90">›</span>
                            {pr.title}
                          </summary>
                          <blockquote className="mt-3 border-l-2 border-ai pl-3 font-mono text-xs leading-relaxed text-paper/90">{pr.text}</blockquote>
                          <p className="mt-2 text-xs text-mute">{pr.why}</p>
                        </details>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="o-item rounded-2xl border border-line p-5">
                  <p className="font-mono text-[11px] tracking-widest text-bad uppercase">Где AI ошибался · {MISTAKES.length}</p>
                  <ul className="mt-3 grid gap-2">
                    {MISTAKES.map((m) => (
                      <li key={m.title}>
                        <details className="group rounded-xl bg-ink-2 px-4 py-3 [overflow-wrap:anywhere]">
                          <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden">
                            <span className="mr-2 inline-block text-bad transition group-open:rotate-90">›</span>
                            {m.title}
                          </summary>
                          <p className="mt-3 text-xs text-mute">{m.text}</p>
                          <p className="mt-2 text-xs">
                            <span className="text-good">Исправление: </span>
                            {m.fix}
                          </p>
                        </details>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="o-item mt-12 font-mono text-xs text-mute">full-time · GMT+5 · старт через 3–4 недели после оффера, а изучать процессы начну сразу</p>
              <div className="o-item mt-4 flex flex-wrap gap-3">
                <a href="https://t.me/zhzhanibek" target="_blank" rel="noreferrer" className="rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink hover:bg-white">
                  Написать в Telegram
                </a>
                <a href="https://www.linkedin.com/in/zhanibekzhulkenov/" target="_blank" rel="noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-semibold hover:border-paper">
                  LinkedIn
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
