import { NavLink } from 'react-router-dom'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'
import { navigation, contactDetails, services } from '../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand card">
          <span className="eyebrow">Steven A Hunt &amp; Associates</span>
          <h3 className="footer-brand__title">Technical design that works when construction reality arrives.</h3>
          <p>
            SHA provides mechanical, electrical, public health, sustainability and BIM-led coordination support for projects
            that need disciplined delivery, practical assurance and clearer routes from design intent to site reality.
          </p>
          <NavLink to="/contact" className="text-link">
            Talk to SHA <ArrowRight size={16} />
          </NavLink>
        </div>

        <div className="footer-column">
          <span className="footer-column__title">Navigation</span>
          {navigation.map((item) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'} className="footer-link">
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="footer-column">
          <span className="footer-column__title">Capabilities</span>
          {services.slice(0, 6).map((service) => (
            <NavLink key={service.slug} to="/services" className="footer-link">
              {service.name}
            </NavLink>
          ))}
        </div>

        <div className="footer-column">
          <span className="footer-column__title">Contact</span>
          <div className="footer-contact">
            <span><Mail size={16} /> {contactDetails.email}</span>
            <span><Phone size={16} /> {contactDetails.phone}</span>
            <span><MapPin size={16} /> Liverpool / Birmingham</span>
          </div>
          <p className="footer-note">{contactDetails.note}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Steven A Hunt &amp; Associates.</span>
        <span>Built as a premium visual prototype. Replace placeholders with verified SHA content before launch.</span>
      </div>
    </footer>
  )
}
