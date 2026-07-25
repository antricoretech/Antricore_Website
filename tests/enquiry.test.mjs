import assert from "node:assert/strict";
import test from "node:test";
import {
  createMemoryIdempotencyStore,
  createMemoryRateLimiter,
  handleEnquiry,
  normalizeEnquiry,
  validateEnquiry,
} from "../server/enquiry-core.mjs";

const now = 1_800_000_000_000;
const valid = {
  name: "Asha Patel",
  email: "asha@example.com",
  phone: "+91 90000 00000",
  company: "Example Industries",
  service: "Custom software or business application",
  budget: "₹5,00,000–₹10,00,000",
  timeline: "Within 1–3 months",
  contactPreference: "Email",
  summary:
    "We need to replace a manual order workflow with a role-based internal application and reporting.",
  consent: "accepted",
  additionalName: "",
  formStartedAt: String(now - 10_000),
};

test("normalizes and validates an accepted enquiry", () => {
  assert.deepEqual(validateEnquiry(normalizeEnquiry(valid)), {});
});

test("returns field-level errors without delivering invalid data", async () => {
  let delivered = false;
  const result = await handleEnquiry(
    { ...valid, email: "not-an-email", summary: "short" },
    { now, deliver: async () => (delivered = true) },
  );
  assert.equal(result.status, 422);
  assert.equal(delivered, false);
  assert.ok(result.body.errors.email);
  assert.ok(result.body.errors.summary);
});

test("silently discards a populated trap", async () => {
  let delivered = false;
  const result = await handleEnquiry(
    { ...valid, additionalName: "Bot value" },
    { now, deliver: async () => (delivered = true) },
  );
  assert.equal(result.status, 202);
  assert.equal(delivered, false);
});

test("delivers a valid lead once for a repeated idempotency key", async () => {
  const deliveries = [];
  const idempotencyStore = createMemoryIdempotencyStore();
  const options = {
    now,
    clientKey: "client",
    idempotencyKey: "same-key",
    deliver: async (lead) => deliveries.push(lead),
    idempotencyStore,
  };
  const first = await handleEnquiry(valid, options);
  const second = await handleEnquiry(valid, options);
  assert.equal(first.status, 202);
  assert.deepEqual(second, first);
  assert.equal(deliveries.length, 1);
  assert.equal(deliveries[0].leadFitBand, "high");
});

test("rate limits repeated valid submissions", async () => {
  const rateLimiter = createMemoryRateLimiter({ limit: 1 });
  const options = {
    now,
    clientKey: "client",
    deliver: async () => {},
    rateLimiter,
  };
  assert.equal((await handleEnquiry(valid, options)).status, 202);
  assert.equal((await handleEnquiry(valid, options)).status, 429);
});

test("does not deliver when an enabled challenge fails", async () => {
  let delivered = false;
  const result = await handleEnquiry(valid, {
    now,
    deliver: async () => (delivered = true),
    verifyChallenge: async () => false,
  });
  assert.equal(result.status, 400);
  assert.equal(delivered, false);
});
