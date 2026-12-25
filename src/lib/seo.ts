import type { CartModelRecord, PartRecord } from "@/types/part";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export type JsonLd = Record<string, unknown>;

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLd {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: new URL(item.path, SITE_URL).toString() })) };
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>): JsonLd {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
}

export function buildProductJsonLd(part: PartRecord): JsonLd {
  return { "@context": "https://schema.org", "@type": "Product", name: part.name, sku: part.oemPartNumber, mpn: part.oemPartNumber, brand: { "@type": "Brand", name: part.brand }, description: part.fitmentNote ?? part.notes, category: part.category };
}

export function buildWebsiteSearchJsonLd(): JsonLd {
  return { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL, potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/?q={search_term_string}`, "query-input": "required name=search_term_string" } };
}

export function buildCartJsonLd(cart: CartModelRecord): JsonLd {
  return { "@context": "https://schema.org", "@type": "Vehicle", name: `${cart.brand} ${cart.model}`, vehicleModelDate: cart.years, fuelType: cart.powertrain.join(" / "), url: `${SITE_URL}/carts/${cart.slug}` };
}
