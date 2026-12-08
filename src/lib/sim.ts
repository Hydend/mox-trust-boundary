import { MINUTE_COST, REVIEW_TIME_SHARE, STEPS, type Zone } from '@/data/steps'

/**
 * Deterministic simulation over a fixed stream of 100 inquiries.
 * Every step has an exact number of model errors (and reviewer misses) placed
 * on fixed inquiries, so the same layout always gives the same result and the
 * optimum is exact, not an artefact of sampling noise.
 */

export type Layout = Record<number, Zone>

type Inquiry = { kind: string; steps: number[]; fails: Set<number>; misses: Set<number> }

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(list: T[], rand: () => number) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

export const KINDS = [
  { kind: 'Запись на приём', count: 55, steps: [1, 2, 3, 5, 6, 7] },
  { kind: 'Вопрос о цене', count: 25, steps: [1, 2, 4] },
  { kind: 'Цена и запись', count: 10, steps: [1, 2, 3, 4, 5, 6, 7] },
  { kind: 'Спорная ситуация', count: 10, steps: [1, 2, 3, 8] },
]

function buildInquiries(): Inquiry[] {
  const rand = mulberry32(20261208)
  const list: Inquiry[] = KINDS.flatMap((k) =>
    Array.from({ length: k.count }, () => ({ kind: k.kind, steps: k.steps, fails: new Set<number>(), misses: new Set<number>() })),
  )
  shuffle(list, rand)
  for (const step of STEPS) {
    const hits = shuffle(list.filter((q) => q.steps.includes(step.id)), rand)
    hits.slice(0, step.aiFails).forEach((q, i) => {
      q.fails.add(step.id)
      if (i < step.reviewMisses) q.misses.add(step.id)
    })
  }
  return list
}

export const INQUIRIES = buildInquiries()

/** How many inquiries in the stream go through each step. */
export const STEP_VOLUME: Record<number, number> = Object.fromEntries(
  STEPS.map((s) => [s.id, INQUIRIES.filter((q) => q.steps.includes(s.id)).length]),
)

export type DotState = 'auto' | 'assisted' | 'human' | 'error'

export type Failure = { stepId: number; zone: Zone; count: number; story: string; cost: number }

export type Result = {
  dots: DotState[]
  counts: Record<DotState, number>
  minutesSaved: number
  errors: number
  errorCost: number
  savedMoney: number
  net: number
  failures: Failure[]
  /** Safe steps left entirely to humans: time the model would have saved almost for free. */
  missed: { stepId: number; minutes: number }[]
}

export function simulate(layout: Layout): Result {
  let minutesSaved = 0
  const failures = new Map<string, Failure>()
  const humanMinutes = new Map<number, number>()

  const dots = INQUIRIES.map((inq): DotState => {
    let human = false
    let assisted = false
    let broke = false
    for (const id of inq.steps) {
      const step = STEPS[id - 1]
      const zone = layout[id] ?? 'human'
      if (zone === 'human') {
        human = true
        humanMinutes.set(id, (humanMinutes.get(id) ?? 0) + step.minutes)
        continue
      }
      if (zone === 'check') {
        assisted = true
        minutesSaved += step.minutes * (1 - REVIEW_TIME_SHARE)
      } else {
        minutesSaved += step.minutes
      }
      const leaked = inq.fails.has(id) && (zone === 'ai' || inq.misses.has(id))
      if (!leaked) continue
      broke = true
      const key = `${id}:${zone}`
      const story = zone === 'check' ? (step.reviewIncident ?? step.incident) : step.incident
      const f = failures.get(key) ?? { stepId: id, zone, count: 0, story, cost: 0 }
      f.count += 1
      f.cost += step.errorCost
      failures.set(key, f)
    }
    if (broke) return 'error'
    if (human) return 'human'
    return assisted ? 'assisted' : 'auto'
  })

  const counts: Record<DotState, number> = { auto: 0, assisted: 0, human: 0, error: 0 }
  dots.forEach((d) => counts[d]++)

  const failureList = [...failures.values()].sort((a, b) => b.cost - a.cost)
  const errorCost = failureList.reduce((s, f) => s + f.cost, 0)
  const errors = failureList.reduce((s, f) => s + f.count, 0)
  const savedMoney = Math.round(minutesSaved * MINUTE_COST)

  const missed = [...humanMinutes.entries()]
    .filter(([id]) => stepValue(id, 'ai') > 0)
    .map(([stepId, minutes]) => ({ stepId, minutes: Math.round(minutes) }))

  return {
    dots,
    counts,
    minutesSaved: Math.round(minutesSaved),
    errors,
    errorCost,
    savedMoney,
    net: savedMoney - errorCost,
    failures: failureList,
    missed,
  }
}

/** Net effect of putting one step into one zone, ₸ per 100 inquiries. Steps are independent. */
export function stepValue(stepId: number, zone: Zone): number {
  const step = STEPS[stepId - 1]
  const minutes = STEP_VOLUME[stepId] * step.minutes
  if (zone === 'human') return 0
  if (zone === 'check') return Math.round(minutes * (1 - REVIEW_TIME_SHARE) * MINUTE_COST - step.reviewMisses * step.errorCost)
  return Math.round(minutes * MINUTE_COST - step.aiFails * step.errorCost)
}

/** Exhaustive search over all 3^8 = 6561 layouts. Cheap, and it proves the optimum. */
export function findOptimum(): { layout: Layout; result: Result } {
  const zones: Zone[] = ['ai', 'check', 'human']
  let best: { layout: Layout; result: Result } | null = null
  for (let n = 0; n < 3 ** STEPS.length; n++) {
    const layout: Layout = {}
    let x = n
    for (const s of STEPS) {
      layout[s.id] = zones[x % 3]
      x = Math.floor(x / 3)
    }
    const result = simulate(layout)
    if (!best || result.net > best.result.net) best = { layout, result }
  }
  return best!
}

/** Best possible net, ₸. Steps are independent, so it is the sum of per-step maxima. */
export const BEST_NET = STEPS.reduce((sum, s) => sum + Math.max(0, stepValue(s.id, 'ai'), stepValue(s.id, 'check')), 0)
