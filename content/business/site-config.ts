export const SITE_CONFIG = {
  businessName: "JUNED TRAVELS",
  tagline: "YOUR JOURNEY STARTS HERE",
  domain: "https://junedtravels.in",
  email: "info@junedtravels.in",
  emailHref: "mailto:info@junedtravels.in",
  phoneDisplay: "+91 88620 80220",
  phoneRaw: "+918862080220",
  phoneHref: "tel:+918862080220",
  whatsappDigits: "918862080220",
  whatsappBaseUrl: "https://wa.me/918862080220",
  address: {
    plusCode: "CVJ9+HVM",
    locality: "Wakanpada, Nalasopara East",
    city: "Vasai-Virar",
    state: "Maharashtra",
    postalCode: "401208",
    country: "India",
    full: "CVJ9+HVM, Wakanpada, Nalasopara East, Vasai-Virar, Maharashtra 401208, India",
  },
  businessCategory:
    "Cab Rental, Taxi Service, Car Rental with Driver, Airport Transfers and Outstation Travel",
  serviceCoverageSummary:
    "Maharashtra and Pan India, subject to actual pickup availability and route confirmation.",
  operatingHoursNote:
    "Advance & on-demand cab bookings confirmed via phone and WhatsApp (confirm exact pickup slot prior to travel).",
  confirmed24x7: process.env.NEXT_PUBLIC_CONFIRMED_24_7 === "true",
  showPublicAddress: process.env.NEXT_PUBLIC_SHOW_PUBLIC_ADDRESS !== "false",
  googleMapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
    "https://www.google.com/maps/search/?api=1&query=CVJ9%2BHVM+Wakanpada+Nalasopara+East+Vasai-Virar+Maharashtra+401208+India",
  googleMapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "",
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || "",
  brandAssets: {
    logoWebp: "/brand/juned-travels-logo.webp",
    logoPng: "/brand/juned-travels-logo.png",
    icon512: "/brand/icon-512.png",
    ogImage: "/images/og/juned-travels-share.svg",
  },
  developerCredit: {
    prefix: "Designed by",
    name: "NOR WEB",
    url: "https://norweb.in",
  },
  legalStatusNote:
    "Policy draft prepared for JUNED TRAVELS — verify final terms with the business owner before commercial publication.",
  socialLinks: [] as { label: string; href: string }[],
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "",
    googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
} as const;

export const HOMEPAGE_SEO = {
  title: "Cab Service in Nalasopara, Vasai & Virar | JUNED TRAVELS",
  description:
    "Book local, airport and outstation cabs with JUNED TRAVELS in Nalasopara, Vasai-Virar and across Maharashtra. Explore vehicles and call +91 88620 80220 for a fare quote.",
  h1: "Reliable Cab Service in Nalasopara, Vasai-Virar & Across India",
};
