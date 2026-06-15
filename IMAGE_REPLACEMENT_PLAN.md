# Image and content replacement plan

This project intentionally uses remote Unsplash placeholders through `src/data/site.ts`.

## Replace first

1. Homepage hero
   - Real SHA BIM coordination screenshot, project photograph or technical drawing review.
   - Should immediately prove engineering credibility.

2. Projects
   - Replace all representative project cards with approved real or anonymised work.
   - Each project needs: image, location, sector, services, challenge, response and outcome.

3. Services
   - Mechanical: plantroom / pipework / HVAC routing.
   - Electrical: containment / riser / distribution detail.
   - Public health: drainage / pipework / sanitary coordination.
   - Sustainability: modelling output / facade / performance image.
   - BIM: Revit or coordination screenshot.
   - Assurance: site review / marked-up drawing / technical workshop.

4. About and careers
   - Use real team, office, workshop and site-visit images.
   - Avoid generic hard-hat stock photography.

## Colour and font rule

The current `src/styles.css` variables and Open Sans import are treated as the approved colour and font system for now.

## Launch safety

Do not launch with:
- placeholder phone/email
- invented project names
- invented client names
- invented accreditations
- Unsplash images presented as real SHA work
