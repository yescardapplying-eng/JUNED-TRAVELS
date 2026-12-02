"use client";

import Link from "next/link";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
  delayIndex?: number;
}

export function ServiceCard({ service, delayIndex = 0 }: ServiceCardProps) {
  const waHref = getWhatsAppHref(
    service.slug === "airport-pickup-drop"
      ? { type: "airport" }
      : { type: "service", serviceName: service.shortTitle }
  );

  return (
    <article
      data-reveal="up"
      data-reveal-delay={String(Math.min(delayIndex, 5) * 85)}
      className="jt-card group rounded-2xl overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-video w-full overflow-hidden bg-[#071C35]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="jt-card-img object-cover"
          />
          <div className="absolute top-3 left-3">
            <BrandIcon name={service.iconKey} size={34} />
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#D94B08]">
            {service.tagline}
          </p>
          <h3 className="text-xl font-extrabold text-[#071C35] mt-1">{service.shortTitle}</h3>
          <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">{service.summary}</p>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-2 flex flex-wrap gap-2.5">
        <Link
          href={`/services/${service.slug}`}
          className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#071C35] text-[#071C35] hover:bg-[#071C35] hover:text-white font-semibold text-sm py-2.5 px-3.5 transition-colors"
        >
          <span>Explore Service</span>
          <ArrowRight className="w-4 h-4 jt-cta-arrow" aria-hidden="true" />
        </Link>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("whatsapp_click", {
              context: "service_card",
              label: service.shortTitle,
            })
          }
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-bold text-sm py-2.5 px-3.5 transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Quote</span>
        </a>
      </div>
    </article>
  );
}
