"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "@/components/ui/Icons";
import { Picture } from "@/components/ui/Picture";
import type { ImageName } from "@/content/images.generated";

export type FieldOption = { value: string; label: string; hint?: string; image?: ImageName };

type Props = {
  name: string;
  label: string;
  options: FieldOption[];
  initial: string;
  /** Tekst in het veld zolang de lege optie gekozen is. */
  placeholder?: string;
  labelClassName: string;
  valueClassName: string;
  panelClassName: string;
};

/** Keuzelijst in de stijl van de site. Toetsenbord: pijlen, Home/End, Enter/spatie, Escape en beginletters. */
export function FieldSelect({ name, label, options, initial, placeholder, labelClassName, valueClassName, panelClassName }: Props) {
  const id = useId();
  const [value, setValue] = useState(initial);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  const current = options[selected]!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Bij openen: de hele lijst in beeld. Daarna alleen binnen de lijst meescrollen.
  useEffect(() => {
    if (!open) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  }, [open]);
  useEffect(() => {
    const ul = list.current;
    const li = ul?.children[active] as HTMLElement | undefined;
    if (!open || !ul || !li) return;
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop - 8;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 8;
  }, [open, active]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const choose = (i: number) => {
    setValue(options[i]!.value);
    setOpen(false);
  };

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const last = options.length - 1;
    const moves: Record<string, number> = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last };
    if (e.key in moves) {
      e.preventDefault();
      if (open) setActive(moves[e.key]!);
      else show();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) choose(active);
      else show();
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    } else if (e.key.length === 1) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const hit = options.findIndex((o) => o.value && o.label.toLowerCase().startsWith(typed.current.text));
      if (hit < 0) return;
      setOpen(true);
      setActive(hit);
    }
  }

  return (
    <div ref={root} className="min-w-0">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        aria-labelledby={`${id}-label`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className="block w-full text-left after:absolute after:inset-0"
      >
        <span id={`${id}-label`} className={labelClassName}>{label}</span>
        <span className={`flex items-center gap-2 ${valueClassName}`}>
          <span className="truncate">{current.value ? current.label : (placeholder ?? current.label)}</span>
          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
        </span>
      </button>
      {open && (
        <ul ref={list} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className={`field-list ${panelClassName}`}>
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === selected}
              data-active={i === active || undefined}
              onPointerMove={() => i !== active && setActive(i)}
              // Houd de focus op de knop, zodat toetsenbord en schermlezer blijven werken.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
              className="field-option"
            >
              {o.image && (
                <span className="relative h-12 w-14 shrink-0 overflow-hidden rounded-lg">
                  <Picture name={o.image} fill alt="" sizes="80px" />
                </span>
              )}
              <span className="min-w-0">
                <span className="block font-bold leading-tight">{o.label}</span>
                {o.hint && <span className="block text-sm text-moss">{o.hint}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
