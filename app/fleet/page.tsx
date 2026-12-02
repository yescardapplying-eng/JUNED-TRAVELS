import type { Metadata } from "next";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { HOMEPAGE_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FleetCard } from "@/components/fleet/FleetCard";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Our Fleet | Wagon R, Dzire, Ertiga, Kia Carens, Innova Crysta & Tata Winger | JUNED TRAVELS",
  description:
    "Explore JUNED TRAVELS cab fleet in Nalasopara & Vasai-Virar: Maruti Wagon R, Dzire, Ertiga, Kia Carens, Toyota Innova Crysta & Tata Winger. Call +91 88620 80220.",
  alternates: { canonical: "/fleet" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Our Fleet" }];

export default function FleetPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Our Vehicle Fleet
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Well-Matched Vehicles for Local, Airport &amp; Outstation Trips
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Compare passenger seating guidance, luggage capacity, and recommended travel types
            across our six passenger categories. Images shown below are representative vehicle
            visuals.
          </p>
          <div className="mt-6">
            <BookingButtons intent={{ type: "general" }} context="fleet_index" />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLEET_VEHICLES.map((vehicle, idx) => (
              <FleetCard key={vehicle.slug} vehicle={vehicle} delayIndex={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 5)} heading="Fleet & Vehicle FAQs" />
        </div>
      </section>
    </>
  );
}
