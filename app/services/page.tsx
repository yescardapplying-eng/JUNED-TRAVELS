import type { Metadata } from "next";
import { SERVICES_DATA } from "@/content/services/services-data";
import { HOMEPAGE_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Cab & Travel Services in Nalasopara, Vasai-Virar & Maharashtra | JUNED TRAVELS",
  description:
    "Explore local cabs, outstation cab service, Mumbai Airport transfers, one-way drops, round-trip cabs, hourly car rentals, corporate, family & pilgrimage travel.",
  alternates: { canonical: "/services" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Services" }];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Our Services
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Chauffeur-Driven Cab Services for Every Journey
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            From daily rides in Nalasopara and Vasai-Virar to Mumbai Airport transfers, corporate
            travel, family holidays, and pilgrimage tours across Maharashtra and India.
          </p>
          <div className="mt-6">
            <BookingButtons intent={{ type: "general" }} context="services_index" />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} delayIndex={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 5)} heading="Cab Service FAQs" />
        </div>
      </section>
    </>
  );
}
