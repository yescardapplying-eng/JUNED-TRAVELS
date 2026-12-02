"use client";

import { useState } from "react";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { trackConversionEvent } from "@/lib/analytics";

export function LazyMapPreview() {
  const [mapLoaded, setMapLoaded] = useState(false);

  const embedUrl =
    SITE_CONFIG.googleMapsEmbedUrl ||
    `https://maps.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.address.full)}&output=embed`;

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-sm">
      <div className="p-5 sm:p-6 bg-[#071C35] text-white flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-bold text-base sm:text-lg">{SITE_CONFIG.businessName}</h3>
            <p className="text-xs sm:text-sm text-[#C5CBD3] mt-0.5">{SITE_CONFIG.address.full}</p>
          </div>
        </div>
        <a
          href={SITE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("directions_click", {
              context: "contact_map_header",
              label: "Get Directions",
            })
          }
          className="inline-flex items-center gap-2 rounded-lg bg-[#F56B16] hover:bg-[#D94B08] text-white font-semibold text-sm px-4 py-2.5 transition-colors"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Get Directions</span>
        </a>
      </div>

      {!mapLoaded ? (
        <div className="p-8 sm:p-10 bg-[#F4F6F9] text-center flex flex-col items-center justify-center min-h-[260px]">
          <div className="w-14 h-14 rounded-full bg-[#071C35] text-[#F56B16] flex items-center justify-center mb-4">
            <MapPin className="w-7 h-7" aria-hidden="true" />
          </div>
          <p className="font-bold text-[#071C35] text-base sm:text-lg">
            Interactive Map Preview — Wakanpada, Nalasopara East
          </p>
          <p className="text-sm text-[#64748B] mt-1 max-w-md">
            Plus Code: <span className="font-semibold text-[#101828]">{SITE_CONFIG.address.plusCode}</span>{" "}
            • Load the interactive Google Map on demand for fast page performance.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setMapLoaded(true)}
              className="rounded-lg bg-[#071C35] hover:bg-[#10365C] text-white font-semibold text-sm px-5 py-2.5 transition-colors cursor-pointer"
            >
              Load Interactive Map
            </button>
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#071C35] text-[#071C35] font-semibold text-sm px-4 py-2.5 transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : (
        <div className="relative w-full h-[340px] bg-[#F4F6F9]">
          <iframe
            title="JUNED TRAVELS Location — Wakanpada, Nalasopara East"
            src={embedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}
