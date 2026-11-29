import { buildProfessionalServiceJsonLd } from "@/lib/metadata";

export function JsonLd() {
  const schema = buildProfessionalServiceJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
