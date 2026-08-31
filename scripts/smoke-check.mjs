import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const distDir = "dist";
const indexPath = join(distDir, "index.html");
const assetsDir = join(distDir, "assets");

if (!existsSync(indexPath)) {
  throw new Error("dist/index.html was not created by the build");
}

const html = readFileSync(indexPath, "utf8");
if (!html.includes('id="root"') || !html.includes("/assets/")) {
  throw new Error("built index.html is missing the root node or asset references");
}

if (!existsSync(assetsDir) || readdirSync(assetsDir).length === 0) {
  throw new Error("dist/assets is missing bundled app files");
}

console.log("Smoke check passed: build output is present and linked.");
