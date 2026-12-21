"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, CloseIcon, Heart, MenuIcon, User } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { useFavorites } from "@/lib/favorites";
import { mainNav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const favorites = useFavorites().length;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const lang = useRef<HTMLDetailsElement>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Taalmenu sluiten met Escape of een klik erbuiten.
  useEffect(() => {
    const close = (e: Event) => {
      const el = lang.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        el.open = false;
        el.querySelector("summary")?.focus();
      } else if (!el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const btn = toggle.current;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !panel.current) return;
      const items = [btn!, ...panel.current.querySelectorAll<HTMLElement>("a")];
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0])!.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      btn?.focus();
    };
  }, [open]);

  const active = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);
  const iconLink = "relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-shell";

  return (
    <header data-site-header className="sticky top-0 z-50 bg-cream">
      <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between gap-4 px-4 lg:h-[max(4rem,calc(var(--u)*75))] lg:px-[calc(var(--u)*38)]">
        <Link href="/" aria-label="Molukseeilanden.nl, naar de homepage">
          <Logo />
        </Link>
        <nav aria-label="Hoofdmenu" className="hidden lg:block">
          <ul className="flex gap-[calc(var(--u)*20)]">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active(n.href)}
                  className="flex min-h-11 items-center px-[calc(var(--u)*12)] text-[max(1rem,calc(var(--u)*20))] font-semibold tracking-[-0.02em] decoration-coral decoration-[3px] underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center lg:gap-2">
          <Link href="/favorieten" className={iconLink} aria-label={favorites ? `Favorieten (${favorites})` : "Favorieten"}>
            <Heart className="h-7 w-7" />
            {favorites > 0 && (
              <span className="absolute top-0 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-xs font-bold">{favorites}</span>
            )}
          </Link>
          <details ref={lang} className="relative hidden border-x border-moss/50 px-3 lg:block">
            <summary className="flex min-h-11 list-none items-center gap-1.5 px-2 font-medium [&::-webkit-details-marker]:hidden">
              NL <span className="sr-only">Taal: Nederlands</span> <ChevronDown className="h-4 w-4" />
            </summary>
            <ul className="absolute top-full right-0 mt-3 w-52 rounded-2xl bg-foam p-2 shadow-xl">
              <li className="rounded-xl bg-shell px-4 py-3 font-semibold" aria-current="true">Nederlands</li>
              <li className="px-4 py-3 text-moss">English volgt later</li>
            </ul>
          </details>
          <Link href="/account" className={`${iconLink} hidden lg:grid`} aria-label="Account">
            <User className="h-7 w-7" />
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center lg:hidden"
          >
            {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
          </button>
        </div>
      </div>
      <div ref={panel} id="mobiel-menu" hidden={!open} className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-cream lg:hidden">
        <nav aria-label="Mobiel menu" className="flex min-h-full flex-col px-5 pt-6 pb-10">
          <ul>
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href)} className="display flex min-h-16 items-center text-5xl aria-[current=page]:text-clay">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/account" className="mt-auto flex min-h-12 items-center gap-3 pt-10 font-semibold">
            <User className="h-6 w-6" /> Account
          </Link>
        </nav>
      </div>
    </header>
  );
}
