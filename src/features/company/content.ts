// Company facts from the Fairworld company profile (Dec 2026). Kept as data so
// the CMS or admin can take it over later without touching the components.

export type Service = {
  id: string;
  title: string;
  summary: string;
  points: string[];
};

export const company = {
  legalName: "Fairworld Properties Limited",
  experienceYears: 35,
  purpose: "We create property solutions for today and tomorrow.",
  vision: "To be a top provider of premier property solutions.",
  mission:
    "To be big enough to manage all of our clients' needs with utmost integrity, excellence and creativity, while small enough to be flexible and create tailored premier property solutions.",
  about:
    "Fairworld Properties Limited is a property valuation and advisory company with 35 years of combined experience in Zambia and the surrounding countries. We value land, buildings, plant, machinery and mining equipment, sell and let property, manage buildings and portfolios, and advise investors from feasibility to completion.",
  values: [
    { letter: "D", word: "Diversity" },
    { letter: "I", word: "Integrity" },
    { letter: "R", word: "Respect" },
    { letter: "E", word: "Excellence" },
    { letter: "C", word: "Communication" },
    { letter: "T", word: "Teamwork" },
  ],
  sectors: ["Manufacturing", "Farms", "Mining", "Energy", "Tourism", "Telecommunication", "Transport"],
  trackRecord: [
    {
      title: "Indo Zambia Bank head office",
      text: "We manage the operations and facilities of the bank's headquarters, including HVAC, high-security infrastructure, backup power and banking-standard compliance reporting.",
    },
    {
      title: "Zampost portfolio",
      text: "Our team has managed Zampost's retail and logistics property network: multi-tenant retail, commercial tenants and rent collection across large assets.",
    },
    {
      title: "Housing complexes in Lusaka West and Avondale",
      text: "Our people have run large residential and mixed-use complexes, including community infrastructure, borehole water networks, security and service charges.",
    },
  ],
  leadership: [
    {
      name: "Chisebwe Fumbeshi",
      role: "Co-Founder, Chief Executive & Creative Officer",
      credentials: [
        "Registered and Chartered Valuation Surveyor",
        "BSc Land Economy, MBA Entrepreneurship",
        "Member, Zambia Institute of Valuation Surveyors and Zambia Institute of Estate Agents",
      ],
    },
    {
      name: "Dewin Kaputo",
      role: "Chief Operations Officer",
      credentials: [
        "Registered Valuation Surveyor",
        "BSc Real Estate",
        "Member, Zambia Institute of Valuation Surveyors",
      ],
    },
    {
      name: "Chomba Sikazwe",
      role: "Northern Region Director",
      credentials: [
        "Registered Valuation Surveyor",
        "BSc Real Estate",
        "Member, Zambia Institute of Valuation Surveyors",
      ],
    },
  ],
} as const;

export const services: Service[] = [
  {
    id: "valuation",
    title: "Valuation",
    summary: "Reliable valuations with a prompt turnaround, backed by 35 years of combined experience.",
    points: [
      "Land and buildings",
      "Plant and machinery",
      "Mines and extractive industry equipment",
      "Motor vehicles and trucks",
      "Fixtures and fittings",
    ],
  },
  {
    id: "estate-agency",
    title: "Estate agency",
    summary: "Homes, offices, farms and industrial property for sale or to let, matched to what you need.",
    points: ["Residential", "Commercial", "Agricultural", "Industrial"],
  },
  {
    id: "property-management",
    title: "Property management",
    summary: "We let your property and look after it, for first-time and experienced landlords alike.",
    points: [
      "Marketing and finding tenants",
      "Credit and reference checks",
      "Rent collection and reporting",
      "Repairs, inspections and rent reviews",
      "Dispute resolution",
    ],
  },
  {
    id: "facilities-management",
    title: "Facilities management",
    summary: "Day-to-day running of buildings, so they stay safe, compliant and efficient.",
    points: [
      "Maintenance and repairs",
      "Space planning",
      "Energy management",
      "Security and safety",
      "Sustainability",
    ],
  },
  {
    id: "investment-advisory",
    title: "Investment advisory",
    summary: "Clear advice before you commit capital, from feasibility to portfolio strategy.",
    points: [
      "Feasibility studies",
      "Market research",
      "Site sourcing",
      "Highest and best use analysis",
      "Portfolio analysis and optimisation",
    ],
  },
  {
    id: "construction",
    title: "Construction & redevelopment",
    summary: "We oversee your project for one stage or all the way to completion.",
    points: [
      "Oversight of each phase",
      "Design versus build checks",
      "Cost, material and labour control",
      "Contractor supervision",
    ],
  },
  {
    id: "diaspora",
    title: "Homeland Access Innovations",
    summary: "For Zambians and Africans abroad who want to invest safely back home.",
    points: [
      "Finding and buying property",
      "Managing it while you're away",
      "Stocks and bonds advice",
      "Legal and compliance support",
    ],
  },
  {
    id: "green",
    title: "Green real estate",
    summary: "Practical steps towards net-zero buildings and lower running costs.",
    points: [
      "Energy benchmarking and savings",
      "Climate adaptation measures",
      "Cost estimates for upgrades",
      "International compliance",
    ],
  },
  {
    id: "fixed-assets",
    title: "Fixed asset consulting",
    summary: "Reviews of fixed asset registers, systems and policies, with best-practice fixes.",
    points: ["Workflow and policy review", "Systems and data audits", "Needs analysis reports"],
  },
  {
    id: "training",
    title: "Training & technology",
    summary: "Real estate training, the Real Estate Today radio show, and proptech consulting.",
    points: [
      "Annual investment masterclass",
      "Corporate training and webinars",
      "Proptech and fintech consulting",
      "Fairworld Ideathon",
    ],
  },
];

/** The services shown on the landing page, in order. */
export const featuredServiceIds = [
  "valuation",
  "estate-agency",
  "property-management",
  "investment-advisory",
  "diaspora",
  "facilities-management",
] as const;
