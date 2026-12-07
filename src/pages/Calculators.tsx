import { useId, useState, type JSX, type ReactNode } from 'react'
import { Link, NavLink, Navigate, useParams } from 'react-router'
import { ArrowRight, Banknote, Coins, Goal, Landmark, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageHero, Seo } from '../components/common'
import { emi, fdMaturity, formatINR, formatShort, goalSip, lumpsumFutureValue, sipFutureValue } from '../calculators/math'
import { MF_DISCLAIMER } from '../data/services'

type CalcKey = 'sip' | 'lumpsum' | 'goal' | 'emi' | 'fd'

const CALCS: { key: CalcKey; label: string; icon: LucideIcon; blurb: string }[] = [
  { key: 'sip', label: 'SIP', icon: TrendingUp, blurb: 'See how a fixed monthly investment can grow over time.' },
  { key: 'lumpsum', label: 'Lump Sum', icon: Coins, blurb: 'Estimate the future value of a one-time investment.' },
  { key: 'goal', label: 'Goal Planner', icon: Goal, blurb: 'Find the monthly SIP needed for a future goal, adjusted for inflation.' },
  { key: 'emi', label: 'Loan EMI', icon: Banknote, blurb: 'Work out your monthly EMI and the total interest on a loan.' },
  { key: 'fd', label: 'Fixed Deposit', icon: Landmark, blurb: 'Calculate the maturity amount of a cumulative fixed deposit.' },
]

function Field({ label, value, onChange, min, max, step, prefix, suffix }: {
  label: string
  value: number
  onChange: (v: number) => void
  min: number
  max: number
  step: number
  prefix?: string
  suffix?: string
}) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="cfield">
      <div className="cfield__top">
        <label htmlFor={id}>{label}</label>
        <span className="cfield__box">
          {prefix && <span>{prefix}</span>}
          <input
            type="number"
            value={Number.isFinite(value) ? value : ''}
            min={min}
            max={max}
            step={step}
            aria-label={label}
            onChange={(e) => {
              const v = e.target.valueAsNumber
              onChange(Number.isFinite(v) ? Math.min(Math.max(v, 0), max) : 0)
            }}
            onBlur={() => onChange(Math.min(Math.max(value, min), max))}
          />
          {suffix && <span>{suffix}</span>}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="cfield__range"
        min={min}
        max={max}
        step={step}
        value={Math.min(Math.max(value, min), max)}
        style={{ ['--pct' as string]: `${Math.min(Math.max(pct, 0), 100)}%` }}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
      <div className="cfield__limits" aria-hidden>
        <span>{prefix}{min.toLocaleString('en-IN')}{suffix}</span>
        <span>{prefix}{max.toLocaleString('en-IN')}{suffix}</span>
      </div>
    </div>
  )
}

function Split({ a, b, aLabel, bLabel }: { a: number; b: number; aLabel: string; bLabel: string }) {
  const total = a + b
  const pa = total > 0 ? (a / total) * 100 : 50
  return (
    <div className="split">
      <div className="split__bar" role="img" aria-label={`${aLabel} ${Math.round(pa)}%, ${bLabel} ${Math.round(100 - pa)}%`}>
        <span className="split__a" style={{ width: `${pa}%` }} />
        <span className="split__b" style={{ width: `${100 - pa}%` }} />
      </div>
      <div className="split__legend">
        <span><i className="split__dot split__dot--a" /> {aLabel} <strong>{formatShort(a)}</strong></span>
        <span><i className="split__dot split__dot--b" /> {bLabel} <strong>{formatShort(b)}</strong></span>
      </div>
    </div>
  )
}

