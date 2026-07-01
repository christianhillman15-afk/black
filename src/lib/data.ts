export type ClientStatus = "active" | "paused" | "onboarding";

export interface Client {
  id: string;
  name: string;
  state: string;
  city: string;
  radius: number;
  description: string;
  status: ClientStatus;
  monthlyBudget: number;
  leads30d: number;
  costPerLead: number;
  conversionRate: number;
  createdAt: string;
}

export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost";

export interface Lead {
  id: string;
  name: string;
  service: string;
  city: string;
  clientName: string;
  value: number;
  status: LeadStatus;
  source: string;
  createdAt: string;
}

/** US states available in the client targeting dropdown. */
export const US_STATES: string[] = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

/** A representative set of cities per state for the dependent City dropdown. */
export const CITIES_BY_STATE: Record<string, string[]> = {
  Virginia: [
    "Woodbridge",
    "Alexandria",
    "Arlington",
    "Richmond",
    "Virginia Beach",
    "Norfolk",
    "Chesapeake",
    "Fairfax",
    "Manassas",
    "Fredericksburg",
    "Leesburg",
    "Charlottesville",
  ],
  Maryland: [
    "Baltimore",
    "Rockville",
    "Silver Spring",
    "Bethesda",
    "Frederick",
    "Annapolis",
    "Gaithersburg",
    "Columbia",
  ],
  California: [
    "Los Angeles",
    "San Diego",
    "San Jose",
    "San Francisco",
    "Sacramento",
    "Fresno",
    "Long Beach",
    "Oakland",
    "Irvine",
  ],
  Texas: [
    "Houston",
    "San Antonio",
    "Dallas",
    "Austin",
    "Fort Worth",
    "El Paso",
    "Arlington",
    "Plano",
    "Frisco",
  ],
  Florida: [
    "Jacksonville",
    "Miami",
    "Tampa",
    "Orlando",
    "St. Petersburg",
    "Fort Lauderdale",
    "Tallahassee",
    "Naples",
  ],
  "New York": [
    "New York City",
    "Buffalo",
    "Rochester",
    "Yonkers",
    "Syracuse",
    "Albany",
    "White Plains",
  ],
  "North Carolina": [
    "Charlotte",
    "Raleigh",
    "Greensboro",
    "Durham",
    "Winston-Salem",
    "Cary",
    "Wilmington",
  ],
  Georgia: ["Atlanta", "Augusta", "Savannah", "Athens", "Marietta", "Alpharetta", "Roswell"],
  Arizona: ["Phoenix", "Tucson", "Mesa", "Chandler", "Scottsdale", "Gilbert", "Tempe"],
  Colorado: ["Denver", "Colorado Springs", "Aurora", "Fort Collins", "Boulder", "Lakewood"],
  Washington: ["Seattle", "Spokane", "Tacoma", "Bellevue", "Vancouver", "Kirkland", "Redmond"],
  Illinois: ["Chicago", "Aurora", "Naperville", "Rockford", "Joliet", "Springfield", "Evanston"],
  Pennsylvania: ["Philadelphia", "Pittsburgh", "Allentown", "Erie", "Reading", "Bethlehem"],
  Ohio: ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Akron", "Dayton"],
  "New Jersey": ["Newark", "Jersey City", "Paterson", "Edison", "Trenton", "Princeton"],
  Massachusetts: ["Boston", "Worcester", "Springfield", "Cambridge", "Lowell", "Somerville"],
  Tennessee: ["Nashville", "Memphis", "Knoxville", "Chattanooga", "Franklin", "Murfreesboro"],
  Michigan: ["Detroit", "Grand Rapids", "Ann Arbor", "Lansing", "Troy", "Novi"],
};

/** Fallback list when a state has no bespoke city list. */
export const DEFAULT_CITIES = [
  "Downtown",
  "Northside",
  "Southside",
  "Eastgate",
  "Westfield",
  "Midtown",
  "Riverside",
];

export function citiesFor(state: string): string[] {
  return CITIES_BY_STATE[state] ?? DEFAULT_CITIES;
}

