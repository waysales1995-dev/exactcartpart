import { Suspense } from "react";
import OutboundRedirect from "@/components/OutboundRedirect";

export const metadata = {
  title: "Opening Retailer Search",
  robots: { index: false, follow: false },
};

export default function OutPage() {
  return (
    <Suspense
      fallback={
        <div className="page-shell">
          <div className="out-panel">
            <p className="eyebrow">RETAILER LINK</p>
            <h1>Opening retailer search…</h1>
            <p className="small muted">Please wait while we redirect you.</p>
          </div>
        </div>
      }
    >
      <OutboundRedirect />
    </Suspense>
  );
}
