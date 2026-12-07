import { clinic, booking, type Treatment } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

const address = {
  "@type": "PostalAddress",
  streetAddress: "Unit 36, Waters Edge Business Park, Modwen Road",
  addressLocality: "Salford",
  addressRegion: "Greater Manchester",
  postalCode: clinic.postcode,
  addressCountry: "GB",
};

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${siteUrl}/#clinic`,
    name: clinic.name,
    legalName: clinic.legalName,
    image: `${siteUrl}/images/injectox-social-share.jpg`,
    address,
    url: siteUrl,
    telephone: clinic.phone,
    areaServed: clinic.areas,
    priceRange: "££",
    openingHoursSpecification: clinic.openingHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${hours}`,
      opens: "12:00",
      closes: "18:00",
    })),
    sameAs: [booking.instagram],
  };
  return <JsonLd data={schema} />;
}

export function BreadcrumbSchema({ items }: { items: ReadonlyArray<{ name: string; path: string }> }) {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, siteUrl).href,
    })),
  }} />;
}

export function TreatmentSchema({ treatment }: { treatment: Treatment }) {
  const path = `/treatments/${treatment.slug}`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: treatment.name,
    description: treatment.intro,
    provider: { "@id": `${siteUrl}/#clinic` },
    areaServed: clinic.areas,
    offers: { "@type": "Offer", priceCurrency: "GBP", price: treatment.price, url: `${siteUrl}/treatments/${treatment.slug}` },
  };
  return <><BreadcrumbSchema items={[{ name: "Treatments", path: "/treatments" }, { name: treatment.name, path }]} /><JsonLd data={service} /></>;
}
