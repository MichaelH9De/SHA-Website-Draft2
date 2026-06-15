import ButtonLink from './ButtonLink'
import type { SiteImage } from '../types/content'

type VisualCTAProps = {
  eyebrow: string
  title: string
  text: string
  image?: SiteImage
  primaryHref: string
  primaryLabel: string
  secondaryHref?: string
  secondaryLabel?: string
}

export default function VisualCTA({
  eyebrow,
  title,
  text,
  image,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: VisualCTAProps) {
  return (
    <div className="visual-cta card">
      {image ? <img src={image.src} alt={image.alt} loading="lazy" /> : null}
      <div className="visual-cta__content">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-panel__actions">
          <ButtonLink to={primaryHref}>{primaryLabel}</ButtonLink>
          {secondaryHref && secondaryLabel ? (
            <ButtonLink to={secondaryHref} variant="secondary">
              {secondaryLabel}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </div>
  )
}
