import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, "src/data", name), "utf8"));
const carts = read("carts.json");
const parts = read("parts.json");
const prefixes = read("serial-prefixes.json");
const batteries = read("batteries.json");
const errors = [];
const unique = (items, key, label) => {
  const seen = new Set();
  for (const item of items) { const value = item[key]; if (!value) errors.push(`${label} missing ${key}: ${JSON.stringify(item)}`); else if (seen.has(value)) errors.push(`${label} duplicate ${key}: ${value}`); else seen.add(value); }
};
unique(carts, "slug", "cart"); unique(parts, "slug", "part"); unique(batteries, "slug", "battery");
const cartSlugs = new Set(carts.map((item) => item.slug));
const partSlugs = new Set(parts.map((item) => item.slug));
for (const part of parts) {
  if (!part.oemPartNumber || !String(part.oemPartNumber).trim()) errors.push(`part ${part.slug} missing OEM part number`);
  for (const slug of part.compatibleCartSlugs ?? []) if (!cartSlugs.has(slug)) errors.push(`part ${part.slug} references unknown cart ${slug}`);
  if (!Array.isArray(part.crossReferences)) errors.push(`part ${part.slug} crossReferences must be an array`);
  for (const cross of part.crossReferences ?? []) if (!cross.number || !String(cross.number).trim()) errors.push(`part ${part.slug} has missing cross number`);
}
for (const cart of carts) for (const slug of cart.commonPartSlugs ?? []) if (!partSlugs.has(slug)) errors.push(`cart ${cart.slug} references unknown part ${slug}`);
for (const entry of prefixes) if (entry.prefix && !/^[A-Z0-9-]{2,8}$/i.test(entry.prefix)) errors.push(`malformed prefix ${entry.prefix} for ${entry.brand}`);
if (!Array.isArray(prefixes) || !Array.isArray(batteries)) errors.push("serial/battery data must be arrays");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`Catalog valid: ${carts.length} cart configurations, ${parts.length} sourced part records, ${prefixes.length} serial/code records, ${batteries.length} battery layouts.`);
