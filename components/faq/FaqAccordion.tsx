"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/types";

interface FaqAccordionProps {
  items: FAQItem[];
  heading?: string;
  subheading?: string;
}

const TRANSITION_MS = 280;

/**
 * Single-open sequential FAQ Accordion (Section 24):
 * - All answers remain rendered inside SSR HTML for crawlability & accessibility.
 * - Clicking a second item while one is open smoothly closes the open item first,
 *   waits for its closing transition (~280ms), and then smoothly opens the new item.
 * - Rapid repeated clicks cancel pending transition timers cleanly without breaking state.
 */
export function FaqAccordion({
  items,
  heading = "Frequently Asked Questions",
  subheading,
}: FaqAccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [closingId, setClosingId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleToggle = (targetId: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (openId === targetId) {
      setOpenId(null);
      setClosingId(null);
      return;
    }

    if (openId !== null && !reducedMotion) {
      setClosingId(openId);
      setOpenId(null);
      timerRef.current = window.setTimeout(() => {
        setClosingId(null);
        setOpenId(targetId);
        timerRef.current = null;
      }, TRANSITION_MS);
    } else {
      setClosingId(null);
      setOpenId(targetId);
    }
  };

  return (
    <div className="w-full">
      {heading && (
        <div className="mb-6">
          <h2 className="text-section-title font-extrabold text-[#071C35]">{heading}</h2>
          {subheading && <p className="mt-2 text-[#64748B] text-base">{subheading}</p>}
        </div>
      )}

      <div className="space-y-3">
        {items.map((item) => {
          const isOpen = openId === item.id;
          const isClosing = closingId === item.id;
          const buttonId = `${baseId}-btn-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <div
              key={item.id}
              className={`rounded-xl border transition-colors duration-200 ${
                isOpen
                  ? "border-[#F56B16]/60 bg-white shadow-sm"
                  : "border-[#E2E8F0] bg-white hover:border-[#C5CBD3]"
              }`}
            >
              <h3 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#071C35] text-base sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F56B16] rounded-xl cursor-pointer"
                >
                  <span className="min-w-0 leading-snug">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#F56B16] transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              {/* Always mounted in SSR HTML; animated smoothly via CSS grid-template-rows + opacity */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="grid transition-[grid-template-rows,opacity] duration-[280ms] ease-out"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  opacity: isOpen ? 1 : isClosing ? 0 : 0,
                }}
              >
                <div className="overflow-hidden min-h-0">
                  <p className="px-5 pb-5 pt-0 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
