import Link from "next/link";
import type { CartModelRecord } from "@/types/part";
import { serialPrefixes } from "@/lib/catalog";

export default function SerialBreakTable({ cart }: { cart: CartModelRecord }) {
  const matches = serialPrefixes.filter((item) => item.cartSlug === cart.slug).slice(0, 8);
  return <div className="panel"><div className="panel-title-row"><div><p className="eyebrow">SERIAL / BUILD-CODE CHECK</p><h2>Known prefixes for this family</h2></div><Link className="small-green" href="/serial-decoder">Open decoder →</Link></div>{matches.length ? <div className="table-scroll"><table className="serial-table"><thead><tr><th>Prefix / code</th><th>Listed model</th><th>Powertrain</th><th>Year / split</th></tr></thead><tbody>{matches.map((item) => <tr key={item.prefix}><td><span className="mono-chip">{item.prefix}</span></td><td>{item.model}</td><td>{item.powertrain}</td><td>Year and part break: verify full serial</td></tr>)}</tbody></table></div> : <div className="notice notice-amber"><p>No model-specific serial transition ranges are published here yet. Use the manufacturer’s lookup or service parts list with the complete serial/build code.</p></div>}<p className="small muted table-note">These rows identify a prefix family only. They are not a part-number interchange table.</p></div>;
}
