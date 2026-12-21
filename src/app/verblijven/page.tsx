import { PageHero } from "@/components/layout/PageHero";
import { IdeaResults } from "@/components/search/IdeaResults";
import { stays } from "@/content/ideas";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Verblijven op de Molukken",
  description: "Van strandbungalow tot homestay: ontdek welk type verblijf bij jouw reis naar de Molukse eilanden past en op welk eiland je het vindt.",
  path: "/verblijven",
  image: "verblijven",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Verblijven" }]} title="Stay somewhere" accent="special." lead="Op de Molukken slaap je klein en persoonlijk. Kies eerst je sfeer, dan je eiland." image="verblijven" />
      <section id="resultaten" className="wrap pt-16 lg:pt-24" aria-labelledby="lijst-title">
        <h2 id="lijst-title" className="h2 mb-8">Hoe wil je slapen?</h2>
        <IdeaResults ideas={stays} prefix="verblijven" />
      </section>
    </>
  );
}
