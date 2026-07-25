import { access, readFile, readdir } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(".");
const errors = [];
const checkedFiles = [];

const requiredFiles = [
  "astro.config.mjs",
  "src/layouts/BaseLayout.astro",
  "src/components/Header.astro",
  "src/components/Footer.astro",
  "src/pages/index.astro",
  "src/pages/contact.astro",
  "src/pages/404.astro",
  "src/content.config.ts",
  "public/robots.txt",
  "scripts/generate-sitemap.mjs",
];

for (const file of requiredFiles) {
  try {
    await access(join(root, file));
  } catch {
    errors.push(`Missing required file: ${file}`);
  }
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if ([".git", ".npm-cache", "dist", "node_modules"].includes(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else checkedFiles.push(path);
  }
}

await walk(root);

for (const path of checkedFiles) {
  const extension = extname(path);
  if (![".astro", ".css", ".html", ".js", ".md", ".mjs", ".ts", ".xml"].includes(extension)) {
    continue;
  }

  const source = await readFile(path, "utf8");
  const file = relative(root, path).replaceAll("\\", "/");

  if (source.includes("\uFFFD")) {
    errors.push(`${file}: contains Unicode replacement characters`);
  }

  if (file.startsWith("src/pages/") && source.match(/(?:href|src)="assets\//)) {
    errors.push(`${file}: uses a relative public asset path`);
  }

  for (const match of source.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) {
    const urlPath = match[1];
    if (urlPath.endsWith("/")) continue;
    if (urlPath.startsWith("/assets/") || urlPath.startsWith("/scripts/")) {
      try {
        await access(join(root, "public", urlPath.slice(1)));
      } catch {
        errors.push(`${file}: missing public asset ${urlPath}`);
      }
    }
  }
}

for (const file of (await readdir(join(root, "src/content/services"))).filter((name) =>
  name.endsWith(".md"),
)) {
  const source = await readFile(join(root, "src/content/services", file), "utf8");
  if (!source.includes("draft: false") || !source.includes("approved: true")) {
    errors.push(`src/content/services/${file}: public service content must be approved and non-draft`);
  }
}

for (const file of (await readdir(join(root, "src/content/work"))).filter((name) =>
  name.endsWith(".md"),
)) {
  const source = await readFile(join(root, "src/content/work", file), "utf8");
  if (!source.includes("draft: true") || !source.includes("approved: false")) {
    errors.push(`src/content/work/${file}: client work must remain draft until approved`);
  }
  if (!source.includes("clientPermission: false")) {
    errors.push(`src/content/work/${file}: client permission must remain false until documented`);
  }
}

const robots = await readFile(join(root, "public/robots.txt"), "utf8");
if (!robots.includes("https://antricore.in/sitemap.xml")) {
  errors.push("public/robots.txt: production sitemap URL is required");
}

if (errors.length > 0) {
  console.error(`Source validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Source validation passed (${checkedFiles.length} files inspected).`);
