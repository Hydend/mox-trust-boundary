import BlurText from '@/components/BlurText'
import ClickSpark from '@/components/ClickSpark'
import { scrollToId } from '@/lib/smooth-scroll'

export function Hero() {
  return (
    <header className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-5 pt-20 pb-16 sm:px-8">
      <p className="mb-8 font-mono text-xs tracking-widest text-mute uppercase">
        Жанибек Жулкенов · Тестовое задание AI-first Developer для MOX
      </p>
      <h1 className="font-display text-[clamp(1.5rem,4.2vw,3.5rem)] leading-[1.12] font-semibold">
        <BlurText
          text="Внедряю ИИ в бизнес-процессы — так, чтобы ему можно было доверять."
          animateBy="words"
          delay={60}
          trigger="load"
          className="text-balance"
        />
        <BlurText text="Покажу на прогулке по моей карьере." animateBy="words" delay={60} trigger="load" className="mt-2 text-ai" />
      </h1>
      <div className="mt-12 flex flex-wrap items-center gap-6">
        <ClickSpark className="w-auto! h-auto!" sparkColor={['#9b8cff', '#f2b84b', '#efece6']} sparkCount={10} sparkRadius={26}>
          <button
            type="button"
            onClick={() => scrollToId('walk')}
            className="group inline-flex items-center gap-3 rounded-full bg-paper px-7 py-4 font-semibold text-ink transition hover:bg-white"
          >
            Начать прогулку
            <span className="transition group-hover:translate-x-1">→</span>
          </button>
        </ClickSpark>
        <p className="max-w-xs text-sm text-mute">Заходите в здания, собирайте навыки в рюкзак и три причины работать со мной. В конце аллеи — офис MOX.</p>
      </div>
      <div className="absolute bottom-6 left-5 font-mono text-[11px] text-mute sm:left-8">↓ листайте</div>
    </header>
  )
}
