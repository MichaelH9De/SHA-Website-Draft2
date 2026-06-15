import type { SectorProfile } from '../types/content'

type SectorCardProps = {
  sector: SectorProfile
}

export default function SectorCard({ sector }: SectorCardProps) {
  return (
    <article className="sector-media-card card interactive-card">
      <img src={sector.image.src} alt={sector.image.alt} loading="lazy" />
      <div className="sector-media-card__body">
        <span className="pill">{sector.name}</span>
        <h3>{sector.challenge}</h3>
        <p>{sector.approach}</p>
        <div className="sector-media-card__lists">
          <div>
            <strong>Pressure points</strong>
            <ul>
              {sector.pressurePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div>
            <strong>Relevant services</strong>
            <ul>
              {sector.relevantServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}
