import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'
import ImagePanel from '../components/ImagePanel'
import VisualCTA from '../components/VisualCTA'
import { differentiators, imageLibrary } from '../data/site'

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SHA"
        blueTitle="Technical judgement"
        whiteTitle="with construction awareness"
        description="The about page should prove the way SHA thinks: calm, precise, commercially aware and focused on whether design information survives real project pressure."
        image={imageLibrary.team}
        primaryHref="/services"
        primaryLabel="Explore capabilities"
        secondaryHref="/contact"
        secondaryLabel="Talk to SHA"
      />

      <section className="section">
        <div className="container two-column-layout">
          <div className="card narrative-card">
            <span className="pill">Working principle</span>
            <h2>Design credibility is measured after the drawing issue, not before it.</h2>
            <p>
              SHA should be presented as a technical partner that understands how design choices affect procurement, installation,
              commissioning, access and long-term operation. Replace this narrative with approved company history and leadership detail.
            </p>
          </div>
          <ImagePanel
            image={imageLibrary.office}
            label="Team / studio placeholder"
            title="Replace with real SHA office, workshop or project review imagery"
            points={['Leadership profile space', 'Team photography space', 'Office or site review space']}
          />
        </div>
      </section>

      <section className="section section--offset">
        <div className="container">
          <SectionIntro
            eyebrow="How SHA works"
            blueTitle="Practical detail"
            whiteTitle="over presentation theatre"
            description="These principles connect the about page back to the homepage promise, service offer and case-study structure."
          />
          <div className="card-grid card-grid--four">
            {differentiators.map((item) => (
              <article className="card interactive-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container feature-slab">
          <div className="feature-slab__copy">
            <span className="eyebrow">Content placeholder</span>
            <h2 className="split-heading">
              <span className="split-heading__blue">Add people</span>
              <span className="split-heading__white">without weakening the tone</span>
            </h2>
            <span className="heading-underline" aria-hidden="true" />
            <p>
              The next content pass should add verified directors, senior engineers, office locations, accreditations and approved
              project credentials. Keep it specific. Avoid vague culture copy and invented claims.
            </p>
          </div>
          <div className="feature-slab__panel card">
            <div className="mini-stat">
              <strong>Leadership profiles</strong>
              <span>Reserved for verified biographies, disciplines, memberships and project expertise.</span>
            </div>
            <div className="mini-stat">
              <strong>Team imagery</strong>
              <span>Use real project reviews, site visits and coordination workshops rather than generic stock portraits.</span>
            </div>
            <div className="mini-stat">
              <strong>Accreditations</strong>
              <span>Add only verified memberships, quality standards and technical qualifications.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <VisualCTA
            eyebrow="Proof needed"
            title="This page is ready for the real SHA story."
            text="Replace the placeholders with verified team, office and credential content before launch."
            image={imageLibrary.assurance}
            primaryHref="/contact"
            primaryLabel="Discuss the live content"
            secondaryHref="/projects"
            secondaryLabel="View project structure"
          />
        </div>
      </section>
    </>
  )
}
