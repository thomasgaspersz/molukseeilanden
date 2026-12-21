import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({ title: "Over deze site", description: "Molukseeilanden.nl helpt Nederlandse reizigers de Molukse eilanden te ontdekken, met aandacht voor natuur, cultuur en geschiedenis.", path: "/over-ons" }),
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Over deze site" }]} title="Meer dan een mooi strand." lead="Molukseeilanden.nl laat zien hoe veelzijdig de Molukken zijn, en helpt je er goed voorbereid heen." />
      <div className="wrap prose-page pt-10 lg:pt-14">
        <h2>Een bijzondere band</h2>
        <p>Nederland en de Molukken delen een lange geschiedenis. Die is niet altijd mooi. We vertellen daarom over de stranden én over wat er is gebeurd.</p>
        <h2>Wat je hier vindt</h2>
        <p>Inspiratie en praktische reisinformatie per eiland. Online boeken kan nog niet. Controleer vertrektijden, visumregels en veiligheid altijd bij de officiële bron.</p>
        <h2>Over de beelden</h2>
        <p>De foto’s zijn met AI gemaakt en geven de sfeer weer. De mensen bestaan niet en de plekken kunnen er in werkelijkheid anders uitzien.</p>
        <p><Link href="/eilanden">Ontdek de eilanden</Link></p>
      </div>
    </>
  );
}
