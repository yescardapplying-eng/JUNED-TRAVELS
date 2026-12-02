import type { Metadata } from "next";
import { Info } from "lucide-react";
import { GALLERY_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Fleet & Travel Gallery | JUNED TRAVELS",
  description:
    "Browse JUNED TRAVELS vehicle profiles, airport transfer visuals, and Maharashtra travel environments. Call +91 88620 80220 for bookings.",
  alternates: { canonical: "/gallery" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Gallery" }];

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Visual Showcase
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">Fleet &amp; Journey Gallery</h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Explore our passenger vehicle categories, Mumbai Airport transfer visuals, and
            Maharashtra travel routes.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF7ED] border-b border-[#FDBA74] py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-sm text-[#9A3412]">
          <Info className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Transparency Note:</strong> Items currently displayed are labelled{" "}
            <em>Representative Visual</em> until owner-supplied real exterior/interior fleet and
            operational photographs are uploaded.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient />
          <div className="mt-12 rounded-2xl bg-[#071C35] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold">Need a Cab Matched to Your Group?</h2>
              <p className="text-sm text-[#C5CBD3] mt-1">
                Call or WhatsApp JUNED TRAVELS to verify current vehicle availability and fare
                details.
              </p>
            </div>
            <BookingButtons intent={{ type: "general" }} context="gallery_cta" />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={GALLERY_FAQS} heading="Gallery FAQs" />
        </div>
      </section>
    </>
  );
}
