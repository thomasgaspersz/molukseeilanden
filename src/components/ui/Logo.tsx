export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 76 50" aria-hidden="true" className={className}>
      <path d="M17.5 25.500a23 23 0 0 1 46-1.500c-8 4-14 2-22-1.5-9-4-16-3-24 3Z" style={{ fill: "var(--color-sun)" }} />
      <path d="M0 34c9-1 13-3 19-6.5 8-4.5 15-3 23 1 10 5 17 6 34 1.5-14 8-26 8-37 3-8-3.7-13-4-19-.500C14 36 8 37 0 34ZM8 47c7-1 10-3 15-6 7-4 13-3 20 .5 8 4 13 4.5 23 1.5-9 6.5-18 7.5-26 3.5-7-3.5-11-3.5-16-.5-5 3.2-10 3.5-16 1Z" style={{ fill: "var(--color-coral)" }} />
    </svg>
  );
}

/** Logo (keuze eigenaar): zon met koralen golven, "Molukse" vet en "eilanden" in de schuine serif en in koraal (#ef7c61). */
export function Logo() {
  return (
    <span className="flex items-center gap-[min(0.55rem,2.2vw)]">
      <LogoMark className="h-[min(2.1rem,8.4vw)] w-auto shrink-0 lg:h-[calc(var(--u)*47)]" />
      <span className="relative top-[0.08em] text-[min(1.45rem,5.5vw)] leading-none font-black tracking-[-0.045em] whitespace-nowrap lg:text-[max(1.3rem,calc(var(--u)*41))]">
        Molukse
        <span className="ml-[0.03em] font-serif text-[1.14em] font-medium tracking-[-0.035em] italic">
          <span data-logotype className="text-coral">eilanden</span>
          <span className="text-[0.62em]">.nl</span>
        </span>
      </span>
    </span>
  );
}
