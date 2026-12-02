"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { trackConversionEvent } from "@/lib/analytics";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Pricing & Packages", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Customer Reviews", href: "/reviews" },
  { label: "Travel Blogs", href: "/blogs" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Local Cab Service", href: "/services/local-cab-service" },
  { label: "Outstation Cab Service", href: "/services/outstation-cab-service" },
  { label: "Airport Pickup & Drop", href: "/services/airport-pickup-drop" },
  { label: "One-Way Cabs", href: "/services/one-way-cab" },
  { label: "Round-Trip Cabs", href: "/services/round-trip-cab" },
  { label: "Hourly Car Rental", href: "/services/hourly-car-rental" },
  { label: "Corporate Travel", href: "/services/corporate-travel" },
  { label: "Family & Group Travel", href: "/services/family-group-travel" },
  { label: "Pilgrimage Travel", href: "/services/pilgrimage-travel" },
];

const CORE_SERVICE_AREAS = [
  { label: "Wakanpada", href: "/locations/wakanpada" },
  { label: "Nalasopara East", href: "/locations/nalasopara-east" },
  { label: "Nalasopara West", href: "/locations/nalasopara-west" },
  { label: "Vasai East", href: "/locations/vasai-east" },
  { label: "Vasai West", href: "/locations/vasai-west" },
  { label: "Virar", href: "/locations/virar" },
  { label: "Naigaon", href: "/locations/naigaon" },
  { label: "Palghar", href: "/locations/palghar" },
  { label: "Mira Road", href: "/locations/mira-road" },
  { label: "Thane", href: "/locations/thane" },
];

export function Footer() {
  return (
    <footer className="bg-[#071C35] text-[#F5F5F5] border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* 4-Column Desktop Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block py-1">
              <Image
                src={SITE_CONFIG.brandAssets.logoWebp}
                alt="JUNED TRAVELS — Your Journey Starts Here"
                width={210}
                height={70}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#F56B16]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#C5CBD3] leading-relaxed">
              Chauffeur-driven cab rentals, Mumbai Airport transfers, and Maharashtra &amp; Pan-India
              outstation travel operating from Wakanpada, Nalasopara East.
            </p>
            {SITE_CONFIG.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-1">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#C5CBD3] hover:text-white underline"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#C5CBD3] hover:text-[#F56B16] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#C5CBD3] hover:text-[#F56B16] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Information */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-3.5 text-sm text-[#C5CBD3]">
              <p className="font-bold text-white">{SITE_CONFIG.businessName}</p>
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() =>
                    trackConversionEvent("phone_click", { context: "footer", label: "Footer Phone" })
                  }
                  className="inline-flex items-center gap-2 hover:text-[#F56B16] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F56B16] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.emailHref}
                  onClick={() =>
                    trackConversionEvent("email_click", { context: "footer", label: "Footer Email" })
                  }
                  className="inline-flex items-center gap-2 hover:text-[#F56B16] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#F56B16] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </p>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F56B16] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{SITE_CONFIG.address.full}</p>
              </div>
              <p>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent("directions_click", {
                      context: "footer",
                      label: "Footer Get Directions",
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[#F56B16] hover:text-white font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions on Google Maps</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Concise Service Area Strip (no keyword stuffing) */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#C5CBD3]">
            <span className="font-semibold text-white">Key Service Areas:</span>
            {CORE_SERVICE_AREAS.map((area, idx) => (
              <span key={area.href} className="inline-flex items-center gap-3">
                <Link href={area.href} className="hover:text-[#F56B16] transition-colors">
                  {area.label}
                </Link>
                {idx < CORE_SERVICE_AREAS.length - 1 && (
                  <span className="text-white/25" aria-hidden="true">
                    •
                  </span>
                )}
              </span>
            ))}
            <Link
              href="/locations"
              className="text-[#F56B16] hover:text-white font-semibold ml-1 underline underline-offset-4"
            >
              View Complete Maharashtra Coverage →
            </Link>
          </div>
        </div>

        {/* Legal Links + Copyright + NOR WEB Developer Credit */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#C5CBD3]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <Link href="/cancellation-policy" className="hover:text-white transition-colors">
              Cancellation Policy
            </Link>
          </div>

          <p className="text-center">© 2026 JUNED TRAVELS. All Rights Reserved.</p>

          <p className="text-center md:text-right">
            {SITE_CONFIG.developerCredit.prefix}{" "}
            <a
              href={SITE_CONFIG.developerCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-block font-bold text-[#F56B16] hover:text-white transition-colors relative"
            >
              <span>{SITE_CONFIG.developerCredit.name}</span>
              <span className="block h-[1.5px] w-full bg-[#F56B16] scale-x-75 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
