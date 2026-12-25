"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { searchCatalog } from "@/lib/search";

export default function CatalogSearchResults() {
  const [query, setQuery] = useState("");
  useEffect(() => { setQuery(new URLSearchParams(window.location.search).get("q")?.trim() ?? ""); }, []);
  if (!query) return null;
  const results = searchCatalog(query, 30);
  return <section aria-live="polite"><div className="section-title"><div><p className="eyebrow">CATALOG SEARCH</p><h2>Results for “{query}”</h2><p>{results.length} matching catalog reference{results.length === 1 ? "" : "s"}</p></div></div>{results.length ? <div className="grid-3">{results.map((item) => <Link className="index-card" key={item.id} href={item.href}><span className="badge">{item.type}</span><h3>{item.title}</h3><p className="part-number">{item.subtitle}</p><p>{item.detail}</p><span className="card-link">Open reference →</span></Link>)}</div> : <div className="notice"><p>No match found. Try an OEM number, cart model, serial prefix, or part category.</p></div>}</section>;
}
