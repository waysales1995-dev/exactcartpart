"use client";

import { useEffect, useState } from "react";
import { AFFILIATE_TRACKING } from "@/lib/site";

export default function OutboundRedirect() {
  const [target, setTarget] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const merchant = params.get("merchant");
    const query = params.get("q")?.trim();
    if (!query || (merchant !== "amazon" && merchant !== "ebay")) {
      setError(true);
      return;
    }

    let url = "";
    if (merchant === "amazon") {
      const amz = new URL("https://www.amazon.com/s");
      amz.searchParams.set("k", query);
      if (AFFILIATE_TRACKING.active && AFFILIATE_TRACKING.amazonTag) {
        amz.searchParams.set("tag", AFFILIATE_TRACKING.amazonTag);
      }
      url = amz.toString();
    } else {
      const ebay = new URL("https://www.ebay.com/sch/i.html");
      ebay.searchParams.set("_nkw", query);
      if (AFFILIATE_TRACKING.active && AFFILIATE_TRACKING.ebayCampId) {
        ebay.searchParams.set("mkcid", "1");
        ebay.searchParams.set("mkrid", "711-53200-19255-0");
        ebay.searchParams.set("siteid", "0");
        ebay.searchParams.set("campid", AFFILIATE_TRACKING.ebayCampId);
        ebay.searchParams.set("customid", "exactcartpart");
        ebay.searchParams.set("toolid", "10001");
        ebay.searchParams.set("mkevt", "1");
      }
      url = ebay.toString();
    }

    setTarget(url);
    window.location.replace(url);
  }, []);

  return (
    <div className="page-shell">
      <div className="out-panel">
        <p className="eyebrow">RETAILER LINK</p>
        <h1>{error ? "No product query provided" : "Opening retailer search…"}</h1>
        {target && (
          <p>
            <a className="btn btn-primary" href={target} rel="nofollow sponsored noopener noreferrer">
              Continue to retailer ↗
            </a>
          </p>
        )}
        <p className="small muted">
          {error
            ? "Use a part page’s Find link to open a retailer search."
            : "Check the cart serial and exact number on the product page before purchasing."}
        </p>
      </div>
    </div>
  );
}
