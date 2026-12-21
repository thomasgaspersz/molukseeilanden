import type { Route } from "next";
import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import type { ImageName } from "@/content/images.generated";

type Props = { href: Route; image: ImageName; label: string; title: string; serif?: boolean; large?: boolean };

export function Tile({ href, image, label, title, serif, large }: Props) {
  return (
    <Link href={href} className={`tile ${large ? "tile-lg" : ""}`}>
      <Picture name={image} fill alt="" sizes={large ? "(min-width: 1024px) 34vw, 140vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 130vw"} />
      <span className="tile-label">{label}</span> <span className={`tile-title ${serif ? "serif" : ""}`}>{title}</span>
    </Link>
  );
}
