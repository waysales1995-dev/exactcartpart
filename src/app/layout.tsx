import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ExactCartPart — Golf Cart Parts Fitment Lookup",
    template: "%s | ExactCartPart",
  },
  description:
    "Identify golf-cart parts by model, serial prefix and OEM number. Fitment notes for Club Car, E-Z-GO and Yamaha.",
  applicationName: SITE_NAME,
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "ExactCartPart — Shop counter fitment lookup",
    description: "Find the right golf cart part on the first order.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
