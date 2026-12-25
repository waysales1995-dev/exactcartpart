"use client";

import { useEffect, useState } from "react";
import ReportMismatch from "@/components/ReportMismatch";
import { PageHeading } from "@/components/SiteChrome";
import { carts } from "@/lib/catalog";

export default function ContactPageClient() {
  const [cartLabel, setCartLabel] = useState<string>();
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("cart");
    const cart = carts.find((item) => item.slug === slug);
    if (cart) setCartLabel(`${cart.brand} ${cart.model}`);
  }, []);
  return <div className="page-shell"><PageHeading eyebrow="FITMENT CORRECTION" title="Report a mismatch" description="Share enough detail to check a catalog entry: cart model, full serial/build code, part number and what did not match." /><ReportMismatch cartLabel={cartLabel} /></div>;
}