export const SEED_CLIENTS: Client[] = [
  {
    id: "cl_blackstone",
    name: "Blackstone Builders LLC",
    state: "Virginia",
    city: "Woodbridge",
    radius: 50,
    description: "Painting, Interior Painting, Exterior Painting, Residential Painting",
    status: "active",
    monthlyBudget: 4200,
    leads30d: 138,
    costPerLead: 22,
    conversionRate: 0.31,
    createdAt: "2026-05-14T14:20:00Z",
  },
  {
    id: "cl_summit",
    name: "Summit Roofing Co.",
    state: "Colorado",
    city: "Denver",
    radius: 35,
    description: "Roof Repair, Roof Replacement, Storm Damage, Gutter Installation",
    status: "active",
    monthlyBudget: 6800,
    leads30d: 204,
    costPerLead: 31,
    conversionRate: 0.27,
    createdAt: "2026-04-02T09:10:00Z",
  },
  {
    id: "cl_evergreen",
    name: "Evergreen Landscaping",
    state: "Washington",
    city: "Bellevue",
    radius: 25,
    description: "Lawn Care, Landscape Design, Irrigation, Hardscaping, Tree Service",
    status: "active",
    monthlyBudget: 3100,
    leads30d: 96,
    costPerLead: 18,
    conversionRate: 0.34,
    createdAt: "2026-06-01T16:45:00Z",
  },
  {
    id: "cl_apex",
    name: "Apex HVAC Solutions",
    state: "Texas",
    city: "Austin",
    radius: 40,
    description: "AC Repair, Heating Installation, Duct Cleaning, Emergency HVAC",
    status: "onboarding",
    monthlyBudget: 5400,
    leads30d: 0,
    costPerLead: 0,
    conversionRate: 0,
    createdAt: "2026-06-24T11:30:00Z",
  },
  {
    id: "cl_harbor",
    name: "Harbor Plumbing & Drain",
    state: "Florida",
    city: "Tampa",
    radius: 30,
    description: "Drain Cleaning, Water Heater, Leak Detection, Repiping",
    status: "paused",
    monthlyBudget: 2600,
    leads30d: 41,
    costPerLead: 27,
    conversionRate: 0.22,
    createdAt: "2026-03-19T13:05:00Z",
  },
  {
    id: "cl_ironclad",
    name: "Ironclad Garage Doors",
    state: "Arizona",
    city: "Scottsdale",
    radius: 45,
    description: "Garage Door Repair, Opener Installation, Spring Replacement",
    status: "active",
    monthlyBudget: 3900,
    leads30d: 122,
    costPerLead: 24,
    conversionRate: 0.29,
    createdAt: "2026-05-28T10:00:00Z",
  },
];

const LEAD_NAMES = [
  "Marcus Bell",
  "Priya Nair",
  "Danielle Fox",
  "Chris Okafor",
  "Sara Whitfield",
  "Tomás Rivera",
  "Angela Cho",
  "Devon Hart",
  "Nadia Rahman",
  "Grant Mercer",
  "Lena Petrova",
  "Owen Bradley",
];

const LEAD_SERVICES = [
  "Interior Painting",
  "Roof Replacement",
  "Landscape Design",
  "AC Repair",
  "Drain Cleaning",
  "Garage Door Repair",
  "Exterior Painting",
  "Gutter Installation",
];

const LEAD_SOURCES = ["Google Search", "Facebook", "Local Service Ads", "Referral", "Landing Page"];
const LEAD_CITIES = ["Woodbridge", "Denver", "Bellevue", "Austin", "Tampa", "Scottsdale"];
const LEAD_CLIENTS = [
  "Blackstone Builders LLC",
  "Summit Roofing Co.",
  "Evergreen Landscaping",
  "Ironclad Garage Doors",
];
const LEAD_STATUSES: LeadStatus[] = ["new", "contacted", "qualified", "won", "lost"];

/** Deterministically generated leads so the demo pipeline looks alive without randomness. */
export const SEED_LEADS: Lead[] = Array.from({ length: 12 }, (_, i) => {
  const hoursAgo = i * 7 + 2;
  return {
    id: `ld_${1000 + i}`,
    name: LEAD_NAMES[i % LEAD_NAMES.length],
    service: LEAD_SERVICES[i % LEAD_SERVICES.length],
    city: LEAD_CITIES[i % LEAD_CITIES.length],
    clientName: LEAD_CLIENTS[i % LEAD_CLIENTS.length],
    value: 450 + ((i * 317) % 4200),
    status: LEAD_STATUSES[i % LEAD_STATUSES.length],
    source: LEAD_SOURCES[i % LEAD_SOURCES.length],
    createdAt: new Date(Date.parse("2026-07-01T09:00:00Z") - hoursAgo * 3600_000).toISOString(),
  };
});

export interface TrendPoint {
  label: string;
  leads: number;
  spend: number;
  conversions: number;
}

export const LEADS_TREND: TrendPoint[] = [
  { label: "Jan", leads: 420, spend: 12400, conversions: 118 },
  { label: "Feb", leads: 468, spend: 12900, conversions: 131 },
  { label: "Mar", leads: 502, spend: 13600, conversions: 149 },
  { label: "Apr", leads: 553, spend: 14100, conversions: 168 },
  { label: "May", leads: 611, spend: 15200, conversions: 191 },
  { label: "Jun", leads: 689, spend: 16050, conversions: 224 },
];

export const SOURCE_BREAKDOWN = [
  { name: "Google Search", value: 42, color: "#1f41f5" },
  { name: "Local Service Ads", value: 27, color: "#34d399" },
  { name: "Facebook", value: 18, color: "#5d8bff" },
  { name: "Referral", value: 13, color: "#a7f3d0" },
];
