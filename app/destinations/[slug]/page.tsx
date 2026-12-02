import type { Metadata } from "next";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, ArrowRight } from "lucide-react";
import { PUBLISHED_DESTINATIONS, getDestinationBySlug } from "@/content/destinations/destinations-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { PUBLISHED_ROUTES } from "@/content/routes/routes-data";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PUBLISHED_DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return {};
  return {
    title: dest.seoTitle,
    description: dest.seoDescription,
    alternates: { canonical: `/destinations/${dest.slug}` },
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: destination.name },
  ];

  const matchedVehicles = FLEET_VEHICLES.filter((v) =>
    destination.recommendedVehicles.includes(v.slug)
  );
  const relatedRoutes = PUBLISHED_ROUTES.filter((r) =>
    destination.relatedRoutes.includes(r.slug)
  );

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs items={breadcrumbs} light />
            <span className="inline-block rounded-full bg-[#F56B16] text-white text-xs font-bold px-3 py-1">
              {destination.category} • {destination.regionOrState}
            </span>
            <h1 className="text-hero-title font-extrabold mt-3">
              {destination.name} Cab Tour Guide
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#E2E8F0] leading-relaxed">
              {destination.summary}
            </p>
            <div className="mt-6">
              <BookingButtons
                intent={{ type: "destination", destinationName: destination.name }}
                context={`dest_${destination.slug}`}
                whatsappLabel={`Book Cab to ${destination.name.split(" ")[0]}`}
                stackOnMobile
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={destination.image}
                alt={destination.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            {destination.restrictionNotice && (
              <div className="rounded-2xl border border-[#F56B16] bg-[#FFF7ED] p-5 flex items-start gap-3 text-[#9A3412]">
                <AlertTriangle className="w-6 h-6 text-[#F56B16] shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-base">Local Vehicle Access Notice</p>
                  <p className="text-sm mt-1 leading-relaxed">{destination.restrictionNotice}</p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#071C35]">
                Travelling to {destination.name} by Cab
              </h2>
              {destination.overview.map((p, idx) => (
                <p key={idx} className="text-base text-[#334155] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-lg mb-3">
                Trip Highlights
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#334155]">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F56B16] shrink-0 mt-1" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h3 className="font-extrabold text-[#071C35] text-lg mb-3">
                Practical Travel Notes
              </h3>
              <ul className="space-y-2 text-sm text-[#475569]">
                {destination.travelNotes.map((n) => (
                  <li key={n}>• {n}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#071C35] mb-4">
                Recommended Vehicles for {destination.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchedVehicles.map((v) => (
                  <Link
                    key={v.slug}
                    href={`/fleet/${v.slug}`}
                    className="jt-card rounded-xl p-4 flex items-center gap-4"
                  >
                    <div className="relative w-24 h-18 shrink-0 bg-white rounded-lg border border-[#E2E8F0]">
                      <Image src={v.image} alt={v.imageAlt} fill className="object-contain p-1" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#D94B08]">{v.category}</p>
                      <h3 className="font-bold text-[#071C35] truncate">{v.name}</h3>
                      <p className="text-xs text-[#64748B] truncate">{v.passengerCapacity}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#071C35] text-white p-6 space-y-4">
              <h3 className="font-extrabold text-lg">Plan Your {destination.name} Trip</h3>
              <p className="text-sm text-[#C5CBD3] leading-relaxed">
                Contact JUNED TRAVELS with your dates, pickup suburb, and family/group headcount
                for an honest fare quotation.
              </p>
              <BookingButtons
                intent={{ type: "destination", destinationName: destination.name }}
                context={`dest_sidebar_${destination.slug}`}
                stackOnMobile
              />
            </div>

            {relatedRoutes.length > 0 && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
                <h3 className="font-extrabold text-[#071C35] text-base mb-3">
                  Popular Routes to {destination.name}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {relatedRoutes.map((rr) => (
                    <li key={rr.slug}>
                      <Link
                        href={`/routes/${rr.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#071C35] hover:text-[#D94B08] font-medium"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                        <span>{rr.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={destination.faqs} heading={`${destination.name} — FAQs`} />
        </div>
      </section>
    </>
  );
}
