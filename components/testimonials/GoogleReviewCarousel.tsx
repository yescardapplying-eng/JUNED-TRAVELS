"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Star, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/content/business/site-config";
import { trackConversionEvent } from "@/lib/analytics";
import type { GoogleReviewRecord } from "@/types";

interface ReviewsPayload {
  status: "connected" | "pending_credentials";
  source: string;
  averageRating: number | null;
  totalReviewCount: number | null;
  reviews: GoogleReviewRecord[];
}

interface GoogleReviewCarouselProps {
  /** If true, hides the empty carousel cleanly in production sections (like homepage) when credentials are pending */
  hideWhenEmpty?: boolean;
}

export function GoogleReviewCarousel({ hideWhenEmpty = true }: GoogleReviewCarouselProps) {
  const [payload, setPayload] = useState<ReviewsPayload | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(3);
  const [isPausedUser, setIsPausedUser] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocusInside, setIsFocusInside] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isInViewport, setIsInViewport] = useState(true);
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((data: ReviewsPayload) => {
        if (active) setPayload(data);
      })
      .catch(() => {
        if (active) {
          setPayload({
            status: "pending_credentials",
            source: "Google Business Profile",
            averageRating: null,
            totalReviewCount: null,
            reviews: [],
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(mq.matches);
    const rafId = window.requestAnimationFrame(onChange);
    mq.addEventListener("change", onChange);

    const updateCards = () => {
      const w = window.innerWidth;
      if (w >= 1024) setCardsVisible(3);
      else if (w >= 640) setCardsVisible(2);
      else setCardsVisible(1);
    };
    updateCards();
    window.addEventListener("resize", updateCards);

    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", updateCards);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const reviews = payload?.reviews ?? [];
  const total = reviews.length;

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const isReadingExpanded = expandedReviewId !== null;
  const shouldAutoplay =
    total > cardsVisible &&
    !reducedMotion &&
    !isPausedUser &&
    !isHovering &&
    !isFocusInside &&
    !isTouching &&
    !isReadingExpanded &&
    isInViewport;

  useEffect(() => {
    if (!shouldAutoplay) return;
    const timer = window.setInterval(nextSlide, 2000);
    return () => window.clearInterval(timer);
  }, [shouldAutoplay, nextSlide]);

  if (!payload) {
    return null;
  }

  // Hide empty carousel in production when credentials / genuine reviews are unavailable
  if (reviews.length === 0) {
    if (hideWhenEmpty) {
      // Only show a compact verified-profile link if a real Google Review URL is configured
      if (!SITE_CONFIG.googleReviewUrl) return null;
      return (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D94B08]">
              Verified Google Business Profile
            </p>
            <h3 className="text-xl font-bold text-[#071C35] mt-1">
              Read Customer Experiences on Google
            </h3>
            <p className="text-sm text-[#64748B] mt-1">
              View authentic feedback shared by travellers directly on Google.
            </p>
          </div>
          <a
            href={SITE_CONFIG.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("google_review_click", {
                context: "review_link_only",
                label: "Read All Reviews on Google",
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#071C35] hover:bg-[#10365C] text-white px-5 py-3 text-sm font-semibold transition-colors shrink-0"
          >
            <span>Read All Reviews on Google</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 text-center max-w-2xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest text-[#D94B08]">
          Google Business Profile Integration Pending
        </p>
        <h3 className="text-2xl font-bold text-[#071C35] mt-2">
          Genuine Customer Reviews Only
        </h3>
        <p className="text-sm sm:text-base text-[#64748B] mt-3 leading-relaxed">
          JUNED TRAVELS does not publish fabricated or edited testimonials. Live customer reviews
          from our verified Google Business Profile will appear here automatically once authorized
          API credentials are connected.
        </p>
        {SITE_CONFIG.googleReviewUrl && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={SITE_CONFIG.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("google_review_click", {
                  context: "reviews_page_pending",
                  label: "Read All Reviews on Google",
                })
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#071C35] hover:bg-[#10365C] text-white px-5 py-3 text-sm font-semibold"
            >
              <span>Read All Reviews on Google</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    );
  }

  // Compute visible slice wrapping cleanly without duplicating DOM nodes unnecessarily
  const displayedReviews: GoogleReviewRecord[] = [];
  const count = Math.min(cardsVisible, total);
  for (let i = 0; i < count; i++) {
    displayedReviews.push(reviews[(currentIndex + i) % total]);
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocus={() => setIsFocusInside(true)}
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node)) {
          setIsFocusInside(false);
        }
      }}
      onTouchStart={(e) => {
        setIsTouching(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        setIsTouching(false);
        const start = touchStartX.current;
        const end = e.changedTouches[0]?.clientX ?? null;
        if (start !== null && end !== null) {
          const diff = start - end;
          if (diff > 40) nextSlide();
          else if (diff < -40) prevSlide();
        }
        touchStartX.current = null;
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Genuine Google customer reviews"
      className="w-full"
    >
      {/* Header Summary & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          {payload.averageRating !== null && (
            <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#E2E8F0] px-4 py-2 shadow-xs">
              <span className="text-xl font-extrabold text-[#071C35]">
                {payload.averageRating.toFixed(1)}
              </span>
              <div className="flex items-center gap-0.5 text-[#F56B16]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              {payload.totalReviewCount !== null && (
                <span className="text-xs text-[#64748B] font-medium">
                  ({payload.totalReviewCount} Google reviews)
                </span>
              )}
            </div>
          )}
          <span className="text-xs font-semibold text-[#64748B]">
            Source: {payload.source}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPausedUser((p) => !p)}
            aria-label={isPausedUser ? "Play review carousel" : "Pause review carousel"}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] bg-white text-[#071C35] hover:border-[#F56B16] transition-colors cursor-pointer"
          >
            {isPausedUser ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous review"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] bg-white text-[#071C35] hover:border-[#F56B16] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next review"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] bg-white text-[#071C35] hover:border-[#F56B16] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Responsive Card Grid (3 desktop, 2 tablet, 1 mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedReviews.map((review) => {
          const isLong = review.text.length > 220;
          const isExpanded = expandedReviewId === review.id;
          const displayText =
            isLong && !isExpanded ? `${review.text.slice(0, 220).trimEnd()}…` : review.text;

          return (
            <article
              key={review.id}
              className="jt-card rounded-2xl p-6 flex flex-col justify-between min-h-[240px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5 text-[#F56B16]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? "fill-current" : "text-[#CBD5E1]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#64748B]">
                    {review.relativeTimeDescription}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#101828] leading-relaxed">
                  {displayText}
                </p>

                {isLong && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedReviewId((curr) => (curr === review.id ? null : review.id))
                    }
                    className="mt-2 text-xs font-bold text-[#D94B08] hover:underline cursor-pointer"
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                  </button>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-sm text-[#071C35] truncate">{review.authorName}</p>
                  <p className="text-xs text-[#64748B]">Verified {payload.source} Review</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pagination Indicators */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {reviews.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              aria-label={`Show review ${idx + 1}`}
              aria-current={idx === currentIndex ? "true" : undefined}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === currentIndex ? "w-7 bg-[#F56B16]" : "w-2.5 bg-[#C5CBD3] hover:bg-[#64748B]"
              }`}
            />
          ))}
        </div>
      )}

      {/* Google Links */}
      {SITE_CONFIG.googleReviewUrl && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE_CONFIG.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("google_review_click", {
                context: "carousel_footer",
                label: "Read All Reviews on Google",
              })
            }
            className="inline-flex items-center gap-2 rounded-lg border border-[#071C35] px-5 py-2.5 text-sm font-semibold text-[#071C35] hover:bg-[#071C35] hover:text-white transition-colors"
          >
            <span>Read All Reviews on Google</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={SITE_CONFIG.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent("google_review_click", {
                context: "carousel_footer",
                label: "Leave a Google Review",
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#F56B16] hover:bg-[#D94B08] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            <span>Leave a Google Review</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
}
