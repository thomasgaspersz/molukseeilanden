import { islands } from "../src/content/islands";
import { articles } from "../src/content/journal";
import { mainNav } from "../src/lib/site";

export const indexed = ["/", ...mainNav.map((n) => n.href), ...islands.map((i) => `/eilanden/${i.slug}`), ...articles.map((a) => `/journal/${a.slug}`), "/over-ons", "/contact", "/privacy"];
export const routes = [...indexed, "/favorieten", "/account"];
