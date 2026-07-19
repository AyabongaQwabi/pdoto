# Premium editorial redesign

## Goal

Transform the existing PdotO website from a functional monochrome prototype into a premium, cinematic cultural archive that feels enduring, collectible and unmistakably connected to the artist's philosophy.

## Context

- The site already uses Next.js, TypeScript, Tailwind CSS and an editorial monochrome palette.
- Core catalogue, journal, press, live, contact and purchase flows already exist.
- The current visual system relies on repeated bordered grids, modest typography and missing image assets, which weakens hierarchy and perceived quality.
- The design direction is defined in `docs/design-brioef.md`: archival publishing, classic cinema, fine-art catalogues, spiritual depth and restrained motion.

## Scope

- In scope: the global design system, typography, app shell, homepage, shared buttons, release presentation, player, responsive navigation, footer and graceful artwork treatment.
- In scope: accessibility, reduced-motion support, responsive hierarchy and copy refinement.
- Out of scope: new CMS, database schema, checkout architecture, payment providers, new artist photography and new catalogue content.

## Plan link

No separate plan document. The source brief is `docs/design-brioef.md`.

## Implementation instructions

1. Establish expressive editorial and functional type families with `next/font`.
2. Expand global tokens for ink, paper, warm greys, hairline rules, editorial spacing, grain and controlled reveal motion.
3. Recompose the header as a refined archive masthead with an accessible full-screen mobile menu.
4. Redesign the homepage around an image-independent cinematic hero, manifesto, featured record object, catalogue index, live/journal split, press statement and newsletter.
5. Refine buttons, release rows, artwork fallbacks, forms and the persistent player for consistent interaction states.
6. Rework the footer into a useful publication-style colophon.
7. Verify TypeScript, lint/build output, responsive behavior and keyboard-visible focus states.

## Acceptance

- The homepage reads as a cultural institution rather than a generic artist template.
- Typography, spacing and composition establish clear editorial hierarchy at 375px, 768px, 1024px and 1440px.
- The interface remains monochrome with no bright accent colours, glassmorphism, excessive rounding or playful motion.
- Missing optional imagery has a deliberate archival fallback instead of a broken presentation.
- Controls have visible focus states, minimum 44px targets and reduced-motion support.
- The production build completes without new errors.
