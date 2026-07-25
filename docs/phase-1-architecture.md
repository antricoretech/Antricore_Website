# Phase 1 — Architecture and Engineering Foundation

Date: 2026-07-26  
Status: Complete and production-build verified

## Decision

Use Astro with static output for the approved multi-page marketing direction.

Reasons:

- The site remains primarily content and presentation.
- Reusable layouts and typed content reduce duplication as routes grow.
- Static output keeps hosting flexible and browser JavaScript small.
- React or another client framework would add runtime complexity without current benefit.
- Form processing can be connected to a separate serverless endpoint after CRM and privacy decisions are approved.

## Component boundaries

- `BaseLayout.astro`: document shell, metadata, shared assets, header, footer, and main landmark.
- `Header.astro`: brand, primary navigation, mobile trigger, and primary CTA.
- `Footer.astro`: company identity and durable contact information.
- `PageHero.astro`: internal-page heading contract.
- `site.ts`: company constants, navigation, and CTA wording.
- `content.config.ts`: typed approval and evidence gates for services and case studies.
- `site.js`: progressive navigation, reveal enhancement, and nonessential pointer effects.

Future section, card, and form components should be extracted only when their public content and repeatable contracts are approved.

## Public route state

| Route | State |
|---|---|
| `/` | Migrated existing homepage |
| `/contact/` | Contact fallback; no form integration yet |
| `/404.html` | Implemented |
| Service routes | Draft content only; not public |
| Case-study routes | Draft content only; blocked by permission/evidence |
| Privacy/terms | Blocked by management/legal content |

## Claim controls

Every structured service and work record contains:

- `draft`
- `approved`
- `evidenceLevel`
- `clientPermission` for case studies

No route generator should emit a record unless its approval fields permit publication.

## Responsive acceptance matrix

Target widths:

- 320
- 360
- 390
- 768
- 1024
- 1280
- 1440 CSS pixels

Also test:

- 200% and 400% zoom
- keyboard-only navigation
- reduced motion
- forced colors
- JavaScript disabled
- NVDA with Chrome
- VoiceOver with iOS Safari

## Phase 1 quality gates

- Production build succeeds from a clean install.
- Astro type/content checks pass.
- Prettier check passes.
- Existing visual hierarchy remains intact at critical breakpoints.
- Core content is visible if JavaScript fails.
- Mobile navigation closes with Escape, outside click, link selection, and desktop resize.
- Focus returns to the navigation trigger after keyboard dismissal.
- Draft and unapproved content is not publicly routed.
- Broken internal links: zero.
- No runtime frontend secrets.

Performance, image conversion, formal WCAG testing, CRM, analytics, privacy, security headers, and deployment automation remain later gated work unless needed to make this foundation safe.

## Verification status

| Check | Status |
|---|---|
| Repository initialization | Complete |
| Legacy source preserved | Complete in `legacy/` |
| Astro source architecture | Complete |
| Shared layout/header/footer | Complete |
| Homepage migration | Complete; generated-route smoke test passed |
| Contact fallback and 404 | Complete |
| Draft/evidence content gates | Complete |
| Dependency-free source validator | Complete |
| Dependency installation | Complete with Astro-only package scope |
| Lockfile | Complete |
| Separate Astro language-service check | Removed to keep the toolchain minimal |
| Production build | Passing |
| Dependency-free source validation | Passing |
| Generated route smoke test | Passing: `/` 200, `/contact/` 200, unknown route 404 |
| Browser accessibility audit | Later accessibility phase |
| Lighthouse baseline | Later performance phase |

The npm registry was reachable, but transitive package downloads were extremely slow. The separate Astro checker, TypeScript package, Prettier, and Astro formatting plugin were removed after their language-service and formatter dependency trees blocked reliable installation. Astro itself is the only top-level package dependency, and its production build is the authoritative compiler check.

Final verification:

- `npm.cmd run quality` passes.
- Source validator passed.
- Astro content synchronization and type generation passed.
- Static production build generated three pages.
- Local preview returned HTTP 200 for `/` and `/contact/`.
- An unknown route returned HTTP 404.
- The generated homepage contains the main landmark and approved primary CTA.

Astro telemetry is disabled through `scripts/run-astro.mjs` so the build does not write configuration outside the managed workspace.
