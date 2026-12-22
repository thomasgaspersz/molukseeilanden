import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { IdeaResults } from "@/components/search/IdeaResults";
import { stays } from "@/content/ideas";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Verblijven op de Molukken: van homestay tot resort",
  description: "Hotels, resorts en homestays op de Molukken: van strandbungalow tot duikresort. Ontdek welk verblijf bij je reis past en op welk eiland je het vindt.",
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
        <p className="mt-10 max-w-2xl text-lg">
          Op zoek naar een bekend adres? Lees over de{" "}
          <Link className="font-bold underline underline-offset-4" href="/journal/hotels-molukken">
            hotels op de Molukken
          </Link>{" "}
          en de{" "}
          <Link className="font-bold underline underline-offset-4" href="/journal/resorts-molukken">
            resorts
          </Link>{" "}
          en{" "}
          <Link className="font-bold underline underline-offset-4" href="/journal/villas-molukken">
            villa&apos;s
          </Link>
          , van Ora Beach Resort tot de duikresorts bij Ambon.
        </p>
      </section>
    </>
  );
}
