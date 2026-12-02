import type { DestinationItem } from "@/types";

export interface DestinationCatalogGroup {
  groupName: string;
  places: { name: string; publishedSlug?: string; note?: string }[];
}

/**
 * Complete Maharashtra destinations directory (Section 21)
 */
export const MAHARASHTRA_DESTINATION_DIRECTORY: DestinationCatalogGroup[] = [
  {
    groupName: "Mumbai Metropolitan & Konkan Belt",
    places: [
      { name: "Mumbai", publishedSlug: "mumbai" },
      { name: "Navi Mumbai" },
      { name: "Thane" },
      { name: "Vasai-Virar" },
      { name: "Palghar" },
      { name: "Alibaug", publishedSlug: "alibaug" },
      { name: "Murud" },
      { name: "Ratnagiri", publishedSlug: "ratnagiri-ganpatipule" },
      { name: "Ganpatipule", publishedSlug: "ratnagiri-ganpatipule" },
      { name: "Chiplun" },
      { name: "Malvan" },
      { name: "Tarkarli" },
      { name: "Sawantwadi" },
      { name: "Sindhudurg" },
    ],
  },
  {
    groupName: "Sahyadri Hill Stations & Scenic Escapes",
    places: [
      { name: "Lonavala", publishedSlug: "lonavala-khandala" },
      { name: "Khandala", publishedSlug: "lonavala-khandala" },
      { name: "Mahabaleshwar", publishedSlug: "mahabaleshwar-panchgani" },
      { name: "Panchgani", publishedSlug: "mahabaleshwar-panchgani" },
      { name: "Matheran", publishedSlug: "matheran", note: "Drop at Dasturi Naka (vehicle-free core)" },
      { name: "Igatpuri" },
      { name: "Karjat" },
      { name: "Khopoli" },
    ],
  },
  {
    groupName: "Pune, Satara, Kolhapur & Solapur Belt",
    places: [
      { name: "Pune", publishedSlug: "pune" },
      { name: "Pimpri-Chinchwad", publishedSlug: "pune" },
      { name: "Karad" },
      { name: "Satara" },
      { name: "Kolhapur", publishedSlug: "kolhapur" },
      { name: "Sangli" },
      { name: "Miraj" },
      { name: "Solapur" },
      { name: "Pandharpur", publishedSlug: "pandharpur-tuljapur" },
      { name: "Akkalkot" },
      { name: "Tuljapur", publishedSlug: "pandharpur-tuljapur" },
    ],
  },
  {
    groupName: "Nashik, Shirdi & Heritage Marathwada",
    places: [
      { name: "Nashik", publishedSlug: "nashik" },
      { name: "Shirdi", publishedSlug: "shirdi" },
      { name: "Trimbakeshwar", publishedSlug: "trimbakeshwar" },
      { name: "Ahilyanagar" },
      { name: "Shani Shingnapur", publishedSlug: "shirdi" },
      { name: "Chhatrapati Sambhajinagar", publishedSlug: "chhatrapati-sambhajinagar" },
      { name: "Ajanta", publishedSlug: "chhatrapati-sambhajinagar" },
      { name: "Ellora", publishedSlug: "chhatrapati-sambhajinagar" },
      { name: "Jalgaon" },
      { name: "Dhule" },
      { name: "Nandurbar" },
      { name: "Jalna" },
      { name: "Beed" },
      { name: "Latur" },
      { name: "Nanded" },
      { name: "Parbhani" },
      { name: "Hingoli" },
      { name: "Dharashiv" },
    ],
  },
  {
    groupName: "Vidarbha Region (Advance Long-Distance)",
    places: [
      { name: "Amravati" },
      { name: "Akola" },
      { name: "Washim" },
      { name: "Buldhana" },
      { name: "Shegaon" },
      { name: "Yavatmal" },
      { name: "Nagpur" },
      { name: "Wardha" },
      { name: "Chandrapur" },
      { name: "Bhandara" },
      { name: "Gondia" },
      { name: "Gadchiroli" },
    ],
  },
];

/**
 * Pan-India Interstate & Union Territory coverage (Section 22)
 * Long-distance trips are advance-confirmation services starting from our supported pickup belt.
 */
