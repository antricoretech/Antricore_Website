import { readdir, stat } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";

const root = resolve("dist");
const files = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else {
      const metadata = await stat(path);
      files.push({
        path: relative(root, path).replaceAll("\\", "/"),
        extension: extname(entry.name).toLowerCase(),
        bytes: metadata.size,
      });
    }
  }
}

await walk(root);

const sum = (extensions, predicate = () => true) =>
  files
    .filter((file) => extensions.includes(file.extension) && predicate(file))
    .reduce((total, file) => total + file.bytes, 0);

const totals = {
  all: files.reduce((total, file) => total + file.bytes, 0),
  html: sum([".html"]),
  css: sum([".css"]),
  javascript: sum([".js"]),
  images: sum(
    [".avif", ".gif", ".jpg", ".jpeg", ".png", ".svg", ".webp"],
    (file) => !file.path.includes("social-card"),
  ),
  social: sum(
    [".avif", ".gif", ".jpg", ".jpeg", ".png", ".webp"],
    (file) => file.path.includes("social-card"),
  ),
};

const budgets = {
  // Rich product and social previews remain static; runtime script and individual asset caps stay strict.
  all: 380_000,
  html: 138_000,
  css: 80_000,
  javascript: 25_000,
  images: 100_000,
  social: 100_000,
  largestFile: 100_000,
};

const failures = [];
for (const category of ["all", "html", "css", "javascript", "images", "social"]) {
  if (totals[category] > budgets[category]) {
    failures.push(
      `${category} output is ${totals[category]} B; budget is ${budgets[category]} B.`,
    );
  }
}

const largestFile = files.toSorted((a, b) => b.bytes - a.bytes)[0];
if (largestFile && largestFile.bytes > budgets.largestFile) {
  failures.push(
    `Largest file ${largestFile.path} is ${largestFile.bytes} B; budget is ${budgets.largestFile} B.`,
  );
}

console.log("Production performance budget:");
console.log(`- Total output: ${totals.all} B / ${budgets.all} B`);
console.log(`- HTML: ${totals.html} B / ${budgets.html} B`);
console.log(`- CSS: ${totals.css} B / ${budgets.css} B`);
console.log(`- JavaScript: ${totals.javascript} B / ${budgets.javascript} B`);
console.log(`- Images: ${totals.images} B / ${budgets.images} B`);
console.log(`- Social preview: ${totals.social} B / ${budgets.social} B`);
if (largestFile) console.log(`- Largest file: ${largestFile.path} (${largestFile.bytes} B)`);

if (failures.length > 0) {
  console.error(`Performance budget failed with ${failures.length} issue(s):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Performance budget passed.");
