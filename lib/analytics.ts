"use client";

export type ConversionEventName =
  | "phone_click"
  | "whatsapp_click"
  | "service_view"
  | "fleet_view"
  | "pricing_view"
  | "location_view"
  | "route_view"
  | "gallery_view"
  | "google_review_click"
  | "directions_click"
  | "email_click";

export interface AnalyticsPayload {
  page_path?: string;
  context?: string;
  label?: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Emits privacy-safe conversion events without transmitting personal information
 * or private WhatsApp message text. Only fires when analytics is active/consented.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;

  const safePayload = {
    event: eventName,
    page_path: payload.page_path || window.location.pathname,
    context: payload.context || "general",
    label: payload.label || "",
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(safePayload);
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      page_path: safePayload.page_path,
      context: safePayload.context,
      event_label: safePayload.label,
    });
  }
}
