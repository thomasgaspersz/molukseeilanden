import { PageHero } from "@/components/layout/PageHero";
import { IslandCard } from "@/components/ui/IslandCard";
import { islands } from "@/content/islands";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Molukken: alle eilanden op een rij",
  description: "Ambon, Banda, Kei, Saparua, Seram, Ternate, Tidore, Halmahera en Morotai: ontdek welk Moluks eiland bij jou past.",
  path: "/eilanden",
  image: "morotai",
});

const regions = [
  { name: "Midden & Zuidoost", list: islands.filter((i) => i.region !== "Noord-Molukken") },
  { name: "Noord-Molukken", list: islands.filter((i) => i.region === "Noord-Molukken") },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Eilanden" }]} title="Find your" accent="island." lead="De Molukken tellen ruim duizend eilanden. Wij beginnen met acht bestemmingen die je echt wilt leren kennen." image="morotai" />
      {regions.map((r) => (
        <section key={r.name} className="wrap pt-20 lg:pt-28" aria-label={r.name}>
          <h2 className="h2">{r.name}</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-3">
            {r.list.map((i) => <IslandCard key={i.slug} island={i} />)}
          </div>
        </section>
      ))}
    </>
  );
}
