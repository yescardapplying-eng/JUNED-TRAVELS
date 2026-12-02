import type { GalleryItem } from "@/types";

export const GALLERY_CATEGORIES = [
  "All",
  "Fleet Visuals",
  "Airport Transfers",
  "Outstation Journeys",
  "Maharashtra Destinations",
  "Operations & Premise",
] as const;

/**
 * Gallery integrity (Section 26 & 28):
 * Clearly marks representative automotive/travel visuals until owner-supplied
 * real photographs of owned fleet vehicles & premise are uploaded.
 * Never claims AI/illustrative imagery depicts actual owned physical units or fake customers.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-innova-crysta",
    title: "Toyota Innova Crysta — Premium Touring MPV (Representative Visual)",
    category: "Fleet Visuals",
    image: "/images/vehicles/toyota-innova-crysta-cab-rental.svg",
    alt: "Representative studio illustration of a white Toyota Innova Crysta cab",
    caption: "Representative vehicle illustration — Toyota Innova Crysta for family & executive outstation travel.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-ertiga",
    title: "Maruti Suzuki Ertiga — Family 6-Seater MPV (Representative Visual)",
    category: "Fleet Visuals",
    image: "/images/vehicles/maruti-suzuki-ertiga-family-cab.svg",
    alt: "Representative studio illustration of a white Maruti Suzuki Ertiga family MPV",
    caption: "Representative vehicle illustration — Maruti Suzuki Ertiga for Shirdi, Konkan & airport family trips.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-kia-carens",
    title: "Kia Carens — Modern 3-Row MPV (Representative Visual)",
    category: "Fleet Visuals",
    image: "/images/vehicles/kia-carens-cab-rental.svg",
    alt: "Representative studio illustration of a white Kia Carens MPV",
    caption: "Representative vehicle illustration — Kia Carens for refined multi-day highway journeys.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-dzire",
    title: "Maruti Suzuki Dzire — Economy Sedan (Representative Visual)",
    category: "Fleet Visuals",
    image: "/images/vehicles/maruti-suzuki-dzire-cab-rental.svg",
    alt: "Representative studio illustration of a white Maruti Suzuki Dzire sedan",
    caption: "Representative vehicle illustration — Maruti Suzuki Dzire for airport & intercity commutes.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-wagon-r",
    title: "Maruti Suzuki Wagon R — Economy Hatchback (Representative Visual)",
    category: "Fleet Visuals",
    image: "/images/vehicles/maruti-suzuki-wagon-r-cab-rental.svg",
    alt: "Representative studio illustration of a white Maruti Suzuki Wagon R hatchback",
    caption: "Representative vehicle illustration — Maruti Suzuki Wagon R for local Nalasopara & Vasai-Virar rides.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-winger",
    title: "Tata Winger — Group Travel Vehicle (Representative Visual)",
    category: "Fleet Visuals",
    image: "/images/vehicles/tata-winger-group-cab.svg",
    alt: "Representative studio illustration of a white Tata Winger group vehicle",
    caption: "Representative vehicle illustration — Tata Winger for group tours and family yatras.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-airport",
    title: "Mumbai Airport Terminal Transfers (Representative Visual)",
    category: "Airport Transfers",
    image: "/images/services/airport-pickup-drop.svg",
    alt: "Representative illustration of Mumbai Airport terminal cab transfer",
    caption: "CSMIA Terminal 1 & Terminal 2 pickup and drop transfers from Nalasopara & Vasai-Virar.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-expressway",
    title: "Maharashtra Expressway Cruising (Representative Visual)",
    category: "Outstation Journeys",
    image: "/images/services/outstation-cab-service.svg",
    alt: "Representative illustration of outstation highway cab service",
    caption: "Long-distance expressway connectivity toward Pune, Lonavala, Mahabaleshwar & Goa.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-sahyadri",
    title: "Sahyadri Hill Routes — Lonavala & Mahabaleshwar (Representative Visual)",
    category: "Maharashtra Destinations",
    image: "/images/destinations/sahyadri-hills.svg",
    alt: "Representative Sahyadri mountain pass road illustration",
    caption: "Scenic Western Ghats hill drives across Lonavala, Khandala, Panchgani & Mahabaleshwar.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-konkan",
    title: "Konkan Coastal Highways — Alibaug to Ganpatipule (Representative Visual)",
    category: "Maharashtra Destinations",
    image: "/images/destinations/konkan-coast.svg",
    alt: "Representative Konkan palm-lined coastal highway illustration",
    caption: "Coastal Maharashtra travel covering Alibaug, Kashid, Ratnagiri & Ganpatipule.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-heritage",
    title: "Maharashtra Heritage & Pilgrimage Corridors (Representative Visual)",
    category: "Maharashtra Destinations",
    image: "/images/destinations/heritage-maharashtra.svg",
    alt: "Representative Maharashtra basalt heritage and temple route illustration",
    caption: "Pilgrimage and heritage routes including Shirdi, Trimbakeshwar, Pandharpur & Ellora.",
    isRepresentativeVisual: true,
  },
  {
    id: "gal-corporate",
    title: "Corporate & Business Park Travel (Representative Visual)",
    category: "Operations & Premise",
    image: "/images/services/corporate-travel.svg",
    alt: "Representative corporate business travel cab illustration",
    caption: "Executive transport supporting Vasai-Virar, Boisar MIDC, Thane & Mumbai corporate parks (real fleet photos pending owner upload).",
    isRepresentativeVisual: true,
  },
];
