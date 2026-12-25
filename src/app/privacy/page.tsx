import { PageHeading } from "@/components/SiteChrome";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy practices for ExactCartPart.",
};

export default function PrivacyPage() {
  return (
    <div className="page-shell">
      <PageHeading
        eyebrow="LEGAL"
        title="Privacy Policy"
        description="ExactCartPart is a static reference site built to work without user accounts or tracking databases."
      />
      <div className="panel">
        <h2>Local browser storage</h2>
        <p>
          Features like &ldquo;My Garage,&rdquo; recent searches, and the fitment checklist use your
          browser&rsquo;s <code>localStorage</code>. That data stays strictly on your device and is
          never transmitted to our servers.
        </p>
        <h2>Third-party retailer links</h2>
        <p>
          When you follow a link to Amazon, eBay, or a manufacturer/supplier reference page, that
          external site&rsquo;s own privacy policy and cookie practices apply.
        </p>
        <h2>Mismatch reports</h2>
        <p>
          The mismatch report form generates text locally for you to copy. It does not transmit or
          store personal information on our site.
        </p>
      </div>
    </div>
  );
}
