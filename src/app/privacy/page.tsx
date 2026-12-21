import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({ title: "Privacy", description: "Hoe Molukseeilanden.nl omgaat met je gegevens: geen trackingcookies, geen accounts en favorieten die op je eigen apparaat blijven.", path: "/privacy" }),
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy" }]} title="Privacy, kort en duidelijk." lead="We volgen je niet en verkopen niets door." />
      <div className="wrap prose-page pt-10 lg:pt-14">
        <h2>Favorieten</h2>
        <p>Je favorieten staan in de lokale opslag van je browser. Ze worden niet naar ons verstuurd. Je verwijdert ze door het hartje uit te zetten of je browsergegevens te wissen.</p>
        <h2>Contactformulier</h2>
        <p>Stuur je een bericht, dan ontvangen we je naam, e-mailadres, onderwerp en bericht per e-mail. We gebruiken die alleen om je te antwoorden. Wil je dat we je bericht verwijderen? Laat het weten via hetzelfde formulier.</p>
        <h2>Cookies</h2>
        <p>Deze site plaatst zelf geen tracking- of advertentiecookies.</p>
        <h2>Hosting</h2>
        <p>De site draait op het netwerk van Cloudflare. Dat verwerkt technische gegevens, zoals je IP-adres, om pagina’s te tonen en misbruik tegen te gaan.</p>
        <p><Link href="/over-ons">Lees meer over deze site</Link></p>
      </div>
    </>
  );
}
