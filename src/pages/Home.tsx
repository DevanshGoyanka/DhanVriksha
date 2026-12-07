import { Link } from 'react-router'
import {
  ArrowRight,
  Calculator,
  ChartColumnIncreasing,
  Handshake,
  HeartHandshake,
  Lock,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Sprout,
  Target,
  TrendingUp,
  Users,
  ClipboardList,
  RefreshCcw,
  Building,
} from 'lucide-react'
import { CtaBand, SectionHead, Seo } from '../components/common'
import { SaplingArt } from '../components/HeroArt'
import { services } from '../data/services'
import { site } from '../data/site'

const pillars = [
  { icon: ChartColumnIncreasing, title: 'Wealth Management' },
  { icon: ShieldCheck, title: 'Financial Security' },
  { icon: Handshake, title: 'Trusted Partner' },
  { icon: TrendingUp, title: 'Long-Term Growth' },
  { icon: Users, title: 'Customer Focused' },
]

const reasons = [
  {
    icon: Building,
    title: 'One office, complete support',
    text: 'Tax, GST, audit, investments, insurance and loans under one roof, so your finances are seen as a whole and not in pieces.',
  },
  {
    icon: MessageSquareText,
    title: 'Clear, honest advice',
    text: 'We explain options, costs and risks in plain language and answer your questions before you decide anything.',
  },
  {
    icon: Target,
    title: 'Advice around your goals',
    text: 'Recommendations start from your needs, your timeline and your comfort with risk, not from a product.',
  },
  {
    icon: Lock,
    title: 'Your information stays private',
    text: 'Your documents and financial details are handled with care and used only for the work you ask us to do.',
  },
  {
    icon: RefreshCcw,
    title: 'On time, every time',
    text: 'We track due dates for returns, renewals and reviews and remind you well before they arrive.',
  },
  {
    icon: MapPin,
    title: 'A local office you can visit',
    text: `Meet us in person at our office in ${site.address.city}. Real people, a real address, and a relationship that lasts.`,
  },
]

const steps = [
  { icon: Phone, title: 'Get in touch', text: 'Call, WhatsApp, or visit the office and tell us what you need.' },
  { icon: ClipboardList, title: 'Understand', text: 'We study your documents, goals and current position.' },
  { icon: Sprout, title: 'Plan & act', text: 'We explain the options, and act only after your approval.' },
  { icon: HeartHandshake, title: 'Stay with you', text: 'Regular reviews, reminders and support whenever you need it.' },
]

export default function Home() {
  return (
    <>
      <Seo description="DhanVriksha Financial Services, Akola: income tax returns, GST, audit, mutual funds, insurance, loans and fixed deposits. Growing wealth. Securing futures." />

      {/* HERO */}
      <section className="hero">
        {/* Artwork from the reference design: golden tree, growth bars and coin stacks.
            Desktop uses the full band as background; phones use the two halves stacked. */}
        <div className="hero__art" role="img" aria-label="DhanVriksha Financial Services: golden tree with growth bars. Growing Wealth. Securing Futures." />
        <div className="hero__m-emblem" role="img" aria-label="DhanVriksha Financial Services: golden tree with growth bars. Growing Wealth. Securing Futures." />
        <div className="hero__inner">
          <div className="hero__copy">
            <h1 className="hero__title">
              <span>Your Financial Growth</span>
              <br />
              <span>Our <em>Commitment</em></span>
            </h1>
            <p className="hero__lead">Smart Financial Solutions for a Prosperous Tomorrow</p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn--gold btn--lg">
                Get Started <span className="btn__arrow"><ArrowRight size={18} aria-hidden /></span>
              </Link>
            </div>
          </div>
        </div>
        <div className="hero__m-coins" aria-hidden />
      </section>

      {/* PILLARS */}
      <section className="pillars" aria-label="Our commitments">
        <ul className="container pillars__list">
          {pillars.map((p) => (
            <li key={p.title} className="pillar">
              <span className="pillar__icon"><p.icon size={30} aria-hidden /></span>
              <span className="pillar__title">{p.title}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ABOUT */}
      <section className="about-home">
        <div className="about-home__leaf about-home__leaf--a" aria-hidden />
        <div className="container about-home__grid">
          <div className="about-home__copy">
            <SectionHead align="left" title={<>About <span className="text-green">DhanVriksha</span></>} />
            <p>
              At DhanVriksha Financial Services, we believe in building lasting wealth through trusted advice, sound planning and a
              customer-first approach.
            </p>
            <p>
              <em>Dhan</em> means wealth and <em>Vriksha</em> means tree. Like a tree that grows steadily from strong roots, lasting
              financial security is built with patience, careful compliance and informed decisions. That is how we work with every family
              and business we serve.
            </p>
            <Link to="/about" className="btn btn--green">
              Learn More <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <div className="about-home__visual">
            <div className="about-home__frame">
              <SaplingArt />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section section--tint" id="services">
        <div className="container">
          <SectionHead eyebrow="What we do" title="Our Services">
            Complete financial services for individuals, families and businesses: from filing your returns to growing and protecting your wealth.
          </SectionHead>
          <ul className="svc-grid">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="svc-card">
                  <span className="svc-card__icon"><s.icon size={28} aria-hidden /></span>
                  <h3 className="svc-card__title">{s.title}</h3>
                  <p className="svc-card__text">{s.summary}</p>
                  <span className="svc-card__more">
                    Learn more <ArrowRight size={16} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/calculators" className="svc-card svc-card--feature">
                <span className="svc-card__icon"><Calculator size={28} aria-hidden /></span>
                <h3 className="svc-card__title">Financial Calculators</h3>
                <p className="svc-card__text">Estimate SIP growth, EMIs, fixed deposit maturity and how much to save for a goal.</p>
                <span className="svc-card__more">
                  Try them <ArrowRight size={16} aria-hidden />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* WHY US */}
      <section className="section why" id="why-us">
        <div className="container">
          <SectionHead eyebrow="Why choose us" title="Built on Trust. Grown with Care." light>
            Your money and your family’s future deserve care, honesty and attention. Here is what you can expect from us.
          </SectionHead>
          <ul className="why__grid">
            {reasons.map((r) => (
              <li key={r.title} className="why__item">
                <span className="why__icon"><r.icon size={26} aria-hidden /></span>
                <h3 className="why__title">{r.title}</h3>
                <p className="why__text">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Simple Steps to Get Started" />
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="step__icon"><s.icon size={26} aria-hidden /></span>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
