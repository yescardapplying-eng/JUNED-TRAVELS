"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { SERVICES_DATA } from "@/content/services/services-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

type DropdownKey = "services" | "fleet" | "destinations" | null;

const DESTINATION_LINKS = [
  { label: "Maharashtra Service Areas", href: "/locations" },
  { label: "Popular Cab Routes", href: "/routes" },
  { label: "Mumbai Airport Transfers", href: "/services/airport-pickup-drop" },
  { label: "Maharashtra Tour Destinations", href: "/destinations" },
  { label: "Interstate Destinations", href: "/destinations#interstate" },
  { label: "Travel Guides & Blogs", href: "/blogs" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  // Click outside & Escape key dismissal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const waHref = getWhatsAppHref({ type: "general" });

  return (
    <header
      ref={headerRef}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) {
          closeMenus();
        }
      }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#071C35]/97 backdrop-blur-md border-white/15 shadow-lg"
          : "bg-[#071C35] border-white/10"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[74px] lg:h-[82px] items-center justify-between gap-3">
          {/* Brand Logo (Transparent 3:1 on Deep Navy, clear space preserved, never stretched/cropped) */}
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.businessName} — Home`}
            className="flex items-center shrink-0 py-2 pr-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F56B16]"
          >
            <Image
              src={SITE_CONFIG.brandAssets.logoWebp}
              alt="JUNED TRAVELS — Your Journey Starts Here"
              width={180}
              height={60}
              priority
              className="h-10 sm:h-12 lg:h-[54px] w-auto object-contain select-none"
            />
          </Link>

          {/* Desktop Navigation — Exactly 5 primary items */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            <Link
              href="/"
              data-active={pathname === "/"}
              className="jt-nav-link text-sm font-semibold text-[#F5F5F5] hover:text-white transition-colors py-1"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "services"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "services" ? null : "services"))
                }
                data-active={pathname.startsWith("/services")}
                className="jt-nav-link inline-flex items-center gap-1 text-sm font-semibold text-[#F5F5F5] hover:text-white transition-colors py-1 cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F56B16] transition-transform duration-200 ${
                    openDropdown === "services" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                className={`absolute left-0 top-full pt-3 w-[320px] transition-all duration-200 ${
                  openDropdown === "services"
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-1.5 pointer-events-none"
                }`}
              >
                <div className="rounded-xl bg-[#071C35] border border-white/15 shadow-2xl p-2 grid gap-0.5">
                  <Link
                    href="/services"
                    className="px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#F56B16] hover:bg-[#10365C] transition-colors"
                  >
                    All Services
                  </Link>
                  <div className="my-1 border-t border-white/10" />
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="px-3.5 py-2 rounded-lg text-sm text-[#F5F5F5] hover:bg-[#10365C] hover:text-white transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Our Fleet Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("fleet")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "fleet"}
                aria-haspopup="true"
                onClick={() => setOpenDropdown((prev) => (prev === "fleet" ? null : "fleet"))}
                data-active={pathname.startsWith("/fleet") || pathname === "/pricing"}
                className="jt-nav-link inline-flex items-center gap-1 text-sm font-semibold text-[#F5F5F5] hover:text-white transition-colors py-1 cursor-pointer"
              >
                <span>Our Fleet</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F56B16] transition-transform duration-200 ${
                    openDropdown === "fleet" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                className={`absolute left-0 top-full pt-3 w-[290px] transition-all duration-200 ${
                  openDropdown === "fleet"
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-1.5 pointer-events-none"
                }`}
              >
                <div className="rounded-xl bg-[#071C35] border border-white/15 shadow-2xl p-2 grid gap-0.5">
                  <Link
                    href="/fleet"
                    className="px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#F56B16] hover:bg-[#10365C] transition-colors"
                  >
                    View All Vehicles
                  </Link>
                  <div className="my-1 border-t border-white/10" />
                  {FLEET_VEHICLES.map((vehicle) => (
                    <Link
                      key={vehicle.slug}
                      href={`/fleet/${vehicle.slug}`}
                      className="px-3.5 py-2 rounded-lg text-sm text-[#F5F5F5] hover:bg-[#10365C] hover:text-white transition-colors flex items-center justify-between"
                    >
                      <span>{vehicle.name}</span>
                      <span className="text-[11px] text-[#C5CBD3]">{vehicle.category.split(" ")[0]}</span>
                    </Link>
                  ))}
                  <div className="my-1 border-t border-white/10" />
                  <Link
                    href="/pricing"
                    className="px-3.5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#10365C]/70 hover:bg-[#10365C] transition-colors"
                  >
                    Pricing & Packages
                  </Link>
                </div>
              </div>
            </div>

            {/* Destinations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("destinations")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "destinations"}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === "destinations" ? null : "destinations"
                  )
                }
                data-active={
                  pathname.startsWith("/destinations") ||
                  pathname.startsWith("/locations") ||
                  pathname.startsWith("/routes") ||
                  pathname.startsWith("/blogs")
                }
                className="jt-nav-link inline-flex items-center gap-1 text-sm font-semibold text-[#F5F5F5] hover:text-white transition-colors py-1 cursor-pointer"
              >
                <span>Destinations</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F56B16] transition-transform duration-200 ${
                    openDropdown === "destinations" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                className={`absolute left-0 top-full pt-3 w-[280px] transition-all duration-200 ${
                  openDropdown === "destinations"
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-1.5 pointer-events-none"
                }`}
              >
                <div className="rounded-xl bg-[#071C35] border border-white/15 shadow-2xl p-2 grid gap-0.5">
                  {DESTINATION_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-3.5 py-2.5 rounded-lg text-sm text-[#F5F5F5] hover:bg-[#10365C] hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              data-active={pathname === "/contact"}
              className="jt-nav-link text-sm font-semibold text-[#F5F5F5] hover:text-white transition-colors py-1"
            >
              Contact Us
            </Link>
          </nav>

          {/* Desktop Conversion Actions (Separate from 5 primary nav links) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() =>
                trackConversionEvent("phone_click", {
                  context: "header_desktop",
                  label: "Call Now",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F56B16] hover:bg-[#D94B08] text-white px-3.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", {
                  context: "header_desktop",
                  label: "WhatsApp",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] hover:bg-[#1BA950] text-[#071C35] px-3.5 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile / Tablet Quick Action + Animated Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
              onClick={() =>
                trackConversionEvent("phone_click", {
                  context: "header_mobile_pill",
                  label: "Call",
                })
              }
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#F56B16] text-white px-3 py-2 text-xs font-semibold"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/20 bg-[#10365C]/60 text-white hover:bg-[#10365C] transition-colors cursor-pointer"
            >
              <span className="sr-only">Toggle menu</span>
              <span className="relative w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 w-full bg-white rounded-full transition-transform duration-300 ${
                    mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-[#F56B16] rounded-full transition-opacity duration-200 ${
                    mobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-full bg-white rounded-full transition-transform duration-300 ${
                    mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Contained Mobile Drawer (zero horizontal overflow) */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#071C35]/75 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 bottom-0 w-full max-w-[340px] bg-[#071C35] text-white shadow-2xl border-l border-white/15 flex flex-col transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <Image
              src={SITE_CONFIG.brandAssets.logoWebp}
              alt={SITE_CONFIG.businessName}
              width={150}
              height={50}
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 rounded-lg text-[#C5CBD3] hover:text-white hover:bg-[#10365C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
            <Link
              href="/"
              className="block px-3 py-3 rounded-lg text-base font-semibold text-white hover:bg-[#10365C]"
            >
              Home
            </Link>

            {/* Mobile Services Accordion */}
            <div className="rounded-lg overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileAccordion === "services"}
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "services" ? null : "services"))
                }
                className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-white hover:bg-[#10365C] rounded-lg"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F56B16] transition-transform duration-200 ${
                    mobileAccordion === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "services" && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-[#0B2544] rounded-lg mt-1">
                  <Link href="/services" className="block py-2 px-2 text-sm font-semibold text-[#F56B16]">
                    All Services
                  </Link>
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block py-2 px-2 text-sm text-[#E2E8F0] hover:text-white"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Fleet Accordion */}
            <div className="rounded-lg overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileAccordion === "fleet"}
                onClick={() =>
                  setMobileAccordion((prev) => (prev === "fleet" ? null : "fleet"))
                }
                className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-white hover:bg-[#10365C] rounded-lg"
              >
                <span>Our Fleet</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F56B16] transition-transform duration-200 ${
                    mobileAccordion === "fleet" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "fleet" && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-[#0B2544] rounded-lg mt-1">
                  <Link href="/fleet" className="block py-2 px-2 text-sm font-semibold text-[#F56B16]">
                    View All Vehicles
                  </Link>
                  {FLEET_VEHICLES.map((vehicle) => (
                    <Link
                      key={vehicle.slug}
                      href={`/fleet/${vehicle.slug}`}
                      className="block py-2 px-2 text-sm text-[#E2E8F0] hover:text-white"
                    >
                      {vehicle.name}
                    </Link>
                  ))}
                  <Link href="/pricing" className="block py-2 px-2 text-sm font-semibold text-white">
                    Pricing & Packages
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Destinations Accordion */}
            <div className="rounded-lg overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileAccordion === "destinations"}
                onClick={() =>
                  setMobileAccordion((prev) =>
                    prev === "destinations" ? null : "destinations"
                  )
                }
                className="w-full flex items-center justify-between px-3 py-3 text-base font-semibold text-white hover:bg-[#10365C] rounded-lg"
              >
                <span>Destinations</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#F56B16] transition-transform duration-200 ${
                    mobileAccordion === "destinations" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "destinations" && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-[#0B2544] rounded-lg mt-1">
                  {DESTINATION_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2 px-2 text-sm text-[#E2E8F0] hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="block px-3 py-3 rounded-lg text-base font-semibold text-white hover:bg-[#10365C]"
            >
              Contact Us
            </Link>

            <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-2 gap-2 px-3">
              <Link href="/about" className="py-1.5 text-sm text-[#C5CBD3] hover:text-white">
                About Us
              </Link>
              <Link href="/gallery" className="py-1.5 text-sm text-[#C5CBD3] hover:text-white">
                Gallery
              </Link>
              <Link href="/reviews" className="py-1.5 text-sm text-[#C5CBD3] hover:text-white">
                Reviews
              </Link>
              <Link href="/faqs" className="py-1.5 text-sm text-[#C5CBD3] hover:text-white">
                FAQs
              </Link>
            </div>
          </div>

          <div className="p-4 border-t border-white/10 space-y-2.5 bg-[#051529]">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#25D366] text-[#071C35] font-bold py-3 text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book on WhatsApp</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#F56B16] text-white font-bold py-3 text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
