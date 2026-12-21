import type { Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { ArrowRight } from "@/components/ui/Icons";
import { IslandCard } from "@/components/ui/IslandCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { getIsland, islands } from "@/content/islands";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => islands.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/eilanden/[slug]">) {
  const i = getIsland((await params).slug);
  if (!i) return {};
  return pageMetadata({
    title: `${i.name}: tips en bezienswaardigheden`,
    description: `${i.hook} Lees wat je op ${i.name} doet, hoe je er komt en waar je verblijft.`,
    path: `/eilanden/${i.slug}`,
    image: i.image,
  });
}

export default async function Page({ params }: PageProps<"/eilanden/[slug]">) {
  const i = getIsland((await params).slug);
  if (!i) notFound();
  const at = islands.indexOf(i);
  const others = [1, 2, 3, 4].map((n) => islands[(at + n) % islands.length]!);
  return (
    <>
      <PageHero crumbs={[{ label: "Eilanden", href: "/eilanden" }, { label: i.name }]} title={i.name} lead={i.hook} image={i.image} />
      <div className="wrap grid gap-14 pt-16 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:pt-24">
        <div>
          <p className="text-2xl leading-[1.45] lg:text-[1.7rem]">{i.intro}</p>
          <h2 className="h2 mt-16">Niet missen.</h2>
          <ul className="mt-8">
            {i.highlights.map((h) => (
              <li key={h.title} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[2fr_3fr] sm:gap-6">
                <h3 className="text-2xl font-bold tracking-[-0.03em]">{h.title}</h3>
                <p className="text-lg text-moss">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="self-start rounded-[1.75rem] bg-sun p-7 lg:p-10">
          <h2 className="text-3xl font-extrabold tracking-[-0.04em]">Goed om te weten</h2>
          <h3 className="mt-6 font-bold">Hoe kom je er?</h3>
          <p className="mt-1 text-lg">{i.getting}</p>
          <h3 className="mt-6 font-bold">Waar verblijf je?</h3>
          <p className="mt-1 text-lg">{i.stay}</p>
          <Link href={`/verblijven?eiland=${i.slug}` as Route} className="mt-8 flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-ink px-5 text-lg font-bold text-cream hover:bg-palm">
            Bekijk verblijven <ArrowRight className="h-5 w-5 shrink-0" />
          </Link>
        </div>
      </div>
      <section className="wrap pt-24 lg:pt-32" aria-labelledby="meer-title">
        <h2 id="meer-title" className="h2">Verder hoppen?</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-4">
          {others.map((o) => <IslandCard key={o.slug} island={o} />)}
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: i.name,
          description: i.intro,
          url: absoluteUrl(`/eilanden/${i.slug}`),
          containedInPlace: { "@type": "Place", name: "Molukken, Indonesië" },
        }}
      />
    </>
  );
}
