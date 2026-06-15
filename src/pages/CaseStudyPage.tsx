import ButtonLink from '../components/ButtonLink'
import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'
import ImagePanel from '../components/ImagePanel'
import { caseStudy } from '../data/site'

export default function CaseStudyPage() {
  return (
    <>
      <PageHero
        eyebrow={caseStudy.eyebrow}
        blueTitle="Buildability-led"
        whiteTitle="case study structure"
        description="A premium case study should explain the project pressure, technical response and visible proof behind the result. This page is now structured for that level of detail."
        image={caseStudy.heroImage}
        primaryHref="/contact"
        primaryLabel="Create live case studies"
        secondaryHref="/projects"
        secondaryLabel="Back to projects"
      />

      <section className="section">
        <div className="container case-study-grid">
          <article className="card case-study-card">
            <span className="pill">Project overview</span>
            <h2>{caseStudy.name}</h2>
            <div className="project-facts">
              <div>
                <span>Client</span>
                <strong>{caseStudy.client}</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>{caseStudy.location}</strong>
              </div>
              <div>
                <span>Value</span>
                <strong>{caseStudy.value}</strong>
              </div>
            </div>
          </article>

          <article className="card case-study-card">
            <span className="service-detail__label">Background</span>
            <p>{caseStudy.background}</p>
            <span className="service-detail__label">Overview</span>
            <p>{caseStudy.overview}</p>
          </article>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container visual-gallery">
          {caseStudy.gallery.map((image, index) => (
            <ImagePanel
              key={`${image.src}-${index}`}
              image={image}
              label={`Visual evidence ${index + 1}`}
              title={index === 0 ? 'Project context' : index === 1 ? 'Coordination logic' : 'Technical detail'}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="M&E solution"
            blueTitle="Technical response"
            whiteTitle="broken into clear parts"
            description="The strength of the page comes from explaining how systems, coordination and assurance were handled in a way clients and delivery teams can both follow."
          />
          <div className="card-grid card-grid--two">
            {caseStudy.solutionBlocks.map((block) => (
              <article className="card interactive-card" key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Challenges and solutions"
            blueTitle="Problem pressure"
            whiteTitle="answered with structure"
            description="This is where the case study earns trust. It shows specific technical challenges and the reasoning used to resolve them."
          />
          <div className="stack">
            {caseStudy.challengeSolutions.map((item) => (
              <article className="card challenge-row" key={item.challenge}>
                <div>
                  <span className="service-detail__label">Challenge</span>
                  <p>{item.challenge}</p>
                </div>
                <div>
                  <span className="service-detail__label">SHA response</span>
                  <p>{item.solution}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Outcome</span>
              <h2 className="cta-panel__title">{caseStudy.outcome}</h2>
              <p>Keep the final result calm, provable and specific. Replace illustrative wording with live project outcomes once approved.</p>
            </div>
            <div className="cta-panel__actions">
              <ButtonLink to="/projects">Back to projects</ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                Create live case studies
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
