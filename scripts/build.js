// Builds the deployable site into dist/:
//   dist/web/  - the web shop (index.html, app.js, cart.js)
//   dist/src/  - the utility library used by the web shop
//   dist/index.html - redirects the site root to web/
// The version shown in the page footer is the Git commit (GITHUB_SHA in CI).
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const version = (process.env.GITHUB_SHA || "local").slice(0, 7);

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
cpSync("web", "dist/web", { recursive: true });
cpSync("src", "dist/src", { recursive: true });

const page = "dist/web/index.html";
writeFileSync(page, readFileSync(page, "utf8").replace("__VERSION__", version));
writeFileSync(
  "dist/index.html",
  '<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=web/">' +
    '<title>Leipomo Lumo</title><a href="web/">Leipomo Lumo web shop</a>\n'
);
console.log(`Built dist/ (version ${version})`);
