import type { SiteImage } from '../types/content'

type ImagePanelProps = {
  image: SiteImage
  label?: string
  title?: string
  points?: string[]
}

export default function ImagePanel({ image, label, title, points = [] }: ImagePanelProps) {
  return (
    <figure className="image-panel card">
      <img src={image.src} alt={image.alt} loading="lazy" />
      <figcaption>
        {label ? <span className="pill">{label}</span> : null}
        {title ? <strong>{title}</strong> : null}
        <span>{image.caption}</span>
      </figcaption>
      {points.length ? (
        <ul className="image-panel__points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
    </figure>
  )
}
