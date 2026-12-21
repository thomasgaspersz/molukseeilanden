"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/Icons";
import { contactTopics, LIMITS, validateContact, type ContactTopic, type FieldErrors } from "@/lib/contact/schema";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-lg border border-moss/50 bg-white px-4 py-3 text-ink placeholder:text-moss " +
  "aria-[invalid=true]:border-clay";

export function ContactForm({ initialTopic }: { initialTopic?: ContactTopic }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      topic: fd.get("topic"),
      message: fd.get("message"),
      website: fd.get("website"),
      startedAt: startedAt.current,
    };
    const { data, errors: errs } = validateContact(payload);
    setErrors(errs);
    setServerError("");
    if (!data) {
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: FieldErrors };
      if (res.ok && out.ok) {
        setStatus("sent");
        formRef.current?.reset();
      } else {
        if (out.errors) setErrors(out.errors);
        setServerError(out.error ?? "Je bericht kon niet worden verstuurd. Controleer de velden en probeer het opnieuw.");
        setStatus("error");
      }
    } catch {
      setServerError("Geen verbinding. Controleer je internet en probeer het opnieuw.");
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[1.75rem] bg-shell p-8 focus:outline-none">
        <p className="eyebrow text-clay">Verstuurd</p>
        <p className="mt-3 font-extrabold tracking-[-0.04em] text-3xl text-ink">Bedankt voor je bericht.</p>
        <p className="mt-4 text-moss">We lezen alles en reageren zo snel mogelijk op het e-mailadres dat je hebt opgegeven.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 min-h-11 font-semibold text-ink underline underline-offset-4 hover:underline">
          Nog een bericht sturen
        </button>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-clay">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof FieldErrors) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="contactform-title" className="rounded-[1.75rem] bg-shell p-6 sm:p-8">
      <h2 id="contactform-title" className="font-extrabold tracking-[-0.04em] text-2xl text-ink">
        Stuur een bericht
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-semibold text-ink">
            Naam
          </label>
          <input id="cf-name" name="name" autoComplete="name" required maxLength={LIMITS.name} className={field} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className="text-sm font-semibold text-ink">
            E-mailadres
          </label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={LIMITS.email} className={field} {...a11y("email")} />
          {err("email")}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="cf-topic" className="text-sm font-semibold text-ink">
          Onderwerp
        </label>
        <select id="cf-topic" name="topic" defaultValue={initialTopic ?? contactTopics[0]} className={field} {...a11y("topic")}>
          {contactTopics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {err("topic")}
      </div>
      <div className="mt-5">
        <label htmlFor="cf-message" className="text-sm font-semibold text-ink">
          Bericht
        </label>
        <textarea id="cf-message" name="message" rows={6} required maxLength={LIMITS.message} className={`${field} resize-y`} {...a11y("message")} />
        {err("message")}
      </div>
      {/* Honeypot voor bots: onzichtbaar en niet bereikbaar met toetsenbord of screenreader. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="mt-5 text-sm leading-relaxed text-moss">
        We gebruiken je gegevens alleen om je te antwoorden. Lees meer in onze{" "}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-clay">
          privacyverklaring
        </Link>
        .
      </p>
      <div ref={statusRef} tabIndex={-1} role="alert" className="focus:outline-none">
        {serverError ? <p className="mt-5 rounded-lg border border-clay/40 bg-white p-4 text-sm text-ink">{serverError}</p> : null}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-6 inline-flex min-h-12 items-center gap-3 rounded-2xl bg-coral px-7 text-lg font-bold text-ink transition-colors hover:bg-coral-hover disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? "Versturen…" : "Verstuur bericht"}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
