import { BRAND_NAME } from "@/data/content";

// Centralised static content for the Course Overview page (/courses).
// Keep course summaries and placeholder details easy to update before production launch.

export interface CourseCategory {
  id: "beginner" | "refresher" | "intensive" | "pass-plus";
  title: "Beginner" | "Refresher" | "Intensive" | "Pass Plus";
  tagline: string;
  audience: string;
  transmission: "Manual & Automatic";
  // PLACEHOLDER structure note — confirm final lesson block sizes with management
  durationNote: string;
  description: string;
  highlights: string[];
  iconName: "graduation" | "rotate" | "zap" | "shield";
}

export interface CourseMilestone {
  step: string;
  title: string;
  summary: string;
  focusAreas: string[];
}

export const COURSES_META = {
  title: `Driving Courses | ${BRAND_NAME}`,
  description: `Explore ${BRAND_NAME} driving courses in Ruislip and across the UK: Beginner, Refresher, Intensive, and Pass Plus tuition pathways with clear learning milestones.`,
};

export const COURSES_HERO = {
  eyebrow: "Structured UK Tuition",
  heading: "Course Overview",
  subtitle: `Whether you are holding a provisional licence for the first time or returning to British roads, ${BRAND_NAME} guides you through clear milestones at a calm, supportive pace.`,
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
  ],
};

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: "beginner",
    title: "Beginner",
    tagline: "First-time learners starting from lesson one",
    audience: "UK provisional licence holders with little or no previous driving time",
    transmission: "Manual & Automatic",
    // TODO: Confirm standard weekly lesson duration options with management
    durationNote: "Weekly 90-minute or 2-hour sessions (placeholder)",
    description:
      "Built from the ground up on quiet residential roads before progressing smoothly to junctions, roundabouts, dual carriageways, and independent driving.",
    highlights: [
      "Cockpit drills, clutch or automatic creep control & safe moving off",
      "Step-by-step DVSA-aligned progress tracking after every drive",
      "Calm, unhurried coaching tailored for nervous first-time learners",
    ],
    iconName: "graduation",
  },
  {
    id: "refresher",
    title: "Refresher",
    tagline: "Rebuild confidence on modern UK roads",
    audience: "Full-licence holders returning after a break or relocating to the UK",
    transmission: "Manual & Automatic",
    // TODO: Confirm minimum refresher block recommendations with management
    durationNote: "Flexible 2-hour focused sessions (placeholder)",
    description:
      "Bespoke coaching targeting the exact situations you want to master—from multi-lane roundabouts and urban parking to motorway slip roads.",
    highlights: [
      "Tailored assessment on your first drive with no rigid syllabus",
      "Parallel parking, bay manoeuvres & tight London street confidence",
      "Motorway lane discipline, smart motorways & Highway Code updates",
    ],
    iconName: "rotate",
  },
  {
    id: "intensive",
    title: "Intensive",
    tagline: "Focused fast-track preparation for your test",
    audience: "Learners aiming to reach test readiness over a concentrated schedule",
    transmission: "Manual & Automatic",
    // TODO: Confirm intensive course hour tiers (e.g. 20 / 30 / 40 hrs) with management
    durationNote: "Concentrated multi-week blocks (placeholder)",
    description:
      "Consistent daily or multi-weekly tuition with one dedicated instructor to build rapid muscle memory ahead of your practical driving test.",
    highlights: [
      "Initial assessment drive to match hours to your current ability",
      "High-frequency practice around local test routes & complex junctions",
      "Full mock practical driving test with constructive debrief",
    ],
    iconName: "zap",
  },
  {
    id: "pass-plus",
    title: "Pass Plus",
    tagline: "Post-test skills for every road & season",
    audience: "Newly qualified UK drivers within their first year after passing",
    transmission: "Manual & Automatic",
    // TODO: Confirm Pass Plus module pricing & scheduling with management
    durationNote: "6-hour practical syllabus across 6 modules (placeholder)",
    description:
      "Gain practical experience in conditions rarely covered before your driving test, helping reduce early-driver risk across motorways and rural routes.",
    highlights: [
      "Town, all-weather, out-of-town rural & night driving modules",
      "Dual carriageways and multi-junction motorway driving",
      "Recognised Pass Plus completion record upon finishing all modules",
    ],
    iconName: "shield",
  },
];

export const COURSE_MILESTONES = {
  eyebrow: "Structured Progression",
  heading: "Key Milestone Summary",
  subtitle:
    "Every learner progresses through five clear stages so you always know what you have mastered and what comes next.",
  items: [
    {
      step: "Milestone 01",
      title: "Controls & Quiet Road Foundations",
      summary:
        "Cockpit checks, blind-spot mirrors, smooth moving off, stopping, steering accuracy, and basic left/right turns on calm residential streets.",
      focusAreas: ["POM & MSM routines", "Clutch / braking smoothness", "Road positioning"],
    },
    {
      step: "Milestone 02",
      title: "Junctions, Roundabouts & Urban Traffic",
      summary:
        "Reading priorities at T-junctions, pedestrian crossings, traffic lights, and multi-lane roundabouts with safe speed and gap judgement.",
      focusAreas: ["Lane discipline", "Hazard anticipation", "Clearance & meeting traffic"],
    },
    {
      step: "Milestone 03",
      title: "Manoeuvres & Independent Driving",
      summary:
        "Controlled bay parking, parallel parking, pulling up on the right, emergency stops, and following sat-nav or road signs independently.",
      focusAreas: ["All-round observation", "Sat-nav independence", "Reverse accuracy"],
    },
    {
      step: "Milestone 04",
      title: "Mock Assessment & Test Readiness",
      summary:
        "Full simulated practical test drives under realistic conditions, ironing out minor habits and building calm confidence for test day.",
      focusAreas: ["Show Me, Tell Me questions", "Mock test debrief", "Test-centre routes"],
    },
    {
      step: "Milestone 05",
      title: "Post-Pass Confidence & Pass Plus",
      summary:
        "Optional post-test motorway, night, and all-weather coaching to turn a fresh licence into lifelong road composure.",
      focusAreas: ["Motorway joining & overtaking", "Night visibility", "Wet-weather braking"],
    },
  ] satisfies CourseMilestone[],
};

export const COURSES_CTA = {
  eyebrow: "Personalised Guidance",
  heading: "Not sure which pathway fits you best?",
  description: `Tell us your current experience, postcode, and transmission preference—and ${BRAND_NAME} will match you with the ideal course plan.`,
  buttonLabel: "Find Your Course",
  buttonHref: "/book",
  secondaryLabel: "View Lesson Tariffs",
  secondaryHref: "/lessons",
};
