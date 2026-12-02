import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PUBLISHED_ROUTES, ROUTE_DIRECTORY } from "@/content/routes/routes-data";
import { HOMEPAGE_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getWhatsAppHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Popular Cab Routes | Airport, Maharashtra Outstation & Interstate | JUNED TRAVELS",
  description:
    "Browse Mumbai Airport cab routes from Nalasopara, Vasai & Virar, plus Maharashtra outstation and interstate routes with verified highway caveats.",
  alternates: { canonical: "/routes" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Popular Cab Routes" }];

export default function RoutesPage() {
  const categories = ["Airport Routes", "Maharashtra Outstation Routes", "Interstate Routes"] as const;

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Route-Based Travel Guides
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Popular Cab Routes from Nalasopara, Vasai-Virar &amp; Mumbai
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Explore Mumbai Airport Terminal 1 &amp; 2 corridors, Maharashtra pilgrimage &amp; hill
            routes, and advance-confirmed interstate trips.
          </p>
          <div className="mt-6">
            <BookingButtons intent={{ type: "general" }} context="routes_index" />
          </div>
        </div>
      </section>

      {/* Published Route Guides */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35] mb-8">
            Detailed Route Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUBLISHED_ROUTES.map((route) => (
              <article key={route.slug} className="jt-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D94B08]">
                      {route.category}
                    </span>
                    <BrandIcon name="route" size={26} />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071C35] mt-2">{route.title}</h3>
                  <p className="text-xs text-[#64748B] mt-1">{route.approxDistance}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{route.estimatedDuration}</p>
                  <p className="text-sm text-[#475569] mt-3 leading-relaxed">{route.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <Link
                    href={`/routes/${route.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#071C35] hover:text-[#D94B08]"
                  >
                    <span>View Route Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={getWhatsAppHref({
                      type: "route",
                      origin: route.origin,
                      destination: route.destination,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-bold text-xs px-3 py-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Quote</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Route Directory */}
      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-section-title font-extrabold text-[#071C35]">
            Complete Supported Corridor Directory
          </h2>
          {categories.map((cat) => (
            <div key={cat}>
              <h3 className="text-xl font-extrabold text-[#071C35] mb-4">{cat}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ROUTE_DIRECTORY.filter((r) => r.category === cat).map((row) => (
                  <div
                    key={row.title}
                    className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#071C35] truncate">{row.title}</p>
                      <p className="text-xs text-[#64748B]">{row.note}</p>
                    </div>
                    {row.publishedSlug ? (
                      <Link
                        href={`/routes/${row.publishedSlug}`}
                        className="text-xs font-bold text-[#D94B08] hover:underline shrink-0"
                      >
                        Guide →
                      </Link>
                    ) : (
                      <a
                        href={getWhatsAppHref({ type: "general" })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#071C35] hover:text-[#D94B08] shrink-0"
                      >
                        Inquire
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 5)} heading="Route & Distance FAQs" />
        </div>
      </section>
    </>
  );
}
