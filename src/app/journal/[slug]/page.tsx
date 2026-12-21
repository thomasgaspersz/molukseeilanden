import type { Route } from "next";
import Link from "next/link";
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
  return pageMetadata({ title: a.metaTitle ?? a.title, description: a.description ?? a.intro, path: `/journal/${a.slug}`, image: a.image, type: "article", publishedTime: a.published });
}

export default async function Page({ params }: PageProps<"/journal/[slug]">) {
  const a = find((await params).slug);
  if (!a) notFound();
  const rest = articles.filter((x) => x !== a);
  const related = [...rest.filter((x) => x.category === a.category), ...rest.filter((x) => x.category !== a.category)].slice(0, 2);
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
          {a.faq && (
            <section className="mt-14">
              <h2 className="text-4xl font-extrabold tracking-[-0.04em]">Veelgestelde vragen</h2>
              {a.faq.map(({ q, a: answer }) => (
                <div key={q} className="mt-6 border-t border-line pt-6">
                  <h3 className="text-2xl font-bold tracking-[-0.02em]">{q}</h3>
                  <p className="mt-2 text-xl leading-relaxed">{answer}</p>
                </div>
              ))}
            </section>
          )}
          {a.links && (
            <nav aria-labelledby="verder" className="mt-14 rounded-[var(--radius-card)] bg-shell p-7">
              <h2 id="verder" className="text-2xl font-bold tracking-[-0.02em]">Verder plannen</h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                {a.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href as Route} className="inline-flex min-h-11 items-center text-lg font-semibold underline decoration-coral decoration-2 underline-offset-4 hover:decoration-ink">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </article>
      <section className="wrap pt-24 lg:pt-32" aria-labelledby="meer">
        <h2 id="meer" className="h2">Lees ook.</h2>
        <div className="mt-10 grid gap-x-5 gap-y-12 md:grid-cols-2">
          {related.map((x) => <ArticleCard key={x.slug} article={x} />)}
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description ?? a.intro,
          datePublished: a.published,
          image: absoluteUrl(ogImageSrc(a.image)),
          inLanguage: "nl-NL",
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
    </>
  );
}
