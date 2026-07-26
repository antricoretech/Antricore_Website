# Phase 5 — Lead Funnel, Privacy, and Integration Boundaries

Date: 2026-07-26  
Status: Form, server contracts, and email-delivery adapter implemented and tested; production credentials and deployment required

## Activation-safe behavior

The production build exposes the online form by default. It can be disabled during an incident with:

```text
PUBLIC_ENQUIRY_FORM_ENABLED=false
```

The default remains `false`. Direct telephone, WhatsApp, and email options remain available.

Do not enable the form until:

- `/api/enquiry` is deployed behind the same production origin;
- Resend email delivery reaches `antricoretech@gmail.com`, or webhook delivery reaches the approved CRM/workflow;
- a valid test lead arrives exactly once;
- the privacy notice and retention period are approved;
- lead ownership and daily monitoring are operational;
- error and delivery monitoring are configured.

## Form contract

The form collects:

- name;
- business email;
- optional phone;
- company;
- required service;
- estimated budget;
- expected timeline;
- preferred contact method;
- project summary;
- explicit project-response consent.

It intentionally excludes file uploads and requests users not to submit passwords, financial, health, or other sensitive information.

Accessibility behavior includes:

- persistent labels and native controls;
- autofill and input-mode attributes;
- field hints;
- required-field explanations;
- linked field errors;
- focusable error summary;
- stable status live region;
- focusable success confirmation;
- preserved entries after network/server failure;
- busy state and duplicate-click prevention;
- one-column mobile layout;
- keyboard-visible focus indicators;
- forced-colors support.

## Client validation

Client validation mirrors the server rules for timely feedback. The server remains authoritative.

Events use controlled, non-PII values:

- `lead_form_start`
- `lead_form_validation_error`
- `lead_form_submit_attempt`
- `lead_form_submit_success`
- `lead_form_submit_failure`
- `whatsapp_click`
- `phone_click`
- `email_click`
- `scheduler_view`

Events never contain name, email, phone, company, project summary, or raw form payloads.

No analytics provider is loaded. The scripts emit local `antricore:analytics` browser events only. GA4 or Clarity must not be connected until consent, processor review, privacy content, and event mapping are approved.

## Server contract

`server/enquiry-core.mjs` provides:

- normalization and strict length limits;
- allow-listed enum validation;
- field-level error responses;
- a non-obvious spam trap;
- minimum submission-time detection;
- lead-fit classification;
- injected rate limiting;
- idempotency-key replay protection;
- optional challenge verification;
- sanitized delivery payload;
- consent-purpose timestamp;
- no raw logging.

`server/http-server.mjs` provides:

- same-origin checking;
- 20 KB request limit;
- JSON and URL-encoded parsing;
- hashed client rate-limit keys;
- no-store JSON responses;
- generic failure messages;
- reverse-proxy trust only when explicitly enabled.

`server/integrations.mjs` provides:

- HTTPS-only webhook delivery with timeout;
- optional bearer token;
- Resend email delivery with HTML escaping, plain-text fallback, Reply-To, timeout, and provider idempotency;
- optional Cloudflare Turnstile server verification.

The webhook can target an approved automation layer that creates/updates HubSpot records and routes notifications. Direct HubSpot credentials are not embedded in the website.

## Environment contract

Public build-time values:

- `PUBLIC_ENQUIRY_FORM_ENABLED`
- `PUBLIC_TURNSTILE_SITE_KEY`
- `PUBLIC_SCHEDULER_URL`
- `PUBLIC_WHATSAPP_NUMBER`

Server secrets:

- `CLIENT_HASH_SALT`
- `ENQUIRY_WEBHOOK_URL`
- `ENQUIRY_WEBHOOK_TOKEN`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `ENQUIRY_RECIPIENT_EMAIL`
- `TURNSTILE_SECRET_KEY`

Operational values:

- `PORT`
- `ALLOWED_ORIGIN`
- `TRUST_PROXY`

No secrets belong in `PUBLIC_*` variables or frontend output.

## Automated verification

Server tests cover:

- accepted valid enquiry;
- field-level invalid response;
- silent spam-trap discard;
- exactly-once delivery for repeated idempotency key;
- rate limiting;
- challenge-verification failure.

Additional contracts verify:

- form accessibility markup;
- focus movement;
- absence of browser storage;
- non-PII analytics;
- request-size limits;
- no-store responses;
- empty example secrets.

Both form-disabled and form-enabled builds pass SEO and performance budgets.

## Remaining activation blockers

### Privacy/legal

- Approved privacy notice and public route
- Data controller and privacy contact
- Retention period
- Processor inventory
- Data-subject request workflow
- Consent/legal-basis confirmation

### Delivery

- HubSpot/workflow endpoint and secret
- CRM stage and field mapping
- Deduplication and deletion workflow
- Sales notification destination
- Backup lead owner
- Delivery-failure alerting

### Turnstile

- Approved site and secret keys
- Privacy/processor approval
- Domain configuration

### Scheduler

- Approved scheduling URL
- Calendar owner, availability, buffers, time zone, cancellations, and no-show rules
- CRM deduplication behavior

### Progressive enhancement

The static site can submit URL-encoded data to the Node endpoint, but an invalid no-JavaScript submission currently receives a server response rather than a fully re-rendered form with preserved values. Do not claim full no-JavaScript form equivalence until the final hosting architecture provides server-rendered validation or an equivalent POST/Redirect/GET workflow.

### Production scalability

The included rate limiter and idempotency store are in-memory reference implementations. Multi-instance production requires a shared durable store such as Redis, a managed key-value service, or equivalent infrastructure.

## Activation test

Before changing the feature flag:

1. Deploy the API behind `/api/enquiry`.
2. Configure approved secrets.
3. Submit invalid, oversized, spam-trap, rate-limit, and valid cases.
4. Confirm one valid test lead reaches the destination exactly once.
5. Confirm retry does not create a duplicate.
6. Confirm no PII appears in analytics, URLs, browser storage, or unapproved logs.
7. Delete the test lead through the documented deletion workflow.
8. Test keyboard, NVDA, VoiceOver, 320px, and 400% zoom.
