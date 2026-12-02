import type { FAQItem } from "@/types";

/**
 * CENTRALIZED PRICING & PACKAGE CONFIGURATION
 *
 * CRITICAL COMPLIANCE NOTE (Section 16):
 * The `proposedPlanningRates` below are UNPUBLISHED PLANNING SAMPLES and NOT
 * verified JUNED TRAVELS charges. Do NOT render `proposedPlanningRates` as live
 * published fares until `PRICING_CONFIG.isOwnerApproved` is explicitly set to `true`
 * after written business-owner approval.
 */
export const PRICING_CONFIG = {
  isOwnerApproved: false,
  unapprovedDisplayMessage: "Contact us for the latest fare and vehicle availability.",
  quoteCallout:
    "All fares are confirmed directly by phone or WhatsApp before departure so you receive accurate vehicle availability, transparent kilometre/hour rules, and exact toll/allowance terms.",
  currency: "INR",
  lastReviewedNote: "Pending owner approval for published base rate cards.",
} as const;

export interface ProposedOutstationRate {
  vehicleSlug: string;
  vehicleName: string;
  category: string;
  proposedBasePerKmInr: number;
}

export interface ProposedLocalPackage {
  vehicleSlug: string;
  vehicleName: string;
  fourHrFortyKm: string;
  eightHrEightyKm: string;
  twelveHrOneTwentyKm: string;
}

/**
 * UNPUBLISHED SAMPLE PLANNING CONFIGURATION — DO NOT DISPLAY AS ACTUAL RATES WHILE isOwnerApproved === false
 */
export const PROPOSED_PLANNING_RATES: {
  outstation: ProposedOutstationRate[];
  localPackages: ProposedLocalPackage[];
} = {
  outstation: [
    {
      vehicleSlug: "maruti-suzuki-wagon-r",
      vehicleName: "Maruti Suzuki Wagon R",
      category: "Economy Hatchback",
      proposedBasePerKmInr: 11,
    },
    {
      vehicleSlug: "maruti-suzuki-dzire",
      vehicleName: "Maruti Suzuki Dzire",
      category: "Economy Sedan",
      proposedBasePerKmInr: 12,
    },
    {
      vehicleSlug: "maruti-suzuki-ertiga",
      vehicleName: "Maruti Suzuki Ertiga",
      category: "Family MPV",
      proposedBasePerKmInr: 15,
    },
    {
      vehicleSlug: "kia-carens",
      vehicleName: "Kia Carens",
      category: "Premium Family MPV",
      proposedBasePerKmInr: 17,
    },
    {
      vehicleSlug: "toyota-innova-crysta",
      vehicleName: "Toyota Innova Crysta",
      category: "Premium MPV",
      proposedBasePerKmInr: 20,
    },
    {
      vehicleSlug: "tata-winger",
      vehicleName: "Tata Winger",
      category: "Group Travel Vehicle",
      proposedBasePerKmInr: 24,
    },
  ],
  localPackages: [
    {
      vehicleSlug: "maruti-suzuki-wagon-r",
      vehicleName: "Maruti Suzuki Wagon R",
      fourHrFortyKm: "₹1,200",
      eightHrEightyKm: "₹2,000",
      twelveHrOneTwentyKm: "₹2,900",
    },
    {
      vehicleSlug: "maruti-suzuki-dzire",
      vehicleName: "Maruti Suzuki Dzire",
      fourHrFortyKm: "₹1,400",
      eightHrEightyKm: "₹2,400",
      twelveHrOneTwentyKm: "₹3,400",
    },
    {
      vehicleSlug: "maruti-suzuki-ertiga",
      vehicleName: "Maruti Suzuki Ertiga",
      fourHrFortyKm: "₹1,800",
      eightHrEightyKm: "₹3,000",
      twelveHrOneTwentyKm: "₹4,400",
    },
    {
      vehicleSlug: "kia-carens",
      vehicleName: "Kia Carens",
      fourHrFortyKm: "₹2,000",
      eightHrEightyKm: "₹3,400",
      twelveHrOneTwentyKm: "₹4,800",
    },
    {
      vehicleSlug: "toyota-innova-crysta",
      vehicleName: "Toyota Innova Crysta",
      fourHrFortyKm: "₹2,500",
      eightHrEightyKm: "₹4,200",
      twelveHrOneTwentyKm: "₹6,000",
    },
    {
      vehicleSlug: "tata-winger",
      vehicleName: "Tata Winger",
      fourHrFortyKm: "On Request",
      eightHrEightyKm: "On Request",
      twelveHrOneTwentyKm: "On Request",
    },
  ],
};

export interface RentalPackageType {
  id: string;
  title: string;
  subtitle: string;
  applicableFor: string;
  howItWorks: string;
  fareLabel: string;
  whatsappPackageLabel: string;
}

