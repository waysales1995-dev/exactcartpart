import Link from "next/link";
import HomeSearchClient from "@/components/HomeSearchClient";
import { BatteryBankDiagram, BeltProfileDiagram, SerialPlateLocationsSvg, SolenoidWiringSvg, WheelPatternDiagram } from "@/components/CartDiagrams";
import { carts } from "@/lib/catalog";
import { buildWebsiteSearchJsonLd } from "@/lib/seo";

const brands = ["Club Car", "EZGO", "Yamaha", "Star EV", "Cushman", "Tomberlin"];
const lanes = [
  { number: "01", icon: "▤", title: "Lookup by cart model", text: "Powertrain, serial location, documented part links and fitment notes.", href: "/carts", action: "Browse carts" },
  { number: "02", icon: "⌕", title: "Lookup by OEM / cross #", text: "Search OEM numbers, known aftermarket references and dimensions.", href: "/parts", action: "Open parts index" },
  { number: "03", icon: "#", title: "Year & serial decoder", text: "Start with the prefix; confirm year and configuration from the full tag.", href: "/serial-decoder", action: "Decode a serial" },
  { number: "04", icon: "◉", title: "Wheels, brakes & batteries", text: "Common pack layouts, brake notes and wheel measuring guide.", href: "/specs", action: "View shop specs" },
];

export default function HomePage() {
  const websiteJsonLd = buildWebsiteSearchJsonLd();
  return <>
    <section className="hero"><div className="hero-inner"><div><p className="eyebrow">PARTS COUNTER · FITMENT FIRST</p><h1>Find the right golf cart part on the first order.</h1><p className="hero-copy">Match the OEM number, model and serial before you order. Straight fitment notes for Club Car, E-Z-GO and Yamaha—without guessing from a product photo.</p><HomeSearchClient /><div className="hero-meta"><span>OEM + cross numbers</span><span>serial clues</span><span>shop-floor references</span></div><details className="serial-guide"><summary className="guide-toggle">Don’t know the year or voltage? Find the serial plate</summary><div className="guide-panel"><p><strong>Club Car:</strong> Passenger-side dash / glove-box area on many models; DS tag location differs. Check the exact model guide.</p><p><strong>E-Z-GO:</strong> Passenger glove box, under-seat frame rail or rear frame, depending on model/year.</p><p><strong>Yamaha:</strong> Check the model plate around the seat/frame area; location varies by generation.</p><p className="small">Read the full label. E-Z-GO serial digits alone do not establish model year.</p></div></details></div><div className="hero-photo"><img src="/images/cart-reference-1.jpg" alt="Golf cart gas engine compartment during belt replacement" /><span className="photo-caption">BELT SERVICE · REFERENCE PHOTO · DIYGolfCart.com image</span></div></div></section>
    <section className="page-shell"><div className="section-title"><div><p className="eyebrow">START HERE</p><h2>Choose a lookup lane</h2><p>Take the shortest path to the number or cart information you have.</p></div></div><div className="grid-4 lane-grid">{lanes.map((lane) => <Link href={lane.href} key={lane.number} className="index-card"><div className="lane-top"><span className="lane-index">{lane.number} / COUNTER</span><span className="lane-icon">{lane.icon}</span></div><h3>{lane.title}</h3><p>{lane.text}</p><span className="card-link">{lane.action} →</span></Link>)}</div>
      <div className="section-title"><div><p className="eyebrow">SHOP DIAGRAMS</p><h2>Quick visual checks</h2><p>These are orientation references, not a substitute for a model-specific service manual.</p></div><Link href="/specs">All shop specs →</Link></div><div className="diagram-grid"><BatteryBankDiagram /><SolenoidWiringSvg /><BeltProfileDiagram /><SerialPlateLocationsSvg /><WheelPatternDiagram /></div>
      <div className="section-title"><div><p className="eyebrow">BRAND INDEX</p><h2>Parts reference coverage</h2><p>Counts reflect seeded model configurations in this catalog, not the full product lineup.</p></div><Link href="/carts">All indexed carts →</Link></div><div className="brand-grid">{brands.map((brand) => { const count = carts.filter((cart) => cart.brand === brand).length; const slug = brand.toLowerCase().replaceAll(" ", "-"); return <Link href={`/carts#${slug}`} className="brand-tile" key={brand}><strong>{brand}</strong><small>{count} indexed configuration{count === 1 ? "" : "s"}</small></Link>; })}</div>
      <div className="home-safety"><span className="safety-icon">!</span><p><strong>Before ordering:</strong> Check the full serial / manufacturer code, voltage at the battery pack, old part number and connector layout. Model names alone do not prove fitment.</p><Link href="/serial-decoder">Decode the tag →</Link></div>
    </section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
  </>;
}
