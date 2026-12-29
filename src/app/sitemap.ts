import type { MetadataRoute } from "next";
import { carts, parts } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";
import { comparisonSlug, slugify } from "@/lib/dimensions";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/carts",
    "/parts",
    "/guides",
    "/guides/repair-vs-replace-36v-vs-48v",
    "/guides/used-golf-cart-buyer-guide",
    "/guides/lithium-conversion-guide",
    "/serial-decoder",
    "/specs",
    "/contact",
    "/privacy",
    "/affiliate-disclosure",
  ];
  const cartPaths = carts.map((cart) => `/carts/${cart.slug}`);
  const partPaths = parts.map((part) => `/parts/${part.slug}`);
  const afterPaths = parts.flatMap((part) =>
    part.crossReferences.map((cross) => `/aftermarket/${slugify(`${cross.brand}-${cross.number}`)}`)
  );
  const comparePaths = parts.flatMap((part) =>
    part.crossReferences.map((cross) => `/cross/${comparisonSlug(part.oemPartNumber, cross.number)}`)
  );
  const paths = [...new Set([...staticPaths, ...cartPaths, ...partPaths, ...afterPaths, ...comparePaths])];

  return paths.map((path) => ({
    url: `${SITE_URL}${path}/`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority:
      path === ""
        ? 1
        : path.startsWith("/carts/") || path.startsWith("/parts/") || path.startsWith("/guides")
        ? 0.8
        : 0.6,
  }));
}
