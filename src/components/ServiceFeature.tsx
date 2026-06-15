import ImagePanel from './ImagePanel'
import type { ServiceCapability } from '../types/content'

type ServiceFeatureProps = {
  service: ServiceCapability
  reverse?: boolean
}

export default function ServiceFeature({ service, reverse = false }: ServiceFeatureProps) {
  return (
    <article className={`service-feature ${reverse ? 'service-feature--reverse' : ''}`}>
      <div className="service-feature__copy">
        <span className="pill">{service.visualLabel}</span>
        <h3>{service.name}</h3>
        <p>{service.summary}</p>
        <div className="service-feature__detail-grid">
          <div>
            <span className="service-detail__label">Why it matters</span>
            <p>{service.why}</p>
          </div>
          <div>
            <span className="service-detail__label">How SHA handles it</span>
            <p>{service.how}</p>
          </div>
        </div>
        <ul className="inline-list">
          {service.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
      <ImagePanel image={service.image} label="Visual placeholder" title={service.visualLabel} points={service.proofPoints} />
    </article>
  )
}
