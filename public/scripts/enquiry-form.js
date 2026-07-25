const form = document.querySelector("[data-enquiry-form]");

if (form instanceof HTMLFormElement) {
  const summary = form.querySelector("[data-error-summary]");
  const errorList = form.querySelector("[data-error-list]");
  const status = form.querySelector("[data-form-status]");
  const submitButton = form.querySelector("[data-submit-button]");
  const submitLabel = form.querySelector("[data-submit-label]");
  const successPanel = document.querySelector("[data-form-success]");
  const startedAt = form.querySelector("[data-form-started-at]");

  if (startedAt instanceof HTMLInputElement) startedAt.value = String(Date.now());

  const emit = (eventName, properties = {}) => {
    window.dispatchEvent(
      new CustomEvent("antricore:analytics", {
        detail: {
          eventName,
          eventVersion: 1,
          pageType: "contact",
          ...properties,
        },
      }),
    );
  };

  const fieldError = (name) => form.querySelector(`[data-error-for="${name}"]`);
  const getControl = (name) => form.elements.namedItem(name);

  const clearErrors = () => {
    summary.hidden = true;
    errorList.replaceChildren();
    form.querySelectorAll("[aria-invalid='true']").forEach((control) => {
      control.removeAttribute("aria-invalid");
      const describedBy = control
        .getAttribute("aria-describedby")
        ?.split(" ")
        .filter((id) => !id.endsWith("-error"));
      if (describedBy?.length) control.setAttribute("aria-describedby", describedBy.join(" "));
      else control.removeAttribute("aria-describedby");
    });
    form.querySelectorAll("[data-error-for]").forEach((element) => {
      element.textContent = "";
    });
  };

  const setFieldError = (name, message) => {
    const control = getControl(name);
    const error = fieldError(name);
    if (!control || !error) return;

    error.textContent = message;
    const controls = control instanceof RadioNodeList ? [...control] : [control];
    controls.forEach((item) => {
      if (!(item instanceof HTMLElement)) return;
      item.setAttribute("aria-invalid", "true");
      const current = item.getAttribute("aria-describedby")?.split(" ").filter(Boolean) ?? [];
      const errorId = `${name}-error`;
      if (!current.includes(errorId)) current.push(errorId);
      item.setAttribute("aria-describedby", current.join(" "));
    });

    const listItem = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${controls[0]?.id || name}`;
    link.textContent = message;
    listItem.append(link);
    errorList.append(listItem);
  };

  const values = () => Object.fromEntries(new FormData(form).entries());

  const validate = (data) => {
    const errors = {};
    if (!String(data.name ?? "").trim()) errors.name = "Enter your name.";
    if (!String(data.email ?? "").match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      errors.email = "Enter a valid business email address.";
    }
    if (!String(data.company ?? "").trim()) errors.company = "Enter your company name.";
    if (!String(data.service ?? "")) errors.service = "Select the service you need.";
    if (!String(data.budget ?? "")) errors.budget = "Select an estimated budget range.";
    if (!String(data.timeline ?? "")) errors.timeline = "Select an expected timeline.";
    if (!String(data.contactPreference ?? "")) {
      errors.contactPreference = "Select a preferred contact method.";
    }
    if (
      ["Phone", "WhatsApp"].includes(String(data.contactPreference ?? "")) &&
      !String(data.phone ?? "").trim()
    ) {
      errors.phone = "Enter a phone number for your selected contact method.";
    }
    const projectSummary = String(data.summary ?? "").trim();
    if (projectSummary.length < 40) {
      errors.summary = "Describe the project in at least 40 characters.";
    }
    if (data.consent !== "accepted") {
      errors.consent = "Confirm that Antricore may use the details to respond.";
    }
    return errors;
  };

  const showErrors = (errors) => {
    clearErrors();
    for (const [name, message] of Object.entries(errors)) setFieldError(name, message);
    summary.hidden = false;
    summary.focus();
    emit("lead_form_validation_error", {
      fieldIds: Object.keys(errors),
      errorType: "validation",
    });
  };

  const setBusy = (isBusy) => {
    form.setAttribute("aria-busy", String(isBusy));
    submitButton.disabled = isBusy;
    submitLabel.textContent = isBusy ? "Submitting enquiry…" : "Submit project enquiry";
  };

  form.addEventListener(
    "focusin",
    () => {
      if (!form.dataset.started) {
        form.dataset.started = "true";
        emit("lead_form_start");
      }
    },
    { once: true },
  );

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = values();
    const errors = validate(data);

    if (Object.keys(errors).length) {
      showErrors(errors);
      return;
    }

    clearErrors();
    setBusy(true);
    status.setAttribute("role", "status");
    status.textContent = "Submitting your enquiry…";
    emit("lead_form_submit_attempt", {
      serviceInterest: String(data.service),
      budgetBand: String(data.budget),
      timelineBand: String(data.timeline),
    });

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "Idempotency-Key": crypto.randomUUID(),
        },
        body: JSON.stringify(data),
        credentials: "same-origin",
      });
      const result = await response.json().catch(() => ({}));

      if (response.status === 422 && result.errors) {
        showErrors(result.errors);
        status.textContent = "";
        return;
      }
      if (!response.ok) throw new Error(result.message || "Submission failed");

      emit("lead_form_submit_success", { leadFitBand: result.leadFitBand || "unclassified" });
      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus();
    } catch {
      emit("lead_form_submit_failure", { failureType: "network_or_server" });
      status.setAttribute("role", "alert");
      status.textContent =
        "We could not submit the enquiry. Your entries are still here. Please retry, call, or email Antricore.";
    } finally {
      setBusy(false);
    }
  });
}
