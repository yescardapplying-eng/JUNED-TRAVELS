"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SmartImage as Image } from "@/components/ui/SmartImage";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "@/content/gallery/gallery-data";

export function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    triggerRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8" role="tablist" aria-label="Gallery categories">
        {GALLERY_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                active
                  ? "bg-[#071C35] text-white shadow-sm ring-2 ring-[#F56B16]/50"
                  : "bg-[#F4F6F9] text-[#101828] hover:bg-[#E2E8F0]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Grid — zero horizontal overflow */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => (
          <figure
            key={item.id}
            className="jt-card group rounded-2xl overflow-hidden flex flex-col bg-white"
          >
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveIndex(idx);
              }}
              aria-label={`Open image: ${item.title}`}
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC] cursor-pointer text-left"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="jt-card-img object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#071C35]/88 text-white text-[11px] font-semibold px-3 py-1">
                {item.isRepresentativeVisual ? "Representative Visual" : "Actual Photo"}
              </span>
              <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-[#071C35] shadow-md opacity-90 group-hover:bg-[#F56B16] group-hover:text-white transition-colors">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D94B08]">
                  {item.category}
                </p>
                <h3 className="font-bold text-[#071C35] text-base mt-1">{item.title}</h3>
              </div>
              <p className="text-sm text-[#64748B] mt-2 leading-relaxed">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071C35]/92 p-4"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = touchStartX.current;
            const end = e.changedTouches[0]?.clientX ?? null;
            if (start !== null && end !== null) {
              if (start - end > 40) showNext();
              else if (end - start > 40) showPrev();
            }
            touchStartX.current = null;
          }}
        >
          <div className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-[#071C35] text-white">
              <p className="text-sm sm:text-base font-bold truncate pr-4">{activeItem.title}</p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="p-2 rounded-lg hover:bg-[#10365C] text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-[#F8FAFC]">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-contain"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071C35]/80 hover:bg-[#F56B16] text-white flex items-center justify-center shadow-lg cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#071C35]/80 hover:bg-[#F56B16] text-white flex items-center justify-center shadow-lg cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-[#475569]">{activeItem.caption}</p>
              <span className="text-xs font-semibold text-[#64748B]">
                {(activeIndex ?? 0) + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
