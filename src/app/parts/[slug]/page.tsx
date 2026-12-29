import Link from "next/link";
import { notFound } from "next/navigation";
import { getCartsForPart, getPartBySlug, parts } from "@/lib/catalog";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "@/lib/seo";
import { comparisonSlug, slugify } from "@/lib/dimensions";
import { AFFILIATE_TRACKING } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return parts.map((part) => ({ slug: part.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const part = getPartBySlug(slug);
  return part
    ? {
        title: `${part.oemPartNumber} ${part.name}`,
        description: part.fitmentNote ?? part.notes,
      }
    : { title: "Part not found" };
}

export default async function PartDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const part = getPartBySlug(slug);
  if (!part) notFound();

  const compatible = getCartsForPart(part);
  const productJson = buildProductJsonLd(part);
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Parts", path: "/parts" },
    { name: part.name, path: `/parts/${part.slug}` },
  ]);

  const query = part.affiliateQuery ?? `${part.brand} ${part.oemPartNumber}`;
  const hasDirectAmazon = Boolean(part.amazonDirectUrl);
  const amazonHref = part.amazonDirectUrl
    ? part.amazonDirectUrl
    : `/out?merchant=amazon&q=${encodeURIComponent(query)}`;
  const ebayHref = `/out?merchant=ebay&q=${encodeURIComponent(query)}`;

  return (
    <div className="page-shell">
      <div className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href="/parts">Parts index</Link>
        <span>›</span>
        <strong>{part.oemPartNumber}</strong>
      </div>

      <div className="part-detail-top">
        <div className="part-number-large">{part.oemPartNumber}</div>
        <div>
          <div className="tag-row">
            <span className="badge">{part.brand}</span>
            <span className="badge">{part.category.replaceAll("-", " ")}</span>
            {part.voltage && (
              <span className="badge badge-amber">{part.voltage}</span>
            )}
          </div>
          <h1>{part.name}</h1>
          <p>{part.notes}</p>
        </div>
      </div>

      <div className="part-action-row no-print">
        {hasDirectAmazon ? (
          <a
            className="btn btn-primary"
            href={amazonHref}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
          >
            View on Amazon ↗
          </a>
        ) : (
          <Link
            className="btn btn-primary"
            href={amazonHref}
            rel="nofollow sponsored"
          >
            Find on Amazon ↗
          </Link>
        )}
        <Link className="btn" href={ebayHref} rel="nofollow sponsored">
          Find on eBay ↗
        </Link>
        <Link className="btn" href="/serial-decoder">
          Check cart serial first
        </Link>
      </div>

      <div className="detail-grid part-grid">
        <div className="panel">
          <h2>Counter spec</h2>
          <table className="spec-table">
            <tbody>
              <tr>
                <th>OEM number</th>
                <td className="part-number">{part.oemPartNumber}</td>
              </tr>
              <tr>
                <th>Category</th>
                <td>{part.category.replaceAll("-", " ")}</td>
              </tr>
              <tr>
                <th>Brand</th>
                <td>{part.brand}</td>
              </tr>
              <tr>
                <th>Dimensions</th>
                <td>{part.dimensions ?? "Verify on cart"}</td>
              </tr>
              <tr>
                <th>Voltage</th>
                <td>{part.voltage ?? "Not applicable / verify on cart"}</td>
              </tr>
              <tr>
                <th>Terminals</th>
                <td>{part.terminals ?? "Verify on cart"}</td>
              </tr>
              <tr>
                <th>Current rating</th>
                <td>{part.currentRating ?? "Verify on cart"}</td>
              </tr>
            </tbody>
          </table>
          <div className="notice notice-amber fitment-notice">
            <p>
              <strong>Fitment:</strong>{" "}
              {part.fitmentNote ??
                "Verify the exact model/year and original part number before ordering."}
            </p>
          </div>
        </div>

        <div className="panel">
          <h2>Aftermarket / supplier crosses</h2>
          {part.crossReferences.length ? (
            <div className="cross-list">
              {part.crossReferences.map((cross) => {
                const compareSlug = comparisonSlug(
                  part.oemPartNumber,
                  cross.number
                );
                return (
                  <div
                    className="cross-row"
                    key={`${cross.brand}-${cross.number}`}
                  >
                    <div>
                      <strong>{cross.brand}</strong>
                      <span className="part-number">{cross.number}</span>
                      {cross.note && <small>{cross.note}</small>}
                    </div>
                    <div className="cross-actions">
                      <Link
                        className="btn"
                        href={`/aftermarket/${slugify(
                          `${cross.brand}-${cross.number}`
                        )}`}
                      >
                        Reverse lookup
                      </Link>
                      <Link className="btn" href={`/cross/${compareSlug}`}>
                        Compare ↗
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="muted small">
              No secondary manufacturer cross is published for this part.
            </p>
          )}
        </div>
      </div>

      <div className="section-title">
        <div>
          <p className="eyebrow">MODEL HUBS</p>
          <h2>Compatible cart families</h2>
        </div>
      </div>

      {compatible.length ? (
        <div className="grid-3">
          {compatible.map((cart) => (
            <Link
              href={`/carts/${cart.slug}`}
              className="index-card"
              key={cart.slug}
            >
              <span className="badge">
                {cart.brand} · {cart.powertrain.join(" / ")}
              </span>
              <h3>{cart.model}</h3>
              <p>{part.fitmentNote}</p>
              <span className="card-link">Open cart spec hub →</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="notice">
          <p>
            No cart model pages are mapped to this part yet. Confirm the cart’s
            full serial and use a parts manual.
          </p>
        </div>
      )}

      <div className="section-title">
        <div>
          <p className="eyebrow">SOURCE CHECK</p>
          <h2>Reference listing</h2>
        </div>
      </div>

      <div className="link-list">
        {part.sourceUrls.map((url) => (
          <a href={url} target="_blank" rel="noreferrer" key={url}>
            {new URL(url).hostname} — open listing / catalog ↗
          </a>
        ))}
      </div>

      <p className="small muted affiliate-note">
        {AFFILIATE_TRACKING.note} Retailer links do not confirm live stock,
        price, or final compatibility — always verify your serial and original
        part number before ordering.
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </div>
  );
}
