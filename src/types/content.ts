export type SiteImage = {
  src: string
  alt: string
  caption?: string
  credit?: string
  replacementNeeded?: boolean
}

export type ServiceCapability = {
  slug: string
  name: string
  summary: string
  what: string
  why: string
  how: string
  bullets: string[]
  image: SiteImage
  visualLabel: string
  proofPoints: string[]
  relatedSectors: string[]
  relatedProjects: string[]
}

export type SectorProfile = {
  slug: string
  name: string
  challenge: string
  approach: string
  pressurePoints: string[]
  image: SiteImage
  relevantServices: string[]
  projectTypes: string[]
}

export type ProjectProfile = {
  slug: string
  name: string
  location: string
  type: string
  summary: string
  tags: string[]
  image: SiteImage
  gallery: SiteImage[]
  challenge: string
  response: string
  outcome: string
}
