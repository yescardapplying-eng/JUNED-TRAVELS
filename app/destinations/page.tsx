import type { Metadata } from "next";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, MapPin, Info } from "lucide-react";
import {
  MAHARASHTRA_DESTINATION_DIRECTORY,
  PAN_INDIA_STATES,
  PUBLISHED_DESTINATIONS,
} from "@/content/destinations/destinations-data";
import { HOMEPAGE_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getWhatsAppHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Maharashtra & Pan India Cab Tour Destinations | JUNED TRAVELS",
  description:
    "Explore Maharashtra hill stations, Konkan beaches, pilgrimage circuits (Shirdi, Trimbakeshwar, Pandharpur), and advance-confirmed Pan India interstate cab destinations.",
  alternates: { canonical: "/destinations" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Destinations" }];

export default function DestinationsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Maharashtra &amp; Pan India Coverage
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Outstation Cab Destinations Across Maharashtra &amp; India
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Plan family holidays, temple pilgrimages, coastal retreats, and interstate highway tours
            with chauffeur-driven cabs departing from Nalasopara, Vasai-Virar &amp; Mumbai.
          </p>
          <div className="mt-6">
            <BookingButtons intent={{ type: "general" }} context="destinations_index" />
          </div>
        </div>
      </section>

      {/* Featured Destination Guides */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35] mb-8">
            Featured Maharashtra Destination Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUBLISHED_DESTINATIONS.map((dest) => (
              <article key={dest.slug} className="jt-card group rounded-2xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#071C35]">
                    <Image
                      src={dest.image}
                      alt={dest.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="jt-card-img object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#071C35]/90 text-white text-xs font-semibold px-3 py-1">
                      {dest.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold text-[#D94B08]">{dest.regionOrState}</p>
                    <h3 className="text-xl font-extrabold text-[#071C35] mt-1">{dest.name}</h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">{dest.summary}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071C35] hover:text-[#D94B08]"
                  >
                    <span>Explore Destination Guide</span>
                    <ArrowRight className="w-4 h-4 jt-cta-arrow" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Maharashtra Destinations Directory */}
      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35] mb-3">
            Major Maharashtra Destinations Served
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mb-8 max-w-3xl">
            Comprehensive destination coverage across Konkan, Sahyadri, Western Maharashtra,
            Marathwada, Khandesh, and Vidarbha (subject to advance route confirmation).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MAHARASHTRA_DESTINATION_DIRECTORY.map((group) => (
              <div key={group.groupName} className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="font-extrabold text-[#071C35] text-lg mb-4">{group.groupName}</h3>
                <ul className="space-y-2.5 text-sm">
                  {group.places.map((p) => (
                    <li key={p.name} className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 min-w-0">
                        <MapPin className="w-4 h-4 text-[#F56B16] shrink-0 mt-0.5" />
                        <div>
                          {p.publishedSlug ? (
                            <Link
                              href={`/destinations/${p.publishedSlug}`}
                              className="font-bold text-[#071C35] hover:text-[#D94B08] underline decoration-[#F56B16]/40"
                            >
                              {p.name}
                            </Link>
                          ) : (
                            <span className="font-medium text-[#101828]">{p.name}</span>
                          )}
                          {p.note && <p className="text-xs text-[#64748B]">{p.note}</p>}
                        </div>
                      </div>
                      <a
                        href={getWhatsAppHref({ type: "destination", destinationName: p.name })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#D94B08] hover:underline shrink-0"
                      >
                        Quote
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pan India Interstate Travel Section */}
      <section id="interstate" className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D94B08]">
            Pan India Travel Coverage
          </p>
          <h2 className="text-section-title font-extrabold text-[#071C35] mt-1">
            Interstate Outstation Cab Services Across India
          </h2>
          <div className="mt-4 rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-4 flex items-start gap-3 text-sm text-[#9A3412] max-w-4xl">
            <Info className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
            <p>
              <strong>Advance-Confirmation Interstate Service:</strong> Long-distance trips outside
              Maharashtra depart from our supported pickup belt (Nalasopara, Vasai-Virar, Palghar,
              Thane, Mumbai) and require advance route confirmation, vehicle scheduling, and
              applicable state permit disclosure. We do not claim instant local pickups inside
              remote states without prior dispatch confirmation.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PAN_INDIA_STATES.map((st) => (
              <div key={st.state} className="rounded-xl border border-[#E2E8F0] bg-[#F4F6F9] p-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-[#071C35] text-base">{st.state}</h3>
                  <p className="text-xs text-[#475569] mt-1">{st.highlights}</p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#64748B]">{st.note}</span>
                  <a
                    href={getWhatsAppHref({ type: "destination", destinationName: st.state })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#D94B08] hover:underline shrink-0"
                  >
                    Inquire →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 5)} heading="Destination & Outstation FAQs" />
        </div>
      </section>
    </>
  );
}
