import Link from "next/link";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import { ArrowRight, CheckCircle2, MapPin, Phone, MessageCircle } from "lucide-react";
import { HOMEPAGE_SEO, SITE_CONFIG } from "@/content/business/site-config";
import { SERVICES_DATA } from "@/content/services/services-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import {
  PRICING_CONFIG,
  RENTAL_PACKAGE_TYPES,
  TRANSPARENT_CHARGE_COMPONENTS,
} from "@/content/pricing/rates";
import { PUBLISHED_ROUTES } from "@/content/routes/routes-data";
import { MAHARASHTRA_DISTRICTS, MAHARASHTRA_REGIONS } from "@/content/locations/districts-data";
import { PUBLISHED_LOCATIONS } from "@/content/locations/local-areas-data";
import { PUBLISHED_DESTINATIONS } from "@/content/destinations/destinations-data";
import { BLOG_ARTICLES } from "@/content/blogs/blogs-data";
import { GALLERY_ITEMS } from "@/content/gallery/gallery-data";
import { HOMEPAGE_FAQS } from "@/content/faqs/page-faqs";
import { BookingButtons, SectionHeading } from "@/components/ui/BookingActions";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FleetCard } from "@/components/fleet/FleetCard";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { GoogleReviewCarousel } from "@/components/testimonials/GoogleReviewCarousel";
import { getWhatsAppHref } from "@/lib/whatsapp";

export const metadata = {
  title: HOMEPAGE_SEO.title,
  description: HOMEPAGE_SEO.description,
  alternates: { canonical: "/" },
};

const TRUST_INDICATORS = [
  {
    icon: "location" as const,
    title: "Nalasopara East Base",
    desc: "Direct dispatch coordination from Wakanpada, Nalasopara East across Vasai-Virar & Mumbai.",
  },
  {
    icon: "pricing" as const,
    title: "Transparent Fare Quotes",
    desc: "Clear upfront breakdown of distance, tolls, parking & permits before departure.",
  },
  {
    icon: "safety" as const,
    title: "Chauffeur-Driven Fleet",
    desc: "Clean hatchbacks, sedans, MPVs & group vehicles matched to your family or business trip.",
  },
  {
    icon: "support" as const,
    title: "Direct Call & WhatsApp",
    desc: "Zero booking forms or logins—confirm availability directly with JUNED TRAVELS.",
  },
];

const BOOKING_STEPS = [
  {
    step: "01",
    title: "Share Your Trip Details",
    desc: "Call +91 88620 80220 or tap WhatsApp with your pickup location, destination, travel date, and passenger/luggage count.",
  },
  {
    step: "02",
    title: "Choose Vehicle & Review Quote",
    desc: "We recommend a suitable vehicle (Wagon R, Dzire, Ertiga, Carens, Innova Crysta, or Tata Winger) with transparent fare & toll terms.",
  },
  {
    step: "03",
    title: "Confirm & Travel Comfortably",
    desc: "Once your pickup slot and quotation are confirmed, enjoy doorstep chauffeur-driven service from start to finish.",
  },
];

