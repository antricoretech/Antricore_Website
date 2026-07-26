export const createWebhookDelivery = ({ url, token, timeoutMs = 8000 }) => {
  if (!url) throw new Error("ENQUIRY_WEBHOOK_URL is required.");
  const endpoint = new URL(url);
  if (endpoint.protocol !== "https:") throw new Error("Lead webhook must use HTTPS.");

  return async (lead) => {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) throw new Error(`Lead delivery failed with status ${response.status}.`);
  };
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export const createResendEmailDelivery = ({
  apiKey,
  from,
  to = "antricoretech@gmail.com",
  timeoutMs = 8000,
  fetchImpl = fetch,
}) => {
  if (!apiKey) throw new Error("RESEND_API_KEY is required.");
  if (!from) throw new Error("RESEND_FROM_EMAIL is required.");
  if (!to) throw new Error("ENQUIRY_RECIPIENT_EMAIL is required.");

  return async (lead) => {
    const fields = [
      ["Reference", lead.reference],
      ["Lead priority", lead.leadFitBand],
      ["Name", lead.name],
      ["Business email", lead.email],
      ["Phone", lead.phone || "Not provided"],
      ["Company", lead.company],
      ["Required service", lead.service],
      ["Estimated budget", lead.budget],
      ["Expected timeline", lead.timeline],
      ["Preferred contact", lead.contactPreference],
      ["Project summary", lead.summary],
      ["Consent captured", lead.consent?.capturedAt],
    ];
    const text = fields.map(([label, value]) => `${label}: ${value}`).join("\n\n");
    const htmlRows = fields
      .map(
        ([label, value]) =>
          `<tr><th align="left" style="padding:9px 12px;border-bottom:1px solid #e5e7eb;color:#374151;vertical-align:top">${escapeHtml(label)}</th><td style="padding:9px 12px;border-bottom:1px solid #e5e7eb;color:#111827;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
      )
      .join("");

    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `enquiry/${lead.reference}`,
        "User-Agent": "Antricore-Website/1.0",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        subject: `[${String(lead.leadFitBand).toUpperCase()}] New ${lead.service} enquiry from ${lead.name}`,
        text,
        html: `<div style="font-family:Arial,sans-serif;max-width:720px;margin:auto"><h1 style="font-size:24px">New Antricore project enquiry</h1><p>A potential client submitted the website contact form.</p><table style="width:100%;border-collapse:collapse">${htmlRows}</table><p style="color:#6b7280;font-size:12px">Reply to this email to respond directly to ${escapeHtml(lead.name)}.</p></div>`,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) throw new Error(`Email delivery failed with status ${response.status}.`);
  };
};

export const createTurnstileVerifier = ({ secret, timeoutMs = 5000 }) => {
  if (!secret) return null;
  return async (token, remoteAddress) => {
    if (!token) return false;
    const body = new URLSearchParams({
      secret,
      response: token,
      ...(remoteAddress ? { remoteip: remoteAddress } : {}),
    });
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result.success === true;
  };
};
