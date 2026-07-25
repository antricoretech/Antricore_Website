# Antricore Website Upgrade — KPIs and Ownership

Date: 2026-07-26  
Status: Working targets recorded; ownership completion pending

## Governing outcome

The primary business measure is:

> Website-sourced qualified pipeline value and resulting won revenue.

Traffic and raw enquiry counts are diagnostic metrics, not governing outcomes.

## Initial 90-day targets

Record a 30-day baseline before treating these as commitments.

| Outcome | KPI | Initial target | Owner |
|---|---|---:|---|
| Message clarity | Test participants identifying audience and offer within 10 seconds | ≥80% | Founder/growth |
| Deeper evaluation | Homepage-to-service or case-study click-through | ≥20% | Growth |
| Lead capture | Qualified-traffic-to-form conversion | 2–5% | Growth/sales |
| Form usability | Completion among visitors who start the form | ≥60% | UX/growth |
| Lead quality | Website leads meeting qualification criteria | ≥40% | Sales |
| Responsiveness | Qualified leads contacted within one business day | ≥90% | Sales |
| Sales progression | Qualified lead to discovery call | ≥50% | Sales |
| Proposal creation | Discovery call to proposal | ≥40% | Sales |
| Commercial success | Proposal win rate | ≥25% initially | Founder/sales |
| Search growth | Non-brand organic clicks after 90 days | +25% | SEO/growth |

## Quality gates

| Area | Gate | Owner |
|---|---|---|
| Accessibility | Zero serious/critical axe findings and manual keyboard journey pass | Accessibility/QA |
| Performance | Lighthouse ≥90; LCP ≤2.5 s; INP ≤200 ms; CLS ≤0.1 | Frontend |
| Responsive behavior | No content loss at 320px or 400% zoom | UX/frontend |
| SEO | Unique title, description, H1, and canonical per indexable page | SEO/content |
| Lead delivery | A valid test lead arrives exactly once | Backend/sales ops |
| Privacy | No enquiry text or PII is sent to analytics | Privacy/frontend |
| Reliability | Broken internal links = 0 | QA |
| Security | No unexpected CSP violations or exposed secrets | Engineering |

## Analytics events

Proposed event names:

- `primary_cta_click`
- `secondary_cta_click`
- `service_view`
- `case_study_view`
- `form_start`
- `form_validation_error`
- `form_submit`
- `form_success`
- `form_error`
- `scheduler_complete`
- `phone_click`
- `email_click`
- `whatsapp_click`
- `external_product_click`

Permitted properties should be limited to non-personal context such as page, CTA location, service category, campaign, and device class. Never include names, email addresses, telephone numbers, company names, or project descriptions.

## Required ownership assignments

| Responsibility | Assigned owner |
|---|---|
| Business positioning approval | Niraj Solanki / Managing Director |
| Claims and case-study approval | Niraj Solanki, subject to written client approval |
| Website content approval | Management; named marketing/business owner required |
| Lead response and qualification | Niraj Solanki |
| CRM administration | Named team member required |
| Privacy and retention | Managing Director with legal review; privacy contact required |
| Hosting and DNS | Named technical lead required |
| Deployment approval | Named technical lead required |
| Website maintenance | Internal website team; accountable owner required |
| Analytics review | Named marketing/analytics lead required |
| Monthly funnel review | Managing Director and business-development owner |

## Phase 0 approval

- Business owner: Niraj Solanki
- Technical owner: To be named
- Approved route scope: Working scope recorded in `phase-0-business-decisions.md`
- Approved primary CTA: Request a Project Consultation
- Approved architecture direction: Multi-page marketing site; final framework decision follows route/content confirmation
- Approved baseline budgets:
- Approval date:

## Lead service levels

| Stage | Working target |
|---|---:|
| Automatic acknowledgement | Immediate |
| Initial human response | Within four business hours |
| Maximum human response | One business day |
| Discovery call availability | One to two business days |
| Initial proposal after confirmed requirements | Two to five business days |

The public four-hour response promise is gated on tested CRM notifications and documented backup ownership.
