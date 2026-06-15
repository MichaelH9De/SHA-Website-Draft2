import { Link } from 'react-router-dom'
import { ArrowRight, Building2, ClipboardCheck, Layers3, Wrench } from 'lucide-react'
import SectionIntro from '../components/SectionIntro'
import PageHero from '../components/PageHero'
import ProofStrip from '../components/ProofStrip'
import ProcessStepper from '../components/ProcessStepper'
import ProjectCard from '../components/ProjectCard'
import ServiceFeature from '../components/ServiceFeature'
import VisualCTA from '../components/VisualCTA'
import { differentiators, imageLibrary, processSteps, projects, services, trustSignals } from '../data/site'

const differentiatorIcons = [Building2, Layers3, Wrench, ClipboardCheck]

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="UK M&E consultancy"
        blueTitle="Coordinated M&E"
        whiteTitle="that holds up on site"
        description="Steven A Hunt & Associates delivers mechanical, electrical, public health and BIM-led coordination for projects that need technical rigour, practical buildability and clearer routes from design intent to site reality."
        image={imageLibrary.hero}
        primaryHref="/contact"
        primaryLabel="Start a technical conversation"
        secondaryHref="/services"
        secondaryLabel="Explore capabilities"
        signals={trustSignals}
      />

      <ProofStrip items={trustSignals} />

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Why SHA"
            blueTitle="Buildability"
            whiteTitle="changes the standard"
            description="SHA does not stop at clash status. The real test is whether services can be installed, accessed, maintained and coordinated within the actual constraints of the project."
          />
          <div className="card-grid card-grid--four">
            {differentiators.map((item, index) => {
              const Icon = differentiatorIcons[index]
              return (
                <article className="card interactive-card" key={item.title}>
                  <div className="icon-badge">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Capabilities"
            blueTitle="One connected"
            whiteTitle="technical system"
            description="The service offer should feel integrated rather than scattered. Each discipline is shown with a placeholder image hook ready for real SHA photography, BIM views or approved technical drawings."
          />
          <div className="service-feature-list">
            {services.slice(0, 3).map((service, index) => (
              <ServiceFeature key={service.slug} service={service} reverse={index % 2 === 1} />
            ))}
          </div>
          <div className="section-link-row">
            <Link to="/services" className="text-link">
              Explore the full service system <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-visual-section">
          <div>
            <SectionIntro
              eyebrow="Delivery method"
              blueTitle="A clearer route"
              whiteTitle="from model to site"
              description="The process has been reframed as a simple, memorable sequence. This gives the website a stronger commercial narrative and helps every page connect back to the same delivery promise."
              compact
            />
          </div>
          <ProcessStepper steps={processSteps} />
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Project evidence"
            blueTitle="Show the work"
            whiteTitle="not just the words"
            description="These are still representative project profiles, but the structure now expects image-led project cards, technical challenges, service tags and future full case studies."
          />
          <div className="card-grid card-grid--three">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <VisualCTA
            eyebrow="Next step"
            title="Bring SHA into the project before coordination risk compounds."
            text="The premium version should replace every placeholder image and project narrative with approved SHA evidence. The system is now ready for that content."
            image={imageLibrary.bimModel}
            primaryHref="/contact"
            primaryLabel="Discuss a project"
            secondaryHref="/projects"
            secondaryLabel="Review projects"
          />
        </div>
      </section>
    </>
  )
}
