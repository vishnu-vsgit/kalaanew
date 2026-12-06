import { PublicHomepage } from "@/components/PublicHomepage";
import { getConfirmedFallbackPayload } from "@/lib/defaults";

export default function HomePage() {
  const data = getConfirmedFallbackPayload();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || `https://${data.settings.domain}`;

  // Strictly confirmed structured data only (no geo coords, hours, ratings, or price ranges)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: data.settings.brand_name,
    legalName: data.settings.legal_name,
    description: data.settings.business_description,
    url: siteUrl,
    foundingDate: data.settings.establishment_date,
    founder: data.founder
      ? {
          "@type": "Person",
          name: data.founder.full_name,
          jobTitle: data.founder.role_title,
        }
      : undefined,
    email: data.settings.email,
    telephone: data.settings.phone.replace(/\s+/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Amrithasree House, Memuringodi Rd.",
      addressLocality: "Peravoor",
      postalCode: "670673",
      addressCountry: "IN",
    },
    sameAs: [data.settings.instagram_url],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PublicHomepage data={data} />
    </>
  );
}
