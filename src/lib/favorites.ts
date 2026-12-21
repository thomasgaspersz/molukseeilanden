"use client";

import { useSyncExternalStore } from "react";

/** Favorieten staan alleen op het apparaat van de bezoeker (localStorage). Sleutels: "eiland:banda". */
const KEY = "molukseeilanden:favorieten";
const EVENT = "favorieten";
const EMPTY: string[] = [];
let raw: string | null = null;
let cache: string[] = EMPTY;

function read(): string[] {
  let next: string | null = null;
  try {
    next = localStorage.getItem(KEY);
  } catch {
    return cache;
  }
  if (next !== raw) {
    raw = next;
    try {
      const parsed: unknown = JSON.parse(next ?? "[]");
      cache = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : EMPTY;
    } catch {
      cache = EMPTY;
    }
  }
  return cache;
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export const useFavorites = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function toggleFavorite(id: string) {
  const list = read();
  try {
    localStorage.setItem(KEY, JSON.stringify(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  } catch {
    // Opslag geblokkeerd (bijv. privémodus): favorieten werken dan niet, de rest van de site wel.
  }
  window.dispatchEvent(new Event(EVENT));
}
