const nf = new Intl.NumberFormat('ru-RU')

export const money = (n: number) => `${n < 0 ? '−' : n > 0 ? '+' : ''}${nf.format(Math.abs(n))} ₸`
export const plainMoney = (n: number) => `${nf.format(n)} ₸`
export const hours = (minutes: number) => (minutes / 60).toFixed(1).replace('.', ',')
export const num = (n: number) => nf.format(n)

export function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few
  return many
}
