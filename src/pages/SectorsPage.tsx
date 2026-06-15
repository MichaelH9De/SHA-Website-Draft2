import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'
import SectorCard from '../components/SectorCard'
import VisualCTA from '../components/VisualCTA'
import { imageLibrary, sectors } from '../data/site'

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        blueTitle="Different buildings"
        whiteTitle="different technical pressures"
        description="Sector pages should show that SHA understands the specific pressures behind each type of project, not just that the firm has worked across a broad market."
        image={imageLibrary.commercial}
        primaryHref="/contact"
        primaryLabel="Talk through your sector"
        secondaryHref="/services"
        secondaryLabel="Review services"
      />

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Sector pressure map"
            blueTitle="Context"
            whiteTitle="drives the engineering"
            description="Each sector card now connects images, pressure points, services and project types so future sector pages can interact with projects and services consistently."
          />
          <div className="sector-card-list">
            {sectors.map((sector) => (
              <SectorCard sector={sector} key={sector.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <VisualCTA
            eyebrow="Sector-specific support"
            title="Bring SHA into the project before sector constraints narrow the options."
            text="Replace the sector placeholders with approved sector images, live project examples and real-world technical constraints from SHA experience."
            image={imageLibrary.healthcare}
            primaryHref="/contact"
            primaryLabel="Talk through your sector"
            secondaryHref="/projects"
            secondaryLabel="Review projects"
          />
        </div>
      </section>
    </>
  )
}
