import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'
import ServiceFeature from '../components/ServiceFeature'
import VisualCTA from '../components/VisualCTA'
import { imageLibrary, services } from '../data/site'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        blueTitle="Disciplines"
        whiteTitle="working as one system"
        description="Mechanical, electrical, public health, sustainability, BIM and assurance support are presented as a connected delivery system rather than a generic list of capabilities."
        image={imageLibrary.bimModel}
        primaryHref="/contact"
        primaryLabel="Start a technical conversation"
        secondaryHref="/projects"
        secondaryLabel="See project structure"
      />

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Capability map"
            blueTitle="Every service"
            whiteTitle="needs visual evidence"
            description="Each block now carries copy, proof points and a placeholder image slot. Replace Unsplash placeholders with real SHA project photography, BIM screenshots, drawings or technical detail images."
          />
          <div className="service-feature-list">
            {services.map((service, index) => (
              <ServiceFeature service={service} reverse={index % 2 === 1} key={service.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container feature-slab">
          <div className="feature-slab__copy">
            <span className="eyebrow">Future service pages</span>
            <h2 className="split-heading">
              <span className="split-heading__blue">Room for detail</span>
              <span className="split-heading__white">without bloating this page</span>
            </h2>
            <span className="heading-underline" aria-hidden="true" />
            <p>
              The data model now supports future /services/[slug] pages. Those pages can reuse the same service content while adding
              deeper deliverables, project examples, downloadable capability sheets and discipline-specific imagery.
            </p>
          </div>
          <div className="feature-slab__panel card">
            {services.slice(0, 4).map((service) => (
              <div className="mini-stat" key={service.slug}>
                <strong>{service.name}</strong>
                <span>{service.visualLabel}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <VisualCTA
            eyebrow="Service enquiry"
            title="Use the service structure to guide a clearer project conversation."
            text="The contact page can now capture project type, service need and current stage in a more useful way."
            image={imageLibrary.plantroom}
            primaryHref="/contact"
            primaryLabel="Discuss required services"
            secondaryHref="/sectors"
            secondaryLabel="Explore sectors"
          />
        </div>
      </section>
    </>
  )
}
