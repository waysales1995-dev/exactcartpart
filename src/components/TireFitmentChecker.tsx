"use client";

import { useMemo, useState } from "react";
import { carts } from "@/lib/catalog";

export default function TireFitmentChecker() {
  const [cartSlug, setCartSlug] = useState(carts[0]?.slug ?? "");
  const [lift, setLift] = useState("Stock");
  const [current, setCurrent] = useState("18");
  const [clearance, setClearance] = useState("");
  const result = useMemo(() => {
    const currentDiameter = Number(current);
    const measuredGap = Number(clearance);
    if (!Number.isFinite(currentDiameter) || currentDiameter <= 0 || !Number.isFinite(measuredGap) || measuredGap < 0) return null;
    return Math.max(0, currentDiameter + 2 * (measuredGap - 1));
  }, [current, clearance]);
  const cart = carts.find((item) => item.slug === cartSlug);
  return <div className="panel tire-checker"><h2>Tire clearance check</h2><p>Use your actual tire and closest body/suspension gap. The lift selector is context; lift height alone does not set tire size or wheel offset.</p><div className="form-grid"><div className="field"><label htmlFor="tire-cart">Cart family</label><select id="tire-cart" value={cartSlug} onChange={(event) => setCartSlug(event.target.value)}>{carts.map((item) => <option key={item.slug} value={item.slug}>{item.brand} {item.model}</option>)}</select></div><div className="field"><label htmlFor="tire-lift">Lift height</label><select id="tire-lift" value={lift} onChange={(event) => setLift(event.target.value)}>{["Stock", "3-inch lift", "6-inch lift"].map((item) => <option key={item}>{item}</option>)}</select></div><div className="field"><label htmlFor="current-diameter">Current tire diameter (in)</label><input id="current-diameter" type="number" min="1" step="0.1" value={current} onChange={(event) => setCurrent(event.target.value)} /></div><div className="field"><label htmlFor="gap">Smallest measured clearance (in)</label><input id="gap" type="number" min="0" step="0.1" value={clearance} onChange={(event) => setClearance(event.target.value)} placeholder="Measure at full steering lock" /></div></div>{result !== null ? <div className="result-bar"><strong>Approx. ceiling from your measurement: {result.toFixed(1)} in</strong><p>Uses a 1 in static clearance reserve: current tire OD + 2 × (measured gap − 1 in). This does not test compression, steering sweep, tire growth, wheel width or offset. Fitment value shown for {cart ? `${cart.brand} ${cart.model}` : "selected cart"} · {lift}.</p></div> : <div className="notice notice-amber tire-notice"><p>Measure the closest tire-to-body and tire-to-suspension gaps first. The cart catalog has no verified universal max tire OD or wheel offset for this exact model/build.</p></div>}<div className="notice notice-plain tire-notice"><p><strong>Offset:</strong> Not inferred from lift height. Measure the old wheel’s width/offset and check clearance through full steering lock and suspension travel. Confirm bolt pattern and hub bore on the cart.</p></div></div>;
}
