/** Structured data. Alleen gebruiken voor gegevens die ook echt op de pagina staan. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify + escapen van "<" voorkomt het afbreken van de scripttag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
