import type { Metadata } from "next";
import { REVIEWS_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { GoogleReviewCarousel } from "@/components/testimonials/GoogleReviewCarousel";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Customer Reviews | Authentic Google Feedback | JUNED TRAVELS",
  description:
    "Read verified customer reviews for JUNED TRAVELS cab and outstation travel services when connected via our Google Business Profile.",
  alternates: { canonical: "/reviews" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Customer Reviews" }];

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Customer Feedback
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Customer Reviews &amp; Verified Google Profile
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            JUNED TRAVELS publishes only genuine, unedited customer reviews retrieved from our
            authorized Google Business Profile integration.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GoogleReviewCarousel hideWhenEmpty={false} />
          <div className="mt-10 flex justify-center">
            <BookingButtons intent={{ type: "general" }} context="reviews_page" />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={REVIEWS_FAQS} heading="Customer Review Policy FAQs" />
        </div>
      </section>
    </>
  );
}
