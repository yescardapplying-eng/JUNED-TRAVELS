"use client";

import Link from "next/link";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";
import type { FleetVehicle } from "@/types";

interface FleetCardProps {
  vehicle: FleetVehicle;
  delayIndex?: number;
}

export function FleetCard({ vehicle, delayIndex = 0 }: FleetCardProps) {
  const waHref = getWhatsAppHref({ type: "vehicle", vehicleName: vehicle.name });

  return (
    <article
      data-reveal="up"
      data-reveal-delay={String(Math.min(delayIndex, 5) * 90)}
      className="jt-card group rounded-2xl overflow-hidden flex flex-col justify-between"
    >
      <div>
        {/* Studio Image Container */}
        <div className="relative aspect-[4/3] w-full bg-white border-b border-[#E2E8F0] overflow-hidden">
          <Image
            src={vehicle.image}
            alt={vehicle.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="jt-card-img object-contain p-3"
          />
          <span className="absolute top-3 left-3 rounded-full bg-[#071C35] text-white text-xs font-semibold px-3 py-1">
            {vehicle.category}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="text-xl font-extrabold text-[#071C35]">{vehicle.name}</h3>

          {/* Colorful Animated Feature Specs */}
          <div className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#334155]">
            <div className="flex items-center gap-2.5">
              <BrandIcon name="passengers" size={24} />
              <span>{vehicle.passengerCapacity}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <BrandIcon name="luggage" size={24} />
              <span>{vehicle.luggageGuidance}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <BrandIcon name="ac" size={24} />
              <span>{vehicle.acStatus}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <BrandIcon name="pricing" size={24} />
              <span className="font-semibold text-[#D94B08]">{vehicle.fareDisplayLabel}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
              Suitable For
            </p>
            <ul className="space-y-1 text-xs sm:text-sm text-[#475569]">
              {vehicle.suitableFor.map((use) => (
                <li key={use} className="flex items-start gap-2">
                  <span className="text-[#F56B16] font-bold">•</span>
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 flex flex-col sm:flex-row gap-2.5">
        <Link
          href={`/fleet/${vehicle.slug}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#071C35] text-[#071C35] hover:bg-[#071C35] hover:text-white font-semibold text-sm py-2.5 px-4 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 jt-cta-arrow" aria-hidden="true" />
        </Link>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("whatsapp_click", {
              context: "fleet_card",
              label: vehicle.name,
            })
          }
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-bold text-sm py-2.5 px-4 transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Book {vehicle.shortName}</span>
        </a>
      </div>
    </article>
  );
}
