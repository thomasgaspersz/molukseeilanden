"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { Picture } from "@/components/ui/Picture";
import type { Idea } from "@/content/ideas";
import { getIsland, islands } from "@/content/islands";
import { formatDate, route } from "@/lib/site";

const isDate = (s: string | null): s is string => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

export function IdeaCard({ idea, favoriteId }: { idea: Idea; favoriteId: string }) {
  return (
    <article className="relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
        <Picture name={idea.image} fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 130vw" />
      </div>
      <FavoriteButton id={favoriteId} name={idea.title} />
      <p className="eyebrow mt-5 text-clay">{idea.label}</p>
      <h3 className="mt-1 text-3xl font-extrabold tracking-[-0.04em]">{idea.title}</h3>
      <p className="mt-2 max-w-[46ch] text-lg text-moss">{idea.text}</p>
      <ul className="mt-3 flex flex-wrap gap-x-4" aria-label="Eilanden">
        {idea.islands.map((s) => (
          <li key={s}>
            <Link href={route(`/eilanden/${s}`)} className="inline-flex min-h-8 items-center font-semibold underline decoration-coral decoration-2 underline-offset-4 hover:decoration-ink">
              {getIsland(s)!.name}
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

type Props = { ideas: Idea[]; prefix: string };

function List({ ideas, prefix, params }: Props & { params?: URLSearchParams }) {
  const pathname = usePathname();
  const island = getIsland(params?.get("eiland") ?? "");
  const type = params?.get("type");
  const van = params?.get("van") ?? null;
  const tot = params?.get("tot") ?? null;
  const count = Number(params?.get("reizigers"));
  const byType = ideas.filter((i) => (type === "villa" ? i.kind === "villa" : type === "scooter" ? i.id === "scooter" : true));
  const shown = byType.filter((i) => !island || i.islands.includes(island.slug));

  const href = (slug?: string) => {
    const q = new URLSearchParams(params?.toString());
    if (slug) q.set("eiland", slug);
    else {
      q.delete("eiland");
      q.delete("type");
    }
    return `${pathname}${q.size ? `?${q}` : ""}` as Route;
  };
  const trip = [
    island?.name,
    isDate(van) && `${formatDate(van)}${isDate(tot) ? ` – ${formatDate(tot)}` : ""}`,
    count >= 1 && count <= 8 && (count === 1 ? "1 reiziger" : `${count} reizigers`),
  ].filter(Boolean);
  const chip =
    "inline-flex min-h-11 items-center rounded-full border border-moss/40 px-5 font-semibold whitespace-nowrap hover:bg-shell aria-[current=true]:border-sun aria-[current=true]:bg-sun";

  return (
    <>
      <nav aria-label="Filter op eiland" className="-mx-5 overflow-x-auto px-5 py-1 lg:mx-0 lg:px-0">
        <ul className="flex gap-2 lg:flex-wrap">
          <li>
            <Link scroll={false} href={href()} aria-current={!island && !type ? "true" : undefined} className={chip}>Alles</Link>
          </li>
          {islands.map((i) => (
            <li key={i.slug}>
              <Link scroll={false} href={href(i.slug)} aria-current={island?.slug === i.slug ? "true" : undefined} className={chip}>{i.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div role="status">
        {trip.length > 0 && (
          <p className="mt-8 rounded-2xl bg-shell px-6 py-5 text-lg">
            <strong>Jouw reis:</strong> {trip.join(" · ")}. Online boeken kan hier nog niet; dit zijn ideeën om je reis mee te plannen.{" "}
            <Link href="/contact" className="font-bold underline underline-offset-4">Stel je reisvraag</Link>
          </p>
        )}
        {shown.length === 0 && (
          <p className="mt-8 text-xl">
            Hiervoor hebben we nog geen idee op {island?.name}.{" "}
            <Link href={href()} className="font-bold underline underline-offset-4">Bekijk alles</Link>
          </p>
        )}
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <IdeaCard key={i.id} idea={i} favoriteId={`${prefix}:${i.id}`} />
        ))}
      </div>
    </>
  );
}

function FromUrl(props: Props) {
  return <List {...props} params={new URLSearchParams(useSearchParams().toString())} />;
}

/** De pagina wordt statisch gerenderd met alle ideeën; de zoekopdracht uit de URL filtert in de browser. */
export function IdeaResults(props: Props) {
  return (
    <Suspense fallback={<List {...props} />}>
      <FromUrl {...props} />
    </Suspense>
  );
}
