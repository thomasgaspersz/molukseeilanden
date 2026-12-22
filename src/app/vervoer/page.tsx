import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { IdeaResults } from "@/components/search/IdeaResults";
import { transport } from "@/content/ideas";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Vervoer op de Molukken",
  description: "Met de scooter langs de kust of met de boot naar het volgende eiland: zo verplaats je je op en tussen de Molukse eilanden.",
  path: "/vervoer",
  image: "vervoer",
});

const tips: { title: string; text: ReactNode }[] = [
  {
    title: "Controleer je rijbewijs",
    text: (
      <>
        Voor een scooter heb je een internationaal rijbewijs nodig dat geldt voor motorfietsen. Zonder kan je verzekering weigeren te betalen. Lees ook{" "}
        <Link className="font-bold underline underline-offset-4" href="/journal/scooter-huren-molukken">scooter huren op de Molukken</Link>.
      </>
    ),
  },
  { title: "Plan speling", text: "Boten en kleine vluchten veranderen door het weer. Reis minstens een dag eerder terug naar Ambon of Ternate." },
  { title: "Neem contant geld mee", text: "Geldautomaten vind je vooral in de grotere plaatsen." },
  {
    title: "Lees het reisadvies",
    text: (
      <>
        Kijk voor vertrek op{" "}
        <a className="font-bold underline underline-offset-4" href="https://www.nederlandwereldwijd.nl/reisadvies/indonesie">Nederlandwereldwijd.nl</a>{" "}
        voor veiligheid en visumregels.
      </>
    ),
  },
];

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Vervoer" }]} title="Take the" accent="scenic route." lead="Onderweg zijn is hier geen verloren tijd. Kies wat past bij het eiland en jouw tempo." image="vervoer" />
      <section id="resultaten" className="wrap pt-16 lg:pt-24" aria-labelledby="lijst-title">
        <h2 id="lijst-title" className="h2 mb-8">Hoe ga je op pad?</h2>
        <IdeaResults ideas={transport} prefix="vervoer" />
      </section>
      <section className="wrap pt-24" aria-labelledby="tips-title">
        <div className="grid gap-8 rounded-[1.75rem] bg-shell p-6 py-10 sm:p-10 lg:grid-cols-[1fr_2fr] lg:p-14">
          <h2 id="tips-title" className="h2">Voor je gaat.</h2>
          <ul className="grid gap-8 text-lg md:grid-cols-2">
            {tips.map((t) => (
              <li key={t.title}>
                <h3 className="text-xl font-bold">{t.title}</h3>
                <p className="mt-1">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
