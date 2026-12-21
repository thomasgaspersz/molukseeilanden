import type { Route } from "next";
import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import type { ImageName } from "@/content/images.generated";

type Crumb = { label: string; href?: Route };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const link = "inline-flex min-h-8 items-center underline-offset-4 hover:underline";
  return (
    <nav aria-label="Kruimelpad" className="text-sm font-semibold">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li><Link href="/" className={link}>Home</Link></li>
        {items.map((i) => (
          <li key={i.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {i.href ? <Link href={i.href} className={link}>{i.label}</Link> : <span aria-current="page">{i.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type Props = { crumbs: Crumb[]; title: string; accent?: string; lead: string; image?: ImageName };

export function PageHero({ crumbs, title, accent, lead, image }: Props) {
  return (
    <div className={`wrap grid items-end gap-8 pt-6 lg:gap-14 lg:pt-8 ${image ? "lg:grid-cols-[5fr_7fr]" : ""}`}>
      <div className="lg:pb-6">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-6 text-[clamp(3rem,5.4vw,6rem)] leading-[0.94] lg:mt-10">
          <span className="display">{title}</span> {accent && <span className="serif block pt-[0.08em]">{accent}</span>}
        </h1>
        <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-moss">{lead}</p>
      </div>
      {image && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:aspect-[16/10]">
          <Picture name={image} fill priority sizes="(min-width: 1024px) 80vw, 180vw" />
        </div>
      )}
    </div>
  );
}
