"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { buildSearchIndex, searchCatalog, type SearchIndexEntry } from "@/lib/search";

const samples = ["Club Car Precedent", "EZGO TXT 48V", "Yamaha G29 Drive", "1016203", "48V Solenoid"];
const RECENT_KEY = "ecp_recent_v1";

export default function HomeSearchClient() {
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<SearchIndexEntry[]>([]);
  const [showResults, setShowResults] = useState(false);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as string[];
      const index = buildSearchIndex();
      const found = ids.map((id) => index.find((item) => item.id === id)).filter((item): item is SearchIndexEntry => Boolean(item));
      setRecent(found.slice(0, 4));
    } catch { setRecent([]); }
  }, []);
  const results = useMemo(() => searchCatalog(query, 7), [query]);
  function remember(result: SearchIndexEntry) {
    try {
      const current = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as string[];
      localStorage.setItem(RECENT_KEY, JSON.stringify([result.id, ...current.filter((id) => id !== result.id)].slice(0, 4)));
    } catch { /* storage may be disabled */ }
  }
  return <div className="search-wrap"><label className="search-label" htmlFor="catalog-search">OEM number, model, serial prefix or belt size</label><div className="search-input-row"><span className="search-icon">⌕</span><input id="catalog-search" value={query} onChange={(event) => { setQuery(event.target.value); setShowResults(true); }} onFocus={() => setShowResults(true)} onKeyDown={(event) => { if (event.key === "Escape") setShowResults(false); if (event.key === "Enter") window.location.assign(`/parts/?q=${encodeURIComponent(query)}`); }} placeholder="Try 1016203, Precedent, AG or 48V solenoid" autoComplete="off" /><Link href={`/parts?q=${encodeURIComponent(query)}`} className="search-submit">Search catalog <span>→</span></Link></div>{showResults && query.trim() && <div className="search-results" role="listbox">{results.length ? results.map((result) => <Link href={result.href} key={result.id} onClick={() => remember(result)} className="search-result"><span className="result-type">{result.type}</span><span className="result-main"><strong>{result.title}</strong><small>{result.subtitle}</small></span><span className="result-arrow">↗</span></Link>) : <div className="no-results">No exact match. Try the full number, model name or prefix.</div>}<button className="close-results" onClick={() => setShowResults(false)}>Close results</button></div>}{!query && <div className="sample-row"><span>QUICK LOOKUP</span>{samples.map((sample) => <button key={sample} onClick={() => { setQuery(sample); setShowResults(true); }}>{sample}</button>)}</div>}{recent.length > 0 && !query && <div className="recent-row"><span>RECENT</span>{recent.map((item) => <Link key={item.id} href={item.href}>{item.title}</Link>)}</div>}</div>;
}
