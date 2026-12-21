import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { absoluteUrl, site } from "@/lib/site";

const HOST = new URL(site.url).host;

/** Alleen het productiedomein mag geïndexeerd worden; previews en localhost krijgen Disallow. */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host")?.split(":")[0] ?? "";
  if (host !== HOST && host !== `www.${HOST}`) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl("/sitemap.xml") };
}
