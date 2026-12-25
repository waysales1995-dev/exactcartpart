import Link from "next/link";
import { notFound } from "next/navigation";
import { getCartsForPart, parts } from "@/lib/catalog";
import { slugify } from "@/lib/dimensions";
import { PageHeading } from "@/components/SiteChrome";
const allCrosses = parts.flatMap((part) => part.crossReferences.map((cross) => ({ part, cross })));
export const dynamicParams = false;
export function generateStaticParams() { return allCrosses.map(({ cross }) => ({ slug: slugify(`${cross.brand}-${cross.number}`) })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const match = allCrosses.find(({ cross }) => slugify(`${cross.brand}-${cross.number}`) === slug); return match ? { title: `${match.cross.brand} ${match.cross.number} Cross Reference` } : { title: "Cross not found" }; }
export default async function AftermarketLookupPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const records = allCrosses.filter(({ cross }) => slugify(`${cross.brand}-${cross.number}`) === slug); if (!records.length) notFound();
  const cross = records[0].cross;
  const uniqueParts = [...new Map(records.map((entry) => [entry.part.slug, entry.part])).values()];
  return <div className="page-shell"><PageHeading eyebrow="REVERSE CROSS REFERENCE" title={`${cross.brand} ${cross.number}`} description="Look up verified OEM cross-references that appear in this catalog. Confirm the exact vehicle, variant and dimensions before ordering." /><div className="panel"><h2>Matching OEM references</h2>{uniqueParts.map((part) => { const carts = getCartsForPart(part); return <div className="reverse-row" key={part.slug}><div><strong className="part-number">{part.oemPartNumber}</strong><p>{part.name}</p><p className="small muted">{cross.note ?? part.fitmentNote}</p></div><div className="reverse-links"><Link className="btn" href={`/parts/${part.slug}`}>OEM spec sheet</Link>{carts.map((cart) => <Link className="btn" href={`/carts/${cart.slug}`} key={cart.slug}>{cart.brand} {cart.model}</Link>)}</div></div>; })}</div><div className="notice notice-amber"><p>A number match is a starting point, not proof of fit. Compare the vehicle serial and original part number.</p></div></div>;
}