export const PAN_INDIA_STATES: { state: string; highlights: string; note: string }[] = [
  { state: "Gujarat", highlights: "Surat, Vapi, Vadodara, Ahmedabad, Statue of Unity, Somnath, Dwarka", note: "Direct NH 48 corridor; advance confirmation" },
  { state: "Goa", highlights: "North Goa (Calangute, Panaji), South Goa (Colva, Madgaon)", note: "Advance confirmation + state border permit" },
  { state: "Daman, Diu & Dadra & Nagar Haveli", highlights: "Daman beaches, Silvassa resorts", note: "Popular NH 48 weekend UT trips" },
  { state: "Rajasthan", highlights: "Udaipur, Mount Abu, Jaipur, Jodhpur", note: "Multi-day advance-confirmed tours" },
  { state: "Madhya Pradesh", highlights: "Indore, Ujjain (Mahakaleshwar), Omkareshwar, Bhopal", note: "Advance-confirmed interstate tours" },
  { state: "Karnataka", highlights: "Bengaluru, Belagavi, Mysuru, Gokarna, Udupi", note: "Advance-confirmed long-distance tours" },
  { state: "Telangana", highlights: "Hyderabad, Ramoji Film City, Warangal", note: "Advance-confirmed interstate travel" },
  { state: "Andhra Pradesh", highlights: "Tirupati, Vijayawada, Visakhapatnam", note: "Advance-confirmed long-distance inquiry" },
  { state: "Tamil Nadu", highlights: "Chennai, Vellore, Rameshwaram, Kanyakumari", note: "Advance-confirmed long-distance inquiry" },
  { state: "Kerala", highlights: "Kochi, Munnar, Thiruvananthapuram", note: "Advance-confirmed multi-day tours" },
  { state: "Uttar Pradesh", highlights: "Ayodhya, Varanasi, Prayagraj, Agra, Mathura", note: "Advance-confirmed long-distance inquiry" },
  { state: "Delhi NCR", highlights: "New Delhi, Noida, Gurugram", note: "Advance-confirmed long-distance inquiry" },
  { state: "Haryana", highlights: "Gurugram, Faridabad, Kurukshetra", note: "Advance-confirmed long-distance inquiry" },
  { state: "Punjab", highlights: "Amritsar, Chandigarh, Ludhiana", note: "Advance-confirmed long-distance inquiry" },
  { state: "Uttarakhand", highlights: "Haridwar, Rishikesh, Dehradun, Nainital", note: "Advance-confirmed multi-day inquiry" },
  { state: "Himachal Pradesh", highlights: "Shimla, Manali, Dharamshala", note: "Advance-confirmed multi-day inquiry" },
  { state: "Chhattisgarh", highlights: "Raipur, Bilaspur", note: "Advance-confirmed long-distance inquiry" },
  { state: "Odisha", highlights: "Bhubaneswar, Puri", note: "Advance-confirmed long-distance inquiry" },
  { state: "Bihar", highlights: "Patna, Bodh Gaya", note: "Advance-confirmed long-distance inquiry" },
  { state: "Jharkhand", highlights: "Ranchi, Jamshedpur, Deoghar", note: "Advance-confirmed long-distance inquiry" },
  { state: "West Bengal", highlights: "Kolkata, Siliguri", note: "Advance-confirmed long-distance inquiry" },
];

