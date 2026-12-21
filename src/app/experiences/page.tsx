import { PageHero } from "@/components/layout/PageHero";
import { IdeaResults } from "@/components/search/IdeaResults";
import { experiences } from "@/content/ideas";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Experiences op de Molukken",
  description: "Snorkelen boven koraal, door kruidentuinen lopen of paradijsvogels spotten: ideeën voor bijzondere dagen op de Molukse eilanden.",
  path: "/experiences",
  image: "experiences",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Experiences" }]} title="Into the" accent="blue." lead="En het bos in, de keuken door en de zandbank op. Dit zijn de dagen die je onthoudt." image="experiences" />
      <section id="resultaten" className="wrap pt-16 lg:pt-24" aria-labelledby="lijst-title">
        <h2 id="lijst-title" className="h2 mb-8">Wat ga je doen?</h2>
        <IdeaResults ideas={experiences} prefix="experiences" />
      </section>
    </>
  );
}
