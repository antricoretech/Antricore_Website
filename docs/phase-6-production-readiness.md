# Phase 6 — Production Readiness and Release Engineering

Date: 2026-07-26  
Status: Engineering foundation complete; production launch remains gated

## Outcome

Phase 6 establishes a repeatable release gate without selecting or changing a hosting provider.
The generated website remains static, while the enquiry API remains an independently deployable
same-origin service.

Implemented controls:

- least-privilege GitHub Actions permissions and a reproducible `npm ci` quality job;
- provider-neutral static-host `_headers` policy;
- content security, clickjacking, MIME-sniffing, referrer, browser-permission, and HSTS headers;
- explicit cache rules for documents, scripts, assets, robots, and sitemap;
- a standard `security.txt` contact;
- hardened JSON API responses;
- a minimal non-sensitive `/healthz` API endpoint;
- correct `405 Method Not Allowed` handling for the enquiry endpoint;
- release checks for required artifacts, security headers, empty files, source maps, and secret names;
- a SHA-256 release manifest generated only after all release checks pass.

## Release command

```powershell
npm.cmd ci --cache .npm-cache --no-audit --no-fund
npm.cmd run quality
```

The release candidate is `dist/`. `dist/release-manifest.json` records the exact files checked by
the release contract. Because its generation time changes between runs, it is release evidence,
not a source-controlled artifact.

## Hosting contract

The selected platform must:

1. serve `dist/` over HTTPS;
2. translate `public/_headers` into actual response headers, or reproduce the policy in its native
   configuration;
3. route `/api/enquiry` to the approved server function only when the enquiry feature is enabled;
4. preserve the production origin `https://antricore.in`;
5. redirect HTTP to HTTPS and the non-canonical hostname to the canonical hostname;
6. provide immutable deployment versions and one-step rollback;
7. keep server secrets outside build logs and browser-visible variables;
8. expose delivery errors and uptime signals without logging enquiry payloads.

The `_headers` file is directly supported by some static hosts. Other hosts require an equivalent
configuration. Header presence must be checked against the deployed URL; a file in `dist/` alone
does not prove enforcement.

## Content Security Policy note

The current static JSON-LD and Astro inline script tags require `'unsafe-inline'` in `script-src`.
The policy still restricts scripts to the site and the optional Turnstile origin, and blocks
objects, framing, cross-origin form actions, and unapproved connections. Removing
`'unsafe-inline'` requires a hosting-specific nonce/hash strategy or moving all generated inline
content to CSP-compatible external resources.

## Pre-launch checks

Automated:

- `npm.cmd run quality`
- clean dependency installation using the lockfile
- deployment header inspection
- canonical redirect and TLS checks
- form-disabled production smoke test
- form-enabled staging smoke test when the Phase 5 activation gates are satisfied

Human:

- keyboard-only navigation on every route
- NVDA and VoiceOver navigation/form test
- 320 px reflow and 400% browser zoom
- Android and iOS browser smoke tests
- contact phone, WhatsApp, and email link checks
- approved-browser visual review
- legal, claim, client-permission, and contact-detail sign-off

## Monitoring boundary

Before launch, assign owners and alert thresholds for:

- public homepage and `/healthz` availability;
- HTTP 5xx rate;
- enquiry delivery failures;
- certificate and domain expiry;
- CI failures and dependency advisories;
- broken links and material performance regression.

Monitoring must not capture request bodies, form values, webhook tokens, or raw client addresses.

## Rollback

1. Disable the enquiry form flag first if lead delivery is affected.
2. Roll back to the last known-good immutable static deployment.
3. Roll back the API independently when only submission processing is affected.
4. Verify homepage, contact alternatives, sitemap, robots, security headers, and `/healthz`.
5. Record the incident, affected release manifest, decision owner, and follow-up actions.

Do not rebuild an older source tree and call it a rollback; promote the exact prior artifact when
the platform supports it.

## Remaining launch blockers

- hosting provider, DNS owner, deployment owner, and rollback authority;
- production TLS/DNS and canonical redirect verification;
- legal approval for privacy and terms routes;
- manual assistive-technology and device testing;
- live monitoring destinations and incident ownership;
- Phase 5 CRM, retention, durable-store, and delivery gates before enabling online enquiries;
- a decision on whether the current CSP trade-off is acceptable or must use nonces/hashes.

No production deployment, DNS mutation, analytics activation, or CRM activation was performed in
this phase.
