import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Info, MessageCircle, ArrowRight } from "lucide-react";
import {
  PRICING_CONFIG,
  PRICING_FAQS,
  PROPOSED_PLANNING_RATES,
  RENTAL_PACKAGE_TYPES,
  TRANSPARENT_CHARGE_COMPONENTS,
} from "@/content/pricing/rates";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { Breadcrumbs, BookingButtons, PricingBadge } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getWhatsAppHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Cab Pricing & Rental Packages | Transparent Fare Policy | JUNED TRAVELS",
  description:
    "Explore local hourly cab packages, airport transfers, one-way drops, and outstation rental pricing policies at JUNED TRAVELS. Call +91 88620 80220 for current fare quotes.",
  alternates: { canonical: "/pricing" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Pricing & Packages" }];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Transparent Pricing &amp; Packages
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Cab Rental Packages &amp; Fare Structure
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            {PRICING_CONFIG.quoteCallout}
          </p>
          <div className="mt-6">
            <BookingButtons
              intent={{ type: "pricing" }}
              context="pricing_hero"
              whatsappLabel="Request Latest Fare Quote"
            />
          </div>
        </div>
      </section>

      {/* Quote Status Notice when owner rate card approval is pending */}
      {!PRICING_CONFIG.isOwnerApproved && (
        <section className="bg-[#FFF7ED] border-b border-[#FDBA74] py-4">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-sm text-[#9A3412]">
            <Info className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Live Fare Notice:</strong> Standard rate tables are confirmed directly upon
              inquiry so you receive accurate, up-to-date pricing for your exact pickup area, route,
              and travel dates. <strong>{PRICING_CONFIG.unapprovedDisplayMessage}</strong>
            </p>
          </div>
        </section>
      )}

      {/* Package Categories */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35] mb-8">
            Rental Package Types
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RENTAL_PACKAGE_TYPES.map((pkg) => (
              <div key={pkg.id} className="jt-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <PricingBadge label={pkg.subtitle} />
                  <h3 className="text-xl font-extrabold text-[#071C35] mt-3">{pkg.title}</h3>
                  <p className="text-sm font-semibold text-[#64748B] mt-1">{pkg.applicableFor}</p>
                  <p className="text-sm sm:text-base text-[#475569] mt-3 leading-relaxed">
                    {pkg.howItWorks}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#D94B08]">{pkg.fareLabel}</span>
                  <a
                    href={getWhatsAppHref({ type: "pricing", packageName: pkg.whatsappPackageLabel })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-bold text-sm px-4 py-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive Vehicle Fare Matrix (mobile cards, desktop table — zero horizontal scroll) */}
      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35]">
            Vehicle-Wise Fare &amp; Package Inquiry Matrix
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] max-w-3xl">
            Compare available vehicle classes across local hourly slabs (4 Hr / 40 km, 8 Hr / 80 km,
            12 Hr / 120 km), airport drops, and outstation per-km travel.
          </p>

          {/* Mobile Card View */}
          <div className="mt-8 grid grid-cols-1 gap-4 md:hidden">
            {FLEET_VEHICLES.map((vehicle) => (
              <div key={vehicle.slug} className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-extrabold text-lg text-[#071C35]">{vehicle.name}</h3>
                  <span className="text-xs font-bold bg-[#071C35] text-white px-2.5 py-1 rounded-full">
                    {vehicle.category}
                  </span>
                </div>
                <p className="text-xs text-[#64748B]">{vehicle.passengerCapacity}</p>
                <div className="rounded-lg bg-[#F4F6F9] p-3 text-xs space-y-1.5 text-[#334155]">
                  <p>
                    <strong>Local Hourly (4/8/12 Hr):</strong>{" "}
                    {PRICING_CONFIG.isOwnerApproved
                      ? (() => {
                          const match = PROPOSED_PLANNING_RATES.localPackages.find(
                            (p) => p.vehicleSlug === vehicle.slug
                          );
                          return match
                            ? `${match.fourHrFortyKm} / ${match.eightHrEightyKm} / ${match.twelveHrOneTwentyKm}`
                            : PRICING_CONFIG.unapprovedDisplayMessage;
                        })()
                      : PRICING_CONFIG.unapprovedDisplayMessage}
                  </p>
                  <p>
                    <strong>Outstation Per-Km:</strong>{" "}
                    {PRICING_CONFIG.isOwnerApproved
                      ? (() => {
                          const match = PROPOSED_PLANNING_RATES.outstation.find(
                            (p) => p.vehicleSlug === vehicle.slug
                          );
                          return match ? `₹${match.proposedBasePerKmInr}/km` : "Quote on request";
                        })()
                      : PRICING_CONFIG.unapprovedDisplayMessage}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/fleet/${vehicle.slug}`}
                    className="flex-1 text-center rounded-lg border border-[#071C35] py-2 text-xs font-bold text-[#071C35]"
                  >
                    Vehicle Info
                  </Link>
                  <a
                    href={getWhatsAppHref({ type: "vehicle", vehicleName: vehicle.name })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center rounded-lg bg-[#25D366] py-2 text-xs font-bold text-[#071C35]"
                  >
                    Get Fare
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Responsive Table */}
          <div className="hidden md:block mt-8 rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#071C35] text-white text-sm">
                <tr>
                  <th className="py-4 px-5 font-bold">Vehicle Model</th>
                  <th className="py-4 px-5 font-bold">Category &amp; Seating</th>
                  <th className="py-4 px-5 font-bold">Local Packages (4/8/12 Hr)</th>
                  <th className="py-4 px-5 font-bold">Outstation / Airport</th>
                  <th className="py-4 px-5 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {FLEET_VEHICLES.map((vehicle) => {
                  const local = PROPOSED_PLANNING_RATES.localPackages.find(
                    (p) => p.vehicleSlug === vehicle.slug
                  );
                  const out = PROPOSED_PLANNING_RATES.outstation.find(
                    (p) => p.vehicleSlug === vehicle.slug
                  );
                  return (
                    <tr key={vehicle.slug} className="hover:bg-[#F8FAFC]">
                      <td className="py-4 px-5 font-bold text-[#071C35]">
                        <Link href={`/fleet/${vehicle.slug}`} className="hover:text-[#D94B08]">
                          {vehicle.name}
                        </Link>
                      </td>
                      <td className="py-4 px-5 text-[#475569]">
                        <p className="font-semibold text-[#101828]">{vehicle.category}</p>
                        <p className="text-xs text-[#64748B]">{vehicle.passengerCapacity}</p>
                      </td>
                      <td className="py-4 px-5 text-[#475569]">
                        {PRICING_CONFIG.isOwnerApproved && local
                          ? `${local.fourHrFortyKm} / ${local.eightHrEightyKm} / ${local.twelveHrOneTwentyKm}`
                          : PRICING_CONFIG.unapprovedDisplayMessage}
                      </td>
                      <td className="py-4 px-5 text-[#475569]">
                        {PRICING_CONFIG.isOwnerApproved && out
                          ? `₹${out.proposedBasePerKmInr}/km (plus tolls/batta)`
                          : PRICING_CONFIG.unapprovedDisplayMessage}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <a
                          href={getWhatsAppHref({ type: "vehicle", vehicleName: vehicle.name })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-bold text-xs px-3.5 py-2 transition-colors"
                        >
                          <span>Get Quote</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Transparent Charge Components */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35]">
            How Every Charge Is Disclosed Clearly
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#64748B] max-w-3xl">
            We distinguish clearly between estimated route ranges and confirmed trip quotations, and
            never hide mandatory charges.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRANSPARENT_CHARGE_COMPONENTS.map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-[#071C35] text-base">{item.title}</h3>
                    <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={PRICING_FAQS} heading="Pricing & Billing FAQs" />
        </div>
      </section>
    </>
  );
}
