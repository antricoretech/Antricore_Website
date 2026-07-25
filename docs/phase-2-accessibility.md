# Phase 2 — Accessibility and Responsive UX

Date: 2026-07-26  
Status: Source hardening complete; manual assistive-technology and rendered reflow validation pending

## Implemented

### Navigation and focus

- Mobile menu supports pointer, Enter/Space, Escape, link selection, outside click, and desktop resize.
- Opening the menu moves focus to the first link.
- Tab and Shift+Tab remain within the open menu and trigger.
- Main content, footer, brand, and desktop CTA become inert while the mobile menu is open.
- Closing with Escape or the trigger returns focus to the trigger.
- Body scrolling is locked while open.
- `aria-expanded`, the accessible label, and the three-line/close icon remain synchronized.
- Contact CTA exposes `aria-current="page"` on the contact route.

### Resilience

- Core content is visible by default.
- Reveal animation is applied only when JavaScript adds the enhancement class.
- Mobile navigation remains available when JavaScript fails.
- The skip link targets a programmatically focusable main landmark.
- Fixed-header anchor offsets are defined.

### Readability and responsive behavior

- Meaningful metadata and tag text is raised to a 12px minimum, with the compact mobile brand exception at 10px.
- Navigation, buttons, service descriptions, process descriptions, and footer text are raised to 16px.
- Mobile H1, section H2, and CTA headings use bounded fluid sizing.
- Long headings use safe wrapping.
- Decorative hero and product scenes are reduced at narrow widths.
- Nonessential floating decorations are removed below 390px.
- Mobile menu and primary controls use 44px targets where applicable.

### Semantics

- The focusable mock button inside an `aria-hidden` product visual was replaced with non-interactive markup.
- Service glyphs and decorative arrows are hidden from assistive technology.
- External links no longer force undisclosed new tabs.
- Public contact content no longer exposes internal implementation notes.
- Non-interactive service cards no longer use hover elevation suggesting clickability.

### Motion and high-contrast support

- Reduced-motion mode disables reveal, pulse, phone float, typing, marquee, tilt, and transform effects.
- Forced-colors mode restores visible component boundaries and focus indicators.
- Interactive hover treatments have focus-visible counterparts.

## Automated contracts

`npm.cmd run validate:a11y` checks:

- focusable main landmark;
- no undisclosed new-tab links;
- no focusable mock control inside the hidden visual;
- no-JavaScript navigation contract;
- reduced-motion and forced-colors contracts;
- menu focus containment and inert background;
- Escape dismissal;
- current-page state;
- absence of internal contact implementation language;
- critical color contrast pairs.

Recorded contrast:

| Pair | Ratio | Required |
|---|---:|---:|
| Primary text on page background | 18.65:1 | 4.5:1 |
| Muted text on page background | 9.93:1 | 4.5:1 |
| Navigation text on page background | 9.82:1 | 4.5:1 |
| Focus indicator on page background | 14.09:1 | 3:1 |

`npm.cmd run quality` passes the source contract, accessibility contract, Astro content/type generation, and production build.

## Manual validation still required

The current environment did not produce usable headless Chrome screenshots. Before production release, complete:

- keyboard-only test in Chrome and Firefox;
- NVDA with Chrome;
- VoiceOver on iOS Safari;
- 320, 360, 390, 768, 1024, 1280, and 1440px widths;
- 200% and 400% zoom;
- reduced-motion preference;
- Windows forced-colors/high-contrast mode;
- JavaScript disabled;
- slow network and missing-image behavior.

Release requires:

- no keyboard traps;
- no horizontal content loss at 320px or 400% zoom;
- no serious or critical axe findings;
- menu and skip-link behavior verified with assistive technology.

## Deliberately deferred

- Light/dark/system theme control is not a Phase 2 launch dependency. It should be reconsidered only after both themes have approved design tokens and contrast evidence.
- The qualified form is a lead-generation phase item. The contact route currently provides accurate phone and email consultation channels.
- Full automated browser accessibility testing should be introduced with the later QA/test-automation foundation rather than adding another heavy package during this phase.
