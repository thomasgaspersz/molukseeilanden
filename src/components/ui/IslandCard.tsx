import Link from "next/link";
import type { Island } from "@/content/islands";
import { route } from "@/lib/site";
import { FavoriteButton } from "./FavoriteButton";
import { Picture } from "./Picture";

export function IslandCard({ island }: { island: Island }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)]">
        <Picture name={island.image} fill alt="" sizes="(min-width: 1024px) 42vw, 85vw" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <h3 className="mt-4 text-xl leading-tight sm:text-2xl font-extrabold tracking-[-0.04em]">
        <Link href={route(`/eilanden/${island.slug}`)} className="after:absolute after:inset-0">{island.name}</Link>
      </h3>
      <p className="mt-1 text-[0.95rem] leading-snug text-moss sm:text-base">{island.hook}</p>
      <FavoriteButton id={`eiland:${island.slug}`} name={island.name} />
    </article>
  );
}