function Results({ rows, highlight }: { rows: [string, number][]; highlight: [string, number] }) {
  return (
    <>
      <div className="cres__hero">
        <span>{highlight[0]}</span>
        <strong>{formatINR(highlight[1])}</strong>
      </div>
      <dl className="cres__rows">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{formatINR(v)}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

function SipCalc() {
  const [m, setM] = useState(5000)
  const [r, setR] = useState(12)
  const [y, setY] = useState(10)
  const res = sipFutureValue(m, r, y)
  return (
    <Calc
      inputs={<>
        <Field label="Monthly investment" value={m} onChange={setM} min={500} max={200000} step={500} prefix="₹" />
        <Field label="Expected return (p.a.)" value={r} onChange={setR} min={1} max={30} step={0.5} suffix="%" />
        <Field label="Time period" value={y} onChange={setY} min={1} max={40} step={1} suffix=" yrs" />
      </>}
      results={<>
        <Results highlight={['Estimated value', res.value]} rows={[['Amount invested', res.invested], ['Estimated returns', res.gain]]} />
        <Split a={res.invested} b={res.gain} aLabel="Invested" bLabel="Returns" />
      </>}
      note={MF_DISCLAIMER}
    />
  )
}

function LumpsumCalc() {
  const [a, setA] = useState(100000)
  const [r, setR] = useState(12)
  const [y, setY] = useState(10)
  const res = lumpsumFutureValue(a, r, y)
  return (
    <Calc
      inputs={<>
        <Field label="Investment amount" value={a} onChange={setA} min={5000} max={10000000} step={5000} prefix="₹" />
        <Field label="Expected return (p.a.)" value={r} onChange={setR} min={1} max={30} step={0.5} suffix="%" />
        <Field label="Time period" value={y} onChange={setY} min={1} max={40} step={1} suffix=" yrs" />
      </>}
      results={<>
        <Results highlight={['Estimated value', res.value]} rows={[['Amount invested', res.invested], ['Estimated returns', res.gain]]} />
        <Split a={res.invested} b={res.gain} aLabel="Invested" bLabel="Returns" />
      </>}
      note={MF_DISCLAIMER}
    />
  )
}

function GoalCalc() {
  const [c, setC] = useState(1000000)
  const [y, setY] = useState(10)
  const [r, setR] = useState(12)
  const [inf, setInf] = useState(6)
  const res = goalSip(c, y, r, inf)
  return (
    <Calc
      inputs={<>
        <Field label="Cost of goal today" value={c} onChange={setC} min={50000} max={50000000} step={10000} prefix="₹" />
        <Field label="Years to goal" value={y} onChange={setY} min={1} max={40} step={1} suffix=" yrs" />
        <Field label="Expected return (p.a.)" value={r} onChange={setR} min={1} max={30} step={0.5} suffix="%" />
        <Field label="Expected inflation (p.a.)" value={inf} onChange={setInf} min={0} max={15} step={0.5} suffix="%" />
      </>}
      results={<>
        <Results highlight={['Monthly SIP needed', res.monthly]} rows={[['Goal value after inflation', res.target], ['Total amount invested', res.invested], ['Estimated returns', res.gain]]} />
        <Split a={res.invested} b={res.gain} aLabel="Invested" bLabel="Returns" />
      </>}
      note={MF_DISCLAIMER}
    />
  )
}

function EmiCalc() {
  const [p, setP] = useState(2500000)
  const [r, setR] = useState(8.5)
  const [y, setY] = useState(20)
  const res = emi(p, r, y)
  return (
    <Calc
      inputs={<>
        <Field label="Loan amount" value={p} onChange={setP} min={50000} max={50000000} step={50000} prefix="₹" />
        <Field label="Interest rate (p.a.)" value={r} onChange={setR} min={1} max={24} step={0.05} suffix="%" />
        <Field label="Loan tenure" value={y} onChange={setY} min={1} max={30} step={1} suffix=" yrs" />
      </>}
      results={<>
        <Results highlight={['Monthly EMI', res.monthly]} rows={[['Principal amount', res.principal], ['Total interest', res.interest], ['Total amount payable', res.total]]} />
        <Split a={res.principal} b={res.interest} aLabel="Principal" bLabel="Interest" />
      </>}
      note="EMI is calculated on a reducing balance. Actual EMI, rate and charges are decided by the lender."
    />
  )
}

function FdCalc() {
  const [p, setP] = useState(100000)
  const [r, setR] = useState(7)
  const [mo, setMo] = useState(36)
  const res = fdMaturity(p, r, mo)
  return (
    <Calc
      inputs={<>
        <Field label="Deposit amount" value={p} onChange={setP} min={1000} max={10000000} step={1000} prefix="₹" />
        <Field label="Interest rate (p.a.)" value={r} onChange={setR} min={1} max={12} step={0.05} suffix="%" />
        <Field label="Tenure" value={mo} onChange={setMo} min={6} max={120} step={1} suffix=" months" />
      </>}
      results={<>
        <Results highlight={['Maturity amount', res.value]} rows={[['Amount deposited', res.invested], ['Interest earned', res.gain]]} />
        <Split a={res.invested} b={res.gain} aLabel="Deposit" bLabel="Interest" />
      </>}
      note="Assumes a cumulative deposit compounded quarterly, before tax. Actual rates and compounding depend on the bank or company."
    />
  )
}

function Calc({ inputs, results, note }: { inputs: ReactNode; results: ReactNode; note: string }) {
  return (
    <div className="calc">
      <div className="calc__inputs">{inputs}</div>
      <div className="calc__results" aria-live="polite">
        {results}
        <Link to="/contact" className="btn btn--gold btn--block">
          Discuss this with us <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
      <p className="calc__note">{note} Results are illustrative estimates, not a guarantee.</p>
    </div>
  )
}

const VIEWS: Record<CalcKey, () => JSX.Element> = {
  sip: SipCalc,
  lumpsum: LumpsumCalc,
  goal: GoalCalc,
  emi: EmiCalc,
  fd: FdCalc,
}

export default function Calculators() {
  const { type } = useParams()
  if (!type) return <Navigate to="/calculators/sip" replace />
  const meta = CALCS.find((c) => c.key === type)
  if (!meta) return <Navigate to="/calculators/sip" replace />
  const View = VIEWS[meta.key]
  return (
    <>
      <Seo title={`${meta.label} Calculator`} description={`Free ${meta.label} calculator from DhanVriksha Financial Services LLP. ${meta.blurb}`} />
      <PageHero eyebrow="Plan with numbers" title="Financial Calculators" crumbs={[{ label: 'Calculators' }]}>
        Quick, simple estimates to help you plan. For advice on your own situation, talk to us.
      </PageHero>
      <section className="section">
        <div className="container">
          <nav className="ctabs" aria-label="Calculators">
            {CALCS.map((c) => (
              <NavLink key={c.key} to={`/calculators/${c.key}`} className={({ isActive }) => `ctab${isActive ? ' is-active' : ''}`}>
                <c.icon size={18} aria-hidden /> {c.label}
              </NavLink>
            ))}
          </nav>
          <div className="calc-head">
            <h2>{meta.label} Calculator</h2>
            <p>{meta.blurb}</p>
          </div>
          <View key={meta.key} />
        </div>
      </section>
    </>
  )
}
