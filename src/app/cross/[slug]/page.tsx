import Link from "next/link";
import { notFound } from "next/navigation";
import { parts } from "@/lib/catalog";
import { comparisonSlug } from "@/lib/dimensions";
import { PageHeading } from "@/components/SiteChrome";
const pairs = parts.flatMap((part) => part.crossReferences.map((cross) => ({ part, cross, slug: comparisonSlug(part.oemPartNumber, cross.number) })));
export const dynamicParams = false;
export function generateStaticParams() { return pairs.map((pair) => ({ slug: pair.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const pair = pairs.find((item) => item.slug === slug); return pair ? { title: `${pair.part.oemPartNumber} vs ${pair.cross.number}` } : { title: "Comparison not found" }; }
export default async function CrossComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const pair = pairs.find((item) => item.slug === slug); if (!pair) notFound(); const { part, cross } = pair;
  return <div className="page-shell"><PageHeading eyebrow="PART NUMBER COMPARISON" title={`${part.oemPartNumber} vs ${cross.number}`} description="Only the supplier/catalog relationship recorded for this cross is compared here. Dimensions and model fitment remain vehicle-specific." /><div className="compare-grid"><div className="compare-card"><p className="eyebrow">OEM / REFERENCE PART</p><div className="compare-number">{part.oemPartNumber}</div><h2>{part.name}</h2><dl className="kv-list"><dt>Brand</dt><dd>{part.brand}</dd><dt>Fitment note</dt><dd>{part.fitmentNote ?? "Verify on cart"}</dd><dt>Dimensions</dt><dd>{part.dimensions ?? "Verify on cart"}</dd></dl><Link className="btn" href={`/parts/${part.slug}`}>Open OEM spec sheet</Link></div><div className="compare-card compare-card-dark"><p className="eyebrow">CROSS REFERENCE</p><div className="compare-number">{cross.number}</div><h2>{cross.brand}</h2><p>{cross.note ?? "Listed as a cross-reference by the source shown on the OEM spec sheet."}</p>{cross.sourceUrl && <a className="source-link" href={cross.sourceUrl} target="_blank" rel="noreferrer">Open source ↗</a>}<Link className="btn" href={`/aftermarket/${cross.brand.toLowerCase().replace(/[^a-z0-9]+/g,'-')}-${cross.number.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`}>Reverse lookup →</Link></div></div><div className="notice notice-amber"><p>Do not swap by dimensions alone. Confirm belt type / terminal configuration, exact model year, and part number on the cart.</p></div></div>;
}
