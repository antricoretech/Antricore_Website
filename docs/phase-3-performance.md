# Phase 3 — Performance and Asset Optimization

Date: 2026-07-26  
Status: Build-time optimization complete; field Core Web Vitals pending production traffic

## Asset results

Original raster sources remain in `legacy/assets/`. Active production assets are generated from those sources.

| Asset | Original | Optimized | Reduction |
|---|---:|---:|---:|
| Antricore logo | 81,387 B | 4,854 B | 94.0% |
| Antricore favicon | 32,603 B | 2,545 B | 92.2% |
| PlayNDate logo | 109,702 B | 16,292 B | 85.1% |
| Quiet Chat logo | 262,197 B | 22,688 B | 91.3% |
| **Total** | **485,889 B** | **46,379 B** | **90.5%** |

The unused public PNG/SVG copies were removed so Astro no longer copies them into production output.

The image optimizer is reproducible:

```powershell
npm.cmd run optimize:images
```

It:

- trims the transparent Antricore mark;
- removes near-white screenshot backgrounds from product logos;
- crops known non-content source margins;
- produces appropriately sized WebP variants;
- generates a compact 64px favicon.

The original PlayNDate source contains a visible pointer artifact. The optimizer does not reconstruct or invent branded pixels, so this remains a source-asset remediation item.

## Image delivery

- Header and footer use a 108×108 WebP logo.
- Product logos use optimized WebP files.
- Below-the-fold logos use `loading="lazy"` and `decoding="async"`.
- Width and height attributes reserve layout space.
- The favicon is reduced to a 64×64 optimized PNG.

## Font delivery

The Google Fonts request now uses variable ranges:

- DM Sans 400–700
- Manrope 600–800

This replaces individual static-weight requests while preserving the approved typography. `display=swap` and preconnect hints remain enabled.

External font bytes are not part of the generated `dist` budget. Production Lighthouse and real-user monitoring must include their network cost. Self-hosting or consolidating to one family remains an option if field measurements justify the design tradeoff.

## Rendering cost reductions

On narrow, touch, or reduced-transparency devices:

- fixed noise and cursor glow are removed;
- backdrop blur is disabled;
- the scrolled header uses an opaque fallback;
- large shadows are reduced.

With reduced-data preference:

- noise, glow, decorative orbs, and CTA rings are removed.

Reduced-motion behavior from Phase 2 continues to disable continuous and transform-heavy animation.

## Production budget

`npm.cmd run validate:performance` enforces:

| Category | Current | Budget |
|---|---:|---:|
| Total generated output | 97,440 B | 250,000 B |
| HTML | 21,433 B | 80,000 B |
| CSS | 25,345 B | 80,000 B |
| JavaScript | 3,991 B | 25,000 B |
| Images | 46,379 B | 100,000 B |
| Largest file | 25,345 B | 100,000 B |

The budget covers generated first-party output, not external fonts, response headers, compression differences, CDN behavior, or third-party integrations.

The complete quality pipeline now runs:

1. source validation;
2. accessibility contract;
3. Astro production build;
4. performance budget.

## Remaining production measurements

Build size is not a substitute for user-centric performance data. After deployment, measure:

- Lighthouse mobile profile;
- WebPageTest on representative Indian and target international networks;
- p75 LCP;
- p75 INP;
- p75 CLS;
- font load and render timing;
- cache hit rate;
- low-end Android behavior;
- impact of future CRM, analytics, Clarity, Turnstile, and WhatsApp integrations.

Targets:

- Lighthouse performance ≥90 on the agreed mobile profile;
- LCP ≤2.5 seconds at p75;
- INP ≤200 milliseconds at p75;
- CLS ≤0.1 at p75.

These targets cannot be certified until the site is deployed and receives sufficient representative traffic.
