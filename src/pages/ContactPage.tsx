import { FormEvent, useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '../components/PageHero'
import { contactDetails, imageLibrary, offices, sectors, services } from '../data/site'

export default function ContactPage() {
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '')
    const company = String(formData.get('company') || '')
    const email = String(formData.get('email') || '')
    const phone = String(formData.get('phone') || '')
    const sector = String(formData.get('sector') || '')
    const service = String(formData.get('service') || '')
    const stage = String(formData.get('stage') || '')
    const details = String(formData.get('details') || '')

    const subject = encodeURIComponent(`SHA enquiry from ${name || 'website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\nSector: ${sector}\nService interest: ${service}\nProject stage: ${stage}\n\nProject details:\n${details}`,
    )

    window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`
    setMessage('Your email client should open with the enquiry details populated.')
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        blueTitle="Start the conversation"
        whiteTitle="with the right context"
        description="The enquiry flow now captures sector, service need and project stage so conversations begin with more useful technical context."
        image={imageLibrary.assurance}
      />

      <section className="section">
        <div className="container card-grid card-grid--two">
          {offices.map((office) => (
            <article key={office.city} className="office-media-card card interactive-card">
              <img src={office.image.src} alt={office.image.alt} loading="lazy" />
              <div>
                <div className="icon-badge">
                  <MapPin size={20} />
                </div>
                <h3>{office.city}</h3>
                <p>{office.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--offset">
        <div className="container contact-layout">
          <article className="card contact-card">
            <span className="eyebrow">Direct details</span>
            <div className="contact-detail">
              <Mail size={18} />
              <div>
                <span>Email</span>
                <strong>{contactDetails.email}</strong>
              </div>
            </div>
            <div className="contact-detail">
              <Phone size={18} />
              <div>
                <span>Phone</span>
                <strong>{contactDetails.phone}</strong>
              </div>
            </div>
            <p className="footer-note">{contactDetails.note}</p>
          </article>

          <article className="card contact-card">
            <span className="eyebrow">Project enquiry</span>
            <h3>Prepare a direct enquiry with the details your project team needs to share.</h3>
            <p>This placeholder flow opens your email client. Replace with a secure backend form or CRM integration before production if required.</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input className="input" type="text" name="name" required />
              </label>
              <label>
                Company
                <input className="input" type="text" name="company" />
              </label>
              <label>
                Email
                <input className="input" type="email" name="email" required />
              </label>
              <label>
                Phone
                <input className="input" type="tel" name="phone" />
              </label>
              <label>
                Sector
                <select className="input" name="sector" defaultValue="">
                  <option value="" disabled>
                    Select a sector
                  </option>
                  {sectors.map((sector) => (
                    <option key={sector.slug} value={sector.name}>
                      {sector.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Service interest
                <select className="input" name="service" defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.slug} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Project stage
                <input className="input" type="text" name="stage" placeholder="e.g. RIBA Stage 2, tender, construction" />
              </label>
              <label>
                Project details
                <textarea className="textarea" name="details" rows={6} required />
              </label>
              <button className="button button--primary" type="submit">
                Prepare email enquiry
              </button>
              {message ? <p className="form-message">{message}</p> : null}
            </form>
          </article>
        </div>
      </section>
    </>
  )
}
