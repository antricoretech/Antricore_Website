import { readFile } from "node:fs/promises";

const files = {
  layout: await readFile("src/layouts/BaseLayout.astro", "utf8"),
  header: await readFile("src/components/Header.astro", "utf8"),
  homepage: await readFile("src/pages/index.astro", "utf8"),
  contact: await readFile("src/pages/contact.astro", "utf8"),
  enquiryForm: await readFile("src/components/ProjectEnquiryForm.astro", "utf8"),
  styles: await readFile("src/styles/global.css", "utf8"),
  script: await readFile("public/scripts/site.js", "utf8"),
  enquiryScript: await readFile("public/scripts/enquiry-form.js", "utf8"),
};

const failures = [];

const requireContract = (condition, message) => {
  if (!condition) failures.push(message);
};

requireContract(
  files.layout.includes('<main id="main-content" tabindex="-1">'),
  "The skip-link target must be programmatically focusable.",
);
requireContract(
  !files.homepage.includes('target="_blank"'),
  "External links must not force a new tab without disclosure.",
);
requireContract(
  !files.homepage.includes("<button>Find your vibe</button>"),
  "Decorative product mockups must not contain focusable controls.",
);
requireContract(
  files.homepage.includes('class="mock-button"'),
  "The decorative product CTA must remain non-interactive markup.",
);
requireContract(
  files.styles.includes("html:not(.js) .nav-links"),
  "Mobile navigation must remain available when JavaScript fails.",
);
requireContract(
  files.styles.includes("@media (forced-colors: active)"),
  "Forced-colors focus and boundary styles are required.",
);
requireContract(
  files.styles.includes("@media (prefers-reduced-motion: reduce)"),
  "Reduced-motion handling is required.",
);
requireContract(
  files.script.includes('event.key === "Tab"') && files.script.includes("setBackgroundInert(true)"),
  "Open mobile navigation must contain focus and make background content inert.",
);
requireContract(
  files.script.includes('event.key === "Escape"'),
  "Escape-key menu dismissal is required.",
);
requireContract(
  files.header.includes('aria-current={currentPath === "/contact/" ? "page" : undefined}'),
  "The contact navigation action must expose current-page state.",
);
requireContract(
  !files.contact.includes("form will be connected") &&
    !files.contact.includes("remain intentionally disabled"),
  "Internal implementation status must not appear in public contact content.",
);
requireContract(
  files.enquiryForm.includes('data-error-summary role="alert" tabindex="-1"'),
  "The form requires a focusable error summary.",
);
requireContract(
  files.enquiryForm.includes('data-form-status role="status" aria-live="polite"'),
  "The form requires a stable polite status region.",
);
requireContract(
  files.enquiryForm.includes('data-form-success tabindex="-1"'),
  "The form requires a focusable success confirmation.",
);
requireContract(
  files.enquiryForm.includes('name="additionalName"') &&
    files.enquiryForm.includes('tabindex="-1"') &&
    files.enquiryForm.includes('autocomplete="off"'),
  "The non-obvious spam trap must remain outside keyboard and autofill journeys.",
);
requireContract(
  files.enquiryForm.includes('name="consent"') && files.enquiryForm.includes("required"),
  "Project-response consent must be explicit and required.",
);
requireContract(
  files.enquiryScript.includes('summary.focus()') &&
    files.enquiryScript.includes('successPanel.focus()'),
  "Validation failure and success must move focus to their respective summaries.",
);
requireContract(
  !files.enquiryScript.match(/localStorage|sessionStorage/),
  "Form values and lead identifiers must not be stored in browser storage.",
);

const toRgb = (hex) => {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const luminance = (hex) => {
  const channels = toRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
};

const contrast = (foreground, background) => {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
};

const contrastPairs = [
  ["Primary text", "#f5f7fb", "#07080d", 4.5],
  ["Muted text", "#b0b7c5", "#07080d", 4.5],
  ["Navigation text", "#afb6c4", "#07080d", 4.5],
  ["Focus indicator", "#68ebf5", "#07080d", 3],
];

for (const [label, foreground, background, minimum] of contrastPairs) {
  const ratio = contrast(foreground, background);
  requireContract(
    ratio >= minimum,
    `${label} contrast ${ratio.toFixed(2)}:1 is below ${minimum}:1.`,
  );
}

if (failures.length > 0) {
  console.error(`Accessibility contract failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Accessibility contract passed.");
for (const [label, foreground, background] of contrastPairs) {
  console.log(`- ${label}: ${contrast(foreground, background).toFixed(2)}:1`);
}
