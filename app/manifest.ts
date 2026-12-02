import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/business/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.businessName} — ${SITE_CONFIG.tagline}`,
    short_name: SITE_CONFIG.businessName,
    description:
      "Chauffeur-driven cab rental, Mumbai Airport transfers, and Maharashtra & Pan-India outstation travel from Nalasopara East, Vasai-Virar.",
    start_url: "/",
    display: "standalone",
    background_color: "#071C35",
    theme_color: "#071C35",
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
