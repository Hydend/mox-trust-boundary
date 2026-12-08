import type { CSSProperties, ReactNode } from 'react'
import type { Company } from '@/data/career'

type Props = {
  company: Company | 'mox'
  left: number
  width: number
  height: number
  active: boolean
  visited: boolean
  locked?: boolean
  onEnter: () => void
}

const COLS: Record<string, number> = { loft: 3, tower: 4, mid: 3, hub: 5, school: 3, office: 4, mox: 3, kiosk: 2 }

export function Building({ company, left, width, height, active, visited, locked, onEnter }: Props) {
  const isMox = company === 'mox'
  const c = isMox ? null : company
  const variant = isMox ? 'mox' : c!.variant
  const color = isMox ? '#17142b' : c!.color
  const accent = isMox ? '#9b8cff' : c!.accent
  const name = isMox ? 'MOX' : c!.name
  const cols = COLS[variant]
  const rows = variant === 'kiosk' ? 1 : Math.max(2, Math.floor((height * 0.62) / Math.max(26, width / cols / 1.1)))

  return (
    <button
      type="button"
      onClick={onEnter}
      aria-label={isMox ? 'Войти в офис MOX' : `Зайти в ${name}`}
      className="building group absolute bottom-0 cursor-pointer text-left outline-none"
      style={{ left, width, height, '--b': color, '--a': accent } as CSSProperties}
    >
      <Roof variant={variant} width={width} />

      <div
        className="relative h-full w-full overflow-hidden rounded-t-md transition-[filter,box-shadow] duration-500"
        style={{
          background: bodyBg(variant, color),
          boxShadow: active ? `0 0 0 3px ${accent}, 0 0 60px -10px ${accent}` : 'inset -14px 0 0 rgb(0 0 0 / .12)',
        }}
      >
        <div className={`absolute inset-x-[9%] ${variant === 'kiosk' ? 'top-[34%]' : 'top-[8%]'} grid gap-[6%]`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, rowGap: 10 }}>
          {Array.from({ length: cols * rows }, (_, i) => (
            <span key={i} className="window relative block aspect-[4/5] rounded-[3px]" data-lit={(i * 7 + width) % 3 !== 0}>
              <span className="glow absolute inset-0 rounded-[3px]" />
            </span>
          ))}
        </div>

        {/* Sign + door */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span
            className={`mb-2 max-w-[92%] truncate rounded-md px-2.5 py-1 font-display text-[clamp(10px,1.1vw,14px)] font-semibold ${isMox ? 'neon' : ''}`}
            style={{ background: isMox ? 'transparent' : 'rgb(255 255 255 / .92)', color: isMox ? accent : color }}
          >
            {name}
          </span>
          <span className="relative block h-[clamp(34px,7vh,56px)] w-[clamp(26px,22%,46px)] overflow-hidden rounded-t-md bg-[#1d1b26]">
            <span className="door-light absolute inset-0" style={{ background: accent }} />
            {isMox && locked && <span className="absolute inset-0 flex items-center justify-center text-sm">🔒</span>}
          </span>
        </div>
      </div>

      {/* Floating label over the active building */}
      <span
        className={`pointer-events-none absolute ${isMox ? '-top-28' : '-top-14'} left-1/2 -translate-x-1/2 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap shadow-lg transition-all duration-300 ${
          active ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
        style={{ background: accent, color: '#15131f' }}
      >
        {isMox ? (locked ? 'Офис MOX · закрыто' : 'Офис MOX · войти') : `${c!.project ? 'Проект · ' : ''}${name}${visited ? ' ✓' : ''}`}
      </span>
      {!isMox && !c!.project && (
        <span className="pointer-events-none absolute -top-7 left-1 font-mono text-[11px] font-semibold opacity-70" style={{ color: 'var(--ink-on-sky)' }}>
          {c!.year}
          {visited && ' ✓'}
        </span>
      )}
    </button>
  )
}

function bodyBg(variant: string, color: string) {
  switch (variant) {
    case 'loft':
      return `repeating-linear-gradient(0deg, rgb(0 0 0 / .07) 0 2px, transparent 2px 14px), ${color}`
    case 'hub':
      return `repeating-linear-gradient(90deg, rgb(255 255 255 / .1) 0 2px, transparent 2px 22%), linear-gradient(160deg, ${color}, color-mix(in oklab, ${color} 70%, black))`
    case 'office':
      return `repeating-linear-gradient(180deg, rgb(255 255 255 / .08) 0 3px, transparent 3px 42px), ${color}`
    case 'mox':
      return `linear-gradient(180deg, #221d3d, ${color})`
    case 'kiosk':
      return `linear-gradient(180deg, color-mix(in oklab, ${color} 80%, white) 0 14%, ${color} 14%)`
    default:
      return `linear-gradient(180deg, color-mix(in oklab, ${color} 88%, white), ${color})`
  }
}

function Roof({ variant, width }: { variant: string; width: number }) {
  const wrap = (node: ReactNode) => <div className="pointer-events-none absolute bottom-full left-0 w-full">{node}</div>
  switch (variant) {
    case 'loft':
      return wrap(<div className="ml-[62%] h-7 w-[18%] rounded-t-sm border-b-4 border-black/20" style={{ background: 'var(--b)' }} />)
    case 'tower':
      return wrap(
        <div className="flex flex-col items-center">
          <span className="beacon block size-2 rounded-full bg-red-400" />
          <span className="block h-10 w-[3px] bg-black/40" />
          <span className="block h-3 w-[40%] rounded-t-sm" style={{ background: 'var(--b)' }} />
        </div>,
      )
    case 'mid':
      return wrap(<div className="mx-auto h-5 w-[86%] rounded-t-lg" style={{ background: 'color-mix(in oklab, var(--b) 75%, black)' }} />)
    case 'hub':
      return wrap(<div className="mx-auto rounded-t-full" style={{ width: width * 0.62, height: width * 0.28, background: 'linear-gradient(180deg, var(--a), var(--b))', opacity: 0.95 }} />)
    case 'school':
      return wrap(
        <div className="h-0 w-0" style={{ borderLeft: `${width / 2}px solid transparent`, borderRight: `${width / 2}px solid transparent`, borderBottom: `${width * 0.22}px solid var(--b)` }} />,
      )
    case 'office':
      return wrap(<div className="ml-[10%] h-4 w-[30%] rounded-t-sm bg-black/25" />)
    case 'kiosk':
      // Striped awning with a scalloped edge, like a pavilion at a fair.
      return (
        <div className="pointer-events-none absolute top-0 -left-[6%] z-10 w-[112%]">
          <div className="awning h-[clamp(16px,3.2vh,26px)] rounded-t-md" />
          <div className="awning-edge h-2.5" />
        </div>
      )
    case 'mox':
      return wrap(
        <div className="flex justify-center pb-1">
          <span className="neon font-display text-[clamp(18px,2.6vw,34px)] font-bold tracking-widest" style={{ color: 'var(--a)' }}>
            MOX
          </span>
        </div>,
      )
    default:
      return null
  }
}
