import type { Metadata } from "next";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Info, Clock, MapPin, ArrowRight } from "lucide-react";
import { PUBLISHED_ROUTES, getRouteBySlug } from "@/content/routes/routes-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { PRICING_CONFIG } from "@/content/pricing/rates";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PUBLISHED_ROUTES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) return {};
  return {
    title: route.seoTitle,
    description: route.seoDescription,
    alternates: { canonical: `/routes/${route.slug}` },
  };
}

export default async function RouteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Cab Routes", href: "/routes" },
    { label: `${route.origin} to ${route.destination}` },
  ];

  const matchedVehicles = FLEET_VEHICLES.filter((v) =>
    route.recommendedVehicles.includes(v.slug)
  );
  const related = PUBLISHED_ROUTES.filter((r) => route.relatedRoutes.includes(r.slug));

  const waIntent =
    route.category === "Airport Transfer"
      ? ({ type: "airport", pickupArea: route.origin } as const)
      : ({ type: "route", origin: route.origin, destination: route.destination } as const);

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs items={breadcrumbs} light />
            <span className="inline-block rounded-full bg-[#F56B16] text-white text-xs font-bold px-3 py-1">
              {route.category}
            </span>
            <h1 className="text-hero-title font-extrabold mt-3">{route.title}</h1>
            <p className="mt-4 text-base sm:text-lg text-[#E2E8F0] leading-relaxed">
              {route.summary}
            </p>
            <div className="mt-6">
              <BookingButtons
                intent={waIntent}
                context={`route_${route.slug}`}
                whatsappLabel={`Get ${route.origin}–${route.destination.split(" ")[0]} Quote`}
                stackOnMobile
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={route.bannerImage}
                alt={route.bannerAlt}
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
            {/* Key Corridor Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Approximate Road Distance
                  </p>
                  <p className="font-bold text-[#071C35] mt-1">{route.approxDistance}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Estimated Travel Time
                  </p>
                  <p className="font-bold text-[#071C35] mt-1">{route.estimatedDuration}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 text-sm text-[#1E3A8A]">
              <strong>Typical Corridor:</strong> {route.corridorNote}
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#071C35] mb-3">
                Pickup &amp; Drop Details
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#334155]">
                {route.pickupDropDetails.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F56B16] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-[#071C35] mb-4">
                Suitable Vehicles for This Route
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

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-lg mb-3">
                Route-Specific Travel Advice
              </h3>
              <ul className="space-y-2 text-sm text-[#334155]">
                {route.travelAdvice.map((adv) => (
                  <li key={adv} className="flex items-start gap-2">
                    <span className="text-[#F56B16] font-bold">•</span>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#FDBA74]/70 bg-[#FFF7ED] p-6">
              <div className="flex items-center gap-2 text-[#9A3412] mb-2">
                <Info className="w-5 h-5 text-[#F56B16]" />
                <h3 className="font-extrabold text-base sm:text-lg">
                  Fare &amp; Additional Charge Notes
                </h3>
              </div>
              <p className="text-sm font-bold text-[#9A3412] mb-2">
                {PRICING_CONFIG.unapprovedDisplayMessage}
              </p>
              <ul className="space-y-1.5 text-sm text-[#7C2D12]">
                {route.chargeNotes.map((cn) => (
                  <li key={cn}>• {cn}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#071C35] text-white p-6 space-y-4">
              <h3 className="font-extrabold text-lg">Request {route.origin} to {route.destination} Quote</h3>
              <p className="text-sm text-[#C5CBD3] leading-relaxed">
                Share your pickup address, travel date, passenger count, and vehicle preference for
                an accurate quotation.
              </p>
              <BookingButtons
                intent={waIntent}
                context={`route_sidebar_${route.slug}`}
                stackOnMobile
              />
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
                <h3 className="font-extrabold text-[#071C35] text-base mb-3">Related Routes</h3>
                <ul className="space-y-2.5 text-sm">
                  {related.map((rr) => (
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
          <FaqAccordion items={route.faqs} heading={`${route.origin} to ${route.destination} — FAQs`} />
        </div>
      </section>
    </>
  );
}
