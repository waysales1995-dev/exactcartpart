import Link from "next/link";
import { PageHeading } from "@/components/SiteChrome";

export const metadata = {
  title: "Golf Cart Buyer Guides & Upgrade Math",
  description:
    "Shop-counter guides for buying used Club Car, E-Z-GO, and Yamaha carts, deciding when to repair vs. replace, and converting lead-acid packs to 48V lithium.",
};

const guides = [
  {
    href: "/guides/repair-vs-replace-36v-vs-48v",
    eyebrow: "COST & UPGRADE MATH",
    title: "Repair vs. Replace: When to Stop Putting Money Into a 36V Cart",
    summary:
      "Before you sink $1,400+ into new batteries, cables, and a solenoid on an aging resistor cart, run the numbers against a 48V AC or lithium upgrade.",
    cta: "Read cost breakdown →",
  },
  {
    href: "/guides/used-golf-cart-buyer-guide",
    eyebrow: "PRE-PURCHASE INSPECTION",
    title: "Used Golf Cart Buyer’s Guide: Club Car vs. E-Z-GO vs. Yamaha",
    summary:
      "The exact under-seat checks, frame red flags, and serial-plate traps to verify before handing over cash for a used Tempo, Precedent, RXV, TXT, or Drive2.",
    cta: "Open inspection checklist →",
  },
  {
    href: "/guides/lithium-conversion-guide",
    eyebrow: "48V CONVERSION",
    title: "48V LiFePO4 Lithium Conversion Guide: What Actually Fits",
    summary:
      "How to match battery dimensions, continuous amp draw, chargers, and voltage reducers so your cart gains range without tripping the controller.",
    cta: "Read conversion guide →",
  },
];

export default function GuidesPage() {
  return (
    <div className="page-shell">
      <PageHeading
        eyebrow="BUYER GUIDES"
        title="Shop-counter buyer guides"
        description="Honest numbers for deciding whether to fix the cart on the lift, convert it to lithium, or step up to a newer 48V AC platform."
      />
      <div className="grid-3">
        {guides.map((guide) => (
          <Link href={guide.href} className="index-card" key={guide.href}>
            <span className="badge">{guide.eyebrow}</span>
            <h3>{guide.title}</h3>
            <p>{guide.summary}</p>
            <span className="card-link">{guide.cta}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
