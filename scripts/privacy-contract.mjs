import { readFile } from "node:fs/promises";

const files = {
  analytics: await readFile("public/scripts/analytics-events.js", "utf8"),
  form: await readFile("public/scripts/enquiry-form.js", "utf8"),
  server: await readFile("server/http-server.mjs", "utf8"),
  exampleEnvironment: await readFile(".env.example", "utf8"),
};

const failures = [];
const requireContract = (condition, message) => {
  if (!condition) failures.push(message);
};

for (const [name, source] of Object.entries(files)) {
  requireContract(
    !source.match(/localStorage|sessionStorage/),
    `${name}: browser storage must not contain form or lead data.`,
  );
}

requireContract(
  !files.analytics.match(/\b(?:email|phone|company|summary)\b/i),
  "Click analytics must not reference lead or form fields.",
);
requireContract(
  !files.form.match(/detail:\s*\{[^}]*data\.(?:name|email|phone|company|summary)/s),
  "Form analytics details must not include direct identifiers or free text.",
);
requireContract(
  !files.server.match(/console\.(?:log|info|debug)\([^)]*(?:input|lead|raw)/i),
  "The HTTP handler must not log raw enquiry data.",
);
requireContract(
  files.server.includes('"Cache-Control": "no-store"'),
  "Enquiry responses must disable caching.",
);
requireContract(
  files.server.includes('if (size > 20_000)'),
  "The server must enforce a request-size limit.",
);
requireContract(
  !files.exampleEnvironment.match(/(?:TOKEN|SECRET|SALT)=\S+/),
  "Example environment files must not contain secret values.",
);

if (failures.length > 0) {
  console.error(`Privacy contract failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Privacy contract passed.");
