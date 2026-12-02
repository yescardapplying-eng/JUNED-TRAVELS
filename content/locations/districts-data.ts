export interface MaharashtraDistrict {
  name: string;
  formerName?: string;
  region:
    | "Konkan Region"
    | "Pune Region"
    | "Nashik Region"
    | "Chhatrapati Sambhajinagar Region"
    | "Amravati Region"
    | "Nagpur Region";
  coverageNote: string;
}

export const MAHARASHTRA_REGIONS = [
  "Konkan Region",
  "Pune Region",
  "Nashik Region",
  "Chhatrapati Sambhajinagar Region",
  "Amravati Region",
  "Nagpur Region",
] as const;

/**
 * Complete 36-district Maharashtra service coverage directory.
 * Note: JUNED TRAVELS operates physically from Wakanpada, Nalasopara East (Palghar district)
 * and does NOT claim physical branch offices in all 36 districts.
 */
export const MAHARASHTRA_DISTRICTS: MaharashtraDistrict[] = [
  // Konkan Region (7)
  {
    name: "Palghar",
    region: "Konkan Region",
    coverageNote: "Primary operating base (Nalasopara East, Vasai-Virar, Naigaon, Palghar, Boisar, Dahanu)",
  },
  {
    name: "Thane",
    region: "Konkan Region",
    coverageNote: "Confirmed pickup & destination coverage (Mira-Bhayandar, Thane, Kalyan, Dombivli, Bhiwandi)",
  },
  {
    name: "Mumbai Suburban",
    region: "Konkan Region",
    coverageNote: "Confirmed airport & suburban pickup/drop coverage (Borivali, Andheri, Bandra, Airport T1/T2)",
  },
  {
    name: "Mumbai City",
    region: "Konkan Region",
    coverageNote: "Confirmed pickup & destination coverage (Dadar, Mumbai Central, South Mumbai, CSMT)",
  },
  {
    name: "Raigad",
    region: "Konkan Region",
    coverageNote: "Destination & regional coverage (Panvel, Kharghar, Alibaug, Karjat, Khopoli, Murud)",
  },
  {
    name: "Ratnagiri",
    region: "Konkan Region",
    coverageNote: "Outstation destination coverage (Chiplun, Ganpatipule, Ratnagiri coast)",
  },
  {
    name: "Sindhudurg",
    region: "Konkan Region",
    coverageNote: "Outstation destination coverage (Malvan, Tarkarli, Sawantwadi)",
  },

  // Pune Region (5)
  {
    name: "Pune",
    region: "Pune Region",
    coverageNote: "Popular outstation destination (Pune city, Pimpri-Chinchwad, Lonavala, Khandala, Bhimashankar)",
  },
  {
    name: "Satara",
    region: "Pune Region",
    coverageNote: "Popular hill & outstation destination (Mahabaleshwar, Panchgani, Satara, Karad)",
  },
  {
    name: "Sangli",
    region: "Pune Region",
    coverageNote: "Outstation destination coverage (Sangli, Miraj — advance confirmation)",
  },
  {
    name: "Solapur",
    region: "Pune Region",
    coverageNote: "Pilgrimage & outstation destination coverage (Solapur, Pandharpur, Akkalkot)",
  },
  {
    name: "Kolhapur",
    region: "Pune Region",
    coverageNote: "Outstation & pilgrimage destination coverage (Mahalaxmi Temple, Kolhapur)",
  },

  // Nashik Region (5)
  {
    name: "Nashik",
    region: "Nashik Region",
    coverageNote: "High-demand outstation & pilgrimage destination (Nashik, Trimbakeshwar, Igatpuri)",
  },
  {
    name: "Ahilyanagar",
    formerName: "Ahmednagar",
    region: "Nashik Region",
    coverageNote: "High-demand pilgrimage coverage (Shirdi, Shani Shingnapur, Ahilyanagar)",
  },
  {
    name: "Dhule",
    region: "Nashik Region",
    coverageNote: "Outstation destination coverage via NH 60 / Agra Highway (advance confirmation)",
  },
  {
    name: "Nandurbar",
    region: "Nashik Region",
    coverageNote: "Outstation destination coverage (advance route confirmation)",
  },
  {
    name: "Jalgaon",
    region: "Nashik Region",
    coverageNote: "Outstation destination coverage (Jalgaon, Bhusawal — advance confirmation)",
  },

  // Chhatrapati Sambhajinagar Region (8)
  {
    name: "Chhatrapati Sambhajinagar",
    formerName: "Aurangabad",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Heritage outstation destination (Ajanta, Ellora, Grishneshwar, Chhatrapati Sambhajinagar)",
  },
  {
    name: "Jalna",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Outstation destination coverage (advance confirmation)",
  },
  {
    name: "Beed",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Outstation & Parli Vaijnath destination coverage (advance confirmation)",
  },
  {
    name: "Dharashiv",
    formerName: "Osmanabad",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Pilgrimage destination coverage (Tuljapur Bhavani Temple, Dharashiv)",
  },
  {
    name: "Latur",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Outstation destination coverage (advance confirmation)",
  },
  {
    name: "Nanded",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Pilgrimage & outstation coverage (Hazur Sahib Nanded — advance confirmation)",
  },
  {
    name: "Parbhani",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Outstation destination coverage (advance confirmation)",
  },
  {
    name: "Hingoli",
    region: "Chhatrapati Sambhajinagar Region",
    coverageNote: "Outstation & Aundha Nagnath pilgrimage coverage (advance confirmation)",
  },

  // Amravati Region (5)
  {
    name: "Amravati",
    region: "Amravati Region",
    coverageNote: "Long-distance Vidarbha outstation coverage (advance confirmation)",
  },
  {
    name: "Akola",
    region: "Amravati Region",
    coverageNote: "Long-distance outstation coverage (advance confirmation)",
  },
  {
    name: "Washim",
    region: "Amravati Region",
    coverageNote: "Long-distance outstation coverage (advance confirmation)",
  },
  {
    name: "Buldhana",
    region: "Amravati Region",
    coverageNote: "Pilgrimage & outstation coverage (Shegaon, Lonar — advance confirmation)",
  },
  {
    name: "Yavatmal",
    region: "Amravati Region",
    coverageNote: "Long-distance outstation coverage (advance confirmation)",
  },

  // Nagpur Region (6)
  {
    name: "Nagpur",
    region: "Nagpur Region",
    coverageNote: "Long-distance Vidarbha destination via Samruddhi corridor (advance confirmation)",
  },
  {
    name: "Wardha",
    region: "Nagpur Region",
    coverageNote: "Long-distance outstation coverage (advance confirmation)",
  },
  {
    name: "Bhandara",
    region: "Nagpur Region",
    coverageNote: "Long-distance outstation coverage (advance confirmation)",
  },
  {
    name: "Gondia",
    region: "Nagpur Region",
    coverageNote: "Long-distance outstation coverage (advance confirmation)",
  },
  {
    name: "Chandrapur",
    region: "Nagpur Region",
    coverageNote: "Long-distance outstation coverage (Tadoba / Chandrapur — advance confirmation)",
  },
  {
    name: "Gadchiroli",
    region: "Nagpur Region",
    coverageNote: "Long-distance outstation coverage (advance route confirmation)",
  },
];
