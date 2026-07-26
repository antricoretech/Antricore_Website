# Antricore Website Upgrade — Phase 0 Baseline

Date: 2026-07-26  
Status: Source baseline complete; business strategy recorded with evidence blockers  
Scope: Current files in `Antricore_Professional_Website`

## Executive baseline

The current website is a polished static landing page with a strong visual identity and a small runtime footprint. Its primary weaknesses are commercial clarity, evidence, lead qualification, accessibility completeness, search coverage, and production controls.

The upgrade should preserve the design direction while making the site:

- easier for a prospective client to understand and navigate;
- more credible through verifiable proof;
- capable of generating and measuring qualified enquiries;
- compliant with agreed WCAG 2.2 AA quality gates;
- fast and resilient on mobile devices;
- maintainable as service and case-study pages are added.

## Current implementation inventory

| Item | Current state |
|---|---|
| Architecture | Static HTML, CSS, and JavaScript |
| HTML | `index.html`, 15,600 bytes |
| CSS | `style.css`, 20,593 bytes; primarily minified |
| JavaScript | `script.js`, 2,526 bytes; dependency-free |
| Raster assets | 5 PNG files, approximately 497 KB total |
| Vector assets | 2 SVG files |
| Build system | None |
| Package manager configuration | None |
| Automated tests | None |
| CI/CD configuration | None |
| Repository | No Git repository detected in the project directory |
| Form/backend | None; telephone and email links only |
| Analytics | None detected |
| Deployment configuration | None detected |

## Asset baseline

| Asset | Source dimensions | Size | Observation |
|---|---:|---:|---|
| Antricore original logo | 528×497 | 81,387 B | Rendered at approximately 54×54 |
| Antricore favicon | 256×256 | 32,603 B | Also used incorrectly as a large social card |
| PlaynDate logo | 733×885 | 109,702 B | Tall source rendered in a 190×90 box |
| Quiet Chat logo | 1081×940 | 262,197 B | Largest raster asset; rendered in a 220×100 box |
| Antricore mark | 130×151 | 10,983 B | Currently unused in the page |

Asset conclusions:

- Product logos likely contain excessive transparent canvas.
- Rendered dimensions are not declared in HTML, increasing layout-shift risk.
- Below-the-fold images have no lazy-loading or decoding hints.
- SVG should be preferred where it accurately represents the approved identity.
- A dedicated 1200×630 social-sharing image is required.

## UX and conversion baseline

### Strengths

- Clear visual hierarchy and distinctive presentation.
- Responsive desktop, tablet, and mobile layouts.
- Services, products, work, process, and contact content are present.
- Primary contact details are easy to find.
- Portfolio and product links use safe `noopener` behavior.

### Baseline risks

| Severity | Finding | Current evidence |
|---|---|---|
| High | Primary CTA promises booking but only scrolls to contact links | “Book a strategy call” links to `#contact` |
| High | No qualified enquiry path | No form, scheduler, or project brief |
| High | Positioning is too broad | Six equal service categories plus two products |
| High | Case studies lack verified outcomes | Cards describe deliverables rather than results |
| Medium | Products interrupt the service-buying journey | Products appear before selected client work |
| Medium | Engagement model is unclear | No scope, timeline, budget fit, or next-step explanation |
| Medium | Trust proof is limited | No testimonials, quantified results, team evidence, or client logos |

## Accessibility baseline

### Existing strengths

- Skip link is present.
- One primary `h1` is used.
- Main content and sections are semantically structured.
- Focus-visible styling exists.
- Mobile menu exposes `aria-expanded` and `aria-controls`.
- Reduced-motion preferences are checked in CSS and JavaScript.
- Decorative hero and product mockups are hidden from assistive technology.

### Known gaps

| Severity | Finding | Required resolution |
|---|---|---|
| High | Reveal content begins hidden and depends on JavaScript | Default to visible; enable animation only after enhancement initializes |
| High | Mobile menu lacks complete keyboard/focus behavior | Add Escape, focus containment/return, outside-click, resize reset, and scroll containment |
| High | Contrast has not been formally validated | Validate all text and controls against WCAG 2.2 AA |
| Medium | Several text labels are 7–11 px | Establish minimum readable metadata size and retest reflow |
| Medium | Empty `aria-hidden` anchor is used as the top destination | Use a meaningful focus-safe page target |
| Medium | `noscript` CSS forces vertical navigation at desktop sizes | Restrict fallback behavior to appropriate breakpoints |
| Medium | Hover transformations lack consistent focus parity | Apply equivalent keyboard-visible states |
| Medium | Unicode decorative icons may be announced inconsistently | Replace with SVG or hide decorative characters |

