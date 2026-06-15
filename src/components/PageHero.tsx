import type { SiteImage } from '../types/content'
import ButtonLink from './ButtonLink'

type PageHeroProps = {
  eyebrow: string
  blueTitle: string
  whiteTitle: string
  description: string
  image?: SiteImage
  primaryHref?: string
  primaryLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
  signals?: string[]
}

export default function PageHero({
  eyebrow,
  blueTitle,
  whiteTitle,
  description,
  image,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  signals = [],
}: PageHeroProps) {
  return (
    <section className="page-hero section premium-hero">
      <div className="container premium-hero__grid">
        <div className="premium-hero__copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="split-heading split-heading--hero">
            <span className="split-heading__blue">{blueTitle}</span>
            <span className="split-heading__white">{whiteTitle}</span>
          </h1>
          <span className="heading-underline" aria-hidden="true" />
          <p>{description}</p>
          {(primaryHref || secondaryHref) && (
            <div className="hero-actions">
              {primaryHref && primaryLabel ? <ButtonLink to={primaryHref}>{primaryLabel}</ButtonLink> : null}
              {secondaryHref && secondaryLabel ? (
                <ButtonLink to={secondaryHref} variant="secondary">
                  {secondaryLabel}
                </ButtonLink>
              ) : null}
            </div>
          )}
          {signals.length ? (
            <ul className="hero-points">
              {signals.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          ) : null}
        </div>

        {image ? (
          <figure className="premium-hero__media media-frame">
            <img src={image.src} alt={image.alt} loading="eager" />
            <figcaption>
              <span>{image.caption}</span>
              {image.replacementNeeded ? <strong>Image placeholder</strong> : null}
            </figcaption>
            <div className="media-frame__overlay" aria-hidden="true">
              <span>Access</span>
              <span>Coordination</span>
              <span>Assurance</span>
            </div>
          </figure>
        ) : null}
      </div>
    </section>
  )
}
