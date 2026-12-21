import type { Route } from "next";

export const site = {
  name: "Molukseeilanden.nl",
  url: "https://molukseeilanden.nl",
  title: "Molukse eilanden: verblijven, stranden en reistips | Molukseeilanden.nl",
  description:
    "Ontdek de Molukse eilanden op jouw manier: bijzondere verblijven, witte stranden, kruideneilanden en praktische reisinformatie voor Ambon, Banda, Kei en meer.",
  email: "hallo@molukseeilanden.nl",
  locale: "nl_NL",
} as const;

/** Typed-routes helper: controleert een (dynamische) route bij de aanroep en geeft hem terug als `Route`. */
export const route = <T extends string>(href: Route<T>) => href as Route;

export type NavItem = { href: Route; label: string };

export const mainNav: NavItem[] = [
  { href: "/verblijven", label: "Verblijven" },
  { href: "/vervoer", label: "Vervoer" },
  { href: "/experiences", label: "Experiences" },
  { href: "/eilanden", label: "Eilanden" },
  { href: "/journal", label: "Journal" },
];

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

export const formatDate = (iso: string, short = false) =>
  new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: short ? "short" : "long",
    ...(short ? {} : { year: "numeric" }),
    timeZone: "Europe/Amsterdam",
  }).format(new Date(iso));
