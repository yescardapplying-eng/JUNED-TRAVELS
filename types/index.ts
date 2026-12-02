export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string[];
  image: string;
  imageAlt: string;
  iconKey:
    | "local"
    | "outstation"
    | "airport"
    | "oneway"
    | "roundtrip"
    | "hourly"
    | "corporate"
    | "family"
    | "pilgrimage";
  benefits: string[];
  useCases: string[];
  recommendedVehicles: string[];
  supportedLocations: string[];
  travelConditions: string[];
  relatedServices: string[];
  relatedRoutes: string[];
  faqs: FAQItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface FleetVehicle {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  passengerCapacity: string;
  luggageGuidance: string;
  acStatus: string;
  transmissionNote: string;
  suitableFor: string[];
  highlights: string[];
  description: string[];
  image: string;
  imageAlt: string;
  fareDisplayLabel: string;
  relatedServices: string[];
  faqs: FAQItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface LocationItem {
  slug: string;
  name: string;
  regionGroup: "Vasai-Virar & Palghar" | "Western & Central Mumbai" | "Thane & Navi Mumbai";
  district: string;
  coverageType: "Primary Base" | "Confirmed Local Pickup Area" | "Supported Metro Pickup Area";
  summary: string;
  intro: string;
  pickupHighlights: string[];
  popularRoutesFromHere: string[];
  fareGuidance: string;
  nearbyAreas: string[];
  faqs: FAQItem[];
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface RouteItem {
  slug: string;
  title: string;
  origin: string;
  destination: string;
  category: "Airport Transfer" | "Maharashtra Outstation" | "Interstate Travel";
  approxDistance: string;
  estimatedDuration: string;
  corridorNote: string;
  bannerImage: string;
  bannerAlt: string;
  summary: string;
  pickupDropDetails: string[];
  recommendedVehicles: string[];
  travelAdvice: string[];
  chargeNotes: string[];
  relatedRoutes: string[];
  faqs: FAQItem[];
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface DestinationItem {
  slug: string;
  name: string;
  regionOrState: string;
  category: "Hill Station & Scenic" | "Pilgrimage & Heritage" | "Coastal & Konkan" | "Metro & Business" | "Interstate";
  image: string;
  imageAlt: string;
  summary: string;
  overview: string[];
  highlights: string[];
  travelNotes: string[];
  restrictionNotice?: string;
  recommendedVehicles: string[];
  relatedRoutes: string[];
  faqs: FAQItem[];
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readingTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  relatedServices: string[];
  relatedVehicles: string[];
  faqs: FAQItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Fleet Visuals" | "Airport Transfers" | "Outstation Journeys" | "Maharashtra Destinations" | "Operations & Premise";
  image: string;
  alt: string;
  caption: string;
  isRepresentativeVisual: boolean;
}

export interface GoogleReviewRecord {
  id: string;
  authorName: string;
  rating: number;
  relativeTimeDescription: string;
  publishTime?: string;
  text: string;
  profilePhotoUrl?: string;
  authorUri?: string;
}
