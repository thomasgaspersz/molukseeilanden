import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { ogImageSrc } from "@/content/images";
import { articles } from "@/content/journal";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, formatDate, site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
const find = (slug: string) => articles.find((a) => a.slug === slug);

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">) {
  const a = find((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.intro, path: `/journal/${a.slug}`, image: a.image, type: "article", publishedTime: a.published });
}

export default async function Page({ params }: PageProps<"/journal/[slug]">) {
  const a = find((await params).slug);
  if (!a) notFound();
  return (
    <>
      <article>
        <PageHero crumbs={[{ label: "Journal", href: "/journal" }, { label: a.category }]} title={a.title} lead={a.intro} image={a.image} />
        <div className="mx-auto max-w-[44rem] px-5 pt-14 lg:pt-20">
          <p className="text-moss"><time dateTime={a.published}>{formatDate(a.published)}</time></p>
          {a.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-4xl font-extrabold tracking-[-0.04em]">{s.heading}</h2>
              {s.body.map((p) => <p key={p} className="mt-4 text-xl leading-relaxed">{p}</p>)}
            </section>
          ))}
        </div>
      </article>
      <section className="wrap pt-24 lg:pt-32" aria-labelledby="meer">
        <h2 id="meer" className="h2">Lees ook.</h2>
        <div className="mt-10 grid gap-x-5 gap-y-12 md:grid-cols-2">
          {articles.filter((x) => x !== a).map((x) => <ArticleCard key={x.slug} article={x} />)}
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.intro,
          datePublished: a.published,
          image: absoluteUrl(ogImageSrc(a.image)),
          inLanguage: "nl-NL",
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
    </>
  );
}
