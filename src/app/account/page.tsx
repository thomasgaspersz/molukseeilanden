import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata({ title: "Account", description: "Accounts zijn er nog niet. Je favorieten bewaar je zonder in te loggen op je eigen apparaat.", path: "/account" }),
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ label: "Account" }]} title="Geen account nodig." lead="Accounts zijn er nog niet. Je favorieten bewaar je gewoon op dit apparaat." />
      <div className="wrap prose-page pt-10 lg:pt-14">
        <p><Link href="/favorieten">Bekijk je favorieten</Link></p>
      </div>
    </>
  );
}
