import Link from "next/link";
import { notFound } from "next/navigation";
import { carts, getCartBySlug, getCompatibleParts } from "@/lib/catalog";
import { buildBreadcrumbJsonLd, buildCartJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { PageHeading, Notice } from "@/components/SiteChrome";
import { CartPageActions } from "@/components/CartActions";
import SerialBreakTable from "@/components/SerialBreakTable";
import SeasonalServiceKit from "@/components/SeasonalServiceKit";

export const dynamicParams = false;
export function generateStaticParams() { return carts.map((cart) => ({ slug: cart.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cart = getCartBySlug(slug);
  if (!cart) return { title: "Cart not found" };
  return { title: `${cart.brand} ${cart.model} Parts & Specs`, description: `${cart.brand} ${cart.model}: serial locations, documented powertrain details and golf-cart part fitment notes.` };
}
export default async function CartSpecPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cart = getCartBySlug(slug);
  if (!cart) notFound();
  const matches = getCompatibleParts(cart);
  const jsonLd = buildCartJsonLd(cart);
  const breadcrumb = buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Carts", path: "/carts" }, { name: `${cart.brand} ${cart.model}`, path: `/carts/${cart.slug}` }]);
  return <div className="page-shell"><div className="cart-hero"><div><div className="breadcrumbs"><Link href="/">Home</Link><span>›</span><Link href="/carts">Cart models</Link><span>›</span><strong>{cart.brand} {cart.model}</strong></div><div className="tag-row"><span className="badge badge-green">{cart.brand}</span>{cart.powertrain.map((item) => <span key={item} className="badge">{item}</span>)}</div><h1>{cart.brand} {cart.model} parts &amp; specs</h1><p>{cart.summary}</p></div><div className="action-row no-print"><CartPageActions cart={cart} /></div></div>
    <div className="stat-strip"><div className="stat-cell"><span className="stat-label">Model / year reference</span><strong className="stat-value">{cart.years}</strong></div><div className="stat-cell"><span className="stat-label">Powertrain</span><strong className="stat-value">{cart.powertrain.join(" / ")}</strong></div><div className="stat-cell"><span className="stat-label">Voltage / pack</span><strong className="stat-value">{cart.voltage}</strong></div><div className="stat-cell"><span className="stat-label">Serial plate</span><strong className="stat-value">Check label on cart</strong></div></div>
    <Notice tone="amber"><p><strong>Serial split matters:</strong> This model name covers multiple builds. Verify the whole serial / manufacturer number, voltage at the pack and the number on the old part before ordering.</p></Notice>
    <div className="section-title"><div><p className="eyebrow">IDENTIFICATION</p><h2>Cart details</h2></div><Link href="/serial-decoder">Use serial decoder →</Link></div><div className="detail-grid"><div className="panel"><h2>Powertrain &amp; tag location</h2><dl className="kv-list"><dt>Brand / model</dt><dd>{cart.brand} {cart.model}</dd><dt>Documented years</dt><dd>{cart.years}</dd><dt>Powertrain variants</dt><dd>{cart.powertrain.join(" · ")}</dd><dt>Voltage / battery</dt><dd>{cart.voltage}</dd><dt>Controller family</dt><dd>{cart.controllerFamily ?? "Verify on cart"}</dd><dt>Engine</dt><dd>{cart.engine ?? "Verify on cart"}</dd><dt>Serial plate location</dt><dd>{cart.serialLocation}</dd></dl><p className="small muted">{cart.serialNote ?? "Record the full code; a short prefix alone may not establish year or part fitment."}</p></div><div className="panel"><h2>Wheel &amp; belt reference</h2><dl className="kv-list"><dt>Bolt pattern</dt><dd>{cart.wheel?.boltPattern ?? "Measure actual hub; common pattern is 4×4 in"}</dd><dt>Hub bore / lug thread</dt><dd>{cart.wheel?.hubBore ?? "Verify on cart"} / {cart.wheel?.lugThread ?? "Verify on cart"}</dd><dt>Max stock tire</dt><dd>{cart.wheel?.factoryTire ?? "No verified limit for this exact build"}</dd><dt>Drive belt</dt><dd>{cart.belt?.driveBelt ?? "Check engine, serial and old belt"}</dd><dt>Starter / gen belt</dt><dd>{cart.belt?.starterGeneratorBelt ?? "Verify on cart"}</dd></dl><p className="small muted">{cart.knownPartsNote ?? "No universal fitment assumption is made from the model name alone."}</p></div></div>
    <div className="section-title"><div><p className="eyebrow">SERIAL / BUILD BREAKS</p><h2>Prefix references</h2></div></div><SerialBreakTable cart={cart} />
    <div className="section-title"><div><p className="eyebrow">CATALOG MATCHES</p><h2>Known part references</h2></div><Link href="/parts">Full parts index →</Link></div>{matches.length ? <div className="grid-3">{matches.map((part) => <Link className="index-card" href={`/parts/${part.slug}`} key={part.slug}><div className="tag-row"><span className="badge">{part.category.replaceAll("-", " ")}</span>{part.voltage && <span className="badge badge-amber">{part.voltage}</span>}</div><h3>{part.name}</h3><p className="part-number">OEM {part.oemPartNumber}</p><p>{part.fitmentNote}</p><span className="card-link">Open part sheet →</span></Link>)}</div> : <div className="notice"><p>No exact part records are mapped to this configuration yet. Use the complete code and compare against the old part.</p></div>}
    <div className="section-title"><div><p className="eyebrow">SERVICE COUNTER</p><h2>Seasonal check list</h2></div></div><SeasonalServiceKit cart={cart} />
    <div className="section-title"><div><p className="eyebrow">SHOP NOTES</p><h2>Fitment check</h2></div></div><div className="notice notice-green"><p>Check fitment on the cart: {cart.brand} {cart.model} · serial/build code · pack voltage · OEM part number · terminal orientation · engine / controller family. For a mismatch report, use the local copy form.</p><Link href={`/contact?cart=${encodeURIComponent(cart.slug)}`} className="source-link">Report a mismatch →</Link></div>
    <p className="small brand-source">Source references: {cart.sourceUrls.map((url, index) => <span key={url}>{index > 0 && " · "}<a href={url} target="_blank" rel="noreferrer">{new URL(url).hostname} ↗</a></span>)}</p>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} /><meta property="og:url" content={`${SITE_URL}/carts/${cart.slug}`} />
  </div>;
}