export const RENTAL_PACKAGE_TYPES: RentalPackageType[] = [
  {
    id: "local-hourly",
    title: "Local Hourly Packages",
    subtitle: "4 Hr / 40 km • 8 Hr / 80 km • 12 Hr / 120 km",
    applicableFor: "City errands, shopping, business meetings & multi-stop day trips",
    howItWorks:
      "Select an hourly and kilometre slab matched to your city plan. Extra hours and extra kilometres beyond the slab are billed transparently as shared in your quote.",
    fareLabel: PRICING_CONFIG.unapprovedDisplayMessage,
    whatsappPackageLabel: "Local Hourly Cab Package",
  },
  {
    id: "airport-transfer",
    title: "Airport Transfer Packages",
    subtitle: "Mumbai Airport Terminal 1 & Terminal 2",
    applicableFor: "Nalasopara, Vasai, Virar, Naigaon, Palghar, Thane & Mumbai pickups",
    howItWorks:
      "Point-to-point pickup or drop matched to your luggage and passenger count. Parking, highway/Sea Link tolls, and waiting rules are disclosed upfront.",
    fareLabel: PRICING_CONFIG.unapprovedDisplayMessage,
    whatsappPackageLabel: "Mumbai Airport Transfer Quote",
  },
  {
    id: "one-way-corridor",
    title: "One-Way Intercity Fares",
    subtitle: "Direct Drop Without Round-Trip Commitment",
    applicableFor: "Supported corridors (Pune, Nashik, Shirdi, Surat & Mumbai Airport)",
    howItWorks:
      "Confirmed point-to-point single-direction drop subject to vehicle availability on your requested date. Tolls and border taxes clarified before dispatch.",
    fareLabel: PRICING_CONFIG.unapprovedDisplayMessage,
    whatsappPackageLabel: "One-Way Cab Quote",
  },
  {
    id: "outstation-round-trip",
    title: "Outstation Per-Km & Round-Trip",
    subtitle: "Same-Day & Multi-Day Highway Tours",
    applicableFor: "Maharashtra destinations, pilgrimage circuits & interstate travel",
    howItWorks:
      "Calculated on per-kilometre basis with minimum daily km rules, driver allowance, tolls, parking, and state permits clearly explained in your quote.",
    fareLabel: PRICING_CONFIG.unapprovedDisplayMessage,
    whatsappPackageLabel: "Outstation Round-Trip Cab Quote",
  },
];

export interface ChargePolicyItem {
  title: string;
  description: string;
}

export const TRANSPARENT_CHARGE_COMPONENTS: ChargePolicyItem[] = [
  {
    title: "Per-Kilometre & Local Hourly Base",
    description:
      "Calculated based on your confirmed trip category (local hourly package, point-to-point airport drop, one-way fare, or outstation per-km calculation).",
  },
  {
    title: "Minimum Daily Kilometres",
    description:
      "Outstation multi-day trips follow a minimum daily kilometre benchmark (for example, 250 km or 300 km/day depending on vehicle and route—always confirmed before booking).",
  },
  {
    title: "Extra Kilometre & Extra Hour Charges",
    description:
      "If your trip exceeds the agreed hourly slab or package kilometre limit, pre-shared extra-km and extra-hour rates apply cleanly without hidden multipliers.",
  },
  {
    title: "Driver Allowance (Batta) & Night Charges",
    description:
      "Outstation driver food/stay allowance and any late-night pickup/drop or night-driving charges (if applicable) are stated explicitly in your pre-booking quote.",
  },
  {
    title: "Waiting Charges",
    description:
      "Complimentary grace window and per-hour waiting rates (especially for airport arrivals or multi-hour halts) are communicated upfront.",
  },
  {
    title: "Tolls, Parking & Interstate Permits",
    description:
      "Highway tolls (FASTag), airport/temple/tourist parking, and interstate entry permits or border taxes are billed at actuals unless an all-inclusive quote is confirmed.",
  },
  {
    title: "Applicable Taxes & Cancellation Terms",
    description:
      "Any applicable taxes and advance cancellation/rescheduling conditions are shared prior to confirming your vehicle.",
  },
];

export const PRICING_FAQS: FAQItem[] = [
  {
    id: "pricing-why-quote",
    question: "Why does JUNED TRAVELS provide direct fare quotes via call or WhatsApp?",
    answer:
      "Fares vary meaningfully depending on your exact pickup point (such as Wakanpada, Vasai West, or Virar), vehicle selection, trip type (one-way vs round-trip), date, and toll/permit inclusions. Direct confirmation ensures you receive an accurate, honest fare with zero hidden surprises.",
  },
  {
    id: "pricing-estimated-vs-confirmed",
    question: "What is the difference between an estimated fare and a confirmed quotation?",
    answer:
      "An initial inquiry gives an estimated range based on approximate route distance. Once you confirm your exact pickup/drop addresses, travel dates, and vehicle model, we issue a confirmed quotation outlining included items and actual-basis charges like tolls and parking.",
  },
  {
    id: "pricing-hidden-charges",
    question: "Are there any hidden mandatory charges?",
    answer:
      "No. Every applicable component—minimum daily km (for outstation), extra km/hour rates, driver allowance, night charges, tolls, parking, and state permits—is explained clearly before you confirm.",
  },
  {
    id: "pricing-tolls-fastag",
    question: "How are highway tolls and FASTag charges settled?",
    answer:
      "In most standard outstation and airport trips, FASTag tolls and parking fees are payable at actuals by the passenger based on toll receipts/deductions, unless we agree on an all-inclusive package.",
  },
  {
    id: "pricing-interstate-permit",
    question: "Who pays interstate border tax when travelling to Goa or Gujarat?",
    answer:
      "Interstate permit and border entry taxes for states such as Goa, Gujarat, Rajasthan, or Karnataka apply at actuals as per government receipt and are highlighted upfront when you request an interstate quote.",
  },
  {
    id: "pricing-cancellation",
    question: "What happens if our travel plan changes or needs cancellation?",
    answer:
      "Please inform us as early as possible by phone or WhatsApp. Cancellation and rescheduling guidelines are available on our Cancellation Policy page and confirmed at booking.",
  },
];
