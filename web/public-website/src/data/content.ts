// Centralised copy and data for the PassDrive UK public website.
// Keeping copy in one typed module makes updates effortless (similar to Django context data).

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  iconName: "shield" | "calendar" | "award" | "car" | "compass" | "sparkles";
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  decimalPlaces?: number;
}

export interface TestimonialItem {
  name: string;
  location: string;
  course: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// Single-line brand constant for the public website (change here if the trading name updates).
export const BRAND_NAME = "Drive2Pass";

export const SITE_INFO = {
  brandName: "PassDrive",
  brandRegion: "UK",
  tagline: "British Heritage Driving Tuition",
  // PLACEHOLDER contact details — replace with official school contact info before launch
  email: "enquiries@passdrive-uk.co.uk",
  phoneDisplay: "020 7946 0192",
  address: "14 St James's Square, London SW1Y 4LB",
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Lessons & Prices", href: "/lessons" },
  { label: "Instructors", href: "/instructors" },
  { label: "Areas", href: "/areas" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const HERO_CONTENT = {
  badge: "DVSA Approved Driving Tuition",
  headline: "Master the British Road with Quiet Confidence.",
  subtitle:
    "Bespoke manual and automatic driving lessons taught by calm, DVSA-registered Approved Driving Instructors across London, Surrey, and the Home Counties.",
  primaryCta: "Book Your First Lesson",
  secondaryCta: "Explore Lesson Packages",
};

export const FEATURES_CONTENT = {
  eyebrow: "The PassDrive Standard",
  heading: "Crafted for Safe, Lifelong Driving",
  subheading:
    "Every lesson pairs structured DVSA syllabus milestones with patient, unhurried coaching in modern dual-control vehicles.",
  items: [
    {
      title: "DVSA Approved Instructors",
      description:
        "Learn exclusively with Grade A and Grade B DVSA-registered ADIs who hold enhanced DBS clearance and uphold strict coaching standards.",
      iconName: "shield",
    },
    {
      title: "Flexible Door-to-Door Pick-up",
      description:
        "Schedule lessons from home, university, or work across early mornings, evenings, and weekends via our upcoming student portal.",
      iconName: "calendar",
    },
    {
      title: "Structured Progress Logs",
      description:
        "Track every cockpit drill, roundabout manoeuvre, and independent driving milestone against official DVSA test criteria.",
      iconName: "award",
    },
    {
      title: "Modern Dual-Control Fleet",
      description:
        "Train in impeccably maintained manual and automatic hybrid vehicles equipped with He-Man dual controls and dash telemetry.",
      iconName: "car",
    },
    {
      title: "Local Test-Route Mastery",
      description:
        "Practise real junctions, dual carriageways, and independent sat-nav routes around your chosen UK driving test centre.",
      iconName: "compass",
    },
    {
      title: "Calm & Nervous-Driver Friendly",
      description:
        "Unhurried, supportive instruction tailored to first-time learners, international licence holders, and refresher pupils.",
      iconName: "sparkles",
    },
  ] satisfies FeatureItem[],
};

export const STATS_CONTENT = {
  eyebrow: "Proven British Results",
  heading: "Excellence Measured on Every Mile",
  items: [
    {
      label: "First-Time Pass Rate",
      value: 84,
      suffix: "%",
    },
    {
      label: "Pupils Passed Since 2018",
      value: 4250,
      suffix: "+",
    },
    {
      label: "DVSA Registered ADIs",
      value: 48,
      suffix: "",
    },
    {
      label: "Average Pupil Rating",
      value: 4.9,
      suffix: "/5",
      decimalPlaces: 1,
    },
  ] satisfies StatItem[],
};

export const ABOUT_CONTENT = {
  eyebrow: "Our Heritage",
  heading: "A Tradition of Composed, Courteous Motoring",
  paragraphs: [
    "Founded in London with a commitment to raising the standard of British driver education, PassDrive UK replaces rushed, checklist-style lessons with attentive one-to-one mentorship.",
    "Whether you are stepping into the driver's seat for the very first time or returning to British roads after years abroad, our instructors adapt each session to your pace—building genuine hazard awareness that endures long after test day.",
  ],
  highlights: [
    "DVSA Code of Practice signatory instructors",
    "Transparent pricing with zero hidden booking surcharges",
    "Manual, Automatic, Intensive & Pass Plus pathways",
  ],
  ctaLabel: "Meet Our Instructors",
};

// PLACEHOLDER content: Testimonials below are illustrative placeholder quotes for layout review.
// Replace with verified Trustpilot / Google pupil reviews before production launch.
export const TESTIMONIALS_CONTENT = {
  eyebrow: "Pupil Stories",
  heading: "Trusted by Learners Across the UK",
  disclaimer: "Sample pupil testimonials (placeholder content)",
  items: [
    {
      name: "Amelia Thornton",
      location: "SW1A · Westminster",
      course: "Manual · 30 Hours",
      quote:
        "My instructor kept every session remarkably calm. Passing first time at Hendon with only two minor faults felt effortless after our mock tests.",
      rating: 5,
    },
    {
      name: "Oliver Patel",
      location: "KT1 · Kingston upon Thames",
      course: "Automatic · Intensive",
      quote:
        "Clear explanations on roundabouts and lane discipline. The structured progress notes after each lesson showed exactly what to sharpen next.",
      rating: 5,
    },
    {
      name: "Charlotte Davies",
      location: "SE10 · Greenwich",
      course: "Manual · Refresher",
      quote:
        "After six years without driving, three refresher sessions restored my motorway confidence completely. Polite, punctual, and deeply knowledgeable.",
      rating: 5,
    },
    {
      name: "Hamza Al-Mansoor",
      location: "E14 · Canary Wharf",
      course: "Automatic · Pass Plus",
      quote:
        "Night driving and wet-weather dual carriageway coaching in Pass Plus gave me real peace of mind when commuting out of London.",
      rating: 5,
    },
    {
      name: "Sophie Bennett",
      location: "TW9 · Richmond",
      course: "Manual · Standard",
      quote:
        "Zero shouting, zero rushing—just patient coaching around Richmond and Isleworth test routes. Worth every penny.",
      rating: 5,
    },
  ] satisfies TestimonialItem[],
};

export const FAQ_CONTENT = {
  eyebrow: "Common Questions",
  heading: "Everything You Need Before Lesson One",
  items: [
    {
      id: "provisional-licence",
      question: "Do I need a UK provisional driving licence before my first lesson?",
      answer:
        "Yes. You must hold a valid UK provisional photocard driving licence and bring it (along with a DVLA check code if requested) to your first lesson so your instructor can verify your entitlement.",
    },
    {
      id: "manual-vs-automatic",
      question: "Should I choose manual or automatic driving lessons?",
      answer:
        "Passing in a manual car entitles you to drive both manual and automatic vehicles. An automatic licence covers automatic and electric vehicles only—many learners choose automatic for faster mastery in heavy urban traffic.",
    },
    {
      id: "lesson-duration",
      question: "How long is each PassDrive UK driving lesson?",
      answer:
        "Our standard sessions run for 90 minutes or 2 hours, giving ample time to reach varied road environments, practise manoeuvres, and review feedback without feeling rushed.",
    },
    {
      id: "test-day-car",
      question: "Can I use my instructor's car for the DVSA practical test?",
      answer:
        "Yes. Once your instructor confirms you are test-ready through a mock assessment, you may book a test-day package that includes a 1-hour warm-up drive and full use of your dual-control tuition vehicle.",
    },
    {
      id: "cancellation-policy",
      question: "What is your lesson cancellation and rescheduling policy?",
      answer:
        "You can reschedule or cancel a booked lesson free of charge with at least 48 hours' notice so your instructor can offer the slot to another learner.",
    },
  ] satisfies FaqItem[],
};

export const CTA_CONTENT = {
  eyebrow: "Stay Informed",
  heading: "Receive DVSA Test Updates & Availability Alerts",
  subtitle:
    "Join our mailing list for local instructor openings, Highway Code reminders, and seasonal block-booking offers.",
  placeholder: "you@example.co.uk",
  buttonLabel: "Subscribe",
  privacyNote: "No spam. Unsubscribe in one click under UK GDPR.",
};

export const FOOTER_COLUMNS = [
  {
    title: "Tuition",
    links: [
      { label: "Lessons & Prices", href: "/lessons" },
      { label: "Our Instructors", href: "/instructors" },
      { label: "Areas Covered", href: "/areas" },
      { label: "Book a Lesson", href: "/book" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About PassDrive", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers for ADIs", href: "/instructors" },
    ],
  },
  {
    title: "Legal & Compliance",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];
