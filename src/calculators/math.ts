// Standard formulas used by Indian AMC / bank calculators. All rates are annual %.

/** SIP future value, monthly investment at the start of each month, monthly compounding. */
export function sipFutureValue(monthly: number, annualRate: number, years: number) {
  const n = Math.round(years * 12)
  const i = annualRate / 12 / 100
  const invested = monthly * n
  const value = i === 0 ? invested : monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i)
  return { invested, value, gain: value - invested }
}

/** Lump sum future value, annual compounding. */
export function lumpsumFutureValue(amount: number, annualRate: number, years: number) {
  const value = amount * Math.pow(1 + annualRate / 100, years)
  return { invested: amount, value, gain: value - amount }
}

/** Monthly SIP needed to reach a goal, after inflating today's cost to the goal year. */
export function goalSip(todayCost: number, years: number, annualRate: number, inflation: number) {
  const target = todayCost * Math.pow(1 + inflation / 100, years)
  const n = Math.round(years * 12)
  const i = annualRate / 12 / 100
  const factor = i === 0 ? n : ((Math.pow(1 + i, n) - 1) / i) * (1 + i)
  const monthly = target / factor
  const invested = monthly * n
  return { target, monthly, invested, gain: target - invested }
}

/** Reducing-balance loan EMI. */
export function emi(principal: number, annualRate: number, years: number) {
  const n = Math.round(years * 12)
  const r = annualRate / 12 / 100
  const monthly = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const total = monthly * n
  return { monthly, total, interest: total - principal, principal }
}

/** Cumulative fixed deposit, compounded quarterly (common for Indian bank FDs). */
export function fdMaturity(principal: number, annualRate: number, months: number) {
  const value = principal * Math.pow(1 + annualRate / 400, months / 3)
  return { invested: principal, value, gain: value - principal }
}

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const formatINR = (v: number) => (Number.isFinite(v) ? inr.format(Math.round(v)) : '—')

/** Compact Indian notation for labels: ₹4.5 L, ₹1.2 Cr. */
export function formatShort(v: number) {
  if (v >= 1e7) return `₹${(v / 1e7).toFixed(2).replace(/\.?0+$/, '')} Cr`
  if (v >= 1e5) return `₹${(v / 1e5).toFixed(2).replace(/\.?0+$/, '')} L`
  return formatINR(v)
}
