import { Link } from 'react-router'
import { ArrowRight, Eye, Scale, Sprout, Target } from 'lucide-react'
import { CtaBand, PageHero, SectionHead, Seo } from '../components/common'
import treeLogo from '../assets/tree-logo.png'
import { services } from '../data/services'
import { site } from '../data/site'

const values = [
  { icon: Scale, title: 'Integrity', text: 'We recommend only what we would be comfortable explaining to our own family, and we tell you the risks along with the benefits.' },
  { icon: Eye, title: 'Transparency', text: 'Clear communication about the work involved, the documents needed, timelines and any charges, before we start.' },
  { icon: Target, title: 'Client first', text: 'Your goals, your comfort with risk and your timeline come first in every recommendation we make.' },
  { icon: Sprout, title: 'Long-term thinking', text: 'Like a tree, wealth grows over years. We focus on steady progress and relationships that last.' },
]

export default function About() {
  return (
    <>
      <Seo title="About Us" description={`About ${site.name}, Akola: trusted support for income tax, GST, audit, mutual funds, insurance, loans and fixed deposits.`} />
      <PageHero eyebrow="About us" title="Rooted in Trust. Focused on Your Growth." crumbs={[{ label: 'About Us' }]}>
        A local financial services firm in {site.address.city} helping families and businesses with tax, compliance, investments and protection.
      </PageHero>

      <section className="section">
        <div className="container about-page__grid">
          <div className="about-page__copy">
            <SectionHead align="left" eyebrow="Our story" title="Why “DhanVriksha”?" />
            <p>
              <strong>Dhan</strong> means wealth and <strong>Vriksha</strong> means tree. A tree does not grow overnight. It needs strong roots,
              steady care and time. We believe financial wellbeing grows the same way.
            </p>
            <p>
              Strong roots are your basics done right: correct tax returns, timely GST compliance, well-kept accounts and adequate insurance.
              On those roots, your wealth can grow through disciplined saving and investing towards clear goals.
            </p>
            <p>
              At DhanVriksha Financial Services, we bring these together under one roof. Whether you are a salaried employee filing your
              return, a trader managing GST, a business preparing for an audit, or a family saving for the future, we give you the same care:
              clear explanations, careful work and timely follow-up.
            </p>
          </div>
          <aside className="about-page__card">
            <img className="about-page__mark" src={treeLogo} alt="" width={126} height={114} />
            <p className="about-page__quote">“Small steps, taken consistently, grow into lasting wealth.”</p>
            <p className="about-page__tag">{site.tagline}</p>
          </aside>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHead eyebrow="What guides us" title="Our Values" />
          <ul className="values">
            {values.map((v) => (
              <li key={v.title} className="value">
                <span className="value__icon"><v.icon size={26} aria-hidden /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we can help" title="Services Under One Roof" />
          <ul className="chips">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="chip">
                  <s.icon size={18} aria-hidden /> {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="center">
            <Link to="/services" className="btn btn--green">
              See all services <ArrowRight size={18} aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
