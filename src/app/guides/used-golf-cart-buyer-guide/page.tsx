import Link from "next/link";
import { PageHeading } from "@/components/SiteChrome";
import { AFFILIATE_TRACKING } from "@/lib/site";

export const metadata = {
  title: "Used Golf Cart Buyer’s Guide: Club Car vs. E-Z-GO vs. Yamaha",
  description:
    "What to inspect before buying a used Club Car Precedent/Tempo, E-Z-GO RXV/TXT, or Yamaha G29/Drive2. Frame rust, battery date codes, and serial checks.",
};

export default function UsedCartBuyerGuidePage() {
  return (
    <div className="page-shell">
      <div className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href="/guides">Guides</Link>
        <span>›</span>
        <strong>Used Cart Buyer’s Guide</strong>
      </div>

      <PageHeading
        eyebrow="PRE-PURCHASE INSPECTION"
        title="Used Golf Cart Buyer’s Guide: Club Car vs. E-Z-GO vs. Yamaha"
        description="Fresh paint and new seat covers hide expensive mistakes. Check the frame, date codes, and serial plate before you make an offer."
      />

      <div className="panel">
        <p>
          Buying a used golf cart is almost identical to buying a used compact tractor: the body
          plastics are cheap to swap, while the frame, battery pack, and drive controller decide
          whether you just got a bargain or a $2,000 weekend project.
        </p>

        <h2>1. Pick the Right Platform for Where You Live</h2>
        <ul>
          <li>
            <strong>Club Car (DS, Precedent, Tempo / Onward):</strong> All-aluminum frame that
            cannot rust through in coastal air or winter road salt. The easiest long-term platform
            to own if the cart will ever live outside.
          </li>
          <li>
            <strong>E-Z-GO (TXT &amp; RXV):</strong> Huge aftermarket parts support. The{" "}
            <Link href="/carts/ezgo-rxv-electric">RXV Electric</Link> brings a smooth AC drive
            and automatic parking brake, while the TXT stays simpler and easier to modify on a
            budget.
          </li>
          <li>
            <strong>Yamaha (G29 / Drive &amp; Drive2):</strong> Known for independent rear
            suspension on many Drive2 trims and durable gas engines. Always match the full Yamaha
            model code before assuming parts cross over between years.
          </li>
        </ul>

        <h2>2. Five Things to Check Under the Seat</h2>
        <ol>
          <li>
            <strong>Battery date codes (not the seller’s memory):</strong> Stamp codes on the
            battery posts tell you the true age. A lead-acid pack past 4–5 years is a budgeted
            replacement—factor that straight into your offer price.
          </li>
          <li>
            <strong>Frame &amp; battery tray rust:</strong> On steel-frame carts, look directly
            under the battery tray where spilled acid collects. Soft or flaking metal is a walk-away
            sign unless you weld.
          </li>
          <li>
            <strong>Full serial / manufacturer plate:</strong> Run the prefix through our{" "}
            <Link href="/serial-decoder">Serial Decoder</Link> on the spot so you know the seller
            didn’t misstate the model year by three years.
          </li>
          <li>
            <strong>Load test on a real hill:</strong> A tired pack can show full resting voltage
            in the driveway and still sag badly after two blocks under throttle.
          </li>
          <li>
            <strong>Charger compatibility:</strong> Make sure the included charger matches the pack
            voltage and plug style. Missing or failed chargers add $150–$400 immediately.
          </li>
        </ol>

        <div className="part-action-row no-print">
          <Link
            className="btn btn-primary"
            href="/out?merchant=ebay&q=used+golf+cart+Club+Car+EZGO+Yamaha+48V"
            rel="nofollow sponsored"
          >
            Check current used cart listings on eBay ↗
          </Link>
          <Link
            className="btn"
            href="/out?merchant=amazon&q=golf+cart+rear+flip+seat+kit+48V"
            rel="nofollow sponsored"
          >
            Browse rear seat &amp; upgrade kits ↗
          </Link>
        </div>

        <h2>Compare Specs Before You Drive Out to Look</h2>
        <p>
          Pull up the exact model hub before you inspect the cart—{" "}
          <Link href="/carts/club-car-precedent-electric">Club Car Precedent</Link>,{" "}
          <Link href="/carts/ezgo-txt-electric-48v">E-Z-GO TXT 48V</Link>, or{" "}
          <Link href="/carts/yamaha-g29-drive">Yamaha G29 / Drive</Link>—so you already know the
          factory lug pattern, voltage, and common wear parts before the seller pops the seat.
        </p>

        <p className="small muted affiliate-note">{AFFILIATE_TRACKING.note}</p>
      </div>
    </div>
  );
}
