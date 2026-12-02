import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MessageCircle, Mail, MapPin, Clock, Navigation, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { CONTACT_FAQS } from "@/content/faqs/page-faqs";
import { SERVICES_DATA } from "@/content/services/services-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { LazyMapPreview } from "@/components/contact/LazyMapPreview";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getWhatsAppHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact JUNED TRAVELS | Nalasopara East Cab Booking & Directions",
  description:
    "Contact JUNED TRAVELS by phone (+91 88620 80220), WhatsApp, or email (info@junedtravels.in). Located at CVJ9+HVM, Wakanpada, Nalasopara East, Vasai-Virar.",
  alternates: { canonical: "/contact" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Contact Us" }];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Direct Booking — No Forms Required
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">Contact {SITE_CONFIG.businessName}</h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Connect directly with our team by phone call, WhatsApp, or email for immediate vehicle
            availability, fare quotations, and pickup confirmation.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Channels (No Form) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-[#071C35]">
                  {SITE_CONFIG.businessName}
                </h2>
                <p className="text-xs font-bold uppercase tracking-widest text-[#D94B08] mt-1">
                  {SITE_CONFIG.tagline}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#071C35]">Phone &amp; WhatsApp Number</p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-[#10365C] font-semibold hover:text-[#D94B08]"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#071C35]">Email Address</p>
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="text-[#10365C] font-semibold hover:text-[#D94B08] break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#071C35]">Business Address</p>
                    <p className="text-[#475569]">{SITE_CONFIG.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#071C35]">Operating &amp; Booking Confirmation</p>
                    <p className="text-[#475569]">{SITE_CONFIG.operatingHoursNote}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <BookingButtons
                  intent={{ type: "general" }}
                  context="contact_card"
                  whatsappLabel="Chat on WhatsApp"
                  callLabel={`Call ${SITE_CONFIG.phoneDisplay}`}
                  stackOnMobile
                />
                <div className="flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#071C35] text-[#071C35] font-semibold text-sm px-4 py-2.5 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                  </a>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#071C35] text-[#071C35] font-semibold text-sm px-4 py-2.5 transition-colors"
                  >
                    <Navigation className="w-4 h-4 text-[#F56B16]" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h3 className="font-extrabold text-[#071C35] text-base">Service Coverage</h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                {SITE_CONFIG.serviceCoverageSummary} Priority local pickups operate from Wakanpada,
                Nalasopara East, Vasai East &amp; West, Virar, Naigaon, Palghar, Mira-Bhayandar,
                Thane, and Mumbai.
              </p>
              <div className="mt-4">
                <a
                  href={getWhatsAppHref({ type: "general" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm Pickup Availability on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Lightweight Lazy-Loaded Google Maps Preview */}
          <div className="lg:col-span-6 space-y-6">
            <LazyMapPreview />

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-base mb-3">
                Quick Links to Services &amp; Vehicles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                    Popular Services
                  </p>
                  <ul className="space-y-1.5">
                    {SERVICES_DATA.slice(0, 5).map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="inline-flex items-center gap-1 text-[#071C35] hover:text-[#D94B08] font-medium"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                          <span>{s.shortTitle}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                    Available Fleet
                  </p>
                  <ul className="space-y-1.5">
                    {FLEET_VEHICLES.map((v) => (
                      <li key={v.slug}>
                        <Link
                          href={`/fleet/${v.slug}`}
                          className="inline-flex items-center gap-1 text-[#071C35] hover:text-[#D94B08] font-medium"
                        >
                          <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                          <span>{v.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={CONTACT_FAQS} heading="Contact & Booking FAQs" />
        </div>
      </section>
    </>
  );
}
