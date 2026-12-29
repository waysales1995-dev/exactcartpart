import Link from "next/link";
import { PageHeading } from "@/components/SiteChrome";
import { AFFILIATE_TRACKING } from "@/lib/site";

export const metadata = {
  title: "48V LiFePO4 Lithium Golf Cart Conversion Guide: What Actually Fits",
  description:
    "How to choose the right 48V LiFePO4 golf cart battery kit, smart charger, and BMS amp rating without tripping your controller or cutting the frame.",
};

export default function LithiumConversionGuidePage() {
  return (
    <div className="page-shell">
      <div className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href="/guides">Guides</Link>
        <span>›</span>
        <strong>Lithium Conversion Guide</strong>
      </div>

      <PageHeading
        eyebrow="48V CONVERSION"
        title="48V LiFePO4 Lithium Conversion Guide: What Actually Fits"
        description="Dropping 250 pounds of lead-acid batteries is the single biggest upgrade most electric carts will ever feel—if you match the BMS and charger properly."
      />

      <div className="panel">
        <p>
          Switching a 48-volt lead-acid cart to a single LiFePO4 pack cuts dead weight, removes
          monthly battery watering, and keeps top speed flat all the way down the charge curve.
          Most conversion headaches come down to buying a pack with the wrong tray footprint or an
          undersized BMS that trips out the first time you climb a steep hill.
        </p>

        <h2>1. Match BMS Continuous Current to Your Controller</h2>
        <p>
          A stock neighborhood cart pulls far less current than a lifted 4-passenger cart with
          oversized tires. Make sure the battery’s continuous discharge rating comfortably clears
          your controller’s amperage—and check peak surge headroom for hill starts and heavy loads.
        </p>

        <h2>2. Don’t Reuse an Old Lead-Acid Charger</h2>
        <p>
          Lead-acid chargers run desulfation and equalization profiles designed for flooded cells.
          Always pair a lithium pack with a dedicated <strong>LiFePO4 charger</strong> matched to
          your exact pack voltage (51.2V nominal / 58.4V charge cutoff for most 16-cell 48V packs).
        </p>

        <h2>3. Measure Your Battery Tray Twice</h2>
        <p>
          Club Car Precedent/Tempo bays, E-Z-GO TXT/RXV trays, and Yamaha G19/G22/Drive compartments
          do not share one universal box shape. Measure length, width, and seat-clearance height
          before ordering—especially if you have a solenoid or controller mounted close to the tray
          edge.
        </p>

        <div className="part-action-row no-print">
          <Link
            className="btn btn-primary"
            href="/out?merchant=amazon&q=48V+100Ah+LiFePO4+golf+cart+battery+kit+charger"
            rel="nofollow sponsored"
          >
            Browse top-rated 48V LiFePO4 kits ↗
          </Link>
          <Link
            className="btn"
            href="/out?merchant=amazon&q=48V+LiFePO4+golf+cart+battery+charger+waterproof"
            rel="nofollow sponsored"
          >
            Compare dedicated lithium chargers ↗
          </Link>
          <Link
            className="btn"
            href="/out?merchant=ebay&q=48V+lithium+golf+cart+conversion+kit"
            rel="nofollow sponsored"
          >
            Check conversion kits on eBay ↗
          </Link>
        </div>

        <h2>Quick Pre-Install Checklist</h2>
        <ul>
          <li>Inspect your main solenoid and battery cables for heat discoloration before connecting a new pack.</li>
          <li>Add a DC-to-DC voltage reducer if you run 12V lights, turn signals, or a stereo.</li>
          <li>Torque every terminal lug to the battery manufacturer’s spec—loose lugs melt posts under load.</li>
        </ul>

        <p className="small muted affiliate-note">{AFFILIATE_TRACKING.note}</p>
      </div>
    </div>
  );
}
