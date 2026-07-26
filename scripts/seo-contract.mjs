import { access, readFile, readdir } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";

const distRoot = resolve("dist");
const htmlFiles = [];
const failures = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith(".html")) htmlFiles.push(path);
  }
}

await walk(distRoot);

const titles = new Map();
const canonicals = new Map();
const indexableCanonicals = [];

const fail = (message) => failures.push(message);
const oneMatch = (html, pattern) => [...html.matchAll(pattern)];

for (const path of htmlFiles) {
  const file = relative(distRoot, path).replaceAll("\\", "/");
  const html = await readFile(path, "utf8");
  const noindex = html.includes('content="noindex, nofollow"');
  const titlesFound = oneMatch(html, /<title>(.*?)<\/title>/g);
  const descriptions = oneMatch(html, /<meta name="description" content="([^"]+)"/g);
  const headings = oneMatch(html, /<h1(?:\s[^>]*)?>/g);
  const canonicalLinks = oneMatch(html, /<link rel="canonical" href="([^"]+)"/g);

  if (titlesFound.length !== 1) fail(`${file}: expected one title, found ${titlesFound.length}`);
  if (descriptions.length !== 1) {
    fail(`${file}: expected one meta description, found ${descriptions.length}`);
  }
  if (headings.length !== 1) fail(`${file}: expected one h1, found ${headings.length}`);
  if (canonicalLinks.length !== 1) {
    fail(`${file}: expected one canonical, found ${canonicalLinks.length}`);
  }

  const title = titlesFound[0]?.[1];
  const description = descriptions[0]?.[1] ?? "";
  const canonical = canonicalLinks[0]?.[1];

  if (title) {
    if (titles.has(title)) fail(`${file}: duplicate title also used by ${titles.get(title)}`);
    titles.set(title, file);
    if (!noindex && (title.length < 30 || title.length > 65)) {
      fail(`${file}: title length ${title.length}; expected 30–65`);
    }
  }
  if (description.length < 50 || description.length > 160) {
    fail(`${file}: description length ${description.length}; expected 50–160`);
  }
  if (canonical) {
    if (!canonical.startsWith("https://antricore.in/")) {
      fail(`${file}: canonical must use the production origin`);
    }
    if (canonicals.has(canonical)) {
      fail(`${file}: duplicate canonical also used by ${canonicals.get(canonical)}`);
    }
    canonicals.set(canonical, file);
    if (!noindex) indexableCanonicals.push(canonical);
  }
  if (
    !noindex &&
    !html.includes(
      'content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"',
    )
  ) {
    fail(`${file}: missing indexable-page robots preview directives`);
  }

  for (const required of [
    'property="og:image"',
    'property="og:image:width" content="1200"',
    'property="og:image:height" content="630"',
    'property="og:image:alt"',
    'name="twitter:image"',
    'name="twitter:image:alt"',
  ]) {
    if (!html.includes(required)) fail(`${file}: missing ${required}`);
  }

  const schemas = oneMatch(
    html,
    /<script type="application\/ld\+json">(.*?)<\/script>/gs,
  ).map((match) => {
    try {
      return JSON.parse(match[1]);
    } catch {
      fail(`${file}: contains invalid JSON-LD`);
      return null;
    }
  });
  if (!schemas.some((schema) => schema?.["@type"] === "Organization")) {
    fail(`${file}: Organization JSON-LD is required`);
  }
  if (file === "index.html" && !schemas.some((schema) => schema?.["@type"] === "WebSite")) {
    fail(`${file}: WebSite JSON-LD is required`);
  }
  if (file.startsWith("services/") && file !== "services/index.html") {
    if (!schemas.some((schema) => schema?.["@type"] === "Service")) {
      fail(`${file}: Service JSON-LD is required`);
    }
    if (!schemas.some((schema) => schema?.["@type"] === "FAQPage")) {
      fail(`${file}: FAQPage JSON-LD is required`);
    }
    if (!schemas.some((schema) => schema?.["@type"] === "BreadcrumbList")) {
      fail(`${file}: BreadcrumbList JSON-LD is required`);
    }
    if (!html.includes('aria-label="Breadcrumb"')) {
      fail(`${file}: visible breadcrumb navigation is required`);
    }
  }

  for (const match of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = match[1];
    if (href.startsWith("/assets/") || href.startsWith("/scripts/")) continue;
    const target =
      href === "/"
        ? join(distRoot, "index.html")
        : href.endsWith("/")
          ? join(distRoot, href.slice(1), "index.html")
          : join(distRoot, href.slice(1));
    try {
      await access(target);
    } catch {
      fail(`${file}: broken internal link ${href}`);
    }
  }
}

const sitemap = await readFile(join(distRoot, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]).sort();
const expectedUrls = indexableCanonicals.sort();
if (JSON.stringify(sitemapUrls) !== JSON.stringify(expectedUrls)) {
  fail(
    `sitemap URL set differs from indexable canonical set (${sitemapUrls.length} vs ${expectedUrls.length})`,
  );
}

if (failures.length > 0) {
  console.error(`SEO contract failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`SEO contract passed for ${htmlFiles.length} pages and ${sitemapUrls.length} sitemap URLs.`);
