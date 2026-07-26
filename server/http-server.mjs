import { createHash } from "node:crypto";
import { createServer } from "node:http";
import {
  createMemoryIdempotencyStore,
  createMemoryRateLimiter,
  handleEnquiry,
} from "./enquiry-core.mjs";
import {
  createResendEmailDelivery,
  createTurnstileVerifier,
  createWebhookDelivery,
} from "./integrations.mjs";

const port = Number(process.env.PORT || 8787);
const allowedOrigin = process.env.ALLOWED_ORIGIN || "https://antricore.in";
const trustProxy = process.env.TRUST_PROXY === "true";
const hashSalt = process.env.CLIENT_HASH_SALT;
if (!hashSalt) throw new Error("CLIENT_HASH_SALT is required.");

const deliver = process.env.RESEND_API_KEY
  ? createResendEmailDelivery({
      apiKey: process.env.RESEND_API_KEY,
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.ENQUIRY_RECIPIENT_EMAIL || "antricoretech@gmail.com",
    })
  : createWebhookDelivery({
      url: process.env.ENQUIRY_WEBHOOK_URL,
      token: process.env.ENQUIRY_WEBHOOK_TOKEN,
    });
const verifyChallenge = createTurnstileVerifier({ secret: process.env.TURNSTILE_SECRET_KEY });
const rateLimiter = createMemoryRateLimiter();
const idempotencyStore = createMemoryIdempotencyStore();

const sendJson = (response, status, body) => {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  });
  response.end(JSON.stringify(body));
};

const server = createServer(async (request, response) => {
  if (request.method === "GET" && request.url === "/healthz") {
    sendJson(response, 200, { ok: true });
    return;
  }
  if (request.method !== "POST" || request.url !== "/api/enquiry") {
    if (request.url === "/api/enquiry") {
      response.setHeader("Allow", "POST");
      sendJson(response, 405, { ok: false });
    } else {
      sendJson(response, 404, { ok: false });
    }
    return;
  }
  if (request.headers.origin && request.headers.origin !== allowedOrigin) {
    sendJson(response, 403, { ok: false });
    return;
  }

  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 20_000) {
      sendJson(response, 413, { ok: false, message: "Request is too large." });
      request.destroy();
      return;
    }
    chunks.push(chunk);
  }

  try {
    const contentType = request.headers["content-type"] || "";
    const raw = Buffer.concat(chunks).toString("utf8");
    const input = contentType.includes("application/json")
      ? JSON.parse(raw)
      : Object.fromEntries(new URLSearchParams(raw));
    const forwarded = trustProxy
      ? String(request.headers["x-forwarded-for"] || "").split(",")[0].trim()
      : "";
    const clientAddress = forwarded || request.socket.remoteAddress || "unknown";
    const clientKey = createHash("sha256").update(`${hashSalt}:${clientAddress}`).digest("hex");
    const result = await handleEnquiry(input, {
      clientKey,
      idempotencyKey: String(request.headers["idempotency-key"] || ""),
      deliver,
      verifyChallenge,
      rateLimiter,
      idempotencyStore,
    });
    sendJson(response, result.status, result.body);
  } catch {
    sendJson(response, 500, {
      ok: false,
      message: "The enquiry could not be processed. Please use a direct contact option.",
    });
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Enquiry API listening on http://127.0.0.1:${port}`);
});
