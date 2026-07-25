import { randomUUID } from "node:crypto";

export const serviceOptions = new Set([
  "Website or web application",
  "Custom software or business application",
  "Mobile application",
  "AI automation or technology consulting",
  "Maintenance or ongoing support",
  "Not sure yet",
]);

export const budgetOptions = new Set([
  "Below ₹75,000",
  "₹75,000–₹2,00,000",
  "₹2,00,000–₹5,00,000",
  "₹5,00,000–₹10,00,000",
  "₹10,00,000–₹25,00,000",
  "Above ₹25,00,000",
  "Not decided",
]);

export const timelineOptions = new Set([
  "As soon as practical",
  "Within 1–3 months",
  "Within 3–6 months",
  "More than 6 months",
  "Still exploring",
]);

const contactOptions = new Set(["Email", "Phone", "WhatsApp"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value, maximum) =>
  typeof value === "string" ? value.trim().slice(0, maximum) : "";

export const normalizeEnquiry = (input = {}) => ({
  name: text(input.name, 100),
  email: text(input.email, 254).toLowerCase(),
  phone: text(input.phone, 30),
  company: text(input.company, 150),
  service: text(input.service, 100),
  budget: text(input.budget, 100),
  timeline: text(input.timeline, 100),
  contactPreference: text(input.contactPreference, 30),
  summary: text(input.summary, 3000),
  consent: text(input.consent, 20),
  additionalName: text(input.additionalName, 200),
  formStartedAt: text(input.formStartedAt, 30),
  turnstileToken: text(input.turnstileToken, 2048),
});

export const validateEnquiry = (lead) => {
  const errors = {};
  if (!lead.name) errors.name = "Enter your name.";
  if (!emailPattern.test(lead.email)) errors.email = "Enter a valid business email address.";
  if (!lead.company) errors.company = "Enter your company name.";
  if (!serviceOptions.has(lead.service)) errors.service = "Select a valid service.";
  if (!budgetOptions.has(lead.budget)) errors.budget = "Select a valid budget range.";
  if (!timelineOptions.has(lead.timeline)) errors.timeline = "Select a valid timeline.";
  if (!contactOptions.has(lead.contactPreference)) {
    errors.contactPreference = "Select a valid contact method.";
  }
  if (["Phone", "WhatsApp"].includes(lead.contactPreference) && !lead.phone) {
    errors.phone = "Enter a phone number for your selected contact method.";
  }
  if (lead.summary.length < 40) {
    errors.summary = "Describe the project in at least 40 characters.";
  }
  if (lead.consent !== "accepted") {
    errors.consent = "Confirm that Antricore may use the details to respond.";
  }
  return errors;
};

export const classifyLead = (lead) => {
  const highBudgets = new Set([
    "₹5,00,000–₹10,00,000",
    "₹10,00,000–₹25,00,000",
    "Above ₹25,00,000",
  ]);
  const nearTimelines = new Set(["As soon as practical", "Within 1–3 months"]);
  if (highBudgets.has(lead.budget) && nearTimelines.has(lead.timeline)) return "high";
  if (lead.budget === "Below ₹75,000") return "low";
  return "medium";
};

export const createMemoryRateLimiter = ({ limit = 5, windowMs = 600_000 } = {}) => {
  const buckets = new Map();
  return {
    allow(key, now = Date.now()) {
      const recent = (buckets.get(key) ?? []).filter((time) => now - time < windowMs);
      if (recent.length >= limit) return false;
      recent.push(now);
      buckets.set(key, recent);
      return true;
    },
  };
};

export const createMemoryIdempotencyStore = ({ ttlMs = 86_400_000 } = {}) => {
  const records = new Map();
  return {
    get(key, now = Date.now()) {
      const record = records.get(key);
      if (!record || now - record.createdAt > ttlMs) {
        records.delete(key);
        return null;
      }
      return record.response;
    },
    set(key, response, now = Date.now()) {
      records.set(key, { createdAt: now, response });
    },
  };
};

export async function handleEnquiry(
  input,
  {
    clientKey = "anonymous",
    idempotencyKey = "",
    now = Date.now(),
    deliver,
    verifyChallenge,
    rateLimiter,
    idempotencyStore,
  },
) {
  if (!deliver) throw new Error("A lead delivery adapter is required.");
  const lead = normalizeEnquiry(input);

  if (lead.additionalName) return { status: 202, body: { ok: true } };

  const started = Number(lead.formStartedAt);
  if (Number.isFinite(started) && started > 0 && now - started < 1500) {
    return { status: 202, body: { ok: true } };
  }

  const previous = idempotencyKey ? idempotencyStore?.get(idempotencyKey, now) : null;
  if (previous) return previous;

  const errors = validateEnquiry(lead);
  if (Object.keys(errors).length) return { status: 422, body: { ok: false, errors } };

  if (rateLimiter && !rateLimiter.allow(clientKey, now)) {
    return {
      status: 429,
      body: { ok: false, message: "Too many attempts. Please wait before trying again." },
    };
  }

  if (verifyChallenge) {
    const verified = await verifyChallenge(lead.turnstileToken, clientKey);
    if (!verified) {
      return { status: 400, body: { ok: false, message: "Verification failed. Please retry." } };
    }
  }

  const leadFitBand = classifyLead(lead);
  const reference = randomUUID();
  await deliver({
    reference,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    service: lead.service,
    budget: lead.budget,
    timeline: lead.timeline,
    contactPreference: lead.contactPreference,
    summary: lead.summary,
    consent: {
      accepted: true,
      purpose: "project_enquiry_response",
      capturedAt: new Date(now).toISOString(),
    },
    leadFitBand,
  });

  const response = {
    status: 202,
    body: { ok: true, reference, leadFitBand },
  };
  if (idempotencyKey) idempotencyStore?.set(idempotencyKey, response, now);
  return response;
}
