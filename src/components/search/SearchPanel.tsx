"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bed, Calendar, ChevronDown, House, People, Pin, Scooter, Sun } from "@/components/ui/Icons";
import { islands } from "@/content/islands";
import { formatDate } from "@/lib/site";
import { FieldSelect, type FieldOption } from "./FieldSelect";

const tabs = [
  { id: "verblijven", label: "Verblijven", icon: Bed, path: "/verblijven" },
  { id: "villa", label: "Villa’s", icon: House, path: "/verblijven" },
  { id: "scooter", label: "Scooters", icon: Scooter, path: "/vervoer" },
  { id: "experiences", label: "Experiences", icon: Sun, path: "/experiences" },
] as const;

const islandOptions: FieldOption[] = [
  { value: "", label: "Alle eilanden", hint: "Ik weet het nog niet", image: "archipel" },
  ...islands.map((i) => ({ value: i.slug, label: i.name, hint: i.region, image: i.image })),
];
const travellerOptions: FieldOption[] = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ value: String(n), label: n === 1 ? "1 reiziger" : `${n} reizigers` }));

const iconCls = "h-8 w-auto max-w-10 stroke-[1.4] lg:h-[calc(var(--u)*36)] lg:max-w-none";
const valueCls = "text-base lg:text-[max(0.9rem,calc(var(--u)*17))]";
const labelCls = "block font-bold leading-tight lg:text-[max(1rem,calc(var(--u)*19.5))]";

export function SearchPanel() {
  const router = useRouter();
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("verblijven");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [today, setToday] = useState("");
  const [datesOpen, setDatesOpen] = useState(false);
  const dates = useRef<HTMLDivElement>(null);
  const datesBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!datesOpen) return;
    dates.current?.querySelector("input")?.focus();
    const onDown = (e: PointerEvent) => !dates.current?.contains(e.target as Node) && setDatesOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDatesOpen(false);
      datesBtn.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [datesOpen]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const q = new URLSearchParams();
    if (tab === "villa" || tab === "scooter") q.set("type", tab);
    const eiland = String(fd.get("eiland") ?? "");
    if (eiland) q.set("eiland", eiland);
    if (from) q.set("van", from);
    if (to) q.set("tot", to);
    q.set("reizigers", String(fd.get("reizigers") ?? "2"));
    router.push(`${tabs.find((t) => t.id === tab)!.path}?${q}#resultaten` as Route);
  }

  const summary = from ? `${formatDate(from, true)}${to ? ` – ${formatDate(to, true)}` : ""}` : "Selecteer data";
  const dateInput = "mt-1 block min-h-12 w-full rounded-xl border border-moss/50 bg-white px-3 font-medium";

  return (
    <form className="search" onSubmit={submit} aria-label="Zoek je eilandreis">
      <fieldset className="search-tabs">
        <legend className="sr-only">Wat zoek je?</legend>
        {tabs.map(({ id, label, icon: Icon }) => (
          <label key={id} className="search-tab">
            <input type="radio" name="soort" value={id} checked={tab === id} onChange={() => setTab(id)} className="sr-only" />
            <Icon className="h-6 w-auto lg:h-[calc(var(--u)*30)]" />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="search-body">
        <div className="search-fields">
          <div className="search-field">
            <Pin className={iconCls} />
            <FieldSelect
              name="eiland"
              label="Waarheen?"
              options={islandOptions}
              initial=""
              placeholder="Kies jouw eiland"
              labelClassName={labelCls}
              valueClassName={valueCls}
              panelClassName="w-full sm:w-[34rem] sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5"
            />
          </div>
          <div ref={dates} className="search-field">
            <Calendar className={iconCls} />
            <button
              ref={datesBtn}
              type="button"
              aria-expanded={datesOpen}
              onClick={() => {
                setToday(new Date().toISOString().slice(0, 10));
                setDatesOpen(!datesOpen);
              }}
              className="text-left after:absolute after:inset-0"
            >
              <span className={labelCls}>Wanneer?</span>
              <span className={`flex items-center gap-2 ${valueCls}`}>
                {summary} <ChevronDown className="h-4 w-4 shrink-0" />
              </span>
            </button>
            {datesOpen && (
              <div role="group" aria-label="Reisdata" className="absolute top-full left-0 z-30 mt-2 grid w-full min-w-72 gap-4 rounded-2xl bg-foam p-5 shadow-2xl sm:w-[26rem] sm:grid-cols-2">
                <label className="text-sm font-bold">
                  Vertrek
                  <input
                    type="date"
                    min={today}
                    value={from}
                    className={dateInput}
                    onChange={(e) => {
                      setFrom(e.target.value);
                      if (to && e.target.value > to) setTo("");
                    }}
                  />
                </label>
                <label className="text-sm font-bold">
                  Terug
                  <input type="date" min={from || today} value={to} onChange={(e) => setTo(e.target.value)} className={dateInput} />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setDatesOpen(false);
                    datesBtn.current?.focus();
                  }}
                  className="min-h-11 rounded-xl bg-ink font-bold text-cream sm:col-span-2"
                >
                  Klaar
                </button>
              </div>
            )}
          </div>
          <div className="search-field">
            <People className={iconCls} />
            <FieldSelect
              name="reizigers"
              label="Met wie?"
              options={travellerOptions}
              initial="2"
              labelClassName={labelCls}
              valueClassName={valueCls}
              panelClassName="w-full min-w-56"
            />
          </div>
          <button type="submit" className="search-go">
            Let’s go <ArrowRight className="h-7 w-7 lg:h-[calc(var(--u)*32)] lg:w-auto" />
          </button>
        </div>
      </div>
    </form>
  );
}
