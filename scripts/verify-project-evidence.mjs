import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const evidenceDir = path.join(root, "data", "evidence");
const parse = async (...parts) => JSON.parse(await readFile(path.join(...parts), "utf8"));
const evidence = new Map();
const imageNames = new Set();
const types = new Set(["Interface capture", "Recorded demo", "Source excerpt", "Program output", "Repository note"]);
const imageDir = path.join(root, "public", "media", "evidence");

for (const file of await readdir(evidenceDir)) {
  if (!file.endsWith(".json")) continue;
  for (const [slug, record] of Object.entries(await parse(evidenceDir, file))) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert(!evidence.has(slug), "Duplicate project evidence: " + slug);
    evidence.set(slug, record);
    for (const key of ["summary", "exampleTitle", "example", "caption"]) {
      assert(typeof record[key] === "string" && record[key].trim(), slug + ": missing " + key);
    }
    assert(types.has(record.kind), slug + ": unknown evidence type");
    assert(Array.isArray(record.sources) && record.sources.length, slug + ": no primary source");
    for (const { url: href, label } of record.sources) {
      const url = new URL(href);
      assert(label?.trim() && url.protocol === "https:" && !url.username && !url.password, slug + ": invalid source");
    }
    if (record.image === null) {
      assert.equal(record.kind, "Repository note", slug + ": document why a visual is missing");
      continue;
    }
    const name = slug + ".webp";
    assert.equal(record.image, "/media/evidence/" + name, slug + ": visual must belong to this project");
    assert(record.alt?.trim(), slug + ": missing alt text");
    imageNames.add(name);
    const bytes = await readFile(path.join(imageDir, name));
    assert(bytes.length > 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP", slug + ": unreadable WebP");
  }
}

assert.deepEqual((await readdir(imageDir)).filter(f => f.endsWith(".webp")).sort(), [...imageNames].sort(), "Unreferenced or missing visuals");
const manifest = await parse(root, ".next", "prerender-manifest.json").catch(() => { throw new Error("Run npm run build first."); });
const routes = Object.keys(manifest.routes).filter(route => route.startsWith("/work/"));
assert.deepEqual(routes.sort(), [...evidence.keys()].map(slug => "/work/" + slug).sort(), "Built case studies and evidence do not match");

console.log("Verified " + routes.length + " project pages and " + imageNames.size + " distinct WebP visuals.");
