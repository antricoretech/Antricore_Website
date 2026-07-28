# Changelog

This file records meaningful website changes. Git remains the source of truth for exact line-by-line history.

Last updated: 2026-07-28 — Completed the Instagram, product experience, application-preview, and responsive-layout updates.

## Unreleased

### Homepage and social visibility

- Added a responsive “Inside Antricore” Instagram section with accessible links to the verified `@antricore` profile.
- Avoided third-party feed scripts and exposed access tokens so the homepage retains its privacy and performance safeguards.

### Product portfolio

- Reworked the PlaynDate story around game-first discovery, natural introductions, and low-pressure connection.
- Reworked Quiet Chat around its live video, random matching, interactive messaging, and social experience.
- Added audience guidance, benefit-led experience steps, clearer user journeys, and stronger product-page metadata.
- Added coordinated browser and mobile-app demonstrations, including official Quiet Chat Google Play screenshots.
- Rebalanced product cards into story, device-demo, and full-width access zones to eliminate unused column space.
- Expanded each product experience into a full-width three-benefit row so both card columns remain visually occupied.

## [1.1.0] - 2026-07-26

### Brand and visual identity

- Replaced the Antricore brand mark across headers, footer, favicon, structured data, and social preview.
- Added approved PlaynDate, Quiet Chat, MD Brothers Exim, and RASA by Chef Vikas artwork.
- Optimized raster assets to production-ready WebP or PNG output.
- Added a semantic colour system for service, product, contact, and social icons.

### Homepage

- Improved service cards and replaced text symbols with accessible SVG service icons.
- Redesigned product cards with direct links to official websites, web applications, Google Play, and Instagram.
- Replaced placeholder client-work illustrations with approved logos.
- Updated primary calls to action and normalized the PlaynDate brand spelling.

### Products

- Restructured PlaynDate and Quiet Chat presentations around benefits, feature summaries, and access channels.
- Added verified official website, web application, Google Play, and Instagram destinations.
- Added platform-specific icon colours and clearer action labels.

### Contact and lead capture

- Redesigned the contact page, response expectations, project brief guidance, and direct-contact options.
- Enabled the accessible project enquiry form by default.
- Added compact contact-preference cards for email, phone, and WhatsApp.
- Added normalization, server validation, consent capture, spam trap, submission-time checks, rate limiting, and idempotency.
- Added optional Cloudflare Turnstile server verification.
- Added Resend email delivery to `antricoretech@gmail.com` with HTML escaping, plain-text fallback, Reply-To, provider idempotency, and safe failure handling.
- Added integration tests for successful and rejected email delivery.

### Navigation and footer

- Shortened the primary navigation CTA to “Discuss Your Project.”
- Expanded the footer with Services, Work, Products, Process, and Contact links.
- Added verified Antricore Instagram and LinkedIn destinations.
- Improved desktop, tablet, and mobile footer alignment.

### SEO and discoverability

- Reworked titles and meta descriptions for every indexable route.
- Added canonical URLs, robots preview directives, Open Graph, and Twitter metadata.
- Expanded Organization and WebSite structured data.
- Added page-level WebPage structured data and verified social profiles.
- Added Service, FAQPage, and BreadcrumbList structured data to service pages.
- Added visible service breadcrumbs and stronger internal linking.
- Added and validated the production sitemap.
- Documented the page-level search-intent and keyword map.

### Quality and production readiness

- Added or extended source, accessibility, privacy, server, SEO, performance, and release contracts.
- Preserved strict budgets for CSS, JavaScript, images, social previews, and individual files.
- Verified nine rendered pages and eight indexable sitemap URLs.
- Documented environment variables and production activation requirements.
