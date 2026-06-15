import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'
import ProjectCard from '../components/ProjectCard'
import VisualCTA from '../components/VisualCTA'
import { imageLibrary, projects, sectors } from '../data/site'

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        blueTitle="Technical stories"
        whiteTitle="with visible proof"
        description="The project section now expects image-led cards, sector context, challenge-response-outcome narratives and future full case-study routes."
        image={imageLibrary.residential}
        primaryHref="/projects/buildability-case-study"
        primaryLabel="Open case study structure"
        secondaryHref="/contact"
        secondaryLabel="Build live case studies"
      />

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Project library"
            blueTitle="Representative now"
            whiteTitle="real evidence later"
            description="Keep the structure. Replace the names, images and details with approved SHA projects, anonymised case studies or sector-specific examples."
          />
          <div className="filter-row" aria-label="Future project filters">
            <span className="pill">All</span>
            {sectors.map((sector) => (
              <span className="pill" key={sector.slug}>
                {sector.name}
              </span>
            ))}
          </div>
          <div className="card-grid card-grid--three">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container project-proof-grid">
          {projects.map((project) => (
            <article className="card" key={project.slug}>
              <span className="pill">{project.type}</span>
              <h3>{project.challenge}</h3>
              <p>{project.response}</p>
              <p className="footer-note">{project.outcome}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <VisualCTA
            eyebrow="Case studies"
            title="The next step is replacing placeholders with evidence that can survive scrutiny."
            text="Each project should eventually include approved photography, facts, services delivered, technical challenge, SHA response and measurable or clearly described outcome."
            image={imageLibrary.bimModel}
            primaryHref="/projects/buildability-case-study"
            primaryLabel="Open case study structure"
            secondaryHref="/contact"
            secondaryLabel="Plan live content"
          />
        </div>
      </section>
    </>
  )
}
