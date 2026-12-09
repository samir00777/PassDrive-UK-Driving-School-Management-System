import { BRAND_NAME } from "@/data/content";

// Centralised static content for the About Us page (/about).
// Every placeholder marked with [TO BE CONFIRMED BY MANAGEMENT] or [YEAR] must be replaced
// with verified business details before production launch.

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
}

export interface MissionPrinciple {
  id: string;
  title: string;
  description: string;
  iconName: "clock" | "heart" | "message" | "gauge";
}

export interface ConductPoint {
  id: string;
  title: string;
  summary: string;
  iconName: "briefcase" | "handshake" | "shield" | "receipt" | "lock" | "compass";
}

export const ABOUT_META = {
  title: `About ${BRAND_NAME}`,
  description: `Learn about ${BRAND_NAME} in Ruislip (London Borough of Hillingdon, HA4), our patient learner-paced tuition philosophy, and our commitment to the DVSA Code of Conduct.`,
};

export const ABOUT_HERO = {
  eyebrow: "Our Story & Values",
  heading: `About ${BRAND_NAME}`,
  subtitle:
    "Rooted in Ruislip with a commitment to calm, structured, learner-paced driving tuition across local roads.",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ],
};

export const ABOUT_HISTORY = {
  eyebrow: "Local Heritage",
  heading: "Our History in Ruislip",
  servingLine: "Serving Ruislip and nearby areas",
  // TODO: Management to confirm exact local neighbourhood coverage around HA4 before launch
  nearbyNote:
    "Based in Ruislip (London Borough of Hillingdon, HA4), with nearby coverage in [NEARBY AREAS TO BE CONFIRMED BY MANAGEMENT — e.g. Eastcote, Ruislip Manor, Ickenham].",
  paragraphs: [
    // TODO: Management to replace [YEAR] and [TO BE CONFIRMED BY MANAGEMENT] with verified founding history
    `${BRAND_NAME} began in Ruislip (London Borough of Hillingdon, HA4) in [YEAR] with a straightforward aim: [FOUNDING STORY TO BE CONFIRMED BY MANAGEMENT — describe why the school was established and the local community it serves].`,
    // TODO: Management to confirm fleet, tuition focus, and local test-centre familiarity details
    `From quiet residential streets around Ruislip to multi-lane junctions and local test routes, our tuition programme is shaped around [LOCAL TUITION FOCUS TO BE CONFIRMED BY MANAGEMENT].`,
  ],
  imagePlaceholder: {
    badge: "Ruislip · HA4",
    caption: "[BRANDED SCHOOL PHOTOGRAPH PLACEHOLDER — TO BE CONFIRMED BY MANAGEMENT]",
    altText: `Neutral branded placeholder representing ${BRAND_NAME} in Ruislip, London Borough of Hillingdon`,
  },
  milestones: [
    {
      // TODO: Replace [YEAR] with confirmed founding year
      year: "[YEAR]",
      title: "Founded in Ruislip (HA4)",
      // TODO: Replace placeholder copy with verified founding details
      description:
        "[TO BE CONFIRMED BY MANAGEMENT — inaugural tuition vehicle and first local lessons in Ruislip].",
    },
    {
      // TODO: Replace [YEAR] with confirmed milestone year
      year: "[YEAR]",
      title: "Structured Learner Curriculum",
      // TODO: Replace placeholder copy with verified curriculum milestone
      description:
        "[TO BE CONFIRMED BY MANAGEMENT — introduction of step-by-step progress records tailored to individual learners].",
    },
    {
      // TODO: Replace [YEAR] with confirmed milestone year
      year: "[YEAR]",
      title: "Expanded Local Coverage",
      // TODO: Replace placeholder copy with verified coverage expansion details
      description:
        "[TO BE CONFIRMED BY MANAGEMENT — extending tuition across neighbouring Hillingdon postcodes as demand grew].",
    },
    {
      // TODO: Replace [YEAR] with confirmed milestone year
      year: "[YEAR]",
      title: "Modern Dual-Control Fleet & Digital Scheduling",
      // TODO: Replace placeholder copy with verified fleet/booking milestone
      description:
        "[TO BE CONFIRMED BY MANAGEMENT — upgrading to modern dual-control vehicles and streamlined lesson coordination].",
    },
  ] satisfies HistoryMilestone[],
};

