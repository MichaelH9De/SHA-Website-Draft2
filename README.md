# SHA Premium Website V2

This is the upgraded working copy of the SHA premium website concept.

## What changed

- Existing CSS colours and Open Sans typography have been kept as the approved visual basis.
- A richer content model has been added in `src/data/site.ts`.
- Placeholder image hooks have been added through `imageLibrary`.
- New premium layout components have been added:
  - `PageHero`
  - `ImagePanel`
  - `ProofStrip`
  - `ProcessStepper`
  - `ProjectCard`
  - `ServiceFeature`
  - `SectorCard`
  - `VisualCTA`
- Pages have been rebuilt to support a more visual, proof-led website.
- Project, sector and service data now connect to one another more consistently.
- Prototype jokes and weak launch-language have been removed or softened.

## Important content rule

The current image URLs are Unsplash placeholders. Replace them before launch with approved SHA assets:

- project photography
- BIM/Revit screenshots
- marked-up drawings
- plantroom/service detail photography
- team/office/site review imagery
- approved sector images

Every placeholder image object includes `replacementNeeded: true`.

## Brand system

The current colours and fonts are still controlled in `src/styles.css`:

```css
--sha-bg1
--sha-bg2
--sha-bg3
--sha-primary
--sha-secondary
--sha-ink
--sha-muted
```

Open Sans remains the active font family.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Before launch

- Replace placeholder contact details.
- Replace all Unsplash placeholder images.
- Replace illustrative projects with approved real or anonymised work.
- Add verified accreditations, addresses, team details and credentials.
- Add a real `/public/og-image.jpg`.
- Consider replacing the mailto contact form with a secure backend or CRM integration.
