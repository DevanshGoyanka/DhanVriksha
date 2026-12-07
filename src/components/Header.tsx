import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import { site } from '../data/site'
import { services } from '../data/services'

const isHoverDesktop = () => window.matchMedia('(hover: hover) and (min-width: 1025px)').matches

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__contacts">
          <span className="topbar__item">
            <Phone size={15} aria-hidden />
            <a href={`tel:${site.phoneLinks[0]}`}>{site.phones[0]}</a>
            <span className="topbar__sep" aria-hidden>/</span>
            <a href={`tel:${site.phoneLinks[1]}`}>{site.phones[1]}</a>
          </span>
          <span className="topbar__item topbar__email">
            <Mail size={15} aria-hidden />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        </div>
        <span className="topbar__item topbar__loc">
          <MapPin size={15} aria-hidden /> {site.address.city}, {site.address.state}
        </span>
      </div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [svcOpen, setSvcOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const dropRef = useRef<HTMLLIElement>(null)

  // Close menus whenever the route changes (adjusting state during render, per React docs).
  const [navKey, setNavKey] = useState(location.key)
  if (navKey !== location.key) {
    setNavKey(location.key)
    setOpen(false)
    setSvcOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setSvcOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSvcOpen(false)
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const servicesActive = location.pathname.startsWith('/services')
  const whyActive = location.pathname === '/' && location.hash === '#why-us'

  return (
    <>
      <TopBar />
      <header className={`header${location.pathname === '/' ? ' header--home' : ''}${scrolled ? ' header--scrolled' : ''}`}>
        <div className="container header__inner">
          <Logo />
          <button
            className="header__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
          <nav id="main-nav" className={`nav${open ? ' nav--open' : ''}`} aria-label="Main">
            <ul className="nav__list">
              <li>
                <NavLink to="/" end className={({ isActive }) => `nav__link${isActive && !whyActive ? ' is-active' : ''}`}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}>
                  About Us
                </NavLink>
              </li>
              <li
                ref={dropRef}
                className={`nav__drop${svcOpen ? ' is-open' : ''}`}
                onMouseEnter={() => isHoverDesktop() && setSvcOpen(true)}
                onMouseLeave={() => isHoverDesktop() && setSvcOpen(false)}
              >
                <button
                  className={`nav__link nav__dropbtn${servicesActive ? ' is-active' : ''}`}
                  aria-expanded={svcOpen}
                  aria-controls="services-menu"
                  onClick={() =>
                    // On hover desktops the menu is already open from hovering, so a click keeps it open
                    // instead of closing it; touch screens and the mobile menu toggle as usual.
                    setSvcOpen((v) => (isHoverDesktop() ? true : !v))
                  }
                >
                  Our Services <ChevronDown size={16} aria-hidden className="nav__chev" />
                </button>
                <ul id="services-menu" className="nav__menu">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} className="nav__menuitem">
                        <s.icon size={18} aria-hidden />
                        <span>{s.title}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="nav__menuall">
                    <Link to="/services">View all services →</Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link to="/#why-us" className={`nav__link${whyActive ? ' is-active' : ''}`}>
                  Why Us
                </Link>
              </li>
              <li>
                <NavLink to="/calculators" className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}>
                  Calculators
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}>
                  Contact Us
                </NavLink>
              </li>
            </ul>
            <div className="nav__mobilecta">
              <a className="btn btn--gold" href={`tel:${site.phoneLinks[0]}`}>
                <Phone size={18} aria-hidden /> Call {site.phones[0]}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
