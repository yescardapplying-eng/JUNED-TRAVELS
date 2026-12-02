import type { Metadata } from "next";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, AlertCircle, ArrowRight } from "lucide-react";
import { SERVICES_DATA, getServiceBySlug } from "@/content/services/services-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { PUBLISHED_ROUTES } from "@/content/routes/routes-data";
import { PRICING_CONFIG } from "@/content/pricing/rates";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.shortTitle },
  ];

  const matchedVehicles = FLEET_VEHICLES.filter((v) =>
    service.recommendedVehicles.includes(v.slug)
  );
  const relatedServices = SERVICES_DATA.filter((s) =>
    service.relatedServices.includes(s.slug)
  );
  const relatedRoutes = PUBLISHED_ROUTES.filter((r) =>
    service.relatedRoutes.includes(r.slug)
  );

  const intent =
    service.slug === "airport-pickup-drop"
      ? ({ type: "airport" } as const)
      : ({ type: "service", serviceName: service.shortTitle } as const);

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {/* Hero Banner */}
      <section className="bg-[#071C35] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Breadcrumbs items={breadcrumbs} light />
            <div className="flex items-center gap-3 mb-3">
              <BrandIcon name={service.iconKey} size={34} />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
                {service.tagline}
              </span>
            </div>
            <h1 className="text-hero-title font-extrabold">{service.title}</h1>
            <p className="mt-4 text-base sm:text-lg text-[#E2E8F0] leading-relaxed">
              {service.summary}
            </p>
            <div className="mt-6">
              <BookingButtons
                intent={intent}
                context={`service_${service.slug}`}
                whatsappLabel={`Book ${service.shortTitle}`}
                stackOnMobile
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#071C35]">Service Overview</h2>
              {service.description.map((p, idx) => (
                <p key={idx} className="text-base text-[#334155] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F4F6F9] border border-[#E2E8F0] p-6">
                <h3 className="font-extrabold text-[#071C35] text-lg mb-3">Key Benefits</h3>
                <ul className="space-y-2.5 text-sm text-[#334155]">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F56B16] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F4F6F9] border border-[#E2E8F0] p-6">
                <h3 className="font-extrabold text-[#071C35] text-lg mb-3">Suitable Use Cases</h3>
                <ul className="space-y-2.5 text-sm text-[#334155]">
                  {service.useCases.map((u) => (
                    <li key={u} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#10365C] shrink-0 mt-0.5" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Available Vehicles */}
            <div>
              <h2 className="text-2xl font-extrabold text-[#071C35] mb-4">
                Recommended Vehicle Options
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchedVehicles.map((v) => (
                  <Link
                    key={v.slug}
                    href={`/fleet/${v.slug}`}
                    className="jt-card rounded-xl p-4 flex items-center gap-4"
                  >
                    <div className="relative w-24 h-18 shrink-0 bg-white rounded-lg overflow-hidden border border-[#E2E8F0]">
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

            {/* Travel Conditions */}
            <div className="rounded-2xl border border-[#FDBA74]/70 bg-[#FFF7ED] p-6">
              <div className="flex items-center gap-2 text-[#9A3412] mb-3">
                <AlertCircle className="w-5 h-5 text-[#F56B16]" />
                <h3 className="font-extrabold text-lg">Important Travel &amp; Fare Conditions</h3>
              </div>
              <ul className="space-y-2 text-sm text-[#7C2D12]">
                {service.travelConditions.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <span>•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#071C35] text-white p-6 space-y-4">
              <h3 className="font-extrabold text-lg">Pricing &amp; Quote Information</h3>
              <p className="text-sm text-[#C5CBD3] leading-relaxed">
                {PRICING_CONFIG.unapprovedDisplayMessage} {PRICING_CONFIG.quoteCallout}
              </p>
              <BookingButtons
                intent={intent}
                context={`service_sidebar_${service.slug}`}
                stackOnMobile
              />
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#F56B16] hover:text-white pt-1"
              >
                <span>View Full Pricing Policy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
              <h3 className="font-extrabold text-[#071C35] text-base mb-3">
                Supported Pickup Locations
              </h3>
              <ul className="space-y-2 text-sm text-[#334155]">
                {service.supportedLocations.map((loc) => (
                  <li key={loc} className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#F56B16] shrink-0 mt-0.5" />
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedRoutes.length > 0 && (
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="font-extrabold text-[#071C35] text-base mb-3">Related Routes</h3>
                <ul className="space-y-2 text-sm">
                  {relatedRoutes.map((r) => (
                    <li key={r.slug}>
                      <Link
                        href={`/routes/${r.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#10365C] hover:text-[#D94B08] font-medium"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                        <span>{r.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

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
          </aside>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={service.faqs} heading={`${service.shortTitle} — FAQs`} />
        </div>
      </section>
    </>
  );
}
