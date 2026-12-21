import { PageHero } from "@/components/layout/PageHero";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { articles } from "@/content/journal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Journal: verhalen van de Molukken",
  description: "De mooiste stranden, eilanden en zonsondergangen van de Molukken. Met tips om aan zee te slapen, te snorkelen en te eilandhoppen.",
  path: "/journal",
  image: "slow-mornings",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Journal" }]} title="Slow" accent="mornings." lead="Verhalen voor bij de eerste koffie. Over stranden, eilandleven, eten en geschiedenis." image="slow-mornings" />
      <section className="wrap pt-20 lg:pt-28" aria-labelledby="verhalen">
        <h2 id="verhalen" className="h2">Verhalen.</h2>
        <div className="mt-10 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>
    </>
  );
}
