import type { Metadata } from "next";
import { Info } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { Breadcrumbs } from "@/components/ui/BookingActions";
import { JsonLd, buildBreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy | JUNED TRAVELS",
  description:
    "Privacy Policy for JUNED TRAVELS website visitors, phone/WhatsApp booking inquiries, and analytics practices.",
  alternates: { canonical: "/privacy-policy" },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Privacy Policy" }];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <section className="bg-[#071C35] text-white py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="text-hero-title font-extrabold">Privacy Policy</h1>
          <p className="mt-2 text-sm text-[#C5CBD3]">{SITE_CONFIG.businessName} • {SITE_CONFIG.domain}</p>
        </div>
      </section>

      <section className="py-12 sm:py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-[#334155] leading-relaxed">
          <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-4 flex items-start gap-3 text-sm text-[#9A3412]">
            <Info className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" />
            <p>{SITE_CONFIG.legalStatusNote}</p>
          </div>

          <h2 className="text-xl font-extrabold text-[#071C35]">1. Information Collection</h2>
          <p>
            This website does not include customer login portals, online registration forms,
            contact forms, or online payment checkouts. When you initiate a call ({SITE_CONFIG.phoneDisplay}),
            WhatsApp conversation, or email ({SITE_CONFIG.email}), you voluntarily provide trip
            details such as pickup location, destination, travel date, and passenger count solely
            to coordinate your cab inquiry or booking.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">2. Website Analytics &amp; Cookies</h2>
          <p>
            When analytics or measurement tools are enabled by the site administrator, only
            privacy-safe aggregate navigation and button-click events (such as call or WhatsApp link
            taps) are recorded. Private WhatsApp conversation contents are never transmitted to
            analytics providers by this website.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">3. Third-Party Links</h2>
          <p>
            Clicking WhatsApp, Google Maps, or Google Business Profile links routes you to external
            services governed by their respective privacy policies.
          </p>

          <h2 className="text-xl font-extrabold text-[#071C35]">4. Contact for Privacy Queries</h2>
          <p>
            For questions regarding your inquiry information, contact {SITE_CONFIG.businessName} at{" "}
            <a href={SITE_CONFIG.emailHref} className="text-[#D94B08] font-semibold underline">
              {SITE_CONFIG.email}
            </a>{" "}
            or {SITE_CONFIG.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}
