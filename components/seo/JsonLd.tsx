import { SITE_CONFIG } from "@/content/business/site-config";
import type { BreadcrumbItem } from "@/types";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TaxiService"],
    "@id": `${SITE_CONFIG.domain}/#business`,
    name: SITE_CONFIG.businessName,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}${SITE_CONFIG.brandAssets.logoPng}`,
    image: `${SITE_CONFIG.domain}${SITE_CONFIG.brandAssets.ogImage}`,
    telephone: SITE_CONFIG.phoneRaw,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE_CONFIG.address.plusCode}, ${SITE_CONFIG.address.locality}`,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Nalasopara" },
      { "@type": "City", name: "Vasai-Virar" },
      { "@type": "AdministrativeArea", name: "Palghar" },
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Thane" },
      { "@type": "State", name: "Maharashtra" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phoneRaw,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.businessName,
    url: SITE_CONFIG.domain,
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_CONFIG.domain}${item.href}` } : {}),
    })),
  };
}
