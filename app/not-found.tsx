import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { BookingButtons } from "@/components/ui/BookingActions";

export default function NotFoundPage() {
  return (
    <section className="py-16 sm:py-24 bg-[#F4F6F9]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block rounded-2xl bg-[#071C35] px-6 py-4 mb-6 shadow-md">
          <Image
            src={SITE_CONFIG.brandAssets.logoWebp}
            alt={SITE_CONFIG.businessName}
            width={180}
            height={60}
            className="h-12 w-auto object-contain"
          />
        </div>
        <p className="font-display-automotive text-6xl font-extrabold text-[#F56B16]">404</p>
        <h1 className="text-section-title font-extrabold text-[#071C35] mt-2">
          Page Not Found — Let&apos;s Get Your Journey Back on Track
        </h1>
        <p className="mt-3 text-base text-[#64748B] max-w-xl mx-auto">
          The page you requested could not be found or has moved. Explore our cab services, fleet,
          routes, or contact {SITE_CONFIG.businessName} directly.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#071C35] hover:bg-[#10365C] text-white font-bold text-sm px-5 py-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="rounded-lg border border-[#CBD5E1] bg-white hover:border-[#071C35] text-[#071C35] font-bold text-sm px-5 py-3"
          >
            Services
          </Link>
          <Link
            href="/fleet"
            className="rounded-lg border border-[#CBD5E1] bg-white hover:border-[#071C35] text-[#071C35] font-bold text-sm px-5 py-3"
          >
            Our Fleet
          </Link>
          <Link
            href="/routes"
            className="rounded-lg border border-[#CBD5E1] bg-white hover:border-[#071C35] text-[#071C35] font-bold text-sm px-5 py-3"
          >
            Popular Routes
          </Link>
        </div>

        <div className="mt-8 flex justify-center">
          <BookingButtons intent={{ type: "general" }} context="404_page" />
        </div>
      </div>
    </section>
  );
}
