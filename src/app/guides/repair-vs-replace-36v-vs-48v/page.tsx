import Link from "next/link";
import { PageHeading } from "@/components/SiteChrome";
import { AFFILIATE_TRACKING } from "@/lib/site";

export const metadata = {
  title: "Repair vs. Replace: When to Stop Putting Money Into a 36V Golf Cart",
  description:
    "Compare the real cost of rebuilding a 36V lead-acid golf cart (batteries, cables, solenoid, controller) against stepping up to a 48V AC or lithium cart.",
};

export default function RepairVsReplaceGuidePage() {
  return (
    <div className="page-shell">
      <div className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>›</span>
        <Link href="/guides">Guides</Link>
        <span>›</span>
        <strong>Repair vs. Replace</strong>
      </div>

      <PageHeading
        eyebrow="COST & UPGRADE MATH"
        title="Repair vs. Replace: When to Stop Putting Money Into a 36V Cart"
        description="A dead pack and a clicked-out solenoid are easy to justify fixing individually. Stack them together and the math shifts fast."
      />

      <div className="panel">
        <p>
          Most owners don’t set out to sink two thousand dollars into a twenty-year-old 36-volt
          resistor cart. It happens one part at a time: a solenoid in the spring, a corroded cable
          set in July, and six 6-volt lead-acid batteries by autumn. When the dust settles, you
          still have drum brakes, slower hill climbing, and a charging routine that eats distilled
          water every month.
        </p>

        <h2>The Real Rebuild Bill on a 36V Cart</h2>
        <p>
          Before ordering another electrical part, add up what is actually worn out on the cart in
          your garage. On an older Club Car DS, E-Z-GO Marathon, or early TXT, these repairs tend to
          arrive as a cluster:
        </p>
        <table className="spec-table">
          <tbody>
            <tr>
              <th>Six 6V deep-cycle lead-acid batteries</th>
              <td>$850 – $1,250+</td>
            </tr>
            <tr>
              <th>4-gauge or 6-gauge battery cable set</th>
              <td>$60 – $130</td>
            </tr>
            <tr>
              <th>36V heavy-duty solenoid &amp; F/R switch</th>
              <td>$65 – $150</td>
            </tr>
            <tr>
              <th>Controller or charger failure</th>
              <td>$250 – $650</td>
            </tr>
            <tr>
              <th>Typical combined refresh total</th>
              <td><strong>$1,225 – $2,180+</strong></td>
            </tr>
          </tbody>
        </table>

        <h2>The Three-Part Rule We Use in the Shop</h2>
        <p>
          If the frame is solid, the brakes are fresh, and you only need one isolated part (like a
          belt or a single{" "}
          <Link href="/parts/club-car-1019759-01-solenoid-36v">36V solenoid</Link>), fix it and
          keep driving. Repairing beats replacing every time when the fault is isolated.
        </p>
        <p>
          The tipping point hits when you are facing <strong>two or more major items at once</strong>—especially
          a dead lead-acid pack paired with a tired charger, motor, or controller. At that point,
          you have two smarter paths: drop in a{" "}
          <Link href="/guides/lithium-conversion-guide">48V lithium conversion</Link> on a clean
          chassis, or sell the project cart as-is and step into a newer 48V AC platform like an
          E-Z-GO RXV, Club Car Tempo, or Yamaha Drive2.
        </p>

        <div className="part-action-row no-print">
          <Link
            className="btn btn-primary"
            href="/out?merchant=ebay&q=48V+lithium+golf+cart+Club+Car+EZGO+Yamaha"
            rel="nofollow sponsored"
          >
            Compare 48V &amp; lithium carts on eBay ↗
          </Link>
          <Link
            className="btn"
            href="/out?merchant=amazon&q=48V+LiFePO4+golf+cart+battery+conversion+kit+charger"
            rel="nofollow sponsored"
          >
            Browse 48V lithium conversion kits ↗
          </Link>
          <Link className="btn" href="/serial-decoder">
            Check your cart serial first
          </Link>
        </div>

        <h2>When a Used 36V Cart Still Makes Sense</h2>
        <p>
          If you have flat ground, a short neighborhood loop, and a dry aluminum-frame Club Car DS,
          an older 36V cart is simple to wire and cheap to keep alive with basic hand tools. Just
          price out the whole year’s worth of wear items before you open your wallet for the first
          one.
        </p>

        <p className="small muted affiliate-note">{AFFILIATE_TRACKING.note}</p>
      </div>
    </div>
  );
}
