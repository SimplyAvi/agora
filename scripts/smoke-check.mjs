import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const distDir = "dist";
const indexPath = join(distDir, "index.html");

if (!existsSync(indexPath)) {
  throw new Error("dist/index.html was not created by the build");
}

const html = readFileSync(indexPath, "utf8");
if (!html.includes('id="root"')) {
  throw new Error("built index.html is missing the root node");
}

const referenced = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
  .map((match) => match[1])
  .filter((value) => value.startsWith("/"));

const bundles = referenced.filter((value) => /^\/assets\/[^/]+\.js$/.test(value));
if (bundles.length === 0) {
  throw new Error("built index.html does not reference an emitted app bundle");
}

const missing = referenced.filter((value) => !existsSync(join(distDir, value)));
if (missing.length > 0) {
  throw new Error(`built index.html references missing files: ${missing.join(", ")}`);
}

console.log(
  `Smoke check passed: ${referenced.length} referenced build files exist, including ${bundles.length} app bundle${bundles.length === 1 ? "" : "s"}.`,
);
