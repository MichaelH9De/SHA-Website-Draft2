import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navigation } from '../data/site'

type NavbarProps = {
  open: boolean
  onToggle: () => void
  onClose: () => void
}

export default function Navbar({ open, onToggle, onClose }: NavbarProps) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="brand" onClick={onClose}>
          <span className="brand__mark">SHA</span>
          <span className="brand__text">
            <strong>Steven A Hunt</strong>
            <span>&amp; Associates</span>
          </span>
        </NavLink>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <NavLink to="/contact" className="button button--secondary header-cta">
            Discuss a project <ArrowUpRight size={16} />
          </NavLink>
          <button
            className="menu-button"
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${open ? 'mobile-nav--open' : ''}`}>
        <div className="container mobile-nav__panel">
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              onClick={onClose}
              className={({ isActive }) => `mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/contact" onClick={onClose} className="button button--primary mobile-nav__cta">
            Start a technical conversation
          </NavLink>
        </div>
      </div>
    </header>
  )
}
