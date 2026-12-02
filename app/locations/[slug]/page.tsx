import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { PUBLISHED_LOCATIONS, getLocationBySlug } from "@/content/locations/local-areas-data";
import { PUBLISHED_ROUTES } from "@/content/routes/routes-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PUBLISHED_LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};
  return {
    title: loc.seoTitle,
    description: loc.seoDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
  };
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Service Areas", href: "/locations" },
    { label: location.name },
  ];

  const relatedRoutes = PUBLISHED_ROUTES.filter((r) =>
    location.popularRoutesFromHere.includes(r.slug)
  );

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span className="rounded-full bg-[#F56B16] text-white text-xs font-bold px-3 py-1">
              {location.coverageType}
            </span>
            <span className="text-xs font-semibold text-[#C5CBD3]">
              {location.regionGroup} • {location.district} District
            </span>
          </div>
          <h1 className="text-hero-title font-extrabold">
            Cab Service in {location.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E2E8F0] max-w-3xl leading-relaxed">
            {location.summary}
          </p>
          <div className="mt-6">
            <BookingButtons
              intent={{ type: "location", areaName: location.name }}
              context={`location_${location.slug}`}
              whatsappLabel={`Book Cab in ${location.name}`}
              stackOnMobile
            />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold text-[#071C35]">
                Local, Airport &amp; Outstation Pickups in {location.name}
              </h2>
              <p className="mt-3 text-base text-[#334155] leading-relaxed">{location.intro}</p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-lg mb-3">
                Pickup Highlights
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#334155]">
                {location.pickupHighlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F56B16] shrink-0 mt-1" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedRoutes.length > 0 && (
              <div>
                <h2 className="text-2xl font-extrabold text-[#071C35] mb-4">
                  Popular Routes from {location.name}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedRoutes.map((route) => (
                    <Link
                      key={route.slug}
                      href={`/routes/${route.slug}`}
                      className="jt-card rounded-xl p-4 block"
                    >
                      <p className="text-xs font-bold text-[#D94B08]">{route.category}</p>
                      <h3 className="font-bold text-[#071C35] mt-1">{route.title}</h3>
                      <p className="text-xs text-[#64748B] mt-1">{route.approxDistance}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-2xl font-extrabold text-[#071C35] mb-4">
                Available Vehicles for {location.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {FLEET_VEHICLES.slice(0, 6).map((v) => (
                  <Link
                    key={v.slug}
                    href={`/fleet/${v.slug}`}
                    className="rounded-xl border border-[#E2E8F0] bg-white hover:border-[#F56B16] p-4 transition-colors"
                  >
                    <p className="text-xs font-bold text-[#D94B08]">{v.category}</p>
                    <p className="font-bold text-[#071C35] mt-1">{v.name}</p>
                    <p className="text-xs text-[#64748B] mt-1">{v.passengerCapacity}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#071C35] text-white p-6 space-y-4">
              <h3 className="font-extrabold text-lg">Fare Guidance</h3>
              <p className="text-sm text-[#C5CBD3] leading-relaxed">{location.fareGuidance}</p>
              <BookingButtons
                intent={{ type: "location", areaName: location.name }}
                context={`location_sidebar_${location.slug}`}
                stackOnMobile
              />
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-base mb-3">
                Nearby Covered Localities
              </h3>
              <ul className="space-y-2 text-sm text-[#334155]">
                {location.nearbyAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#F56B16] shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/locations"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#D94B08] mt-4"
              >
                <span>View All Service Areas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={location.faqs} heading={`${location.name} Cab Service FAQs`} />
        </div>
      </section>
    </>
  );
}
