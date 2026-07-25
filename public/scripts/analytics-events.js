const allowedClickEvents = new Set([
  "whatsapp_click",
  "phone_click",
  "email_click",
  "scheduler_view",
]);

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target.closest("[data-track]") : null;
  const eventName = target?.getAttribute("data-track");
  if (!eventName || !allowedClickEvents.has(eventName)) return;

  window.dispatchEvent(
    new CustomEvent("antricore:analytics", {
      detail: {
        eventName,
        eventVersion: 1,
        pageType: document.body.dataset.pageType || "unknown",
      },
    }),
  );
});
