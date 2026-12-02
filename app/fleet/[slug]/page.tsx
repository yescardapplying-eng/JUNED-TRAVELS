import type { Metadata } from "next";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { FLEET_VEHICLES, getVehicleBySlug } from "@/content/fleet/fleet-data";
import { SERVICES_DATA } from "@/content/services/services-data";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return FLEET_VEHICLES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return {};
  return {
    title: vehicle.seoTitle,
    description: vehicle.seoDescription,
    alternates: { canonical: `/fleet/${vehicle.slug}` },
  };
}

export default async function FleetDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Our Fleet", href: "/fleet" },
    { label: vehicle.name },
  ];

  const relatedServices = SERVICES_DATA.filter((s) =>
    vehicle.relatedServices.includes(s.slug)
  );
  const otherVehicles = FLEET_VEHICLES.filter((v) => v.slug !== vehicle.slug);

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <Breadcrumbs items={breadcrumbs} light />
            <span className="inline-block rounded-full bg-[#F56B16] text-white text-xs font-bold px-3 py-1">
              {vehicle.category}
            </span>
            <h1 className="text-hero-title font-extrabold mt-3">{vehicle.name}</h1>
            <p className="mt-3 text-base sm:text-lg text-[#E2E8F0] leading-relaxed">
              {vehicle.description[0]}
            </p>
            <div className="mt-6">
              <BookingButtons
                intent={{ type: "vehicle", vehicleName: vehicle.name }}
                context={`fleet_${vehicle.slug}`}
                whatsappLabel={`Book ${vehicle.shortName} on WhatsApp`}
                stackOnMobile
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl bg-white overflow-hidden shadow-2xl border border-white/20">
              <Image
                src={vehicle.image}
                alt={vehicle.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-[#F4F6F9] border border-[#E2E8F0] text-[#475569] text-[11px] font-semibold px-3 py-1">
                Representative Vehicle Visual
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5 flex items-start gap-3">
                <BrandIcon name="passengers" size={32} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Passenger Capacity
                  </p>
                  <p className="font-bold text-[#071C35] mt-1">{vehicle.passengerCapacity}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5 flex items-start gap-3">
                <BrandIcon name="luggage" size={32} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Luggage Guidance
                  </p>
                  <p className="font-bold text-[#071C35] mt-1">{vehicle.luggageGuidance}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5 flex items-start gap-3">
                <BrandIcon name="ac" size={32} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Climate Control
                  </p>
                  <p className="font-bold text-[#071C35] mt-1">{vehicle.acStatus}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5 flex items-start gap-3">
                <BrandIcon name="pricing" size={32} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Fare Inquiry
                  </p>
                  <p className="font-bold text-[#D94B08] mt-1">{vehicle.fareDisplayLabel}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#071C35]">
                About {vehicle.name} Rentals
              </h2>
              {vehicle.description.map((p, idx) => (
                <p key={idx} className="text-base text-[#334155] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-lg mb-3">
                Key Comfort Highlights &amp; Best Fit
              </h3>
              <ul className="space-y-2.5 text-sm text-[#334155]">
                {vehicle.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F56B16] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#071C35] text-white p-6 space-y-4">
              <h3 className="font-extrabold text-lg">Suitable Journey Types</h3>
              <ul className="space-y-2 text-sm text-[#E2E8F0]">
                {vehicle.suitableFor.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <span className="text-[#F56B16] font-bold">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <BookingButtons
                intent={{ type: "vehicle", vehicleName: vehicle.name }}
                context={`fleet_sidebar_${vehicle.slug}`}
                stackOnMobile
              />
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h3 className="font-extrabold text-[#071C35] text-base mb-3">Related Services</h3>
              <ul className="space-y-2 text-sm">
                {relatedServices.map((rs) => (
                  <li key={rs.slug}>
                    <Link
                      href={`/services/${rs.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#10365C] hover:text-[#D94B08] font-medium"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                      <span>{rs.shortTitle}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-base mb-3">Other Fleet Options</h3>
              <ul className="space-y-2 text-sm">
                {otherVehicles.map((ov) => (
                  <li key={ov.slug}>
                    <Link
                      href={`/fleet/${ov.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#071C35] hover:text-[#D94B08] font-medium"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                      <span>{ov.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={vehicle.faqs} heading={`${vehicle.name} — FAQs`} />
        </div>
      </section>
    </>
  );
}
