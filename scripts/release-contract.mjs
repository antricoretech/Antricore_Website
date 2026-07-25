import { createHash } from "node:crypto";
import { access, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root = resolve(".");
const dist = join(root, "dist");
const failures = [];
const requiredHeaders = [
  "Content-Security-Policy:",
  "Referrer-Policy:",
  "X-Content-Type-Options: nosniff",
  "X-Frame-Options: DENY",
  "Permissions-Policy:",
  "Strict-Transport-Security:",
];

const headers = await readFile(join(dist, "_headers"), "utf8").catch(() => "");
for (const header of requiredHeaders) {
  if (!headers.includes(header)) failures.push(`dist/_headers is missing ${header}`);
}
if (!headers.includes("frame-ancestors 'none'")) {
  failures.push("Content Security Policy must prevent framing.");
}
if (!headers.includes("form-action 'self'")) {
  failures.push("Content Security Policy must restrict form submissions.");
}

for (const path of [
  "index.html",
  "404.html",
  "contact/index.html",
  "robots.txt",
  "sitemap.xml",
  "_headers",
  ".well-known/security.txt",
]) {
  try {
    await access(join(dist, path));
  } catch {
    failures.push(`Missing release artifact: ${path}`);
  }
}

const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else files.push(path);
  }
}
await walk(dist);

for (const path of files) {
  const name = relative(dist, path).replaceAll("\\", "/");
  if (name.endsWith(".map")) failures.push(`Source map must not ship: ${name}`);
  const details = await stat(path);
  if (details.size === 0) failures.push(`Empty release artifact: ${name}`);
  if (/\.(?:html|js|css|json|xml|txt)$/.test(name)) {
    const source = await readFile(path, "utf8");
    if (/ENQUIRY_WEBHOOK_TOKEN|TURNSTILE_SECRET_KEY|CLIENT_HASH_SALT/.test(source)) {
      failures.push(`Server secret name leaked into release output: ${name}`);
    }
  }
}

if (failures.length) {
  console.error(`Release contract failed with ${failures.length} issue(s):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

const manifest = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  files: {},
};
for (const path of files.sort()) {
  const name = relative(dist, path).replaceAll("\\", "/");
  const body = await readFile(path);
  manifest.files[name] = {
    bytes: body.length,
    sha256: createHash("sha256").update(body).digest("hex"),
  };
}
await writeFile(join(dist, "release-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Release contract passed; ${files.length} artifacts recorded.`);
