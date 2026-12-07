import { Link, useParams } from 'react-router'
import { ArrowRight, Check, FileText, Phone, Users } from 'lucide-react'
import { CtaBand, PageHero, SectionHead, Seo } from '../components/common'
import { WhatsAppIcon } from '../components/WhatsAppButton'
import { findService, services } from '../data/services'
import { site, whatsappLink } from '../data/site'
import NotFound from './NotFound'

export function ServicesIndex() {
  return (
    <>
      <Seo title="Our Services" description="Mutual funds, insurance, loans and fixed deposits in Akola, all from one trusted office." />
      <PageHero eyebrow="Our services" title="Complete Financial Services, Under One Roof" crumbs={[{ label: 'Services' }]}>
        From growing your wealth to protecting it and financing your goals, choose a service to see what is included and the documents you will need.
      </PageHero>
      <section className="section">
        <div className="container">
          <ul className="svc-list">
            {services.map((s) => (
              <li key={s.slug} className="svc-row">
                <span className="svc-row__icon"><s.icon size={30} aria-hidden /></span>
                <div className="svc-row__body">
                  <h2 className="svc-row__title">{s.title}</h2>
                  <p>{s.summary}</p>
                  <ul className="svc-row__points">
                    {s.offerings.slice(0, 3).map((o) => (
                      <li key={o}><Check size={16} aria-hidden /> {o}</li>
                    ))}
                  </ul>
                </div>
                <Link to={`/services/${s.slug}`} className="btn btn--green svc-row__btn">
                  Details <ArrowRight size={18} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function ServiceDetail() {
  const { slug } = useParams()
  const svc = findService(slug)
  if (!svc) return <NotFound />
  const others = services.filter((s) => s.slug !== svc.slug)
  const waText = `Hello DhanVriksha Financial Services LLP, I would like to know more about your ${svc.title} services.`

  return (
    <>
      <Seo title={svc.title} description={`${svc.title} services in Akola by ${site.name}. ${svc.summary}`} />
      <PageHero eyebrow="Our services" title={svc.title} crumbs={[{ to: '/services', label: 'Services' }, { label: svc.title }]}>
        {svc.summary}
      </PageHero>

      <section className="section">
        <div className="container detail">
          <article className="detail__main">
            <p className="detail__intro">{svc.intro}</p>

            <SectionHead align="left" title="What we help with" />
            <ul className="ticks">
              {svc.offerings.map((o) => (
                <li key={o}><Check size={18} aria-hidden /> {o}</li>
              ))}
            </ul>

            <div className="detail__twin">
              <div className="info-card">
                <h3><Users size={20} aria-hidden /> Who it is for</h3>
                <ul>
                  {svc.forWhom.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div className="info-card">
                <h3><FileText size={20} aria-hidden /> Documents usually needed</h3>
                <ul>
                  {svc.documents.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>

            {svc.disclaimer && <p className="disclaimer-box">{svc.disclaimer}</p>}
          </article>

          <aside className="detail__side">
            <div className="side-card side-card--green">
              <h2>Talk to us about {svc.title}</h2>
              <p>Tell us your requirement. We will explain the process, timelines and documents clearly before we begin.</p>
              <Link to={`/contact?service=${svc.slug}`} className="btn btn--gold btn--block">
                Send an Enquiry <ArrowRight size={18} aria-hidden />
              </Link>
              <a href={`tel:${site.phoneLinks[0]}`} className="btn btn--ghost-light btn--block">
                <Phone size={18} aria-hidden /> {site.phones[0]}
              </a>
              <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light btn--block">
                <WhatsAppIcon size={18} /> WhatsApp Us
              </a>
            </div>
            <nav className="side-card" aria-label="Other services">
              <h2 className="side-card__h">Other services</h2>
              <ul className="side-links">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link to={`/services/${o.slug}`}><o.icon size={18} aria-hidden /> {o.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