export default function HomePage() {
  const featuredRoutes = PUBLISHED_ROUTES.slice(0, 9);
  const featuredDestinations = PUBLISHED_DESTINATIONS.slice(0, 6);
  const featuredBlogs = BLOG_ARTICLES.slice(0, 3);
  const featuredGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <>
      {/* 1. PREMIUM ANIMATED AUTOMOTIVE HERO SECTION (Single H1 for SEO parity) */}
      <section className="relative bg-[#071C35] text-white overflow-hidden">
        {/* Desktop 3:1 Visual Background */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <Image
            src="/images/hero/juned-travels-hero-desktop.svg"
            alt="Representative JUNED TRAVELS highway convoy featuring white Innova Crysta, Ertiga, and Dzire on a Maharashtra expressway"
            fill
            priority
            sizes="100vw"
            className="jt-hero-media object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #071C35 0%, rgba(7,28,53,0.92) 42%, rgba(7,28,53,0.45) 72%, rgba(7,28,53,0.18) 100%)",
            }}
          />
        </div>

        {/* Unified Responsive Hero Copy (Single DOM Copy & Single H1 across mobile + desktop) */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-9 pb-6 md:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p
              className="jt-hero-stagger text-xs lg:text-sm font-bold uppercase tracking-[0.18em] text-[#F56B16]"
              style={{ animationDelay: "40ms" }}
            >
              YOUR TRUSTED TRAVEL PARTNER
            </p>
            <p
              className="jt-hero-stagger font-display-automotive text-3xl lg:text-4xl font-bold uppercase tracking-wide text-[#F5F5F5] mt-2"
              style={{ animationDelay: "90ms" }}
            >
              Your Journey Starts Here.
            </p>
            <h1
              className="jt-hero-stagger text-hero-title font-extrabold text-white mt-2 md:mt-3"
              style={{ animationDelay: "140ms" }}
            >
              {HOMEPAGE_SEO.h1}
            </h1>
            <p
              className="jt-hero-stagger mt-3 md:mt-4 text-sm sm:text-base lg:text-lg text-[#E2E8F0] leading-relaxed max-w-xl"
              style={{ animationDelay: "190ms" }}
            >
              From local city rides and airport transfers to comfortable outstation journeys,
              JUNED TRAVELS helps you travel with the right vehicle, transparent fare information
              and convenient direct booking.
            </p>
            <div className="jt-hero-stagger mt-5 md:mt-7" style={{ animationDelay: "240ms" }}>
              <BookingButtons
                intent={{ type: "general" }}
                context="hero_primary"
                whatsappLabel="Book Your Cab on WhatsApp"
                callLabel={`Call ${SITE_CONFIG.phoneDisplay}`}
                size="lg"
                stackOnMobile
              />
            </div>
          </div>
        </div>

        {/* Dedicated Mobile 4:5 Hero Composition (visible < md so vehicles are never cropped out) */}
        <div className="md:hidden relative aspect-[4/5] max-h-[380px] w-full overflow-hidden">
          <Image
            src="/images/hero/juned-travels-hero-mobile.svg"
            alt="Representative mobile hero composition of white Innova Crysta and Ertiga on a Maharashtra highway"
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
          <div
            className="absolute inset-x-0 top-0 h-16"
            style={{
              background: "linear-gradient(180deg, #071C35 0%, rgba(7,28,53,0) 100%)",
            }}
          />
        </div>
      </section>

      {/* 2. QUICK BOOKING STRIP */}
      <section className="bg-[#10365C] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm">
            <MapPin className="w-4 h-4 text-[#F56B16] shrink-0" aria-hidden="true" />
            <span>
              <strong className="text-white">Base:</strong>{" "}
              <span className="text-[#E2E8F0]">Wakanpada, Nalasopara East • Serving Maharashtra &amp; Pan India</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold">
            <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center gap-1.5 text-[#F56B16] hover:text-white transition-colors">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppHref({ type: "airport" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Airport Transfer Quote</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. BUSINESS BENEFITS & TRUST INDICATORS */}
      <section className="bg-[#F4F6F9] py-12 sm:py-14 border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_INDICATORS.map((item, idx) => (
              <div
                key={item.title}
                data-reveal="up"
                data-reveal-delay={String(idx * 80)}
                className="group rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-xs hover:border-[#F56B16]/50 transition-colors"
              >
                <BrandIcon name={item.icon} size={34} />
                <h2 className="mt-3 text-base font-extrabold text-[#071C35]">{item.title}</h2>
                <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR TRANSPORTATION SERVICES */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Our Transportation Services"
              title="Complete Cab Solutions for Local, Airport & Outstation Travel"
              description="Choose from nine dedicated chauffeur-driven travel services tailored around family comfort, airport punctuality, corporate discipline, and intercity flexibility."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35] shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => (
              <ServiceCard key={service.slug} service={service} delayIndex={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPLORE OUR VEHICLE FLEET */}
      <section className="py-16 sm:py-20 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Explore Our Fleet"
              title="Clean, Air-Conditioned Vehicles for Every Group Size"
              description="From economy hatchbacks and sedans to spacious 6–7 seater MPVs and Tata Winger group vans, confirm the right vehicle directly on WhatsApp."
            />
            <Link
              href="/fleet"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35] shrink-0"
            >
              <span>Explore Full Fleet</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLEET_VEHICLES.map((vehicle, idx) => (
              <FleetCard key={vehicle.slug} vehicle={vehicle} delayIndex={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENT PRICING & RENTAL PACKAGES */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Transparent Pricing"
            title="Clear Rental Packages & Honest Fare Quotations"
            description={PRICING_CONFIG.quoteCallout}
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RENTAL_PACKAGE_TYPES.map((pkg, idx) => (
              <div
                key={pkg.id}
                data-reveal="up"
                data-reveal-delay={String(idx * 80)}
                className="jt-card rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#FFF7ED] text-[#D94B08] text-xs font-bold px-3 py-1">
                    {pkg.subtitle}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#071C35] mt-3">{pkg.title}</h3>
                  <p className="text-xs font-semibold text-[#64748B] mt-1">{pkg.applicableFor}</p>
                  <p className="text-sm text-[#475569] mt-3 leading-relaxed">{pkg.howItWorks}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold text-[#071C35] mb-3">{pkg.fareLabel}</p>
                  <a
                    href={getWhatsAppHref({ type: "pricing", packageName: pkg.whatsappPackageLabel })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full rounded-lg bg-[#071C35] hover:bg-[#F56B16] text-white text-xs font-bold py-2.5 px-3 transition-colors"
                  >
                    Request Fare Quote
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div
            data-reveal="up"
            className="mt-8 rounded-2xl bg-[#071C35] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-xl font-bold">No Hidden Mandatory Charges</h3>
              <p className="text-sm text-[#C5CBD3] mt-1.5 max-w-2xl">
                Every confirmed quote explains {TRANSPARENT_CHARGE_COMPONENTS.length} key fare
                items clearly—minimum daily km, extra km/hour rates, driver allowance, night charges,
                waiting rules, tolls, parking, and state permits.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-lg bg-white text-[#071C35] hover:bg-[#F5F5F5] font-bold text-sm px-5 py-3 transition-colors"
              >
                <span>View Pricing Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppHref({ type: "pricing" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] font-bold text-sm px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Get Fare Quote</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. POPULAR CAB BOOKING ROUTES */}
      <section className="py-16 sm:py-20 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Popular Cab Routes"
              title="Airport Transfers, Outstation Corridors & Interstate Routes"
              description="Explore verified route guides with approximate highway distances, travel duration caveats, and vehicle recommendations."
            />
            <Link
              href="/routes"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35] shrink-0"
            >
              <span>Browse All Routes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredRoutes.map((route, idx) => (
              <article
                key={route.slug}
                data-reveal="up"
                data-reveal-delay={String(Math.min(idx, 5) * 75)}
                className="jt-card rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D94B08]">
                      {route.category}
                    </span>
                    <BrandIcon name="route" size={26} />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071C35] mt-2">
                    {route.origin} to {route.destination}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1.5">{route.approxDistance}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">{route.estimatedDuration}</p>
                  <p className="text-sm text-[#475569] mt-3 leading-relaxed">{route.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                  <Link
                    href={`/routes/${route.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#071C35] hover:text-[#D94B08]"
                  >
                    <span>Route Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppHref({
                      type: "route",
                      origin: route.origin,
                      destination: route.destination,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] text-xs font-bold px-3.5 py-2 transition-colors"
                  >
                    WhatsApp Quote
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. MAHARASHTRA SERVICE COVERAGE */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Service Coverage"
                title="Local Pickups in Vasai-Virar & Destinations Across All 36 Maharashtra Districts"
                description="JUNED TRAVELS operates physically from Wakanpada, Nalasopara East—offering priority pickups across Vasai-Virar, Palghar, Mumbai & Thane, and outstation destination travel across Maharashtra & Pan India."
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {PUBLISHED_LOCATIONS.slice(0, 8).map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="rounded-full bg-[#F4F6F9] hover:bg-[#071C35] text-[#071C35] hover:text-white border border-[#E2E8F0] px-3.5 py-1.5 text-xs font-semibold transition-colors"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F56B16] hover:bg-[#D94B08] text-white font-bold text-sm px-5 py-3 transition-colors"
                >
                  <span>Explore Complete Location Directory</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MAHARASHTRA_REGIONS.map((region, idx) => {
                const regionDistricts = MAHARASHTRA_DISTRICTS.filter((d) => d.region === region);
                return (
                  <div
                    key={region}
                    data-reveal="up"
                    data-reveal-delay={String(idx * 70)}
                    className="rounded-2xl border border-[#E2E8F0] bg-[#F4F6F9] p-5"
                  >
                    <h3 className="font-extrabold text-[#071C35] text-base">{region}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
                      {regionDistricts
                        .map((d) => (d.formerName ? `${d.name} (${d.formerName})` : d.name))
                        .join(" • ")}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE JUNED TRAVELS & HOW TO BOOK */}
      <section className="py-16 sm:py-20 bg-[#071C35] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                light
                eyebrow="Why Choose JUNED TRAVELS"
                title="Built Around Punctuality, Clarity & Human Support"
                description="Instead of unpredictable aggregator surges or anonymous chatbots, you speak directly with a local travel coordinator in Nalasopara East."
              />
              <ul className="mt-7 space-y-3.5 text-sm sm:text-base text-[#E2E8F0]">
                {[
                  "Genuine local base in Wakanpada, Nalasopara East serving Vasai-Virar & Mumbai",
                  "Multiple vehicle tiers matched honestly to passenger count and suitcase size",
                  "Advance-confirmed airport transfers with Terminal 1 & Terminal 2 coordination",
                  "Clear explanation of tolls, parking, driver allowance & state permits before travel",
                  "Zero mandatory registration, login, or complicated checkout forms",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#F56B16] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#F56B16] mb-2">
                How to Book Your Cab
              </p>
              <h2 className="text-section-title font-extrabold text-white">
                3 Simple Steps via Call or WhatsApp
              </h2>
              <div className="mt-6 space-y-4">
                {BOOKING_STEPS.map((item, idx) => (
                  <div
                    key={item.step}
                    data-reveal="up"
                    data-reveal-delay={String(idx * 90)}
                    className="rounded-2xl bg-[#10365C] border border-white/10 p-5 flex items-start gap-4"
                  >
                    <span className="font-display-automotive text-3xl font-extrabold text-[#F56B16] leading-none">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-bold text-base sm:text-lg text-white">{item.title}</h3>
                      <p className="text-sm text-[#C5CBD3] mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <BookingButtons intent={{ type: "general" }} context="home_how_to_book" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. POPULAR TRAVEL DESTINATIONS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Popular Travel Destinations"
              title="Hill Stations, Konkan Beaches & Sacred Pilgrimage Circuits"
              description="Discover verified Maharashtra and Pan-India destinations accessible via private chauffeur-driven cab."
            />
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35] shrink-0"
            >
              <span>All Destinations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDestinations.map((dest, idx) => (
              <article
                key={dest.slug}
                data-reveal="up"
                data-reveal-delay={String(Math.min(idx, 5) * 85)}
                className="jt-card group rounded-2xl overflow-hidden flex flex-col justify-between"
              >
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
                    <span>Explore Travel Guide</span>
                    <ArrowRight className="w-4 h-4 jt-cta-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. GALLERY PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Fleet & Travel Gallery"
              title="Representative Vehicle & Journey Visuals"
              description="Preview vehicle profiles and Maharashtra travel environments—clearly distinguishing representative fleet visuals from owner-supplied real photographs."
            />
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35] shrink-0"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {featuredGallery.map((item, idx) => (
              <Link
                key={item.id}
                href="/gallery"
                data-reveal="scale"
                data-reveal-delay={String(idx * 70)}
                className="jt-card group rounded-2xl overflow-hidden bg-white"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="jt-card-img object-contain p-2"
                  />
                </div>
                <div className="p-3 sm:p-4 border-t border-[#E2E8F0]">
                  <p className="text-xs font-bold text-[#D94B08]">{item.category}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#071C35] mt-0.5 line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. GENUINE GOOGLE CUSTOMER REVIEWS (Hidden cleanly when credentials/reviews are unavailable) */}
      <section className="bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GoogleReviewCarousel hideWhenEmpty />
        </div>
      </section>

      {/* 13. ABOUT JUNED TRAVELS */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-3xl bg-[#071C35] p-8 sm:p-10 w-full max-w-md flex flex-col items-center text-center shadow-lg">
              <Image
                src={SITE_CONFIG.brandAssets.logoWebp}
                alt="JUNED TRAVELS Logo"
                width={300}
                height={100}
                className="w-full max-w-[260px] h-auto object-contain"
              />
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#F56B16]">
                {SITE_CONFIG.tagline}
              </p>
              <p className="mt-3 text-sm text-[#C5CBD3]">{SITE_CONFIG.address.full}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About JUNED TRAVELS"
              title="Dependable Ground Transportation from Nalasopara East to Across India"
              description="JUNED TRAVELS is a local cab rental, airport transfer, and outstation travel provider anchored in Wakanpada, Nalasopara East, Vasai-Virar. Our focus is straightforward: well-matched vehicles, clear upfront quotes, respectful chauffeur service, and effortless communication by phone or WhatsApp."
            />
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#071C35] hover:bg-[#10365C] text-white font-bold text-sm px-5 py-3 transition-colors"
              >
                <span>More About Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] hover:border-[#071C35] text-[#071C35] font-bold text-sm px-5 py-3 transition-colors"
              >
                <span>Customer Reviews &amp; Google Profile</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 14. LATEST TRAVEL GUIDES & ARTICLES */}
      <section className="py-16 sm:py-20 bg-[#F4F6F9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Travel Guides & Blogs"
              title="Practical Road Trip & Cab Booking Advice"
              description="Helpful guides covering Mumbai Airport departure planning, Maharashtra outstation fare transparency, and vehicle comparisons."
            />
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35] shrink-0"
            >
              <span>Read All Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBlogs.map((post, idx) => (
              <article
                key={post.slug}
                data-reveal="up"
                data-reveal-delay={String(idx * 90)}
                className="jt-card group rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-[#071C35]">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="jt-card-img object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-bold text-[#D94B08]">{post.category}</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#071C35] mt-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071C35] hover:text-[#D94B08]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 jt-cta-arrow" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. FREQUENTLY ASKED QUESTIONS (SEQUENTIAL SINGLE-OPEN ACCORDION) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion
            items={HOMEPAGE_FAQS}
            heading="Frequently Asked Questions"
            subheading="Answers to common questions about booking cabs, Mumbai Airport transfers, fleet options, and fare transparency."
          />
          <div className="mt-6 text-center">
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D94B08] hover:text-[#071C35]"
            >
              <span>Explore More FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. FINAL PROMOTIONAL BOOKING BANNER */}
      <section className="bg-[#10365C] text-white py-14 sm:py-16 border-t border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F56B16]">
            {SITE_CONFIG.tagline}
          </p>
          <h2 className="text-section-title font-extrabold text-white mt-2">
            Ready to Plan Your Next Ride from Nalasopara, Vasai-Virar or Mumbai?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#E2E8F0] max-w-2xl mx-auto">
            Get current vehicle availability and a transparent fare quote directly from JUNED
            TRAVELS—no middlemen, no forms.
          </p>
          <div className="mt-7 flex justify-center">
            <BookingButtons
              intent={{ type: "general" }}
              context="home_final_banner"
              whatsappLabel="Book Your Cab on WhatsApp"
              callLabel={`Call ${SITE_CONFIG.phoneDisplay}`}
              size="lg"
              stackOnMobile
            />
          </div>
        </div>
      </section>
    </>
  );
}
