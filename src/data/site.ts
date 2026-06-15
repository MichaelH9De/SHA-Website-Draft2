import type { ProjectProfile, SectorProfile, ServiceCapability, SiteImage } from '../types/content'

export const brand = {
  name: 'Steven A Hunt & Associates',
  shortName: 'SHA',
  strapline: 'M&E design that holds up from model to site.',
  primaryCta: 'Start a technical conversation',
  secondaryCta: 'Explore capabilities',
  colourNote: 'Current CSS variables in src/styles.css are treated as the approved colour system.',
  fontNote: 'Current Open Sans import and font stack are treated as the approved typography system.',
}

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export const imageLibrary: Record<string, SiteImage> = {
  hero: {
    src: 'https://source.unsplash.com/1800x1400/?engineering,construction,blueprint',
    alt: 'Placeholder showing technical engineering drawings and construction coordination material',
    caption: 'Placeholder image. Replace with a real SHA project, BIM coordination view or site review photograph.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  bimModel: {
    src: 'https://source.unsplash.com/1400x1000/?architecture,model,engineering',
    alt: 'Placeholder architectural model and coordination workspace',
    caption: 'Replace with a Revit, BIM or marked-up drawing screenshot approved for publication.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  plantroom: {
    src: 'https://source.unsplash.com/1400x1000/?mechanical,plantroom,pipework',
    alt: 'Placeholder mechanical services plant and pipework',
    caption: 'Replace with SHA mechanical project photography.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  electrical: {
    src: 'https://source.unsplash.com/1400x1000/?electrical,engineering,building',
    alt: 'Placeholder electrical infrastructure and containment detail',
    caption: 'Replace with SHA electrical project photography or approved technical detail.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  publicHealth: {
    src: 'https://source.unsplash.com/1400x1000/?pipes,building,services',
    alt: 'Placeholder public health pipework and building services installation',
    caption: 'Replace with SHA public health engineering imagery.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  sustainability: {
    src: 'https://source.unsplash.com/1400x1000/?sustainable,building,facade',
    alt: 'Placeholder sustainable building facade and performance-led design context',
    caption: 'Replace with SHA sustainability or energy modelling visual.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  assurance: {
    src: 'https://source.unsplash.com/1400x1000/?engineer,inspection,construction',
    alt: 'Placeholder engineer inspecting technical construction information',
    caption: 'Replace with SHA technical assurance or site review imagery.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  team: {
    src: 'https://source.unsplash.com/1400x1000/?engineers,meeting,drawings',
    alt: 'Placeholder engineering team reviewing project information',
    caption: 'Replace with real SHA team, office or workshop photography.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  office: {
    src: 'https://source.unsplash.com/1400x1000/?architecture,office,studio',
    alt: 'Placeholder design studio and project workspace',
    caption: 'Replace with SHA office or collaboration imagery.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  residential: {
    src: 'https://source.unsplash.com/1400x1000/?apartment,construction,architecture',
    alt: 'Placeholder residential development under construction',
    caption: 'Replace with approved SHA residential project image.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  commercial: {
    src: 'https://source.unsplash.com/1400x1000/?commercial,building,interior',
    alt: 'Placeholder commercial building interior and technical fit-out context',
    caption: 'Replace with approved SHA commercial project image.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  education: {
    src: 'https://source.unsplash.com/1400x1000/?university,campus,building',
    alt: 'Placeholder education campus building',
    caption: 'Replace with approved SHA education project image.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  healthcare: {
    src: 'https://source.unsplash.com/1400x1000/?healthcare,building,hospital',
    alt: 'Placeholder healthcare building and clinical environment',
    caption: 'Replace with approved SHA healthcare project image.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
  specialist: {
    src: 'https://source.unsplash.com/1400x1000/?industrial,facility,engineering',
    alt: 'Placeholder specialist industrial engineering facility',
    caption: 'Replace with approved SHA specialist or industrial project image.',
    credit: 'Unsplash placeholder',
    replacementNeeded: true,
  },
}

export const trustSignals = [
  'Mechanical, electrical and public health design',
  'Revit MEP coordination aligned to delivery needs',
  'Technical assurance grounded in construction reality',
  'Energy, compliance and sustainability support',
]

export const differentiators = [
  {
    title: 'Buildability before sign-off',
    description:
      'Coordination is only useful when systems can be installed, accessed and maintained on site. SHA tests design intent against construction reality.',
  },
  {
    title: 'Integrated technical delivery',
    description:
      'Mechanical, electrical, public health, sustainability and BIM workflows are coordinated as one delivery system, not treated as isolated tasks.',
  },
  {
    title: 'Construction-ready information',
    description:
      'Output is matched to stage, programme and trade interfaces so contractors receive information that can be actioned, not reworked.',
  },
  {
    title: 'Technical assurance that holds up',
    description:
      'Reviews focus on risk, coordination pressure points and the details that tend to fail once procurement and installation begin.',
  },
]

export const services: ServiceCapability[] = [
  {
    slug: 'mechanical-design',
    name: 'Mechanical Design',
    summary: 'Heating, cooling, ventilation and plant strategies designed around performance, maintainability and installation logic.',
    what: 'Mechanical design for new build, refurbishment and technically constrained environments.',
    why: 'Poor plant placement or inaccessible distribution routes create cost, delay and operational headaches long after design issue dates.',
    how: 'SHA develops system strategies, plantroom layouts and distribution routes with buildability reviews, access checks and coordinated BIM output.',
    bullets: ['HVAC strategy', 'Plantroom design', 'Distribution coordination', 'Refurbishment planning'],
    image: imageLibrary.plantroom,
    visualLabel: 'Plant strategy / access zones',
    proofPoints: ['Maintenance envelopes protected', 'Plant replacement routes tested', 'Primary distribution hierarchy clarified'],
    relatedSectors: ['Residential', 'Commercial', 'Education', 'Healthcare'],
    relatedProjects: ['waterfront-mixed-use-quarter'],
  },
  {
    slug: 'electrical-design',
    name: 'Electrical Design',
    summary: 'Power, lighting, containment and life-safety systems planned as part of the wider coordination strategy.',
    what: 'Electrical engineering from incoming supply strategy through final distribution, lighting and specialist systems.',
    why: 'Electrical design is rarely standalone. It drives space, plant interfaces, containment and the order in which trades can work.',
    how: 'SHA coordinates electrical infrastructure with architectural, mechanical and structural constraints to produce disciplined, construction-ready packages.',
    bullets: ['LV distribution', 'Lighting design', 'Containment coordination', 'Emergency and life-safety systems'],
    image: imageLibrary.electrical,
    visualLabel: 'Power / containment strategy',
    proofPoints: ['Infrastructure routes coordinated', 'Life-safety interfaces reviewed', 'Lighting and controls aligned to use'],
    relatedSectors: ['Commercial', 'Education', 'Healthcare', 'Industrial / Specialist'],
    relatedProjects: ['advanced-learning-campus'],
  },
  {
    slug: 'public-health',
    name: 'Public Health Engineering',
    summary: 'Water, drainage and sanitary systems designed to meet performance, hygiene and practical coordination requirements.',
    what: 'Public health design covering domestic water, drainage, sanitaryware layouts and infrastructure planning.',
    why: 'Public health routes compete for space and frequently clash with structure, ceiling zones and maintenance access.',
    how: 'SHA coordinates pipework strategy early, protects service zones and checks access and falls against real construction constraints.',
    bullets: ['Domestic water services', 'Above-ground drainage', 'Sanitary coordination', 'Plant and riser interfaces'],
    image: imageLibrary.publicHealth,
    visualLabel: 'Risers / drainage / water services',
    proofPoints: ['Falls and routes reviewed early', 'Riser interfaces rationalised', 'Access and hygiene requirements protected'],
    relatedSectors: ['Residential', 'Healthcare', 'Education'],
    relatedProjects: ['specialist-clinical-hub'],
  },
  {
    slug: 'energy-sustainability',
    name: 'Energy & Sustainability',
    summary: 'Performance analysis that supports planning, compliance and better-informed technical decisions.',
    what: 'Energy and sustainability support including DSM, Part L, TM59 and broader environmental performance advice.',
    why: 'Compliance work should inform design decisions, not sit at the end of the process as a reporting exercise.',
    how: 'SHA integrates performance modelling with system design and façade, occupancy and overheating considerations from early stages onward.',
    bullets: ['Dynamic simulation modelling', 'Part L compliance', 'TM59 overheating studies', 'BREEAM support'],
    image: imageLibrary.sustainability,
    visualLabel: 'Performance / compliance modelling',
    proofPoints: ['Overheating risk surfaced early', 'Compliance informs system choices', 'Facade and occupancy assumptions tested'],
    relatedSectors: ['Residential', 'Commercial', 'Education'],
    relatedProjects: ['advanced-learning-campus'],
  },
  {
    slug: 'bim-coordination',
    name: 'BIM & Coordination',
    summary: 'Revit MEP-led coordination aligned to ISO 19650 principles and focused on what can actually be built.',
    what: 'BIM production, spatial coordination and model-based information management.',
    why: 'A model can be clash-free and still fail on access, sequencing, fixings or workable installation space.',
    how: 'SHA uses BIM to resolve service strategy, trade interfaces and access requirements, not just to produce geometry.',
    bullets: ['Revit MEP workflows', 'ISO 19650-aligned delivery', 'Spatial coordination', 'Access and clearance checking'],
    image: imageLibrary.bimModel,
    visualLabel: 'Model-led coordination',
    proofPoints: ['Service hierarchy visible', 'Trade interfaces resolved earlier', 'Model output aligned to stage needs'],
    relatedSectors: ['Residential', 'Commercial', 'Healthcare', 'Industrial / Specialist'],
    relatedProjects: ['waterfront-mixed-use-quarter'],
  },
  {
    slug: 'technical-assurance',
    name: 'Technical Assurance',
    summary: 'Independent review and delivery support to reduce coordination risk and improve confidence at key stages.',
    what: 'Technical assurance, design reviews and client-side support across live projects.',
    why: 'Complex projects need disciplined review. Problems are cheaper to fix in design than in site instructions and rework.',
    how: 'SHA challenges assumptions, reviews design packages and supports project teams with focused technical input where risk is highest.',
    bullets: ['Design reviews', 'Risk-led coordination checks', 'Client-side technical input', 'Construction-stage support'],
    image: imageLibrary.assurance,
    visualLabel: 'Risk-led review / assurance',
    proofPoints: ['High-risk zones prioritised', 'Access, maintenance and sequence checked', 'Outputs reviewed for downstream use'],
    relatedSectors: ['Healthcare', 'Commercial', 'Industrial / Specialist'],
    relatedProjects: ['specialist-clinical-hub'],
  },
]

export const sectors: SectorProfile[] = [
  {
    slug: 'residential',
    name: 'Residential',
    challenge: 'Tight service zones, phased delivery, acoustic sensitivity and heavy coordination pressure across repetitive floorplates.',
    approach: 'SHA aligns service strategy with risers, ceiling zones, apartment planning and programme constraints from the outset.',
    pressurePoints: ['Riser strategy', 'Apartment layouts', 'Acoustic constraints', 'Phased installation'],
    image: imageLibrary.residential,
    relevantServices: ['Mechanical Design', 'Public Health Engineering', 'BIM & Coordination'],
    projectTypes: ['PRS', 'mixed-use', 'student living', 'apartment refurbishments'],
  },
  {
    slug: 'commercial',
    name: 'Commercial',
    challenge: 'High servicing density, fit-out flexibility, landlord-tenant interfaces and operational resilience requirements.',
    approach: 'SHA develops adaptable service infrastructure and clear coordination logic that supports both shell-and-core and CAT A / CAT B outcomes.',
    pressurePoints: ['Tenant interfaces', 'Future flexibility', 'Ceiling coordination', 'Operational resilience'],
    image: imageLibrary.commercial,
    relevantServices: ['Electrical Design', 'Mechanical Design', 'Energy & Sustainability'],
    projectTypes: ['offices', 'workplace fit-out', 'mixed-use podiums', 'landlord areas'],
  },
  {
    slug: 'education',
    name: 'Education',
    challenge: 'Operational continuity, budget sensitivity, ventilation requirements and constrained refurbishment windows.',
    approach: 'SHA prioritises practical phasing, maintainable systems and performance-led design that works for estate teams as well as project teams.',
    pressurePoints: ['Live estate phasing', 'Ventilation performance', 'Budget control', 'Maintenance access'],
    image: imageLibrary.education,
    relevantServices: ['Mechanical Design', 'Electrical Design', 'Energy & Sustainability'],
    projectTypes: ['campus refurbishments', 'teaching spaces', 'laboratories', 'estate upgrades'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    challenge: 'Critical environments, resilience, infection control, intense servicing demands and zero tolerance for coordination failure.',
    approach: 'SHA applies disciplined spatial planning, service segregation and rigorous technical review to protect performance and maintainability.',
    pressurePoints: ['Resilience', 'Infection control', 'Service segregation', 'Critical maintenance'],
    image: imageLibrary.healthcare,
    relevantServices: ['Technical Assurance', 'Public Health Engineering', 'BIM & Coordination'],
    projectTypes: ['clinical hubs', 'specialist treatment areas', 'plant upgrades', 'estate compliance works'],
  },
  {
    slug: 'industrial-specialist',
    name: 'Industrial / Specialist',
    challenge: 'Process interfaces, infrastructure loads, robust servicing strategies and non-standard technical constraints.',
    approach: 'SHA structures design around function, buildability and operational reality rather than forcing specialist spaces into generic design patterns.',
    pressurePoints: ['Process interfaces', 'Heavy infrastructure', 'Robust access', 'Non-standard constraints'],
    image: imageLibrary.specialist,
    relevantServices: ['Electrical Design', 'Technical Assurance', 'BIM & Coordination'],
    projectTypes: ['specialist facilities', 'process-led spaces', 'plant replacement', 'technical infrastructure'],
  },
]

export const projects: ProjectProfile[] = [
  {
    slug: 'waterfront-mixed-use-quarter',
    name: 'Waterfront Mixed-Use Quarter',
    location: 'Liverpool',
    type: 'Residential / Commercial',
    summary: 'Illustrative project profile focused on plantroom coordination, riser strategy and construction-ready M&E information across a phased waterfront scheme.',
    tags: ['Buildability reviews', 'Revit MEP coordination', 'Stage 3-5 support'],
    image: imageLibrary.residential,
    gallery: [imageLibrary.hero, imageLibrary.bimModel, imageLibrary.plantroom],
    challenge: 'A dense mixed-use brief placed risers, plant spaces and ceiling zones under pressure across multiple delivery stages.',
    response: 'SHA would structure the service hierarchy early, coordinate model information around access and issue delivery-focused packages.',
    outcome: 'The project story should prove fewer unresolved spatial risks and clearer downstream decisions once live data is added.',
  },
  {
    slug: 'advanced-learning-campus',
    name: 'Advanced Learning Campus',
    location: 'Birmingham',
    type: 'Education',
    summary: 'Illustrative project profile showing how SHA would align ventilation, electrical infrastructure and phased refurbishment planning in a live campus environment.',
    tags: ['Refurbishment', 'Phasing logic', 'Access-led coordination'],
    image: imageLibrary.education,
    gallery: [imageLibrary.education, imageLibrary.electrical, imageLibrary.sustainability],
    challenge: 'Live estate constraints, teaching continuity and ventilation performance created a tightly staged technical brief.',
    response: 'SHA would coordinate phased M&E interventions with estate access, plant replacement routes and performance modelling.',
    outcome: 'The final case study should show how technical decisions protected programme and estate operation.',
  },
  {
    slug: 'specialist-clinical-hub',
    name: 'Specialist Clinical Hub',
    location: 'North West',
    type: 'Healthcare',
    summary: 'Illustrative project profile centred on resilient services, maintenance access and high-density coordination in critical areas.',
    tags: ['Critical services', 'Technical assurance', 'Maintenance access'],
    image: imageLibrary.healthcare,
    gallery: [imageLibrary.healthcare, imageLibrary.publicHealth, imageLibrary.assurance],
    challenge: 'Critical spaces carried high service density, strict access requirements and minimal tolerance for unresolved coordination risk.',
    response: 'SHA would prioritise technical assurance, service segregation and maintenance access checks across high-risk zones.',
    outcome: 'The live story should evidence safer decision-making, stronger maintainability and reduced late-stage design churn.',
  },
]

export const processSteps = [
  {
    title: 'Define technical risk',
    description: 'At early stages SHA identifies the spatial, performance and coordination risks likely to drive programme pressure later.',
  },
  {
    title: 'Structure the service strategy',
    description: 'Primary systems, risers, plant spaces and infrastructure routes are made legible before detailed coordination begins.',
  },
  {
    title: 'Test buildability in context',
    description: 'Models, layouts and reviews are checked against access, maintenance, sequencing and real installation constraints.',
  },
  {
    title: 'Issue information teams can use',
    description: 'Packages are shaped around decisions, procurement and installation rather than presentation-ready but fragile outputs.',
  },
]

export const caseStudy = {
  eyebrow: 'Illustrative case study',
  name: 'Buildability-led mixed-use coordination package',
  client: 'Confidential developer',
  location: 'Liverpool City Region',
  value: 'Confidential',
  heroImage: imageLibrary.residential,
  gallery: [imageLibrary.hero, imageLibrary.bimModel, imageLibrary.plantroom, imageLibrary.electrical],
  background:
    'The project combined residential accommodation, active ground-floor uses and constrained back-of-house service zones. Spatial pressure across risers, ceiling voids and plant spaces made a conventional clash-detection-only workflow insufficient.',
  overview:
    'SHA was engaged to shape the M&E coordination strategy, test buildability through the model and issue information aligned with live delivery constraints. The brief covered mechanical, electrical, public health and BIM-led coordination support through detailed design development.',
  solutionBlocks: [
    {
      title: 'Service strategy',
      text: 'Primary routes, risers and plant interfaces were rationalised early to reduce later redesign pressure and protect workable installation zones.',
    },
    {
      title: 'Model-based coordination',
      text: 'Revit MEP workflows were used to coordinate services around structure, architecture and contractor requirements, with particular focus on service hierarchy and access.',
    },
    {
      title: 'Access and maintenance checks',
      text: 'Buildability reviews looked beyond clash status to confirm valve access, plant replacement routes, maintenance clearances and realistic installation sequencing.',
    },
    {
      title: 'Technical assurance',
      text: 'High-risk areas were reviewed in detail so coordination decisions could be locked with more confidence before site escalation.',
    },
  ],
  challengeSolutions: [
    {
      challenge: 'Congested riser interfaces risked repeated redesign.',
      solution: 'SHA restructured service hierarchy and route ownership early, reducing coordination churn and protecting future trade access.',
    },
    {
      challenge: 'Plant spaces were technically workable on screen but not maintainable in practice.',
      solution: 'Maintenance envelopes and replacement paths were checked as part of coordination sign-off, not left to late-stage discovery.',
    },
    {
      challenge: 'Programme pressure required clear issue packages for downstream teams.',
      solution: 'Information was packaged to match delivery needs, with coordinated outputs focused on decision points and on-site use.',
    },
  ],
  outcome:
    'The result was a more disciplined coordination package, fewer unresolved spatial risks and a clearer path from design intent to practical installation. The value was not just cleaner models. It was better delivery confidence.',
}

export const careersRoles = [
  {
    title: 'Mechanical Engineer',
    summary: 'Project delivery, plant and system design, coordination reviews and technically credible client communication.',
  },
  {
    title: 'Electrical Engineer',
    summary: 'Infrastructure strategy, coordinated electrical design and disciplined detail development across complex projects.',
  },
  {
    title: 'Revit / BIM Coordinator',
    summary: 'Model production, service coordination, issue management and model information quality aligned to delivery needs.',
  },
  {
    title: 'Sustainability Consultant',
    summary: 'DSM, Part L, TM59 and environmental analysis integrated into real project decision-making.',
  },
]

export const offices = [
  {
    city: 'Liverpool',
    detail: 'Replace with verified office address, team coverage and regional delivery notes before launch.',
    image: imageLibrary.office,
  },
  {
    city: 'Birmingham',
    detail: 'Replace with verified office address, team coverage and regional delivery notes before launch.',
    image: imageLibrary.commercial,
  },
]

export const contactDetails = {
  email: 'hello@sha-mep.co.uk',
  phone: '+44 (0)151 555 0182',
  note: 'Placeholder contact details. Replace with verified SHA data before launch.',
}
