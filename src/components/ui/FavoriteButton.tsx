"use client";

import { toggleFavorite, useFavorites } from "@/lib/favorites";
import { Heart } from "./Icons";

export function FavoriteButton({ id, name }: { id: string; name: string }) {
  const active = useFavorites().includes(id);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${name} bewaren als favoriet`}
      onClick={() => toggleFavorite(id)}
      className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-sun"
    >
      <Heart className={`h-5 w-5 ${active ? "fill-coral" : ""}`} />
    </button>
  );
}
