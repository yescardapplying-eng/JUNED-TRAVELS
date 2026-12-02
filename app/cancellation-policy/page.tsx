import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Cancellation & Rescheduling Policy | JUNED TRAVELS",
  description:
    "Cancellation and trip rescheduling guidance for confirmed JUNED TRAVELS cab bookings.",
  alternates: { canonical: "/cancellation-policy" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Cancellation Policy" }];

export default function CancellationPolicyPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="text-hero-title font-extrabold">Cancellation &amp; Rescheduling Policy</h1>
          <p className="mt-2 text-sm text-[#C5CBD3]">{SITE_CONFIG.businessName} • {SITE_CONFIG.domain}</p>
        </div>
      </section>

      <section className="py-12 sm:py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-[#334155] leading-relaxed">
          <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-4 flex items-start gap-3 text-sm text-[#9A3412]">
            <Info className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
            <p>{SITE_CONFIG.legalStatusNote}</p>
          </div>

          <h2 className="text-xl font-extrabold text-[#071C35]">1. How to Cancel or Reschedule</h2>
          <p>
            If your travel plan changes, please notify {SITE_CONFIG.businessName} as early as
            possible by calling {SITE_CONFIG.phoneDisplay} or messaging us on WhatsApp.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">2. Dispatch &amp; Advance Booking Terms</h2>
          <p>
            Exact cancellation fee windows (if a vehicle has already been dispatched or held with an
            advance booking deposit for outstation/group vehicles) are communicated clearly at the
            time your booking is confirmed.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">3. Flight Delays &amp; Schedule Shifts</h2>
          <p>
            For airport pickup bookings, share flight delay updates promptly on WhatsApp so
            scheduling adjustments and waiting rules can be coordinated smoothly.
          </p>

          <div className="pt-4">
            <BookingButtons intent={{ type: "general" }} context="cancellation_policy" />
          </div>
        </div>
      </section>
    </>
  );
}
