import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Phone } from 'lucide-react'
import { site, whatsappLink } from '../data/site'
import { WhatsAppIcon } from './WhatsAppButton'

const BASE_TITLE = 'DhanVriksha Financial Services LLP'

function setMeta(selector: string, value: string) {
  document.head.querySelector(selector)?.setAttribute('content', value)
}

/** Updates the default <title> and description tags from index.html for each page. */
export function Seo({ title, description }: { title?: string; description: string }) {
  const full = title ? `${title} | ${BASE_TITLE}` : `${BASE_TITLE} | Mutual Funds, Insurance, Loans & Fixed Deposits in Akola`
  useEffect(() => {
    document.title = full
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', full)
    setMeta('meta[property="og:description"]', description)
  }, [full, description])
  return null
}

export function Ornament({ light = false }: { light?: boolean }) {
  return (
    <span className={`ornament${light ? ' ornament--light' : ''}`} aria-hidden>
      <span />
      <i />
      <span />
    </span>
  )
}

export function SectionHead({ eyebrow, title, children, light = false, align = 'center' }: {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  light?: boolean
  align?: 'center' | 'left'
}) {
  return (
    <div className={`section-head section-head--${align}${light ? ' section-head--light' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      <Ornament light={light} />
      {children && <div className="section-lead">{children}</div>}
    </div>
  )
}

export function PageHero({ eyebrow, title, children, crumbs }: {
  eyebrow?: string
  title: string
  children?: ReactNode
  crumbs?: { to?: string; label: string }[]
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="crumbs">
            <ol>
              <li><Link to="/">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow eyebrow--gold">{eyebrow}</p>}
        <h1 className="page-hero__title">{title}</h1>
        {children && <div className="page-hero__lead">{children}</div>}
      </div>
    </section>
  )
}

export function CtaBand({ title = 'Let’s talk about your financial goals', text = 'Visit our Akola office, call us, or send a message. We will understand your requirement and explain your options clearly.' }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2 className="cta-band__title">{title}</h2>
          <p className="cta-band__text">{text}</p>
        </div>
        <div className="cta-band__actions">
          <Link className="btn btn--gold" to="/contact">
            Book a Consultation <ArrowRight size={18} aria-hidden />
          </Link>
          <a className="btn btn--ghost-light" href={`tel:${site.phoneLinks[0]}`}>
            <Phone size={18} aria-hidden /> Call Now
          </a>
          <a className="btn btn--ghost-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
