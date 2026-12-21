import { FavoritesList } from "@/components/FavoritesList";
import { PageHero } from "@/components/layout/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({ title: "Jouw favorieten", description: "De eilanden, verblijven en experiences die je op dit apparaat hebt bewaard voor je reis.", path: "/favorieten" }),
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Favorieten" }]} title="Jouw" accent="favorieten." lead="Je lijstje staat alleen op dit apparaat. Je hebt er geen account voor nodig." />
      <div className="wrap pt-12 lg:pt-16"><FavoritesList /></div>
    </>
  );
}
