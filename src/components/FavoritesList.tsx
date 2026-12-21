"use client";

import Link from "next/link";
import { IdeaCard } from "@/components/search/IdeaResults";
import { ArrowRight } from "@/components/ui/Icons";
import { IslandCard } from "@/components/ui/IslandCard";
import { experiences, stays, transport } from "@/content/ideas";
import { islands } from "@/content/islands";
import { useFavorites } from "@/lib/favorites";

const allIdeas = Object.entries({ verblijven: stays, vervoer: transport, experiences }).flatMap(([prefix, list]) =>
  list.map((idea) => ({ idea, id: `${prefix}:${idea.id}` })),
);

export function FavoritesList() {
  const favorites = useFavorites();
  const savedIslands = islands.filter((i) => favorites.includes(`eiland:${i.slug}`));
  const ideas = allIdeas.filter((x) => favorites.includes(x.id));
  if (!savedIslands.length && !ideas.length) {
    return (
      <div className="rounded-[1.75rem] bg-shell p-8 lg:p-14">
        <h2 className="h2">Nog niets bewaard.</h2>
        <p className="mt-4 max-w-[46ch] text-lg">Tik op het hartje bij een eiland, verblijf of experience. Dan vind je het hier terug.</p>
        <Link href="/eilanden" className="textlink mt-4"><span>Ontdek alle eilanden</span><ArrowRight /></Link>
      </div>
    );
  }
  return (
    <>
      <h2 className="h2">Bewaard.</h2>
      <div className="mt-8 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {savedIslands.map((i) => <IslandCard key={i.slug} island={i} />)}
        {ideas.map(({ idea, id }) => <IdeaCard key={id} idea={idea} favoriteId={id} />)}
      </div>
    </>
  );
}
