import Link from "next/link";
import type { Article } from "@/content/journal";
import { route } from "@/lib/site";
import { Picture } from "./Picture";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
        <Picture name={article.image} fill alt="" sizes="(min-width: 1024px) 45vw, 170vw" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
      <p className="eyebrow mt-5 text-clay">{article.category}</p>
      <h3 className="serif mt-2 text-3xl leading-[1.05]">
        <Link href={route(`/journal/${article.slug}`)} className="after:absolute after:inset-0">{article.title}</Link>
      </h3>
      <p className="mt-2 text-lg text-moss">{article.intro}</p>
    </article>
  );
}
