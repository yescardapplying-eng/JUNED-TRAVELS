import type { Metadata } from "next";
import { HOMEPAGE_FAQS, ABOUT_FAQS, CONTACT_FAQS } from "@/content/faqs/page-faqs";
import { PRICING_FAQS } from "@/content/pricing/rates";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs) | JUNED TRAVELS",
  description:
    "Answers to common questions about JUNED TRAVELS cab bookings, Mumbai Airport pickups, outstation charges, fleet seating, and cancellations.",
  alternates: { canonical: "/faqs" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "FAQs" }];

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Help &amp; Guidance
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">Frequently Asked Questions</h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Find clear answers about booking by phone or WhatsApp, vehicle capacity, airport
            transfers, and transparent outstation fare terms.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          <FaqAccordion items={HOMEPAGE_FAQS} heading="General Cab Booking FAQs" />
          <FaqAccordion items={PRICING_FAQS} heading="Pricing & Charge Transparency FAQs" />
          <FaqAccordion items={[...ABOUT_FAQS, ...CONTACT_FAQS]} heading="Operations & Contact FAQs" />

          <div className="rounded-2xl bg-[#071C35] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold">Still Have a Route or Vehicle Question?</h2>
              <p className="text-sm text-[#C5CBD3] mt-1">
                Call or WhatsApp JUNED TRAVELS directly for immediate clarification.
              </p>
            </div>
            <BookingButtons intent={{ type: "general" }} context="faqs_page" />
          </div>
        </div>
      </section>
    </>
  );
}
