import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'
import ImagePanel from '../components/ImagePanel'
import ButtonLink from '../components/ButtonLink'
import { careersRoles, contactDetails, imageLibrary } from '../data/site'

const offerings = [
  'Technically serious project work rather than empty role inflation',
  'A team environment that values clear thinking, coordination discipline and useful output',
  'Exposure to mechanical, electrical, BIM and sustainability workflows that genuinely intersect',
  'A consultancy culture that stays grounded in delivery rather than theatre',
]

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        blueTitle="Work with"
        whiteTitle="people who care about detail"
        description="The careers page now has room for real team imagery, role pathways and a grounded explanation of why technical people would want to work at SHA."
        image={imageLibrary.team}
        primaryHref="/contact"
        primaryLabel="Start a careers conversation"
        secondaryHref="/about"
        secondaryLabel="About the team"
      />

      <section className="section">
        <div className="container two-column-layout">
          <div>
            <SectionIntro
              eyebrow="Why join SHA"
              blueTitle="Real technical work"
              whiteTitle="without the usual noise"
              description="The proposition is simple. High standards, collaborative delivery and project work that rewards careful thinking rather than generic consultant behaviour."
              compact
            />
            <div className="stack">
              {offerings.map((item) => (
                <article key={item} className="card interactive-card">
                  <h3>{item}</h3>
                </article>
              ))}
            </div>
          </div>
          <ImagePanel
            image={imageLibrary.office}
            label="Careers visual placeholder"
            title="Replace with real SHA team, office or site imagery"
            points={['Team review photography', 'Office workspace imagery', 'Site visit imagery']}
          />
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="Priority roles"
            blueTitle="Mechanical, electrical"
            whiteTitle="BIM and sustainability"
            description="Example role categories to structure a grounded careers page without turning it into a personality cult."
          />
          <div className="card-grid card-grid--two">
            {careersRoles.map((role) => (
              <article key={role.title} className="card interactive-card">
                <span className="pill">{role.title}</span>
                <p>{role.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel card">
            <div>
              <span className="eyebrow">Apply</span>
              <h2 className="cta-panel__title">Interested in the work? Start with a direct conversation.</h2>
              <p>Send a short introduction and relevant experience to {contactDetails.email}. A live recruitment workflow can be added once needed.</p>
            </div>
            <div className="cta-panel__actions">
              <a className="button button--primary" href={`mailto:${contactDetails.email}?subject=SHA%20Careers%20Enquiry`}>
                Email SHA
              </a>
              <ButtonLink to="/contact" variant="ghost">
                Visit contact page
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
