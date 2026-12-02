"use client";

import Link from "next/link";
import { Phone, MessageCircle, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { getWhatsAppHref, type WhatsAppIntent } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";
import type { BreadcrumbItem } from "@/types";

interface BookingButtonsProps {
  intent?: WhatsAppIntent;
  context?: string;
  whatsappLabel?: string;
  callLabel?: string;
  size?: "sm" | "md" | "lg";
  stackOnMobile?: boolean;
  className?: string;
}

export function BookingButtons({
  intent = { type: "general" },
  context = "cta",
  whatsappLabel = "Book on WhatsApp",
  callLabel = `Call ${SITE_CONFIG.phoneDisplay}`,
  size = "md",
  stackOnMobile = false,
  className = "",
}: BookingButtonsProps) {
  const waHref = getWhatsAppHref(intent);
  const sizeClasses =
    size === "sm"
      ? "px-3.5 py-2 text-xs sm:text-sm"
      : size === "lg"
      ? "px-6 py-3.5 text-base"
      : "px-5 py-3 text-sm sm:text-base";

  return (
    <div
      className={`flex ${
        stackOnMobile ? "flex-col sm:flex-row" : "flex-wrap"
      } items-stretch sm:items-center gap-3 ${className}`}
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackConversionEvent("whatsapp_click", {
            context,
            label: whatsappLabel,
          })
        }
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${sizeClasses}`}
      >
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
        <span>{whatsappLabel}</span>
      </a>

      <a
        href={SITE_CONFIG.phoneHref}
        onClick={() =>
          trackConversionEvent("phone_click", {
            context,
            label: callLabel,
          })
        }
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#F56B16] hover:bg-[#D94B08] text-white font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${sizeClasses}`}
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
        <span>{callLabel}</span>
      </a>
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl";
  return (
    <div className={`${alignClass} ${className}`} data-reveal="up">
      {eyebrow && (
        <p
          className={`text-xs sm:text-sm font-bold uppercase tracking-[0.14em] mb-2 ${
            light ? "text-[#F56B16]" : "text-[#D94B08]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-section-title font-extrabold tracking-tight ${
          light ? "text-white" : "text-[#071C35]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-base sm:text-lg leading-relaxed ${
            light ? "text-[#C5CBD3]" : "text-[#64748B]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5 min-w-0">
              {index > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${light ? "text-[#C5CBD3]/70" : "text-[#64748B]"}`}
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors hover:underline ${
                    light ? "text-[#C5CBD3] hover:text-white" : "text-[#64748B] hover:text-[#071C35]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={`font-medium truncate max-w-[260px] sm:max-w-none ${
                    light ? "text-white" : "text-[#071C35]"
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PricingBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] border border-[#FDBA74]/60 px-3 py-1 text-xs font-semibold text-[#D94B08]">
      {label}
    </span>
  );
}
