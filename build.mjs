// Lists everything inside public/work so the site can show it. Runs on every Vercel deploy.
import { readdirSync, statSync, writeFileSync } from "node:fs";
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
console.log("Listed", Object.values(out).flat().length, "files");
