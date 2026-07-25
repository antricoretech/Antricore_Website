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