Automated browser and screen-reader results are not yet recorded. This baseline is source-based and must be supplemented once the local QA toolchain is installed.

## SEO and discovery baseline

### Present

- Page title
- Meta description
- Canonical URL
- Basic Open Graph metadata
- Basic Twitter metadata
- Favicon
- One `h1`

### Missing or incomplete

- Dedicated absolute 1200×630 social image
- Open Graph site name, locale, image dimensions, and image alternative text
- Organization/ProfessionalService JSON-LD
- `robots.txt`
- `sitemap.xml`
- Custom 404 page
- Dedicated service URLs
- Dedicated case-study URLs
- Privacy and terms pages
- Search Console configuration

The current single-page architecture cannot target multiple commercial search intents effectively.

## Performance baseline

Measured browser metrics are not yet available because the project currently has no browser audit tooling. The initial static baseline is:

- HTML + CSS + JavaScript: 38,719 bytes before transfer compression.
- PNG assets: approximately 497 KB.
- Two externally hosted font families with nine requested weights.
- No responsive image sources.
- No declared image dimensions.
- Several blur, backdrop-filter, glow, tilt, and continuous animation effects.
- JavaScript is already small; bundling or code-splitting would not materially help.

### Release budgets

| Metric | Phase 1 target |
|---|---:|
| Lighthouse performance | ≥90 on the agreed mobile profile |
| Largest Contentful Paint | ≤2.5 s at p75 |
| Interaction to Next Paint | ≤200 ms at p75 |
| Cumulative Layout Shift | ≤0.1 at p75 |
| Initial compressed transfer | Prefer ≤350 KB; maximum 500 KB |
| Serious/critical axe findings | 0 |
| Broken internal links | 0 |
| Oversized-image warnings | 0 |

These are release targets, not current measured scores.

## Security and privacy baseline

- No frontend secrets were found.
- No form currently collects personal data.
- No analytics or consent mechanism is present.
- Hosting security headers cannot be determined from the repository.
- No documented privacy, retention, cookie, or incident-response policy is present.

Before forms or analytics are introduced, Phase 1 must define:

- lawful purpose and consent requirements;
- data collected and retention period;
- CRM/email processors;
- access and deletion responsibilities;
- analytics event schema with no message content or PII;
- CSP, referrer, permissions, framing, and MIME-sniffing policies.

## Phase 0 exit criteria

Phase 0 is complete when:

- the best-fit customer is defined;
- one primary and two secondary commercial propositions are approved;
- the primary conversion action is selected;
- claims and case-study evidence are inventoried;
- the initial route plan is approved;
- host, form destination, CRM, scheduler, and analytics direction are decided;
- privacy ownership and data-retention direction are documented;
- performance, accessibility, and conversion budgets are accepted;
- Phase 1 scope has an accountable business owner.

## Phase 0 decision status

| Decision | Status |
|---|---|
| Primary audience | Recorded: growth-focused SMEs, funded startups, and established organizations |
| Primary geography | Recorded: India first; GCC and English-speaking offshore markets later |
| Primary lead offer | Recorded: Custom Website & Web Application Development |
| Strategic service priorities | Recorded; financial validation still required |
| Primary CTA | Recorded: Request a Project Consultation |
| Secondary CTA | Recorded: Discuss Your Project on WhatsApp |
| Lead owner | Recorded: Niraj Solanki |
| Response target | Recorded; operational validation required before publication |
| Preferred project range | Recorded internally: ₹5,00,000–₹25,00,000 |
| CRM/calendar | HubSpot Free + HubSpot Meetings/Google Calendar proposed; account approval pending |
| Analytics | GA4, Search Console, and Clarity proposed; privacy review pending |
| Hosting/security | Managed Linux/VPS + Cloudflare proposed; provider and owners pending |
| Client evidence | Safe qualitative claims identified; permissions and metrics pending |
| Product evidence | PlaynDate partially evidenced; Quiet Chat ownership unresolved |
| Declined work | Policy categories recorded |

Phase 0 may be treated as **conditionally complete for design and architecture planning**. Public claims, product ownership statements, lead-response promises, and production data integrations remain blocked until the outstanding evidence and ownership decisions in `phase-0-business-decisions.md` are resolved.
