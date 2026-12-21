import Link from "next/link";
import type { CSSProperties } from "react";
import { Tile } from "@/components/home/Tile";
import { SearchPanel } from "@/components/search/SearchPanel";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Brush, Monstera, SunDoodle } from "@/components/ui/Doodles";
import { ArrowRight } from "@/components/ui/Icons";
import { IslandCard } from "@/components/ui/IslandCard";
import { Picture } from "@/components/ui/Picture";
import { islands } from "@/content/islands";
import { articles } from "@/content/journal";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMetadata({ title: site.title, description: site.description, path: "/" }),
  title: { absolute: site.title },
};

const cols = (c: string) => ({ "--cols": c }) as CSSProperties;

const steps = [
  { title: "Vlieg naar Indonesië", text: "Meestal via Jakarta of Makassar. Rechtstreeks vanuit Nederland naar de Molukken vliegen kan niet." },
  { title: "Door naar Ambon of Ternate", text: "Ambon is je startpunt voor het midden en zuiden, Ternate voor de noordelijke eilanden." },
  { title: "Stap op de boot", text: "Vanaf daar vaar of vlieg je verder. Houd altijd een dag speling, want het weer beslist mee." },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <Picture name="hero" fill priority sizes="(min-width: 1024px) 100vw, 1700px" imgClassName="min-[2200px]:object-[72%_30%]! min-[3000px]:object-[72%_40%]!" />
        </div>
        <div className="hero-copy on-dark">
          <p className="eyebrow">Indonesië <span aria-hidden="true" className="mx-1.5">·</span> Molukse eilanden</p>
          <h1 id="hero-title" className="hero-title mt-3">
            <span className="l1">Island life.</span> <span className="serif l2">Op jouw manier.</span>
            <SunDoodle className="hero-sun" />
            <Brush className="hero-brush" />
          </h1>
          <p className="hero-lead mt-6 max-w-[21.5em] text-lg leading-snug lg:mt-[calc(var(--u)*16)]">
            Bijzondere verblijven, eindeloze eilanden en alle vrijheid om te ontdekken.
          </p>
        </div>
        <SearchPanel />
      </section>

      <section className="edit relative" aria-labelledby="edit-title">
        <div className="edit-intro">
          <p className="eyebrow">The island edit</p>
          <h2 id="edit-title" className="display edit-title mt-4">Find your<br />island.</h2>
          <Brush className="mt-2 ml-[22%] w-[48%] text-coral" />
          <p className="mt-4 max-w-[27ch] text-lg leading-snug lg:text-[max(0.95rem,calc(var(--u)*17))]">Van verborgen stranden tot bijzondere plekken om te verblijven.</p>
          <Link href="/eilanden" className="textlink mt-2 whitespace-nowrap xl:ml-[calc(var(--u)*52)] lg:text-[max(0.95rem,calc(var(--u)*16.5))]"><span>Ontdek alle eilanden</span><ArrowRight /></Link>
        </div>
        <Monstera className="pointer-events-none absolute bottom-[calc(var(--u)*-52)] left-[calc(var(--u)*-70)] hidden w-[calc(var(--u)*140)] rotate-[24deg] text-coral xl:max-[1800px]:block" />
        <div className="edit-tiles">
          <Tile large href="/verblijven" image="verblijven" label="Boutique stays" title={"Stay somewhere\nspecial."} />
          <div className="edit-rows">
            <div className="edit-row" style={cols("316fr 396fr")}>
              <Tile serif href="/journal" image="slow-mornings" label="Island lifestyle" title={"Slow\nmornings."} />
              <Tile href="/vervoer" image="vervoer" label="Explore" title={"Take the\nscenic route."} />
            </div>
            <div className="edit-row" style={cols("291fr 420fr")}>
              <Tile serif href="/experiences" image="experiences" label="Experiences" title={"Into\nthe blue."} />
              <Tile href="/eilanden" image="golden-hour" label="Island life" title="Golden hour." />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-36" aria-labelledby="eilanden-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="eilanden-title" className="h2">Acht bestemmingen.<span className="serif block">Elk een eigen ritme.</span></h2>
          <p className="max-w-[38ch] text-lg text-moss">Poederwit zand op Kei, kruidentuinen op Banda of het regenwoud van Halmahera. Waar begin jij?</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-10 lg:grid-cols-4">
          {islands.map((i) => <IslandCard key={i.slug} island={i} />)}
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-36" aria-labelledby="route-title">
        <div className="overflow-hidden rounded-[1.75rem] bg-palm text-cream">
          <div className="relative aspect-[4/3] md:aspect-[21/9]">
            <Picture name="strandclub" fill sizes="(min-width: 768px) 100vw, 190vw" />
          </div>
          <div className="on-dark grid gap-10 p-6 py-10 sm:p-10 lg:grid-cols-[1fr_2fr] lg:p-14">
            <div>
              <h2 id="route-title" className="h2">Schoenen uit.<span className="serif block text-sun">Zo kom je er.</span></h2>
              <Link href="/vervoer" className="textlink mt-6"><span>Alles over vervoer</span><ArrowRight /></Link>
            </div>
            <ol className="grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="serif text-5xl text-sun" aria-hidden="true">{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-cream/85">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="wrap pt-24 lg:pt-36" aria-labelledby="journal-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="journal-title" className="h2">Uit het journal.</h2>
          <Link href="/journal" className="textlink"><span>Lees alle verhalen</span><ArrowRight /></Link>
        </div>
        <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-3">
          {articles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>
    </>
  );
}
