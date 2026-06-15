type SectionIntroProps = {
  eyebrow: string
  blueTitle: string
  whiteTitle: string
  description: string
  align?: 'left' | 'center'
  compact?: boolean
}

export default function SectionIntro({
  eyebrow,
  blueTitle,
  whiteTitle,
  description,
  align = 'left',
  compact = false,
}: SectionIntroProps) {
  return (
    <div className={`section-intro ${align === 'center' ? 'section-intro--center' : ''} ${compact ? 'section-intro--compact' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="split-heading">
        <span className="split-heading__blue">{blueTitle}</span>
        <span className="split-heading__white">{whiteTitle}</span>
      </h2>
      <span className="heading-underline" aria-hidden="true" />
      <p>{description}</p>
    </div>
  )
}
