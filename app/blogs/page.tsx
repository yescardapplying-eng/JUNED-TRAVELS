import type { Metadata } from "next";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_ARTICLES } from "@/content/blogs/blogs-data";
import { HOMEPAGE_FAQS } from "@/content/faqs/page-faqs";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Travel Guides, Cab Tips & Road Trip Blogs | JUNED TRAVELS",
  description:
    "Read practical cab booking guides from JUNED TRAVELS covering Nalasopara to Mumbai Airport transfers, outstation rental charges, Ertiga vs Innova Crysta, Shirdi & Goa trips.",
  alternates: { canonical: "/blogs" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Travel Guides & Blogs" }];

export default function BlogsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
            Travel Guides &amp; Articles
          </p>
          <h1 className="text-hero-title font-extrabold mt-2">
            Road Trip &amp; Cab Booking Guides
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#C5CBD3] max-w-3xl leading-relaxed">
            Practical, experience-focused travel guides for Mumbai Airport transfers, Maharashtra
            outstation fare transparency, and family vehicle selection.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((post) => (
              <article key={post.slug} className="jt-card group rounded-2xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-[#071C35]">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="jt-card-img object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-bold text-[#D94B08]">{post.category}</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#071C35] mt-2 leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#475569] mt-2.5 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071C35] hover:text-[#D94B08]"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4 jt-cta-arrow" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#071C35] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold">Planning Any of These Journeys?</h2>
              <p className="text-sm text-[#C5CBD3] mt-1">
                Speak directly with JUNED TRAVELS for current vehicle availability and fare quotes.
              </p>
            </div>
            <BookingButtons intent={{ type: "general" }} context="blogs_index" />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOMEPAGE_FAQS.slice(0, 5)} heading="Cab Planning FAQs" />
        </div>
      </section>
    </>
  );
}
