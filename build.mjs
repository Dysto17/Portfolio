// Lists everything inside public/work so the site can show it. Runs on every Vercel deploy.
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
const root = "public/work";
const out = {};
for (const d of readdirSync(root, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  out[d.name] = readdirSync(`${root}/${d.name}`)
    .filter(f => !f.startsWith(".") && f.toLowerCase() !== "readme.txt")
    .filter(f => statSync(`${root}/${d.name}/${f}`).isFile())
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}
writeFileSync("public/files.json", JSON.stringify(out, null, 2));
// link previews need the full address, which Vercel provides during the build
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (host) {
  const page = readFileSync("public/index.html", "utf8");
  writeFileSync("public/index.html", page.replaceAll("__SITE__", "https://" + host));
}
console.log("Listed", Object.values(out).flat().length, "files");
