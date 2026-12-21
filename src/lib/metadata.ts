import type { Metadata } from "next";
import type { ImageName } from "@/content/images.generated";
import { getImage, ogImageSrc } from "@/content/images";
import { site } from "./site";

/** Consistente metadata per pagina: titel, beschrijving, canonical en Open Graph / Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  image = "hero",
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: ImageName;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const og = { url: ogImageSrc(image), width: 1200, height: 630, alt: getImage(image).alt };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: site.name,
      locale: site.locale,
      images: [og],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [og.url] },
  };
}
