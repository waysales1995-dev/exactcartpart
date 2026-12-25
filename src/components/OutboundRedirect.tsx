"use client";

import { useEffect, useState } from "react";

export default function OutboundRedirect() {
  const [target, setTarget] = useState("");
  const [error, setError] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const merchant = params.get("merchant");
    const query = params.get("q")?.trim();
    if (!query || (merchant !== "amazon" && merchant !== "ebay")) { setError(true); return; }
    const url = merchant === "amazon"
      ? `https://www.amazon.com/s?k=${encodeURIComponent(query)}`
      : `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(query)}`;
    setTarget(url);
    window.location.replace(url);
  }, []);
  return <div className="page-shell"><div className="out-panel"><p className="eyebrow">RETAILER LINK</p><h1>{error ? "No product query provided" : "Opening retailer search…"}</h1>{target && <p><a className="btn btn-primary" href={target}>Continue to retailer ↗</a></p>}<p className="small muted">{error ? "Use a part page’s Find link to open a retailer search." : "Check the cart serial and exact number on the product page before purchasing."}</p></div></div>;
}
