import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { Breadcrumbs } from "@/components/ui/BookingActions";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Terms & Conditions | JUNED TRAVELS",
  description:
    "General service terms and conditions for chauffeur-driven cab inquiries, fares, tolls, and travel with JUNED TRAVELS.",
  alternates: { canonical: "/terms-and-conditions" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Terms & Conditions" }];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="text-hero-title font-extrabold">Terms &amp; Conditions</h1>
          <p className="mt-2 text-sm text-[#C5CBD3]">{SITE_CONFIG.businessName} • {SITE_CONFIG.domain}</p>
        </div>
      </section>

      <section className="py-12 sm:py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-[#334155] leading-relaxed">
          <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-4 flex items-start gap-3 text-sm text-[#9A3412]">
            <Info className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
            <p>{SITE_CONFIG.legalStatusNote}</p>
          </div>

          <h2 className="text-xl font-extrabold text-[#071C35]">1. Booking Confirmation</h2>
          <p>
            All cab inquiries made via phone (+91 88620 80220) or WhatsApp are subject to actual
            vehicle availability, pickup location verification, and route confirmation by{" "}
            {SITE_CONFIG.businessName}.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">2. Quotations &amp; Additional Charges</h2>
          <p>
            Estimated distances and journey times shown on the website are indicative. Confirmed
            quotations clearly state package limits, minimum daily kilometres (where applicable),
            extra kilometre/hour charges, driver allowance, night charges, highway tolls, parking
            fees, and interstate border taxes/permits.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">3. Passenger Capacity &amp; Local Rules</h2>
          <p>
            Passengers must adhere to registered seating capacity and luggage limits for vehicle
            safety. Entry into restricted or vehicle-free areas (such as Matheran beyond Dasturi
            Naka) follows applicable municipal and traffic regulations.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">4. Contact</h2>
          <p>
            Address: {SITE_CONFIG.address.full}. Email:{" "}
            <a href={SITE_CONFIG.emailHref} className="text-[#D94B08] font-semibold underline">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
