"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { CartModelRecord } from "@/types/part";

const GARAGE_KEY = "ecp_garage_v1";
const label = (cart: CartModelRecord) => `${cart.brand} ${cart.model}`;

export function CartGarageManager({ currentCart }: { currentCart?: CartModelRecord }) {
  const [open, setOpen] = useState(false);
  const [garage, setGarage] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  useEffect(() => { try { setGarage(JSON.parse(localStorage.getItem(GARAGE_KEY) ?? "[]") as string[]); } catch { setGarage([]); } }, []);
  function save(slug: string) {
    const next = [slug, ...garage.filter((item) => item !== slug)].slice(0, 12);
    setGarage(next); localStorage.setItem(GARAGE_KEY, JSON.stringify(next)); setMessage("Saved to My Garage"); window.setTimeout(() => setMessage(""), 1800);
  }
  function remove(slug: string) {
    const next = garage.filter((item) => item !== slug); setGarage(next); localStorage.setItem(GARAGE_KEY, JSON.stringify(next));
  }
  async function copyCombined() {
    const text = garage.map((slug) => `• ${slug.replaceAll("-", " ")} — check model / serial before ordering`).join("\n");
    try { await navigator.clipboard.writeText(`EXACTCARTPART · MY GARAGE\n${text}`); setMessage("Garage list copied"); }
    catch { setMessage("Clipboard unavailable on this device"); }
    window.setTimeout(() => setMessage(""), 2200);
  }
  return <><div className="garage-actions"><button className="btn" onClick={() => currentCart && save(currentCart.slug)} disabled={!currentCart}>＋ Save to My Garage</button><button className="btn" onClick={() => setOpen(!open)}>My Garage <span className="mono">{garage.length}</span></button>{message && <span className="copy-state" role="status">{message}</span>}</div>{open && <aside className="garage-drawer" aria-label="My Garage"><div className="garage-head"><h2>My Garage</h2><button className="icon-button" onClick={() => setOpen(false)}>Close</button></div><p className="small muted">Saved on this device only.</p>{garage.length ? <>{garage.map((slug) => <div className="garage-item" key={slug}><Link href={`/carts/${slug}`}>{slug.replaceAll("-", " ")}</Link><button onClick={() => remove(slug)}>Remove</button></div>)}<button className="btn btn-primary" onClick={copyCombined}>Copy combined cart list</button></> : <p className="small muted">Open a cart spec page and save it here.</p>}</aside>}</>;
}

export function CartPageActions({ cart }: { cart: CartModelRecord }) {
  const [fit, setFit] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => { setFit(localStorage.getItem(`ecp_fit_v1_${cart.slug}`) === "1"); }, [cart.slug]);
  async function share() {
    const text = `${label(cart)}\nYear: ${cart.years}\nPowertrain: ${cart.powertrain.join(" / ")}\nVoltage: ${cart.voltage}\nSerial plate: ${cart.serialLocation}\nFitment note: Confirm model and serial before ordering.`;
    try {
      if (navigator.share) await navigator.share({ title: label(cart), text, url: window.location.href });
      else { await navigator.clipboard.writeText(`${text}\n${window.location.href}`); setStatus("Spec sheet copied"); }
    } catch { setStatus("Share cancelled"); }
    window.setTimeout(() => setStatus(""), 2000);
  }
  return <div className="action-tools"><CartGarageManager currentCart={cart} /><button className="btn" onClick={() => window.print()}>Print shop spec</button><button className="btn" onClick={share}>Share / copy spec</button><label className="fit-toggle"><input type="checkbox" checked={fit} onChange={(event) => { setFit(event.target.checked); localStorage.setItem(`ecp_fit_v1_${cart.slug}`, event.target.checked ? "1" : "0"); }} />Fitment checked</label><Link className="btn btn-quiet" href={`/contact?cart=${encodeURIComponent(cart.slug)}`}>Report mismatch</Link>{status && <span className="copy-state">{status}</span>}</div>;
}