export const PUBLISHED_DESTINATIONS: DestinationItem[] = [
  {
    slug: "shirdi",
    name: "Shirdi & Shani Shingnapur",
    regionOrState: "Ahilyanagar District, Maharashtra",
    category: "Pilgrimage & Heritage",
    image: "/images/destinations/heritage-maharashtra.svg",
    imageAlt: "Representative heritage travel illustration for Shirdi and Shani Shingnapur cab tours",
    summary:
      "Maharashtra's foremost spiritual destination—Shri Sai Baba Samadhi Mandir in Shirdi, frequently paired with Shani Shingnapur.",
    overview: [
      "Shirdi in Ahilyanagar (formerly Ahmednagar) district welcomes millions of Sai Baba devotees year-round. Travelling by a dedicated chauffeur-driven cab from Nalasopara, Vasai-Virar, or Mumbai lets families and elders move at their own pace without train-schedule constraints.",
      "Most visitors combine Shri Sai Baba Mandir darshan with Dwarkamai, Chavadi, and an excursion to Shani Shingnapur (~70–75 km away).",
    ],
    highlights: [
      "Door-to-door pickup for senior citizens and extended families",
      "Easy combination with Trimbakeshwar & Nashik Panchavati",
      "Same-day return or relaxed 2-day overnight packages",
    ],
    travelNotes: [
      "Pre-book online temple darshan passes on official trust portals during weekends and festivals.",
      "Thursdays and Ram Navami / Guru Purnima / Vijayadashami draw heavier road and parking crowds.",
    ],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "toyota-innova-crysta", "tata-winger"],
    relatedRoutes: ["nalasopara-to-shirdi", "vasai-to-shirdi", "mumbai-to-shirdi"],
    faqs: [
      { id: "dsh-1", question: "Can we visit both Shirdi and Shani Shingnapur in one cab trip?", answer: "Yes, both are smoothly covered in a 1-day long trip or relaxed 2-day round-trip booking." },
      { id: "dsh-2", question: "Where do cabs wait in Shirdi?", answer: "Cabs park at designated temple or hotel parking areas while your family completes darshan." },
      { id: "dsh-3", question: "Which car is best for 6 devotees?", answer: "Maruti Suzuki Ertiga or Toyota Innova Crysta." },
      { id: "dsh-4", question: "How do I book?", answer: "Call or WhatsApp +91 88620 80220 with travel dates and passenger count." },
    ],
    published: true,
    seoTitle: "Shirdi & Shani Shingnapur Cab Packages | JUNED TRAVELS",
    seoDescription: "Book family cabs from Nalasopara, Vasai-Virar & Mumbai to Shirdi and Shani Shingnapur with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "lonavala-khandala",
    name: "Lonavala & Khandala",
    regionOrState: "Pune District, Maharashtra",
    category: "Hill Station & Scenic",
    image: "/images/destinations/sahyadri-hills.svg",
    imageAlt: "Representative Sahyadri mountain highway visual for Lonavala and Khandala cab trips",
    summary:
      "Sahyadri valley viewpoints, Karla & Bhaja Caves, Bhushi Dam, and Pawna Lake—an effortless Expressway hill getaway.",
    overview: [
      "Perched atop the Sahyadri ghats along the Mumbai–Pune Expressway, Lonavala and Khandala are among the quickest nature retreats from Mumbai and Vasai-Virar.",
      "From misty monsoon waterfalls and Tiger's Leap viewpoints to private villas near Pawna Lake, a dedicated chauffeur-driven cab makes hopping between spread-out viewpoints easy.",
    ],
    highlights: [
      "Convenient same-day or weekend round-trip from Nalasopara & Mumbai",
      "Covers Lion's Point, Tiger Point, Bhushi Dam, Karla Caves & Pawna Lake",
      "Spacious Ertiga, Kia Carens & Innova Crysta for group villa trips",
    ],
    travelNotes: [
      "Monsoon weekends (July–September) attract heavy local traffic around Bhushi Dam and Lion's Point—early morning starts work best.",
    ],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "kia-carens", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-lonavala", "mumbai-to-lonavala"],
    faqs: [
      { id: "dlon-1", question: "Can a cab wait while we stay at a Lonavala villa over the weekend?", answer: "Yes, multi-day round-trip bookings keep the vehicle available for local point visits." },
      { id: "dlon-2", question: "Can we include Imagicaa Khopoli on a Lonavala trip?", answer: "Yes, Khopoli lies along the same Expressway corridor." },
      { id: "dlon-3", question: "Are Pawna Lake camping roads accessible?", answer: "Main approach roads are motorable; mention exact campsite location so we confirm accessibility." },
      { id: "dlon-4", question: "How do I inquire for rates?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Lonavala & Khandala Cab Tour from Nalasopara & Mumbai | JUNED TRAVELS",
    seoDescription: "Book weekend & same-day cabs to Lonavala, Khandala & Pawna Lake with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "mahabaleshwar-panchgani",
    name: "Mahabaleshwar & Panchgani",
    regionOrState: "Satara District, Maharashtra",
    category: "Hill Station & Scenic",
    image: "/images/destinations/sahyadri-hills.svg",
    imageAlt: "Representative Western Ghats hill station visual for Mahabaleshwar and Panchgani",
    summary:
      "Strawberry farms, Arthur's Seat, Venna Lake, Panchgani Table Land, and Pratapgad Fort in the cool Western Ghats.",
    overview: [
      "Twin hill stations Panchgani and Mahabaleshwar in Satara district offer cool mountain air, sweeping Krishna Valley panoramas, Mapro strawberry gardens, and historic Pratapgad Fort.",
      "Because sightseeing points are spread across hilly plateau roads (Old Mahabaleshwar, Panchgani, Pratapgad, Tapola), having your own cab and experienced ghat driver makes multi-day family stays effortless.",
    ],
    highlights: [
      "Covers Panchgani Table Land, Parsi Point, Mapro Garden, Venna Lake & Pratapgad",
      "Comfortable ghat-capable MPVs (Innova Crysta, Kia Carens, Ertiga)",
      "Ideal 2-night / 3-day family vacation itinerary",
    ],
    travelNotes: [
      "Eco/municipal entry fees and local parking at viewpoints apply as per Satara/Mahabaleshwar rules.",
      "Steep ghat ascents may require temporary AC pause if advised for safe engine performance.",
    ],
    recommendedVehicles: ["maruti-suzuki-ertiga", "kia-carens", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-mahabaleshwar", "mumbai-to-mahabaleshwar"],
    faqs: [
      { id: "dmah-1", question: "Can Tapola (Mini Kashmir) be visited from Mahabaleshwar?", answer: "Yes, Tapola is around 28 km from Mahabaleshwar and can be added to multi-day sightseeing." },
      { id: "dmah-2", question: "Which months are popular for Mahabaleshwar?", answer: "October through May for pleasant weather and strawberries, and monsoon for waterfalls and mist." },
      { id: "dmah-3", question: "How many days should we book?", answer: "Usually 2 nights / 3 days from Mumbai or Nalasopara." },
      { id: "dmah-4", question: "How do I get a cab quote?", answer: "Call or WhatsApp +91 88620 80220 with travel dates and family size." },
    ],
    published: true,
    seoTitle: "Mahabaleshwar & Panchgani Cab Package | JUNED TRAVELS",
    seoDescription: "Book family cabs from Nalasopara, Vasai-Virar & Mumbai to Mahabaleshwar and Panchgani with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "matheran",
    name: "Matheran (Drop to Dasturi Naka)",
    regionOrState: "Raigad District, Maharashtra",
    category: "Hill Station & Scenic",
    image: "/images/destinations/sahyadri-hills.svg",
    imageAlt: "Representative Sahyadri forest road visual for Matheran Dasturi Naka cab drop",
    summary:
      "Convenient cab transfers to Dasturi Naka parking gate for vehicle-free Matheran hill station.",
    overview: [
      "Matheran in Raigad district is Asia's well-known automobile-free eco-sensitive hill station, famous for toy-train vistas, red-laterite forest trails, and panoramic points like Panorama Point, Charlotte Lake, and Echo Point.",
      "Our cabs drop and pick you up comfortably right at the permitted Dasturi Naka parking area—the nearest motorable point before entering Matheran on foot, horseback, or hand-pulled rickshaw.",
    ],
    highlights: [
      "Direct family pickup to Dasturi Naka via Karjat–Neral ghat road",
      "Pickup coordination on your return day down the ghat",
      "Ideal quick weekend escape from Vasai-Virar & Mumbai",
    ],
    travelNotes: [
      "Strict local regulation notice: Private and commercial motor vehicles are NOT permitted inside Matheran town beyond Dasturi Naka parking.",
    ],
    restrictionNotice:
      "Motor vehicles are restricted beyond Dasturi Naka to preserve Matheran's vehicle-free eco-zone. Cabs drop and pick up exclusively at the Dasturi Naka parking / Neral gate.",
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "toyota-innova-crysta"],
    relatedRoutes: ["mumbai-to-lonavala", "nalasopara-to-lonavala"],
    faqs: [
      { id: "dmat-1", question: "Can a cab enter inside Matheran bazaar or hotels?", answer: "No. Matheran is an eco-sensitive vehicle-free zone; all motor vehicles stop at Dasturi Naka parking." },
      { id: "dmat-2", question: "How far is Dasturi Naka from Matheran market?", answer: "It is roughly a 2.5–3 km scenic walk (or local toy train/pony/rickshaw transfer from Aman Lodge / Dasturi)." },
      { id: "dmat-3", question: "Can we book a drop-off and a separate return pickup two days later?", answer: "Yes, inquire on WhatsApp for either round-trip retention or drop + scheduled return pickup options." },
      { id: "dmat-4", question: "Is Neral–Dasturi ghat steep?", answer: "Yes, the ghat road has sharp bends; our drivers drive cautiously and parking fees at Dasturi apply at actuals." },
    ],
    published: true,
    seoTitle: "Matheran Cab Drop & Pickup (Dasturi Naka) | JUNED TRAVELS",
    seoDescription: "Book cabs from Nalasopara & Mumbai to Matheran Dasturi Naka parking gate with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "alibaug",
    name: "Alibaug, Nagaon & Kashid",
    regionOrState: "Raigad District, Maharashtra",
    category: "Coastal & Konkan",
    image: "/images/destinations/konkan-coast.svg",
    imageAlt: "Representative Konkan palm coast visual for Alibaug, Nagaon and Kashid cab trips",
    summary:
      "Coastal weekend escapes featuring Kolaba Fort, Varsoli, Nagaon, Mandwa, Kashid Beach, and Murud-Janjira.",
    overview: [
      "Alibaug in Raigad district offers sandy beaches, historic sea forts, coconut groves, and relaxing family resorts just a few hours south of Mumbai and Vasai-Virar.",
      "With a chauffeur-driven cab, you can easily combine Mandwa, Alibaug Beach, Nagaon water-sports, and further south to Kashid Beach and Murud-Janjira Fort.",
    ],
    highlights: [
      "Covers Alibaug, Nagaon, Varsoli, Revdanda, Kashid & Murud-Janjira",
      "Doorstep pickup avoiding ferry queue transfers with heavy bags",
      "Great for weekend family villas and group picnics",
    ],
    travelNotes: [
      "Route options include Panvel–Pen–Wadkhal or Atal Setu (MTHL) from Mumbai; toll differences are clarified before travel.",
    ],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "kia-carens", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-alibaug", "mumbai-to-alibaug"],
    faqs: [
      { id: "dali-1", question: "Is road travel better than ferry for families with luggage?", answer: "Road travel in a cab offers uninterrupted doorstep-to-resort comfort without transferring bags at ferry terminals." },
      { id: "dali-2", question: "Can we visit Murud-Janjira Fort on an Alibaug trip?", answer: "Yes, Murud is about 50 km south of Alibaug along the scenic coastal road." },
      { id: "dali-3", question: "Which car suits 6–7 friends going to Nagaon?", answer: "Maruti Suzuki Ertiga, Kia Carens, or Toyota Innova Crysta." },
      { id: "dali-4", question: "How do I book?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Alibaug, Nagaon & Kashid Cab Tour | JUNED TRAVELS",
    seoDescription: "Book weekend cabs from Nalasopara & Mumbai to Alibaug, Nagaon, Kashid & Murud with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "nashik",
    name: "Nashik & Igatpuri",
    regionOrState: "Nashik District, Maharashtra",
    category: "Pilgrimage & Heritage",
    image: "/images/destinations/heritage-maharashtra.svg",
    imageAlt: "Representative Maharashtra travel visual for Nashik and Igatpuri cab tours",
    summary:
      "Sacred Godavari Panchavati ghats, Pandavleni Caves, Igatpuri valley mist, and Nashik vineyards.",
    overview: [
      "Nashik blends ancient Ramayana heritage at Panchavati, Ramkund, and Kalaram Mandir with scenic Sahyadri valley views in Igatpuri and Maharashtra's famous vineyard belt.",
      "Just ~4 hours from Nalasopara and Mumbai via NH 160, Nashik works equally well for day trips, family pilgrimages, and corporate visits.",
    ],
    highlights: [
      "Covers Panchavati, Ramkund, Muktidham, Pandavleni & Igatpuri viewpoints",
      "Easy pairing with Trimbakeshwar Jyotirlinga and Shirdi",
      "Smooth multi-lane NH 160 / Kasara Ghat highway access",
    ],
    travelNotes: ["Combine Igatpuri Vipassana / Bhavali Dam viewpoints on your Nashik round-trip."],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "kia-carens"],
    relatedRoutes: ["nalasopara-to-nashik", "mumbai-to-nashik", "virar-to-nashik"],
    faqs: [
      { id: "dnas-1", question: "Can we visit both Igatpuri and Nashik in one trip?", answer: "Yes, Igatpuri sits right along the NH 160 route to Nashik." },
      { id: "dnas-2", question: "Is Nashik suitable for a same-day cab trip?", answer: "Yes, an early departure allows full sightseeing and evening return." },
      { id: "dnas-3", question: "Do you support corporate cab travel to Nashik MIDC / Ambad / Satpur?", answer: "Yes, executive Dzire, Carens, and Innova Crysta rentals are available." },
      { id: "dnas-4", question: "How do I inquire?", answer: "Call or message +91 88620 80220 on WhatsApp." },
    ],
    published: true,
    seoTitle: "Nashik & Igatpuri Cab Service | JUNED TRAVELS",
    seoDescription: "Book cabs from Nalasopara, Vasai-Virar & Mumbai to Nashik & Igatpuri with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "trimbakeshwar",
    name: "Trimbakeshwar Jyotirlinga",
    regionOrState: "Nashik District, Maharashtra",
    category: "Pilgrimage & Heritage",
    image: "/images/destinations/heritage-maharashtra.svg",
    imageAlt: "Representative heritage travel visual for Trimbakeshwar Jyotirlinga cab trips",
    summary:
      "One of the twelve sacred Jyotirlingas, nestled against the Brahmagiri hills near Nashik.",
    overview: [
      "Trimbakeshwar houses one of India's twelve revered Jyotirlingas at the foothills of Brahmagiri—origin of the sacred Godavari river. Families from Nalasopara, Vasai, Virar, and Mumbai frequently book round-trip cabs for peaceful morning rituals and darshan.",
    ],
    highlights: [
      "Direct family cab travel without multiple bus changes from Nashik",
      "Senior-friendly MPV options with flexible waiting during puja",
      "Easy combination with Panchavati & Shirdi",
    ],
    travelNotes: ["Plan extra darshan time on Mondays, Shravan month, and auspicious tithis."],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-trimbakeshwar", "nalasopara-to-nashik", "virar-to-nashik"],
    faqs: [
      { id: "dtri-1", question: "Does the cab wait while we finish puja/darshan?", answer: "Yes, round-trip bookings include waiting at designated Trimbakeshwar parking." },
      { id: "dtri-2", question: "Can we return the same evening to Nalasopara?", answer: "Yes, same-day round trips are very popular." },
      { id: "dtri-3", question: "Can we visit Anjaneri on the way?", answer: "Yes, Anjaneri lies right on the Nashik–Trimbakeshwar road." },
      { id: "dtri-4", question: "How do I book?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Trimbakeshwar Jyotirlinga Cab Service | JUNED TRAVELS",
    seoDescription: "Book Nalasopara, Vasai-Virar & Mumbai to Trimbakeshwar Jyotirlinga pilgrimage cabs with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "pune",
    name: "Pune & Pimpri-Chinchwad",
    regionOrState: "Pune District, Maharashtra",
    category: "Metro & Business",
    image: "/images/destinations/sahyadri-hills.svg",
    imageAlt: "Representative Expressway travel visual for Pune and Pimpri-Chinchwad cab service",
    summary:
      "Maharashtra's IT, education, and cultural capital—one-way and round-trip Expressway cabs.",
    overview: [
      "Whether visiting IT parks in Hinjewadi and Kharadi, universities, family homes, or cultural landmarks like Shaniwar Wada, Dagdusheth Halwai Ganpati, and Sinhagad, JUNED TRAVELS provides reliable one-way and round-trip cabs between Mumbai/Vasai-Virar and Pune.",
    ],
    highlights: [
      "Direct Mumbai–Pune Expressway travel",
      "Covers Pimpri-Chinchwad, Hinjewadi, Baner, Kothrud, Camp & Viman Nagar",
      "Popular for corporate visits, student moves & family events",
    ],
    travelNotes: ["Share exact Pune drop area for accurate travel time & toll planning."],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "kia-carens", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-pune", "vasai-to-pune", "virar-to-pune", "mumbai-to-pune"],
    faqs: [
      { id: "dpun-1", question: "Are one-way drops to Pune available?", answer: "Yes, inquire on WhatsApp for one-way availability on your travel date." },
      { id: "dpun-2", question: "Can we visit Jejuri or Bhimashankar from Pune?", answer: "Yes, regional temple and fort excursions can be planned in round-trip packages." },
      { id: "dpun-3", question: "Which car suits student luggage?", answer: "Ertiga or Innova Crysta easily carries trunks and suitcases." },
      { id: "dpun-4", question: "How do I get a fare quote?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Pune Cab Service from Nalasopara & Mumbai | JUNED TRAVELS",
    seoDescription: "Book one-way & round-trip cabs from Nalasopara, Vasai, Virar & Mumbai to Pune & Pimpri-Chinchwad. Call +91 88620 80220.",
  },
  {
    slug: "ratnagiri-ganpatipule",
    name: "Ratnagiri, Chiplun & Ganpatipule",
    regionOrState: "Ratnagiri District, Konkan, Maharashtra",
    category: "Coastal & Konkan",
    image: "/images/destinations/konkan-coast.svg",
    imageAlt: "Representative Konkan coast visual for Ratnagiri and Ganpatipule cab tours",
    summary:
      "Pristine Konkan beaches, Swayambhu Ganpati Temple at Ganpatipule, and scenic Chiplun backwaters.",
    overview: [
      "Ratnagiri district offers unspoiled Konkan coastline, the revered seaside Ganpatipule Temple, Jaigad Fort, Thibaw Palace, and lush mango orchards. A comfortable MPV like Ertiga, Kia Carens, or Innova Crysta makes the ~360+ km highway and ghat journey enjoyable for the whole family.",
    ],
    highlights: [
      "Covers Chiplun, Guhagar, Ganpatipule, Ratnagiri town & Malgund",
      "Ideal 3-day to 5-day Konkan family holiday",
      "Spacious luggage room for family trips & festive visits",
    ],
    travelNotes: ["Advance confirmation recommended; state whether village approach roads are needed."],
    recommendedVehicles: ["maruti-suzuki-ertiga", "kia-carens", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-ratnagiri", "nalasopara-to-alibaug"],
    faqs: [
      { id: "drat-1", question: "Can we visit Guhagar and Velneshwar along with Ganpatipule?", answer: "Yes, coastal Konkan loops can be tailored in multi-day round-trip plans." },
      { id: "drat-2", question: "What vehicle is best for Ratnagiri ghat roads?", answer: "Toyota Innova Crysta, Kia Carens, or Ertiga." },
      { id: "drat-3", question: "Do you serve Konkan festive visits (Ganeshotsav / Holi)?", answer: "Yes, book well in advance during Ganeshotsav and Shimgo seasons due to high demand." },
      { id: "drat-4", question: "How do I book?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Ratnagiri & Ganpatipule Konkan Cab Service | JUNED TRAVELS",
    seoDescription: "Book Konkan family cabs from Nalasopara & Mumbai to Chiplun, Ratnagiri & Ganpatipule with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "kolhapur",
    name: "Kolhapur (Mahalaxmi Temple)",
    regionOrState: "Kolhapur District, Maharashtra",
    category: "Pilgrimage & Heritage",
    image: "/images/destinations/heritage-maharashtra.svg",
    imageAlt: "Representative heritage travel visual for Kolhapur Mahalaxmi cab tours",
    summary:
      "Shakti Peetha Shri Mahalaxmi (Ambabai) Temple, Panhala Fort, and Rankala Lake in historic Kolhapur.",
    overview: [
      "Kolhapur is celebrated for the Shri Mahalaxmi Temple—one of the revered Shakti Peethas—alongside Panhala Fort, Rankala Lake, and traditional Kolhapuri cuisine. Connected via the Pune–Bengaluru Highway (NH 48), it is a popular 2–3 day pilgrimage and heritage tour.",
    ],
    highlights: [
      "Smooth multi-lane NH 48 Pune–Satara–Kolhapur highway drive",
      "Easy stopovers at Satara, Karad, or Narsobachi Wadi",
      "Comfortable Innova Crysta & Ertiga options for family groups",
    ],
    travelNotes: ["Advance confirmation recommended for multi-day Kolhapur and Jotiba Temple trips."],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-pune", "mumbai-to-goa"],
    faqs: [
      { id: "dkol-1", question: "Can we visit Jotiba Temple and Panhala Fort in the same trip?", answer: "Yes, Jotiba and Panhala are close to Kolhapur city and fit easily into a 2-day plan." },
      { id: "dkol-2", question: "Can Kolhapur be a stopover en route to Goa?", answer: "Yes, many travellers visit Mahalaxmi Temple on their way toward Goa." },
      { id: "dkol-3", question: "Which vehicle is best?", answer: "Dzire for couples/small groups; Ertiga, Carens, or Innova Crysta for families." },
      { id: "dkol-4", question: "How do I inquire for a quote?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Kolhapur Mahalaxmi Cab Service | JUNED TRAVELS",
    seoDescription: "Book Nalasopara & Mumbai to Kolhapur Mahalaxmi Temple cabs with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "pandharpur-tuljapur",
    name: "Pandharpur, Tuljapur & Akkalkot",
    regionOrState: "Solapur & Dharashiv Districts, Maharashtra",
    category: "Pilgrimage & Heritage",
    image: "/images/destinations/heritage-maharashtra.svg",
    imageAlt: "Representative pilgrimage circuit visual for Pandharpur, Tuljapur and Akkalkot cabs",
    summary:
      "Sacred Maharashtra spiritual circuit covering Vitthal Rukmini Temple Pandharpur, Tuljapur Bhavani, and Swami Samarth Akkalkot.",
    overview: [
      "The Pandharpur–Akkalkot–Tuljapur circuit is one of Maharashtra's most cherished spiritual journeys. Travelling together in a private MPV or Tata Winger lets elderly family members complete all three shrines without strenuous public transport transfers.",
    ],
    highlights: [
      "Covers Pandharpur, Akkalkot, Gangapur (option) & Tuljapur Bhavani Temple",
      "Typically planned as a 3-day or 4-day round-trip family yatra",
      "Senior-friendly MPV and Tata Winger options",
    ],
    travelNotes: ["Ashadhi and Kartiki Ekadashi periods involve traffic diversions around Pandharpur; plan well ahead."],
    recommendedVehicles: ["maruti-suzuki-ertiga", "toyota-innova-crysta", "tata-winger"],
    relatedRoutes: ["nalasopara-to-pune", "nalasopara-to-shirdi"],
    faqs: [
      { id: "dpan-1", question: "How many days does the Pandharpur–Akkalkot–Tuljapur circuit take?", answer: "Typically 3 nights / 4 days from Mumbai or Vasai-Virar for a comfortable pace." },
      { id: "dpan-2", question: "Can we book a Tata Winger for our family group?", answer: "Yes, inquire in advance with total group headcount to confirm Tata Winger availability." },
      { id: "dpan-3", question: "Are tolls and driver allowances detailed upfront?", answer: "Yes, every charge rule is shared clearly before you confirm." },
      { id: "dpan-4", question: "How do I book?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Pandharpur, Tuljapur & Akkalkot Yatra Cab | JUNED TRAVELS",
    seoDescription: "Book family cabs for the Pandharpur, Akkalkot & Tuljapur pilgrimage circuit with JUNED TRAVELS. Call +91 88620 80220.",
  },
  {
    slug: "chhatrapati-sambhajinagar",
    name: "Chhatrapati Sambhajinagar (Ajanta & Ellora)",
    regionOrState: "Chhatrapati Sambhajinagar District, Maharashtra",
    category: "Pilgrimage & Heritage",
    image: "/images/destinations/heritage-maharashtra.svg",
    imageAlt: "Representative Maharashtra basalt heritage visual for Ajanta, Ellora and Chhatrapati Sambhajinagar",
    summary:
      "UNESCO World Heritage Ajanta & Ellora Caves, Grishneshwar Jyotirlinga, and Bibi Ka Maqbara via the Samruddhi corridor.",
    overview: [
      "Chhatrapati Sambhajinagar (formerly Aurangabad) is Maharashtra's tourism capital for UNESCO heritage—hosting Ellora Caves, Ajanta Caves, Grishneshwar Jyotirlinga (12th Jyotirlinga), Daulatabad Fort, and Bibi Ka Maqbara.",
      "With improved highway access via Nashik / Samruddhi Mahamarg, it pairs wonderfully with Shirdi for a 3-day family heritage and pilgrimage trip.",
    ],
    highlights: [
      "Covers Ellora Caves, Grishneshwar Jyotirlinga, Daulatabad Fort & Ajanta Caves",
      "Easy combination with Shirdi & Shani Shingnapur",
      "Comfortable Innova Crysta & Ertiga touring vehicles",
    ],
    travelNotes: [
      "Remember weekly cave closure days (typically Ajanta closed Monday, Ellora closed Tuesday—verify current ASI timings before finalizing dates).",
    ],
    recommendedVehicles: ["maruti-suzuki-dzire", "maruti-suzuki-ertiga", "kia-carens", "toyota-innova-crysta"],
    relatedRoutes: ["nalasopara-to-shirdi", "mumbai-to-shirdi"],
    faqs: [
      { id: "dcsn-1", question: "Can we visit Grishneshwar Jyotirlinga and Ellora together?", answer: "Yes, Grishneshwar Temple sits right next to the Ellora Caves complex." },
      { id: "dcsn-2", question: "How far is Ajanta Caves from Chhatrapati Sambhajinagar?", answer: "Around 100 km northeast (~2.5 hours each way), best planned as a full-day excursion." },
      { id: "dcsn-3", question: "Can we combine Shirdi with Ellora in 3 days?", answer: "Yes, Shirdi + Grishneshwar + Ellora makes an excellent 2-night / 3-day circuit." },
      { id: "dcsn-4", question: "How do I book?", answer: "Call or WhatsApp +91 88620 80220." },
    ],
    published: true,
    seoTitle: "Chhatrapati Sambhajinagar, Ajanta & Ellora Cab | JUNED TRAVELS",
    seoDescription: "Book cabs to Chhatrapati Sambhajinagar, Ellora, Ajanta Caves & Grishneshwar Jyotirlinga with JUNED TRAVELS. Call +91 88620 80220.",
  },
];

export function getDestinationBySlug(slug: string): DestinationItem | undefined {
  return PUBLISHED_DESTINATIONS.find((d) => d.slug === slug);
}
