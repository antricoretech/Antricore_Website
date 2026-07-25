# Antricore Professional Website

Astro-based marketing site for Antricore Tech Ventures Pvt. Ltd.

## Requirements

- Node.js 22.12 or newer
- npm 10 or newer

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Astro prints the local preview address after startup.

## Quality checks

```powershell
npm.cmd run validate:source
npm.cmd run validate:a11y
npm.cmd run validate:privacy
npm.cmd run validate:seo
npm.cmd run validate:performance
npm.cmd run validate:release
npm.cmd run build
```

Use `npm.cmd` in Windows PowerShell environments where script execution prevents `npm.ps1` from running.

The dependency-free source check can run before installation:

```powershell
node scripts/validate-source.mjs
node scripts/a11y-contract.mjs
```

Performance validation requires a fresh production build:

```powershell
npm.cmd run build
npm.cmd run validate:performance
```

The production build also generates `dist/sitemap.xml` from the canonical URLs of indexable built pages.
After the other build checks pass, the release contract generates
`dist/release-manifest.json` with artifact sizes and SHA-256 hashes.

SEO validation requires a fresh build:

```powershell
npm.cmd run build
npm.cmd run validate:seo
```

## Project structure

```text
public/                 Static assets, robots, sitemap, and browser scripts
src/components/         Reusable global and page components
src/config/             Typed site configuration
src/content/            Draft-gated service and case-study content
src/layouts/            Shared HTML document layouts
src/pages/              Public routes
src/styles/             Global styles and design foundations
docs/                   Discovery, baseline, decisions, KPIs, and handoff records
legacy/                 Pre-Astro source retained during migration
```

## Content approval

Service and case-study content includes explicit approval metadata. Draft or unapproved claims must not be exposed through public routes.

Do not publish:

- client names, logos, testimonials, screenshots, or outcomes without written permission;
- Quiet Chat ownership claims until the legal and operating relationship is documented;
- security, scale, performance, or enterprise claims without supporting evidence;
- the four-business-hour response promise until CRM alerts and backup ownership are tested.

## Architecture

The site uses static Astro output. Static rendering is appropriate for the marketing pages and keeps browser JavaScript small. CRM and form delivery will use a separately approved server-side or serverless endpoint during the lead-generation phase.

Architecture decisions and Phase 1 acceptance criteria are recorded in `docs/phase-1-architecture.md`.
Production-readiness controls and the launch/rollback gates are recorded in
`docs/phase-6-production-readiness.md`.

## Installation and verification

The project intentionally keeps Astro as its only top-level package dependency. Install and verify with:

```powershell
npm.cmd install --cache .npm-cache --no-audit --no-fund
npm.cmd run quality
```

Run the server contract tests independently:

```powershell
npm.cmd run test:server
```

The lockfile is committed for reproducible installation. The Astro launcher disables telemetry so builds remain compatible with restricted and CI environments.

## Git on the managed workspace

The repository was initialized inside a host-owned Windows workspace. The restricted sandbox account may need a command-scoped safe-directory override:

```powershell
git -c safe.directory=D:/Project/Antricore_Professional_Website status
```

Do not change global Git configuration solely to accommodate the sandbox.
