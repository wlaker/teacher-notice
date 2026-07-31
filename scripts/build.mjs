import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(projectRoot, "dist");
const sourceFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "data.js",
  "favicon.svg",
  "27-cohort-check-plan.ics",
];

await fs.rm(distDir, { recursive: true, force: true });
await fs.mkdir(distDir, { recursive: true });

for (const file of sourceFiles) {
  await fs.copyFile(path.join(projectRoot, file), path.join(distDir, file));
}

await fs.writeFile(path.join(distDir, ".nojekyll"), "");

console.log(`Built ${sourceFiles.length} assets in ${distDir}`);
