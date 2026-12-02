import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Info } from "lucide-react";
import { MAHARASHTRA_DISTRICTS, MAHARASHTRA_REGIONS } from "@/content/locations/districts-data";
import { PUBLISHED_LOCATIONS } from "@/content/locations/local-areas-data";
import { HOMEPAGE_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { AreaDirectorySearch } from "@/components/locations/AreaDirectorySearch";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Maharashtra Cab Service Areas & Pickup Locations | JUNED TRAVELS",
  description:
    "Explore JUNED TRAVELS local pickup areas across Nalasopara, Vasai-Virar, Palghar, Mumbai & Thane, plus outstation destination coverage across all 36 Maharashtra districts.",
  alternates: { canonical: "/locations" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Service Areas & Locations" }];

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Maharashtra Service Coverage Hub
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Local Pickup Zones &amp; 36-District Maharashtra Coverage
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Operating physically from Wakanpada, Nalasopara East, JUNED TRAVELS serves local
            pickups across Vasai-Virar, Palghar, Mumbai &amp; Thane, and provides outstation
            destination travel across all 36 Maharashtra districts.
          </p>
          <div className="mt-6">
            <BookingButtons intent={{ type: "general" }} context="locations_hub" />
          </div>
        </div>
      </section>

      {/* Distinction notice: Physical base vs pickup areas vs destination districts */}
      <section className="bg-[#FFF7ED] border-b border-[#FDBA74] py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-sm text-[#9A3412]">
          <Info className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
          <p>
            <strong>Coverage Clarity:</strong> Our sole physical office/operating base is at{" "}
            <strong>CVJ9+HVM, Wakanpada, Nalasopara East, Vasai-Virar 401208</strong>. All other
            districts listed represent confirmed pickup areas or outstation destination coverage—not
            separate branch offices.
          </p>
        </div>
      </section>

      {/* Priority Local Pickup Guides */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35] mb-3">
            High-Priority Pickup Location Guides
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mb-8 max-w-3xl">
            Detailed local pickup pages for our core Vasai-Virar, Palghar, Mira-Bhayandar, Mumbai,
            Thane, and Navi Mumbai service areas.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PUBLISHED_LOCATIONS.map((loc) => (
              <article key={loc.slug} className="jt-card rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#D94B08]">{loc.coverageType}</span>
                    <span className="text-xs text-[#64748B]">{loc.district} District</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071C35] mt-1.5">{loc.name}</h3>
                  <p className="text-sm text-[#475569] mt-2 leading-relaxed">{loc.summary}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071C35] hover:text-[#D94B08]"
                  >
                    <span>Explore {loc.name} Cab Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable 49-Locality Directory */}
      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35] mb-3">
            Search Local Pickup Areas
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mb-6 max-w-3xl">
            Filter localities across Nalasopara, Vasai-Virar, Palghar, Western/Central Mumbai,
            Thane, and Navi Mumbai.
          </p>
          <AreaDirectorySearch />
        </div>
      </section>

      {/* Complete 36 Maharashtra Districts by Administrative Region */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-section-title font-extrabold text-[#071C35] mb-3">
            All 36 Maharashtra Districts (Regional Directory)
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mb-8 max-w-3xl">
            Outstation cab travel across all six administrative divisions of Maharashtra—using
            current official district names alongside commonly searched former names.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MAHARASHTRA_REGIONS.map((region) => {
              const list = MAHARASHTRA_DISTRICTS.filter((d) => d.region === region);
              return (
                <div key={region} className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-[#F56B16]" />
                    <h3 className="font-extrabold text-lg text-[#071C35]">{region}</h3>
                  </div>
                  <ul className="space-y-3 text-sm">
                    {list.map((d) => (
                      <li key={d.name} className="border-b border-[#E2E8F0] pb-2.5 last:border-0 last:pb-0">
                        <p className="font-bold text-[#101828]">
                          {d.name}
                          {d.formerName && (
                            <span className="font-normal text-[#64748B]"> ({d.formerName})</span>
                          )}
                        </p>
                        <p className="text-xs text-[#475569] mt-0.5">{d.coverageNote}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 5)} heading="Location & Pickup FAQs" />
        </div>
      </section>
    </>
  );
}
