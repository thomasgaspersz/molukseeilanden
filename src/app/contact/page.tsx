import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Stel je vraag over reizen naar de Molukse eilanden, meld een verblijf aan of geef een correctie door.",
  path: "/contact",
  image: "slow-mornings",
});

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact" }]} title="Zeg eens" accent="hallo." lead="Een vraag over je reis, een mooi adres of een foutje gezien? We horen het graag." />
      <div className="wrap grid gap-10 pt-12 lg:grid-cols-[7fr_4fr] lg:gap-16 lg:pt-16">
        <ContactForm />
        <div className="text-lg">
          <h2 className="text-3xl font-extrabold tracking-[-0.04em]">Liever mailen?</h2>
          <p className="mt-3">
            <a href={`mailto:${site.email}`} className="font-bold break-words underline underline-offset-4">{site.email}</a>
          </p>
        </div>
      </div>
    </>
  );
}
