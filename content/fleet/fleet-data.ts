import type { FleetVehicle } from "@/types";

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    slug: "maruti-suzuki-wagon-r",
    name: "Maruti Suzuki Wagon R",
    shortName: "Wagon R",
    category: "Economy Hatchback",
    passengerCapacity: "Up to 4 passengers (excluding driver)",
    luggageGuidance: "Compact boot space — confirm suitcase count at booking",
    acStatus: "Air-Conditioned (AC)",
    transmissionNote: "Chauffeur-driven passenger cab",
    suitableFor: [
      "Local city rides in Nalasopara & Vasai-Virar",
      "Short daily errands & market visits",
      "Budget-friendly short-distance travel",
    ],
    highlights: [
      "Tall-boy cabin for comfortable headroom and easy entry/exit",
      "Ideal for navigating suburban lanes in Nalasopara, Vasai & Virar",
      "Economical choice for 1–3 passengers with light cabin bags",
    ],
    description: [
      "The Maruti Suzuki Wagon R is a practical economy hatchback well suited for local city rides, appointments, and budget-conscious trips around Nalasopara East, Vasai-Virar, and nearby Mumbai suburbs.",
      "Its upright seating posture and wide-opening doors make getting in and out comfortable for senior citizens and families running daily errands. Because boot space is compact, passengers travelling with large airport suitcases are advised to share luggage details on WhatsApp so we can recommend the right vehicle.",
    ],
    image: "/images/vehicles/maruti-suzuki-wagon-r-cab-rental.svg",
    imageAlt:
      "Representative studio illustration of a white Maruti Suzuki Wagon R economy hatchback cab for JUNED TRAVELS",
    fareDisplayLabel: "Contact us for the latest fare and vehicle availability",
    relatedServices: [
      "local-cab-service",
      "hourly-car-rental",
      "one-way-cab",
    ],
    faqs: [
      {
        id: "wagon-r-pax",
        question: "How many passengers can travel in the Maruti Suzuki Wagon R?",
        answer:
          "The Maruti Suzuki Wagon R accommodates up to 4 passengers excluding the driver. For 3–4 adults carrying heavy luggage, we recommend sharing bag count beforehand or considering a sedan or MPV.",
      },
      {
        id: "wagon-r-airport",
        question: "Is the Wagon R suitable for Mumbai Airport transfers?",
        answer:
          "It works well for 1–2 passengers with cabin bags or one medium suitcase. If you are travelling with multiple large suitcases, a Maruti Suzuki Dzire or Ertiga is usually more comfortable.",
      },
      {
        id: "wagon-r-outstation",
        question: "Can I book a Wagon R for short outstation trips?",
        answer:
          "Yes, subject to route confirmation and availability, the Wagon R can be booked for short regional trips. Call or message JUNED TRAVELS on WhatsApp to check suitability for your route.",
      },
      {
        id: "wagon-r-fare",
        question: "How is the Wagon R rental fare calculated?",
        answer:
          "Fares depend on trip type (local hourly package, point-to-point drop, or outstation distance) along with tolls and parking where applicable. Contact us at +91 88620 80220 for an exact quote before travel.",
      },
    ],
    seoTitle: "Maruti Suzuki Wagon R Cab Rental in Nalasopara & Vasai-Virar | JUNED TRAVELS",
    seoDescription:
      "Book a chauffeur-driven Maruti Suzuki Wagon R cab in Nalasopara, Vasai and Virar for local rides and budget city travel. Call +91 88620 80220 for fare quote.",
  },
  {
    slug: "maruti-suzuki-dzire",
    name: "Maruti Suzuki Dzire",
    shortName: "Dzire",
    category: "Economy Sedan",
    passengerCapacity: "Up to 4 passengers (excluding driver)",
    luggageGuidance: "Dedicated sedan boot — confirm exact large suitcase count",
    acStatus: "Air-Conditioned (AC)",
    transmissionNote: "Chauffeur-driven passenger cab",
    suitableFor: [
      "Mumbai Airport pickup & drop",
      "Local business & office commutes",
      "One-way & round-trip outstation journeys",
    ],
    highlights: [
      "Separate enclosed boot keeps airport luggage secure and out of the cabin",
      "Comfortable rear legroom for highway drives to Pune, Nashik & Surat",
      "Balanced economy and comfort for solo executives, couples & small families",
    ],
    description: [
      "The Maruti Suzuki Dzire is one of the most versatile chauffeur-driven sedans for airport transfers, local corporate commutes, and highway outstation journeys from Nalasopara and Vasai-Virar.",
      "With a dedicated trunk separate from the passenger cabin, the Dzire keeps luggage organized while offering smooth suspension and air-conditioned comfort for up to 4 passengers.",
    ],
    image: "/images/vehicles/maruti-suzuki-dzire-cab-rental.svg",
    imageAlt:
      "Representative studio illustration of a white Maruti Suzuki Dzire sedan cab for JUNED TRAVELS",
    fareDisplayLabel: "Contact us for the latest fare and vehicle availability",
    relatedServices: [
      "airport-pickup-drop",
      "outstation-cab-service",
      "one-way-cab",
      "corporate-travel",
    ],
    faqs: [
      {
        id: "dzire-luggage",
        question: "How much luggage fits in a Maruti Suzuki Dzire for airport travel?",
        answer:
          "The Dzire offers a dedicated sedan boot suitable for standard travel suitcases and cabin bags. Please confirm the number and size of suitcases on WhatsApp at booking time so we verify fit.",
      },
      {
        id: "dzire-outstation",
        question: "Is the Dzire comfortable for Pune, Shirdi or Nashik trips?",
        answer:
          "Yes, for 2 to 4 passengers with moderate luggage, the Dzire is a popular and economical sedan for highway journeys across Maharashtra and neighbouring states.",
      },
      {
        id: "dzire-ac",
        question: "Is air conditioning included throughout the journey?",
        answer:
          "Yes, AC operation is part of standard cab service, except during specific steep ghat climbs or stationary parking waits if advised for engine safety—any specific terms are clarified when confirming your booking.",
      },
      {
        id: "dzire-quote",
        question: "How do I get the latest Dzire cab fare from Nalasopara?",
        answer:
          "Share your pickup location, drop location, date, and trip type (one-way, round-trip, or hourly) on WhatsApp or call +91 88620 80220 for a clear, upfront quote.",
      },
    ],
    seoTitle: "Maruti Suzuki Dzire Sedan Cab Service in Nalasopara & Mumbai | JUNED TRAVELS",
    seoDescription:
      "Reserve a chauffeur-driven Maruti Suzuki Dzire sedan for Mumbai Airport transfers, local travel, and outstation routes from Nalasopara & Vasai-Virar.",
  },
  {
    slug: "maruti-suzuki-ertiga",
    name: "Maruti Suzuki Ertiga",
    shortName: "Ertiga",
    category: "Family MPV",
    passengerCapacity: "Up to 6 passengers (excluding driver)",
    luggageGuidance: "Flexible boot with foldable third row — confirm bag volume",
    acStatus: "Air-Conditioned (Dual/Rear Vents)",
    transmissionNote: "Chauffeur-driven 3-row MPV",
    suitableFor: [
      "Family holidays & weekend getaways",
      "Shirdi, Trimbakeshwar & pilgrimage tours",
      "Airport transfers with extra suitcases",
    ],
    highlights: [
      "Three-row seating accommodates up to 6 passengers comfortably",
      "Rear AC vents keep second and third rows cool on Maharashtra highways",
      "Adaptable cargo area when travelling with 4–5 passengers and large bags",
    ],
    description: [
      "The Maruti Suzuki Ertiga is a dependable family MPV designed for group comfort without stepping up to heavy commercial vans. It is frequently chosen for Shirdi darshan trips, Lonavala weekend getaways, and family airport pickups from Nalasopara, Vasai, and Virar.",
      "With flexible third-row seating, it easily adapts between carrying up to 6 passengers with moderate luggage or 4–5 passengers carrying larger travel bags.",
    ],
    image: "/images/vehicles/maruti-suzuki-ertiga-family-cab.svg",
    imageAlt:
      "Representative studio illustration of a white Maruti Suzuki Ertiga family MPV cab for JUNED TRAVELS",
    fareDisplayLabel: "Contact us for the latest fare and vehicle availability",
    relatedServices: [
      "family-group-travel",
      "pilgrimage-travel",
      "outstation-cab-service",
      "round-trip-cab",
    ],
    faqs: [
      {
        id: "ertiga-seating",
        question: "Can 6 adults travel comfortably in a Maruti Suzuki Ertiga?",
        answer:
          "The Ertiga seats up to 6 passengers excluding the driver. If all 6 passengers carry large suitcases, a roof carrier (where applicable) or a larger MPV like the Innova Crysta may be recommended—confirm bag count with our team.",
      },
      {
        id: "ertiga-pilgrimage",
        question: "Why is Ertiga popular for Shirdi and Mahabaleshwar family trips?",
        answer:
          "It combines three-row seating, smooth ride quality, rear AC cooling, and economical per-kilometre running compared to larger premium SUVs.",
      },
      {
        id: "ertiga-airport",
        question: "Can I book an Ertiga for Mumbai Airport drop with 4 large bags?",
        answer:
          "Yes, with 4 passengers and the rear seat folded or partially adjusted, the Ertiga provides generous luggage space for international or family airport transfers.",
      },
      {
        id: "ertiga-booking",
        question: "How far in advance should I book an Ertiga for weekends?",
        answer:
          "Weekend and holiday demand can be high, so we recommend calling or messaging +91 88620 80220 in advance to confirm vehicle availability.",
      },
    ],
    seoTitle: "Maruti Suzuki Ertiga Car Rental with Driver in Nalasopara | JUNED TRAVELS",
    seoDescription:
      "Book a 6-seater Maruti Suzuki Ertiga cab with driver for family outings, Shirdi trips, and airport transfers from Nalasopara, Vasai-Virar & Mumbai.",
  },
  {
    slug: "kia-carens",
    name: "Kia Carens",
    shortName: "Kia Carens",
    category: "Premium Family MPV",
    passengerCapacity: "According to actual vehicle configuration (confirmed at booking)",
    luggageGuidance: "Spacious cabin & rear storage — confirm passenger & bag split",
    acStatus: "Air-Conditioned (Multi-row AC)",
    transmissionNote: "Chauffeur-driven modern MPV",
    suitableFor: [
      "Comfortable multi-day family vacations",
      "Premium executive & guest hospitality",
      "Long highway routes across Maharashtra & Gujarat",
    ],
    highlights: [
      "Modern cabin ergonomics with generous wheelbase and smooth suspension",
      "Roof-mounted / multi-row air conditioning for all passenger rows",
      "Refined ride quality suited for senior citizens and children",
    ],
    description: [
      "The Kia Carens brings modern MPV refinement to family road trips, corporate guest pickups, and interstate journeys. Its long wheelbase and thoughtfully designed cabin provide relaxed seating across rows.",
      "Because individual Kia Carens units may be configured in 6-seater or 7-seater layouts depending on captain-seat vs bench-seat trim, exact seating capacity is confirmed directly when you inquire.",
    ],
    image: "/images/vehicles/kia-carens-cab-rental.svg",
    imageAlt:
      "Representative studio illustration of a white Kia Carens premium family MPV cab for JUNED TRAVELS",
    fareDisplayLabel: "Contact us for the latest fare and vehicle availability",
    relatedServices: [
      "family-group-travel",
      "corporate-travel",
      "outstation-cab-service",
    ],
    faqs: [
      {
        id: "carens-config",
        question: "Is the Kia Carens available in a 6-seater or 7-seater layout?",
        answer:
          "Seating layout depends on the specific vehicle configuration scheduled for your trip. Please mention your exact passenger count when contacting us so we confirm the matching configuration.",
      },
      {
        id: "carens-comfort",
        question: "How does Kia Carens compare for long highway drives?",
        answer:
          "It offers modern cabin insulation, comfortable seat cushioning, and multi-row AC vents that make multi-hour drives to Pune, Goa, Mahabaleshwar, or Surat pleasant.",
      },
      {
        id: "carens-corporate",
        question: "Is Kia Carens suitable for corporate guest airport pickups?",
        answer:
          "Yes, its clean modern exterior and refined interior make it a great option for executive arrivals and team visits.",
      },
      {
        id: "carens-rate",
        question: "How do I check Kia Carens availability and pricing?",
        answer:
          "Message us on WhatsApp or call +91 88620 80220 with your travel dates and itinerary to receive current availability and a transparent fare quote.",
      },
    ],
    seoTitle: "Kia Carens Premium MPV Cab Rental in Nalasopara & Mumbai | JUNED TRAVELS",
    seoDescription:
      "Inquire for a chauffeur-driven Kia Carens MPV for family holidays, corporate guests, and outstation routes from Vasai-Virar & Mumbai.",
  },
  {
    slug: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    shortName: "Innova Crysta",
    category: "Premium MPV",
    passengerCapacity: "Approximately 6–7 passengers depending on configuration (excluding driver)",
    luggageGuidance: "Generous MPV cargo capacity — confirm exact luggage needs",
    acStatus: "Air-Conditioned (Climate Control & Rear Vents)",
    transmissionNote: "Chauffeur-driven flagship touring MPV",
    suitableFor: [
      "Long-distance outstation & interstate tours",
      "VIP & corporate executive travel",
      "Multi-day family & pilgrimage road trips",
    ],
    highlights: [
      "India's trusted highway tourer known for ride stability and fatigue-free travel",
      "Powerful climate control and supportive seating across long ghat & highway stretches",
      "Preferred flagship choice for Goa, Shirdi, Mahabaleshwar, Gujarat & Rajasthan trips",
    ],
    description: [
      "The Toyota Innova Crysta is the benchmark for premium chauffeur-driven outstation travel in India. Built for long highway distances, ghat ascents, and multi-day family tours, it delivers composed suspension and generous cabin space.",
      "Depending on the available vehicle unit (captain seats or bench row), seating accommodates approximately 6–7 passengers excluding the driver. Exact seating configuration and luggage planning are confirmed during booking.",
    ],
    image: "/images/vehicles/toyota-innova-crysta-cab-rental.svg",
    imageAlt:
      "Representative studio illustration of a white Toyota Innova Crysta premium MPV cab for JUNED TRAVELS",
    fareDisplayLabel: "Contact us for the latest fare and vehicle availability",
    relatedServices: [
      "outstation-cab-service",
      "corporate-travel",
      "airport-pickup-drop",
      "pilgrimage-travel",
    ],
    faqs: [
      {
        id: "crysta-seating",
        question: "Does the Toyota Innova Crysta come with 6 or 7 passenger seats?",
        answer:
          "Innova Crysta units typically seat 6 or 7 passengers excluding the driver depending on captain-seat or bench-seat configuration. We confirm the exact configuration available for your dates before finalizing.",
      },
      {
        id: "crysta-long-trips",
        question: "Why choose an Innova Crysta for multi-day outstation tours?",
        answer:
          "Its body-on-frame stability, spacious legroom, strong air conditioning, and highway composure significantly reduce travel fatigue on routes like Mumbai to Goa, Shirdi, or Udaipur.",
      },
      {
        id: "crysta-airport",
        question: "Can I book an Innova Crysta for Mumbai Airport pickup?",
        answer:
          "Yes, it is ideal for families returning from international flights with multiple suitcases or executives seeking spacious comfort.",
      },
      {
        id: "crysta-charges",
        question: "What charges apply to an outstation Innova Crysta booking?",
        answer:
          "Outstation quotes clearly detail distance calculation rules (minimum daily km where applicable), driver allowance, tolls, parking, and state border permits so there are no surprises.",
      },
    ],
    seoTitle: "Toyota Innova Crysta on Rent in Nalasopara, Vasai & Mumbai | JUNED TRAVELS",
    seoDescription:
      "Book a chauffeur-driven Toyota Innova Crysta in Nalasopara, Vasai-Virar & Mumbai for outstation tours, airport transfers & executive travel.",
  },
  {
    slug: "tata-winger",
    name: "Tata Winger",
    shortName: "Tata Winger",
    category: "Group Travel Vehicle",
    passengerCapacity: "According to actual registered seating configuration (confirmed at booking)",
    luggageGuidance: "Dedicated tourer luggage space — share passenger & bag count",
    acStatus: "Air-Conditioned (Subject to scheduled unit confirmation)",
    transmissionNote: "Chauffeur-driven group tourer van",
    suitableFor: [
      "Extended family group pilgrimages",
      "Corporate team offsites & group transfers",
      "Multi-destination Maharashtra group tours",
    ],
    highlights: [
      "Allows larger groups to travel together in one coordinated vehicle",
      "High roof and wide aisle ergonomics compared to standard MPVs",
      "Practical alternative to splitting a group across two separate cabs",
    ],
    description: [
      "The Tata Winger is purpose-built for group travel where families, colleagues, or pilgrim parties prefer staying together in a single vehicle rather than coordinating multiple cars.",
      "Because Tata Winger vehicles are registered in different seating layouts, exact passenger capacity, AC configuration, and luggage accommodation are confirmed against actual vehicle availability for your travel dates.",
    ],
    image: "/images/vehicles/tata-winger-group-cab.svg",
    imageAlt:
      "Representative studio illustration of a white Tata Winger group travel vehicle for JUNED TRAVELS",
    fareDisplayLabel: "Contact us for the latest fare and vehicle availability",
    relatedServices: [
      "family-group-travel",
      "pilgrimage-travel",
      "corporate-travel",
      "round-trip-cab",
    ],
    faqs: [
      {
        id: "winger-seats",
        question: "What is the exact seating capacity of the Tata Winger?",
        answer:
          "Tata Winger seating varies by registered configuration. Please share your total headcount (adults and children) and luggage estimate when calling or messaging us so we confirm the exact unit available.",
      },
      {
        id: "winger-advance",
        question: "How early should we inquire for a Tata Winger?",
        answer:
          "Group vehicles have higher advance scheduling needs than sedans. We recommend reaching out at least a few days ahead of your journey—especially for weekend pilgrimages or corporate outings.",
      },
      {
        id: "winger-routes",
        question: "Which routes is the Tata Winger suitable for?",
        answer:
          "It is well suited for highway group journeys across Maharashtra—such as Shirdi, Nashik, Lonavala, Pune, Mahabaleshwar, and Kolhapur—subject to local road width and hill restrictions.",
      },
      {
        id: "winger-quote",
        question: "Why is Tata Winger pricing provided on request?",
        answer:
          "Group tour quotes depend on route distance, trip duration, number of days, seating configuration, tolls, and state permits. Direct phone or WhatsApp quoting ensures an accurate figure for your itinerary.",
      },
    ],
    seoTitle: "Tata Winger Group Travel Rental in Nalasopara & Vasai-Virar | JUNED TRAVELS",
    seoDescription:
      "Inquire for a chauffeur-driven Tata Winger for group tours, family pilgrimages, and corporate outings from Nalasopara, Vasai-Virar & Mumbai.",
  },
];

export function getVehicleBySlug(slug: string): FleetVehicle | undefined {
  return FLEET_VEHICLES.find((v) => v.slug === slug);
}
