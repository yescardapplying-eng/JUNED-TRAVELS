"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { SERVICES_DATA } from "@/content/services/services-data";
import { PUBLISHED_ROUTES } from "@/content/routes/routes-data";
import { PUBLISHED_LOCATIONS } from "@/content/locations/local-areas-data";
import { PUBLISHED_DESTINATIONS } from "@/content/destinations/destinations-data";
import { getWhatsAppHref, type WhatsAppIntent } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

export function FloatingContactActions() {
  const pathname = usePathname();

  const intent: WhatsAppIntent = useMemo(() => {
    if (pathname.startsWith("/fleet/")) {
      const slug = pathname.replace("/fleet/", "");
      const v = FLEET_VEHICLES.find((item) => item.slug === slug);
      if (v) return { type: "vehicle", vehicleName: v.name };
    }
    if (pathname.startsWith("/routes/")) {
      const slug = pathname.replace("/routes/", "");
      const r = PUBLISHED_ROUTES.find((item) => item.slug === slug);
      if (r) return { type: "route", origin: r.origin, destination: r.destination };
    }
    if (pathname === "/services/airport-pickup-drop") {
      return { type: "airport" };
    }
    if (pathname.startsWith("/services/")) {
      const slug = pathname.replace("/services/", "");
      const s = SERVICES_DATA.find((item) => item.slug === slug);
      if (s) return { type: "service", serviceName: s.shortTitle };
    }
    if (pathname.startsWith("/locations/")) {
      const slug = pathname.replace("/locations/", "");
      const l = PUBLISHED_LOCATIONS.find((item) => item.slug === slug);
      if (l) return { type: "location", areaName: l.name };
    }
    if (pathname.startsWith("/destinations/")) {
      const slug = pathname.replace("/destinations/", "");
      const d = PUBLISHED_DESTINATIONS.find((item) => item.slug === slug);
      if (d) return { type: "destination", destinationName: d.name };
    }
    if (pathname === "/pricing") {
      return { type: "pricing" };
    }
    return { type: "general" };
  }, [pathname]);

  const waHref = getWhatsAppHref(intent);

  return (
    <>
      {/* Persistent Floating WhatsApp Button — positioned cleanly above mobile sticky bar */}
      <div className="fixed z-30 right-4 bottom-[84px] md:bottom-6 md:right-6">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${SITE_CONFIG.businessName} on WhatsApp (${SITE_CONFIG.phoneDisplay})`}
          onClick={() =>
            trackConversionEvent("whatsapp_click", {
              context: "floating_whatsapp",
              label: pathname,
            })
          }
          className="jt-wa-attention group flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1BA950] text-white p-3.5 md:px-4 md:py-3 shadow-xl transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-6 h-6 sm:w-7 sm:h-7 fill-white shrink-0"
            aria-hidden="true"
          >
            <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.46 1.71 6.4L3.09 29l6.75-1.77a12.76 12.76 0 0 0 6.17 1.59h.01c7.06 0 12.8-5.74 12.8-12.81 0-3.42-1.33-6.64-3.75-9.06A12.74 12.74 0 0 0 16.01 3.2Zm0 23.45h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.01 1.05 1.07-3.91-.25-.4a10.58 10.58 0 0 1-1.63-5.67c0-5.87 4.78-10.65 10.65-10.65 2.84 0 5.51 1.11 7.52 3.12a10.58 10.58 0 0 1 3.12 7.53c0 5.87-4.78 10.64-10.66 10.64Zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.53-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.31.16.21 2.25 3.44 5.45 4.82.76.33 1.35.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
          </svg>
          <span className="hidden md:inline text-sm font-bold text-[#071C35] pr-0.5">
            WhatsApp Cab Quote
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Contact Bar — Call Now + WhatsApp Booking */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#071C35]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5"
        style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          <a
            href={SITE_CONFIG.phoneHref}
            onClick={() =>
              trackConversionEvent("phone_click", {
                context: "mobile_sticky_bar",
                label: "Call Now",
              })
            }
            className="flex items-center justify-center gap-2 rounded-lg bg-[#F56B16] hover:bg-[#D94B08] text-white font-bold py-2.5 text-sm shadow-sm active:scale-[0.98]"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("whatsapp_click", {
                context: "mobile_sticky_bar",
                label: "WhatsApp Booking",
              })
            }
            className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-bold py-2.5 text-sm shadow-sm active:scale-[0.98]"
          >
            <svg viewBox="0 0 32 32" className="w-4 h-4 fill-[#071C35] shrink-0" aria-hidden="true">
              <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.46 1.71 6.4L3.09 29l6.75-1.77a12.76 12.76 0 0 0 6.17 1.59h.01c7.06 0 12.8-5.74 12.8-12.81 0-3.42-1.33-6.64-3.75-9.06A12.74 12.74 0 0 0 16.01 3.2Z" />
            </svg>
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </div>
    </>
  );
}
