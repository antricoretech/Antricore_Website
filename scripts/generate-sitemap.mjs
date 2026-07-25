import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const distRoot = resolve("dist");
const pages = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith(".html")) pages.push(path);
  }
}

await walk(distRoot);

const urls = [];
for (const page of pages) {
  const html = await readFile(page, "utf8");
  const file = relative(distRoot, page).replaceAll("\\", "/");
  if (file === "404.html" || html.includes('content="noindex, nofollow"')) continue;

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) throw new Error(`Missing canonical URL in ${file}`);
  urls.push(canonical);
}

urls.sort();
const escapeXml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}
</urlset>
`;

await writeFile(join(distRoot, "sitemap.xml"), xml, "utf8");
console.log(`Generated sitemap.xml with ${urls.length} canonical URLs.`);
