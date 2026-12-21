import type { ImageName } from "@/content/images.generated";
import { getImage, imageSrc } from "@/content/images";

type Props = {
  name: ImageName;
  /** `sizes`-attribuut: hoe breed het beeld op elk breekpunt wordt getoond. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Vul de ouder (absolute positionering, object-cover). */
  fill?: boolean;
  /** Overschrijft de standaard alt-tekst; geef "" voor puur decoratieve beelden. */
  alt?: string;
};

/**
 * Responsief beeld met AVIF + WebP uit de vooraf geoptimaliseerde set (scripts/optimize-images.mjs).
 * Werkt zonder runtime-beeldoptimalisatie: alle varianten zijn statische assets op de Cloudflare-edge.
 */
export function Picture({ name, sizes, className = "", imgClassName = "", priority = false, fill = false, alt }: Props) {
  const img = getImage(name);
  const srcset = (fmt: "avif" | "webp") => img.widths.map((w) => `${imageSrc(name, w, fmt)} ${w}w`).join(", ");
  const fallback = img.widths.find((w) => w >= 1200) ?? img.widths[img.widths.length - 1]!;
  return (
    <picture className={fill ? `absolute inset-0 block ${className}` : `block ${className}`}>
      <source type="image/avif" srcSet={srcset("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset("webp")} sizes={sizes} />
      <img
        src={imageSrc(name, fallback)}
        alt={alt ?? img.alt}
        width={img.width}
        height={img.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        style={{
          objectPosition: img.focus,
          backgroundImage: `url(${img.blur})`,
          backgroundSize: "cover",
          backgroundPosition: img.focus ?? "center",
        }}
        className={fill ? `h-full w-full object-cover ${imgClassName}` : `h-auto w-full ${imgClassName}`}
      />
    </picture>
  );
}
