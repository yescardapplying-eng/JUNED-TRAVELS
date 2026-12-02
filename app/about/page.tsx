import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { ABOUT_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About JUNED TRAVELS | Cab & Outstation Travel in Nalasopara East",
  description:
    "Learn about JUNED TRAVELS, a Nalasopara East, Vasai-Virar cab rental, airport transfer, and outstation travel provider serving Maharashtra and Pan India.",
  alternates: { canonical: "/about" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "About Us" }];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            {SITE_CONFIG.tagline}
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">About {SITE_CONFIG.businessName}</h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Based in Wakanpada, Nalasopara East, JUNED TRAVELS provides local cab rentals, Mumbai
            Airport pickup &amp; drop transfers, and outstation highway travel across Maharashtra
            and Pan India.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#071C35] p-8 sm:p-10 text-center">
              <Image
                src={SITE_CONFIG.brandAssets.logoWebp}
                alt="JUNED TRAVELS transparent logo"
                width={300}
                height={100}
                className="mx-auto w-full max-w-[260px] h-auto object-contain"
              />
              <div className="mt-6 pt-6 border-t border-white/15 text-left space-y-3 text-sm text-[#E2E8F0]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F56B16] shrink-0 mt-1" />
                  <span>{SITE_CONFIG.address.full}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#F56B16] shrink-0" />
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F56B16] shrink-0" />
                  <a href={SITE_CONFIG.emailHref} className="hover:text-white">
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[#334155] leading-relaxed">
            <h2 className="text-section-title font-extrabold text-[#071C35]">
              Direct, Accountable Cab Travel Without App Confusion
            </h2>
            <p>
              Finding a reliable cab for an early-morning Mumbai Airport flight, a family Shirdi
              pilgrimage, or a multi-day Maharashtra vacation from Nalasopara, Vasai, or Virar
              should not mean gambling on last-minute app cancellations or unclear surge pricing.
            </p>
            <p>
              JUNED TRAVELS emphasizes human coordination from inquiry to drop-off. You speak
              directly with our team via phone call or WhatsApp, confirm the exact vehicle model
              suited to your passenger count and suitcases, and receive transparent upfront fare
              terms—including distance rules, tolls, parking, and state permits.
            </p>
            <ul className="space-y-2.5 pt-2">
              {[
                "Business Category: Cab Rental, Taxi Service, Car Rental with Driver, Airport Transfers & Outstation Travel",
                "Primary Base: Wakanpada, Nalasopara East, Vasai-Virar, Maharashtra 401208",
                "Coverage: Local Vasai-Virar & Mumbai pickups; destination coverage across 36 Maharashtra districts & Pan India (subject to route confirmation)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <BookingButtons intent={{ type: "general" }} context="about_page" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap gap-4 justify-center">
          <Link href="/services" className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#E2E8F0] px-5 py-3 text-sm font-bold text-[#071C35] hover:border-[#F56B16]">
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/fleet" className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#E2E8F0] px-5 py-3 text-sm font-bold text-[#071C35] hover:border-[#F56B16]">
            <span>View Fleet Vehicles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/locations" className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#E2E8F0] px-5 py-3 text-sm font-bold text-[#071C35] hover:border-[#F56B16]">
            <span>Service Areas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={ABOUT_FAQS} heading="About JUNED TRAVELS — FAQs" />
        </div>
      </section>
    </>
  );
}
