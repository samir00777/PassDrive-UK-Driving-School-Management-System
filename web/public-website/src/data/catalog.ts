// PLACEHOLDER catalog data (lessons, GBP prices, instructors, and opening hours).
// Replace with live data from the Django REST API once backend endpoints are available.

export interface LessonPackage {
  id: string;
  title: string;
  transmission: "Manual" | "Automatic" | "Manual & Automatic";
  duration: string;
  // PLACEHOLDER price in GBP (£)
  priceGbp: number;
  priceUnit: string;
  badge?: string;
  description: string;
  includes: string[];
}

export interface InstructorProfile {
  id: string;
  name: string;
  initials: string;
  adiGrade: "Grade A" | "Grade B";
  badgeLabel: "DVSA Approved Driving Instructor (ADI)";
  transmission: ("Manual" | "Automatic")[];
  yearsExperience: number;
  areas: string[];
  languages: string[];
  bio: string;
}

export const LESSON_PACKAGES: LessonPackage[] = [
  {
    id: "manual-standard",
    title: "Manual Tuition",
    transmission: "Manual",
    duration: "2-hour session",
    // PLACEHOLDER price — update with final regional hourly tariff
    priceGbp: 76,
    priceUnit: "per 2 hours (£38/hr)",
    badge: "Most Popular",
    description:
      "Structured one-to-one manual lessons covering clutch control, roundabouts, and independent driving.",
    includes: [
      "DVSA Grade A/B Approved Driving Instructor",
      "Door-to-door pick-up across covered postcodes",
      "Digital lesson progress summary after every drive",
    ],
  },
  {
    id: "automatic-standard",
    title: "Automatic Tuition",
    transmission: "Automatic",
    duration: "2-hour session",
    // PLACEHOLDER price
    priceGbp: 80,
    priceUnit: "per 2 hours (£40/hr)",
    description:
      "Smooth automatic hybrid tuition ideal for London traffic and learners seeking faster road confidence.",
    includes: [
      "Modern dual-control automatic hybrid car",
      "Focus on hazard perception & urban anticipation",
      "Flexible weekday, evening & weekend slots",
    ],
  },
  {
    id: "intensive-course",
    title: "Intensive Fast-Track",
    transmission: "Manual & Automatic",
    duration: "30-hour programme",
    // PLACEHOLDER price
    priceGbp: 1120,
    priceUnit: "complete 30-hour block",
    badge: "Test Ready",
    description:
      "Accelerated 2-to-4-week driving course tailored around an upcoming DVSA practical test date.",
    includes: [
      "Full mock practical driving test included",
      "Dedicated test-route preparation",
      "Priority scheduling with one lead ADI",
    ],
  },
  {
    id: "pass-plus",
    title: "Pass Plus Course",
    transmission: "Manual & Automatic",
    duration: "6-hour module",
    // PLACEHOLDER price
    priceGbp: 240,
    priceUnit: "6-hour certified course",
    description:
      "DVSA-recognised post-pass training across motorways, night driving, rural lanes, and all-weather conditions.",
    includes: [
      "6 structured DVSA Pass Plus modules",
      "Official Pass Plus certificate upon completion",
      "Potential insurance premium reductions with participating UK insurers",
    ],
  },
  {
    id: "refresher",
    title: "Refresher Lessons",
    transmission: "Manual & Automatic",
    duration: "2-hour session",
    // PLACEHOLDER price
    priceGbp: 82,
    priceUnit: "per 2 hours (£41/hr)",
    description:
      "Bespoke confidence-building sessions for full-licence holders returning to UK roads or tackling motorways.",
    includes: [
      "Motorway & complex multi-lane roundabout coaching",
      "Bay, parallel & tight urban parking practice",
      "UK Highway Code & smart motorway updates",
    ],
  },
];

// PLACEHOLDER instructor profiles — replace names, areas, and bios with verified ADIs
export const INSTRUCTORS: InstructorProfile[] = [
  {
    id: "adi-alistair-finch",
    name: "Alistair Finch",
    initials: "AF",
    adiGrade: "Grade A",
    badgeLabel: "DVSA Approved Driving Instructor (ADI)",
    transmission: ["Manual"],
    yearsExperience: 12,
    areas: ["SW1A", "SW1Y", "W1K", "NW1"],
    languages: ["English"],
    bio: "Former fleet trainer specialising in central London traffic flow, Hendon & Mill Hill test routes, and calm coaching for nervous first-time learners.",
  },
  {
    id: "adi-priya-sharma",
    name: "Priya Sharma",
    initials: "PS",
    adiGrade: "Grade A",
    badgeLabel: "DVSA Approved Driving Instructor (ADI)",
    transmission: ["Automatic", "Manual"],
    yearsExperience: 9,
    areas: ["KT1", "KT2", "TW9", "SW15"],
    languages: ["English", "Hindi", "Gujarati"],
    bio: "Patient, methodical instructor known for helping anxious pupils master Tolworth and Isleworth roundabouts with structured visual cues.",
  },
  {
    id: "adi-graham-whitaker",
    name: "Graham Whitaker",
    initials: "GW",
    adiGrade: "Grade A",
    badgeLabel: "DVSA Approved Driving Instructor (ADI)",
    transmission: ["Manual"],
    yearsExperience: 15,
    areas: ["SE10", "SE3", "BR1", "DA1"],
    languages: ["English"],
    bio: "Pass Plus specialist and senior ADI mentoring learners through intensive courses, dual carriageways, and Hither Green test preparation.",
  },
  {
    id: "adi-claire-mcdonald",
    name: "Claire McDonald",
    initials: "CM",
    adiGrade: "Grade B",
    badgeLabel: "DVSA Approved Driving Instructor (ADI)",
    transmission: ["Automatic"],
    yearsExperience: 6,
    areas: ["E14", "E1", "N1", "EC1"],
    languages: ["English", "French"],
    bio: "Electric & hybrid automatic specialist focused on hazard perception, eco-driving habits, and busy East London junction discipline.",
  },
];

export const OPENING_HOURS = [
  { days: "Monday – Friday", hours: "07:30 – 20:30" },
  { days: "Saturday", hours: "08:00 – 18:00" },
  { days: "Sunday", hours: "09:00 – 16:00" },
];
