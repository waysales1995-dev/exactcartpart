import { PageHeading } from "@/components/SiteChrome";

export const metadata = {
  title: "Affiliate Disclosure",
  description: "How ExactCartPart uses affiliate links to support free golf cart fitment data.",
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="page-shell">
      <PageHeading
        eyebrow="TRANSPARENCY"
        title="Affiliate Disclosure"
        description="ExactCartPart is an independent, reader-supported parts fitment reference."
      />
      <div className="panel">
        <p>
          Some outbound retailer links on ExactCartPart (such as &ldquo;Find on Amazon&rdquo; and
          &ldquo;Find on eBay&rdquo;) are affiliate links. If you click one of these links and make a
          qualifying purchase, we may earn a small commission at no extra cost to you.
        </p>
        <p>
          <strong>Amazon Associates:</strong> As an Amazon Associate, ExactCartPart earns from
          qualifying purchases.
        </p>
        <p>
          <strong>eBay Partner Network:</strong> ExactCartPart may receive compensation from eBay
          Partner Network for qualifying transactions originating from our links.
        </p>
        <p>
          Affiliate relationships do not influence OEM part numbers, cross-references, or fitment
          notes. Always verify your cart&rsquo;s full serial/manufacturer code, voltage, and
          existing part number before ordering.
        </p>
      </div>
    </div>
  );
}
