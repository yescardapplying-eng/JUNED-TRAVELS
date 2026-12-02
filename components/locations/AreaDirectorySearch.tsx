"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { LOCAL_AREA_DIRECTORY } from "@/content/locations/local-areas-data";
import { getWhatsAppHref } from "@/lib/whatsapp";

const ZONES = [
  "All Zones",
  "Nalasopara & Vasai-Virar",
  "Palghar Belt",
  "Western & Central Mumbai",
  "Thane & Navi Mumbai",
] as const;

export function AreaDirectorySearch() {
  const [query, setQuery] = useState("");
  const [selectedZone, setSelectedZone] = useState<string>("All Zones");

  const normalized = query.trim().toLowerCase();
  const filtered = LOCAL_AREA_DIRECTORY.filter((entry) => {
    const zoneMatch = selectedZone === "All Zones" || entry.zone === selectedZone;
    const textMatch = !normalized || entry.name.toLowerCase().includes(normalized);
    return zoneMatch && textMatch;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between mb-6">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search locality (e.g. Wakanpada, Virar, Mira Road, Thane)..."
            aria-label="Search supported local pickup areas"
            className="w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-4 py-2.5 text-sm text-[#101828] placeholder:text-[#64748B] focus:border-[#F56B16] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {ZONES.map((zone) => {
            const active = selectedZone === zone;
            return (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedZone(zone)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#071C35] text-white"
                    : "bg-white border border-[#E2E8F0] text-[#334155] hover:border-[#F56B16]"
                }`}
              >
                {zone}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center">
          <p className="text-[#071C35] font-bold">No matching area in the quick directory.</p>
          <p className="text-sm text-[#64748B] mt-1">
            Contact JUNED TRAVELS directly on WhatsApp (+91 88620 80220) to confirm pickup availability for your locality.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((area) => (
            <div
              key={`${area.zone}-${area.name}`}
              className="rounded-xl border border-[#E2E8F0] bg-white p-4 flex items-center justify-between gap-3 hover:border-[#F56B16]/60 transition-colors"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <MapPin className="w-4 h-4 text-[#F56B16] shrink-0 mt-1" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-bold text-sm sm:text-base text-[#071C35] truncate">
                    {area.name}
                  </p>
                  <p className="text-xs text-[#64748B] truncate">{area.zone}</p>
                </div>
              </div>

              {area.publishedSlug ? (
                <Link
                  href={`/locations/${area.publishedSlug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#D94B08] hover:text-[#071C35] shrink-0"
                >
                  <span>Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <a
                  href={getWhatsAppHref({ type: "location", areaName: area.name })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#071C35] hover:text-[#D94B08] shrink-0"
                >
                  Check Pickup
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
