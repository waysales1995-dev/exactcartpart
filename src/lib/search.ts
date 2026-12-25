import { carts, parts, serialPrefixes } from "@/lib/catalog";

export interface SearchIndexEntry {
  id: string;
  type: "part" | "cart" | "serial" | "spec";
  title: string;
  subtitle: string;
  href: string;
  tokens: string[];
  compactCodes: string[];
  detail: string;
}

export function compactCode(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function buildSearchIndex(): SearchIndexEntry[] {
  const cartEntries: SearchIndexEntry[] = carts.map((cart) => ({
    id: cart.slug,
    type: "cart",
    title: `${cart.brand} ${cart.model}`,
    subtitle: `${cart.years} · ${cart.voltage}`,
    href: `/carts/${cart.slug}`,
    tokens: [cart.brand, cart.model, cart.slug, cart.voltage, cart.years, ...(cart.powertrain ?? []), ...(cart.controllerFamily ? [cart.controllerFamily] : [])].map((token) => token.toLowerCase()),
    compactCodes: [...(cart.confirmedSerialPrefixes ?? [])].map(compactCode),
    detail: cart.summary,
  }));
  const partEntries: SearchIndexEntry[] = parts.map((part) => ({
    id: part.slug,
    type: "part",
    title: part.name,
    subtitle: `OEM ${part.oemPartNumber} · ${part.category.replaceAll("-", " ")}`,
    href: `/parts/${part.slug}`,
    tokens: [part.name, part.oemPartNumber, part.brand, part.category, part.notes, part.voltage ?? "", ...part.crossReferences.map((cross) => `${cross.brand} ${cross.number}`), ...(part.dimensions ? [part.dimensions] : [])].map((token) => token.toLowerCase()),
    compactCodes: [part.oemPartNumber, ...part.crossReferences.map((cross) => cross.number)].map(compactCode),
    detail: part.fitmentNote ?? part.notes,
  }));
  const serialEntries: SearchIndexEntry[] = serialPrefixes.filter((prefix) => Boolean(prefix.prefix)).map((prefix, index) => ({
    id: `${prefix.brand}-${prefix.prefix}-${index}`,
    type: "serial",
    title: `${prefix.brand} ${prefix.prefix} — ${prefix.model}`,
    subtitle: `${prefix.powertrain} · Serial prefix`,
    href: prefix.cartSlug ? `/carts/${prefix.cartSlug}` : "/serial-decoder",
    tokens: [prefix.brand, prefix.prefix, prefix.model, prefix.powertrain, prefix.notes].map((token) => token.toLowerCase()),
    compactCodes: [compactCode(prefix.prefix)],
    detail: prefix.notes,
  }));
  const specEntries: SearchIndexEntry[] = [
    { id: "specs-battery", type: "spec", title: "Battery bank wiring layouts", subtitle: "36V and 48V series packs", href: "/specs#batteries", tokens: ["battery", "battery bank", "36v", "48v", "six 6v", "six 8v", "four 12v"], compactCodes: [], detail: "Six 6V batteries make a 36V series pack; a 48V pack may use six 8V or four 12V batteries. Verify the existing layout." },
    { id: "specs-wheel", type: "spec", title: "Wheel bolt pattern guide", subtitle: "Measure before ordering wheels", href: "/specs#wheels", tokens: ["wheel", "bolt pattern", "4x4", "4 x 100", "wheel size"], compactCodes: ["4X4", "4X100"], detail: "A common pattern is 4×4 in (101.6 mm); confirm your hub and lug seat before ordering." },
    { id: "specs-brakes", type: "spec", title: "Brake sizing notes", subtitle: "Match drum and shoe style", href: "/specs#brakes", tokens: ["brakes", "brake shoes", "drum", "shoe width"], compactCodes: [], detail: "Brake fitment can change with model year and drum style. Check the old parts and serial." },
  ];
  return [...partEntries, ...cartEntries, ...serialEntries, ...specEntries];
}

const searchIndex = buildSearchIndex();

export function searchCatalog(query: string, limit = 8): SearchIndexEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const qCode = compactCode(query);
  const terms = q.split(/\s+/).filter(Boolean);
  const ranked = searchIndex.map((entry) => {
    const title = entry.title.toLowerCase();
    const subtitle = entry.subtitle.toLowerCase();
    const tokens = entry.tokens.join(" ");
    let score = 0;
    if (entry.compactCodes.some((code) => code === qCode && qCode.length >= 2)) score = 0;
    else if (title === q || subtitle === q) score = 1;
    else if (entry.compactCodes.some((code) => qCode.length >= 4 && code.includes(qCode))) score = 2;
    else if (title.startsWith(q)) score = 3;
    else if (terms.every((term) => tokens.includes(term))) score = 4;
    else if (tokens.includes(q)) score = 5;
    else score = 99;
    return { entry, score };
  }).filter((item) => item.score < 99);
  return ranked.sort((a, b) => a.score - b.score || a.entry.title.localeCompare(b.entry.title)).slice(0, limit).map((item) => item.entry);
}
