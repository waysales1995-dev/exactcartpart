import Link from "next/link";
import { carts } from "@/lib/catalog";
import { PageHeading } from "@/components/SiteChrome";

const brands = ["Club Car", "EZGO", "Yamaha", "Star EV", "Cushman", "Tomberlin"];
export const metadata = { title: "Cart Model Index", description: "Browse Club Car, E-Z-GO and Yamaha model fitment hubs." };
export default function CartsPage() {
  return <div className="page-shell"><PageHeading eyebrow="CART MODEL DIRECTORY" title="Select the cart on the lift" description="Model-family reference hubs with powertrain, serial location and known part links. Use the full vehicle code to check the exact build." />{brands.map((brand) => { const items = carts.filter((cart) => cart.brand === brand); const id = brand.toLowerCase().replaceAll(" ", "-"); return <section id={id} key={brand}><div className="section-title"><div><h2>{brand}</h2><p>{items.length ? `${items.length} catalog configuration${items.length === 1 ? "" : "s"} in this seed` : "No verified model records seeded yet"}</p></div></div>{items.length ? <div className="grid-3">{items.map((cart) => <Link href={`/carts/${cart.slug}`} className="index-card" key={cart.slug}><div className="tag-row"><span className="badge">{cart.brand}</span><span className="badge">{cart.voltage}</span></div><h3>{cart.model}</h3><p>{cart.years}<br />{cart.powertrain.join(" · ")}</p><span className="card-link">Open spec hub →</span></Link>)}</div> : <div className="notice"><p>These makes are reserved in the directory; no model-specific parts are published here yet.</p></div>}</section>; })}<div className="rule" /><p className="small muted">Cart brands and names are used for identification only. ExactCartPart is an independent reference, not affiliated with the vehicle manufacturers.</p></div>;
}
