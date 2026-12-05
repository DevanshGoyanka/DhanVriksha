import { Link } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { site, fullAddress, mapLink } from '../data/site'
import { services, MF_DISCLAIMER, INSURANCE_DISCLAIMER } from '../data/services'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__goldline" aria-hidden />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo tone="light" />
          <p className="footer__tag">{site.tagline}</p>
          <p className="footer__about">
            Income tax, GST, audit, mutual funds, insurance, loans and fixed deposits, handled from one office in {site.address.city}.
          </p>
        </div>
        <div>
          <h2 className="footer__h">Quick Links</h2>
          <ul className="footer__list">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/#why-us">Why Us</Link></li>
            <li><Link to="/calculators">Financial Calculators</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer__h">Services</h2>
          <ul className="footer__list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer__h">Visit or Call</h2>
          <ul className="footer__contact">
            <li>
              <MapPin size={18} aria-hidden />
              <a href={mapLink} target="_blank" rel="noopener noreferrer">{fullAddress}</a>
            </li>
            <li>
              <Phone size={18} aria-hidden />
              <span>
                <a href={`tel:${site.phoneLinks[0]}`}>{site.phones[0]}</a>
                <br />
                <a href={`tel:${site.phoneLinks[1]}`}>{site.phones[1]}</a>
              </span>
            </li>
            <li>
              <Mail size={18} aria-hidden />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__legal">
        {site.registrations.length > 0 && (
          <p className="footer__regs">
            {site.registrations.map((r) => (
              <span key={r.label}>
                {r.label}: <strong>{r.value}</strong>
              </span>
            ))}
          </p>
        )}
        <p>{MF_DISCLAIMER}</p>
        <p>{INSURANCE_DISCLAIMER}</p>
        <p>
          Information on this website is for general guidance only and is not an offer or a solicitation to buy or sell any financial
          product. Please consult us before making any financial decision. Calculator results are illustrative and not a guarantee of returns.
        </p>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottominner">
          <span>© {year} {site.name}. All rights reserved.</span>
          <span className="footer__bottomlinks">
            <Link to="/disclaimer">Disclaimer</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
