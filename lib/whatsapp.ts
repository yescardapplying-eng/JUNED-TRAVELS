import { SITE_CONFIG } from "@/content/business/site-config";

export type WhatsAppIntent =
  | { type: "general" }
  | { type: "vehicle"; vehicleName: string }
  | { type: "route"; origin: string; destination: string }
  | { type: "service"; serviceName: string }
  | { type: "airport"; pickupArea?: string }
  | { type: "location"; areaName: string }
  | { type: "destination"; destinationName: string }
  | { type: "pricing"; packageName?: string };

export function buildWhatsAppMessage(intent: WhatsAppIntent): string {
  switch (intent.type) {
    case "vehicle":
      return `Hello ${SITE_CONFIG.businessName}, I am interested in booking a ${intent.vehicleName}. Please share the latest pricing and availability.`;
    case "route":
      return `Hello ${SITE_CONFIG.businessName}, I would like to inquire about a cab from ${intent.origin} to ${intent.destination}. Please share the fare and available vehicle options.`;
    case "airport":
      return intent.pickupArea
        ? `Hello ${SITE_CONFIG.businessName}, I would like to inquire about an airport pickup or drop service from ${intent.pickupArea}. Please share the available options.`
        : `Hello ${SITE_CONFIG.businessName}, I would like to inquire about an airport pickup or drop service. Please share the available options.`;
    case "service":
      return `Hello ${SITE_CONFIG.businessName}, I would like to inquire about your ${intent.serviceName} service. Please share the available vehicles and fare details.`;
    case "location":
      return `Hello ${SITE_CONFIG.businessName}, I would like to inquire about cab availability and fare options for pickup in ${intent.areaName}. Please share the details.`;
    case "destination":
      return `Hello ${SITE_CONFIG.businessName}, I am planning a cab trip to ${intent.destinationName}. Please share the available vehicle options and fare details.`;
    case "pricing":
      return intent.packageName
        ? `Hello ${SITE_CONFIG.businessName}, please share the latest fare quote and terms for ${intent.packageName}.`
        : `Hello ${SITE_CONFIG.businessName}, I would like to request the latest cab fare quote and vehicle availability.`;
    case "general":
    default:
      return `Hello ${SITE_CONFIG.businessName}, I would like to inquire about your cab services. Please share the available vehicles and fare details.`;
  }
}

export function getWhatsAppHref(intent: WhatsAppIntent = { type: "general" }): string {
  const message = buildWhatsAppMessage(intent);
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
