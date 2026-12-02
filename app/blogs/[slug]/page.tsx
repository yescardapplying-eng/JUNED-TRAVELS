import type { Metadata } from "next";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_ARTICLES, getBlogBySlug } from "@/content/blogs/blogs-data";
import { SERVICES_DATA } from "@/content/services/services-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { SITE_CONFIG } from "@/content/business/site-config";
import { Breadcrumbs, BookingButtons } from "@/components/ui/BookingActions";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) return {};
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: { canonical: `/blogs/${article.slug}` },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Travel Guides", href: "/blogs" },
    { label: article.title },
  ];

  const relatedServices = SERVICES_DATA.filter((s) =>
    article.relatedServices.includes(s.slug)
  );
  const relatedVehicles = FLEET_VEHICLES.filter((v) =>
    article.relatedVehicles.includes(v.slug)
  );

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription,
    datePublished: article.publishedDate,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.businessName,
      url: SITE_CONFIG.domain,
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}/blogs/${article.slug}`,
  };

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={blogPostingJsonLd} />
      <article>
        <header className="bg-[#071C35] text-white py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} light />
            <span className="inline-block rounded-full bg-[#F56B16] text-white text-xs font-bold px-3 py-1">
              {article.category}
            </span>
            <h1 className="text-hero-title font-extrabold mt-3">{article.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#C5CBD3]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#F56B16]" />
                <span>Published {article.publishedDate}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#F56B16]" />
                <span>{article.readingTime}</span>
              </span>
              <span>By {SITE_CONFIG.businessName} Editorial Team</span>
            </div>
          </div>
        </header>

        <div className="py-12 sm:py-14 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <p className="text-lg font-medium text-[#101828] leading-relaxed border-l-4 border-[#F56B16] pl-4">
              {article.excerpt}
            </p>

            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="text-2xl font-extrabold text-[#071C35]">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-[#334155] leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 pl-5 list-disc text-sm sm:text-base text-[#334155]">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Contextual CTA */}
            <div className="rounded-2xl bg-[#071C35] text-white p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold">Need a Cab Quote for Your Upcoming Trip?</h2>
              <p className="text-sm text-[#C5CBD3]">
                Message or call {SITE_CONFIG.businessName} directly to confirm vehicle availability
                and transparent fare details.
              </p>
              <BookingButtons intent={{ type: "general" }} context={`blog_${article.slug}`} />
            </div>

            {/* Related Services & Fleet Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5">
                <h3 className="font-extrabold text-[#071C35] mb-3">Related Services</h3>
                <ul className="space-y-2 text-sm">
                  {relatedServices.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#071C35] hover:text-[#D94B08] font-medium"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                        <span>{s.shortTitle}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5">
                <h3 className="font-extrabold text-[#071C35] mb-3">Recommended Fleet</h3>
                <ul className="space-y-2 text-sm">
                  {relatedVehicles.map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={`/fleet/${v.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#071C35] hover:text-[#D94B08] font-medium"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-[#F56B16]" />
                        <span>{v.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <section className="py-12 sm:py-14 bg-[#F4F6F9]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <FaqAccordion items={article.faqs} heading="Article FAQs" />
          </div>
        </section>
      </article>
    </>
  );
}
