import Link from "next/link";
import type { Route } from "next";
import { islands } from "@/content/islands";
import { Monstera } from "@/components/ui/Doodles";
import { LogoMark } from "@/components/ui/Logo";
import { mainNav, route } from "@/lib/site";

const col = (title: string, items: { href: Route; label: string }[]) => (
  <nav aria-label={title}>
    <p className="font-bold">{title}</p>
    <ul className="mt-3">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} className="inline-flex min-h-9 items-center text-cream/85 hover:text-sun">
            {i.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

export function Footer() {
  return (
    <footer className="on-dark relative mt-24 overflow-hidden bg-ink text-cream lg:mt-32">
      <Monstera className="pointer-events-none absolute -right-16 -bottom-20 hidden w-64 rotate-[-24deg] text-coral md:block lg:w-80" />
      <div className="wrap relative grid gap-12 pt-16 pb-10 md:grid-cols-[1.6fr_1fr_1fr_1fr] lg:pt-24">
        <div>
          <LogoMark className="w-20" />
          <p className="mt-6 text-5xl leading-[0.95] lg:text-6xl">
            <span className="display block">Island life.</span>
            <span className="serif">Op jouw manier.</span>
          </p>
        </div>
        {col("Ontdek", mainNav)}
        {col("Eilanden", islands.map((i) => ({ href: route(`/eilanden/${i.slug}`), label: i.name })))}
        {col("Over ons", [
          { href: "/over-ons", label: "Over deze site" },
          { href: "/contact", label: "Contact" },
          { href: "/favorieten", label: "Favorieten" },
          { href: "/privacy", label: "Privacy" },
        ])}
      </div>
      <p className="wrap relative pb-10 text-sm text-cream/75">
        <span className="block max-w-[60ch]">De foto&apos;s op deze site zijn met AI gemaakte sfeerbeelden, geen opnames van de genoemde plekken.</span>
      </p>
    </footer>
  );
}