export const ABOUT_MISSION = {
  eyebrow: "Teaching Philosophy",
  heading: "Our Mission: Patient Tuition",
  // TODO: Management to review and sign off final mission statement wording
  quote:
    "Every learner develops confidence at their own pace. Our mission is to provide calm, patient, and respectful tuition in a supportive environment—helping each person build safe, thoughtful driving habits for life, not merely for test day.",
  quoteAttribution: `The ${BRAND_NAME} Tuition Charter — [TO BE CONFIRMED BY MANAGEMENT]`,
  principles: [
    {
      id: "no-rushing",
      title: "No Rushing",
      description:
        "We take the time required on junctions, clutch control, and manoeuvres until skills feel natural rather than hurried.",
      iconName: "clock",
    },
    {
      id: "nervous-friendly",
      title: "Nervous-Learner Friendly",
      description:
        "Composed, reassuring instruction designed to put first-time and anxious drivers at ease behind the wheel.",
      iconName: "heart",
    },
    {
      id: "clear-feedback",
      title: "Clear, Constructive Feedback",
      description:
        "Plain-English guidance and calm lesson debriefs so you always understand what went well and what to practise next.",
      iconName: "message",
    },
    {
      id: "learner-paced",
      title: "Paced to the Learner",
      description:
        "Each session adapts to your confidence and experience—progressing from quiet Ruislip roads to busier routes when you are ready.",
      iconName: "gauge",
    },
  ] satisfies MissionPrinciple[],
};

// TODO: Legal/management to verify wording against the current DVSA ADI Code of Practice and add the official GOV.UK link.
export const ABOUT_CODE_OF_CONDUCT = {
  eyebrow: "Professional Standards",
  heading: "Our Commitment to the DVSA Code of Conduct",
  intro:
    "Safe, respectful tuition depends on clear professional standards. Every instructor representing our school commits to upholding these core principles in every lesson:",
  points: [
    {
      id: "professional-behaviour",
      title: "Professional Conduct at All Times",
      summary:
        "Instructors arrive punctually, keep tuition vehicles clean and roadworthy, and maintain calm, professional behaviour throughout every session.",
      iconName: "briefcase",
    },
    {
      id: "respect-courtesy",
      title: "Respect & Courtesy",
      summary:
        "Every learner is treated with patience, dignity, and fairness, free from raised voices, discrimination, or unnecessary pressure.",
      iconName: "handshake",
    },
    {
      id: "safety-first",
      title: "Safety-First Instruction",
      summary:
        "Tuition prioritises the safety of the learner, passengers, and all other road users, choosing routes appropriate to current skill level.",
      iconName: "shield",
    },
    {
      id: "honest-fees",
      title: "Honest Fees & Realistic Readiness",
      summary:
        "Pricing, booking terms, and cancellation policies are communicated clearly upfront, alongside candid advice on practical test readiness.",
      iconName: "receipt",
    },
    {
      id: "learner-privacy",
      title: "Protecting Learner Privacy",
      summary:
        "Personal details, progress notes, and contact records are handled confidentially and used strictly to coordinate lessons.",
      iconName: "lock",
    },
    {
      id: "ongoing-care",
      title: "Continuous Roadcraft Focus",
      summary:
        "Lessons aim to develop independent judgement and courteous British road habits that endure well beyond the practical driving test.",
      iconName: "compass",
    },
  ] satisfies ConductPoint[],
  adiNote: {
    badge: "Informational Note",
    title: "Approved Driving Instructor (ADI)",
    body: "In Great Britain, anyone charging for driving tuition must be on the official DVSA register as an Approved Driving Instructor (ADI) or hold a valid trainee licence. Learners are always welcome to verify an instructor's badge on the windscreen and review the official guidance on GOV.UK.",
    // TODO: Legal/management to replace with the exact verified GOV.UK ADI Code of Practice URL
    linkLabel: "Read official DVSA ADI guidance on GOV.UK (placeholder link)",
    linkHref: "https://www.gov.uk/find-driving-schools-and-instructors",
  },
};

export const ABOUT_CTA = {
  heading: "Ready to start learning?",
  subtitle: `Enquire about manual or automatic tuition with ${BRAND_NAME} in Ruislip and surrounding areas.`,
  buttonLabel: "Book a Lesson",
  buttonHref: "/book",
};
