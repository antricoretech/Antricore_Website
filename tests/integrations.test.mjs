import assert from "node:assert/strict";
import test from "node:test";
import { createResendEmailDelivery } from "../server/integrations.mjs";

test("delivers a sanitized enquiry email to the configured recipient", async () => {
  let request;
  const deliver = createResendEmailDelivery({
    apiKey: "test-key",
    from: "Antricore Website <leads@antricore.in>",
    to: "antricoretech@gmail.com",
    fetchImpl: async (url, options) => {
      request = { url, options };
      return { ok: true, status: 200 };
    },
  });

  await deliver({
    reference: "lead-123",
    leadFitBand: "high",
    name: "Asha <Patel>",
    email: "asha@example.com",
    phone: "+91 90000 00000",
    company: "Example Industries",
    service: "Custom software or business application",
    budget: "₹5,00,000–₹10,00,000",
    timeline: "Within 1–3 months",
    contactPreference: "Email",
    summary: "We need a secure role-based order workflow and reporting application.",
    consent: { capturedAt: "2026-07-26T10:00:00.000Z" },
  });

  assert.equal(request.url, "https://api.resend.com/emails");
  assert.equal(request.options.headers.Authorization, "Bearer test-key");
  assert.equal(request.options.headers["Idempotency-Key"], "enquiry/lead-123");
  const message = JSON.parse(request.options.body);
  assert.deepEqual(message.to, ["antricoretech@gmail.com"]);
  assert.equal(message.reply_to, "asha@example.com");
  assert.match(message.subject, /New Custom software or business application enquiry/);
  assert.match(message.html, /Asha &lt;Patel&gt;/);
  assert.doesNotMatch(message.html, /Asha <Patel>/);
});

test("fails closed when the email provider rejects delivery", async () => {
  const deliver = createResendEmailDelivery({
    apiKey: "test-key",
    from: "Antricore Website <leads@antricore.in>",
    fetchImpl: async () => ({ ok: false, status: 429 }),
  });

  await assert.rejects(
    deliver({
      reference: "lead-456",
      leadFitBand: "medium",
      name: "Asha",
      email: "asha@example.com",
      company: "Example",
      service: "Website or web application",
      budget: "Not decided",
      timeline: "Still exploring",
      contactPreference: "Email",
      summary: "A sufficiently detailed project summary for the delivery adapter test.",
      consent: { capturedAt: "2026-07-26T10:00:00.000Z" },
    }),
    /Email delivery failed with status 429/,
  );
});
