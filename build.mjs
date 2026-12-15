// Builds the encrypted index.html from src/index.html.
// 1. Embeds images/*.png into the page as base64.
// 2. Encrypts it with StatiCrypt (asks for the password, or reads STATICRYPT_PASSWORD).
// Only the encrypted ./index.html is meant to be pushed. src/, images/ and .build/ stay local.

import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";

const source = readFileSync("src/index.html", "utf8");

const embedded = source.replace(/\.\.\/images\/([\w-]+\.(png|jpe?g))/g, (_, file, ext) => {
  const data = readFileSync(`images/${file}`).toString("base64");
  const mime = ext === "png" ? "image/png" : "image/jpeg";
  console.log(`Embedded images/${file}`);
  return `data:${mime};base64,${data}`;
});

if (/images\//.test(embedded)) {
  console.error("Stopping: the page still links to a file in images/.");
  process.exit(1);
}

mkdirSync(".build", { recursive: true });
writeFileSync(".build/index.html", embedded);

const result = spawnSync(
  "node_modules/.bin/staticrypt",
  [
    ".build/index.html",
    "-d", ".",
    "-t", "password_template.html",
    "--short",
    "--remember", "false",
    "--template-title", "Välkommen!",
    "--template-instructions", "Skriv in lösenordet från din inbjudan",
    "--template-button", "Öppna",
    "--template-placeholder", "Lösenord",
    "--template-error", "Fel lösenord, försök igen",
    "--template-toggle-show", "Visa lösenord",
    "--template-toggle-hide", "Dölj lösenord",
    "--template-color-primary", "#5C0120",
    "--template-color-secondary", "#FFFBEB",
  ],
  { stdio: "inherit" }
);

// Remove the unencrypted build copy right away.
rmSync(".build", { recursive: true, force: true });

if (result.status !== 0) process.exit(result.status ?? 1);
console.log("Done: index.html is encrypted.");
