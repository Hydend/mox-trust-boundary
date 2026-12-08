export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-5 pt-10 pb-16 sm:px-8">
      <div className="rounded-3xl border border-line bg-ink-2/60 p-6 sm:p-10">
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Жанибек Жулкенов · Астана · готов к удалёнке и релокации</p>
        <p className="mt-4 max-w-3xl font-display text-2xl leading-snug font-semibold text-balance sm:text-4xl">
          Подключить модель умеют многие. Я знаю, где ей нельзя доверять, — и довожу до цифр.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://t.me/zhzhanibek" target="_blank" rel="noreferrer" className="rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white">
            Telegram @zhzhanibek
          </a>
          <a href="https://www.linkedin.com/in/zhanibekzhulkenov/" target="_blank" rel="noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-paper">
            LinkedIn
          </a>
          <a href="https://github.com/Hydend/mox-trust-boundary" target="_blank" rel="noreferrer" className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-paper">
            Код на GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
