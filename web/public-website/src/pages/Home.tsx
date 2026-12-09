import { lazy, Suspense } from "react";
import { Hero } from "@/components/sections/Hero";
import { SeoHead } from "@/components/shared/SeoHead";
import { SITE_INFO } from "@/data/content";

// React.lazy defers loading below-the-fold sections until needed, trimming initial bundle size.
const Features = lazy(() =>
  import("@/components/sections/Features").then((mod) => ({ default: mod.Features }))
);
const Stats = lazy(() =>
  import("@/components/sections/Stats").then((mod) => ({ default: mod.Stats }))
);
const About = lazy(() =>
  import("@/components/sections/About").then((mod) => ({ default: mod.About }))
);
const Testimonials = lazy(() =>
  import("@/components/sections/Testimonials").then((mod) => ({ default: mod.Testimonials }))
);
const FAQ = lazy(() => import("@/components/sections/FAQ").then((mod) => ({ default: mod.FAQ })));
const CTA = lazy(() => import("@/components/sections/CTA").then((mod) => ({ default: mod.CTA })));

// PLACEHOLDER DrivingSchool schema.org JSON-LD — update address, telephone, and URL before launch
const DRIVING_SCHOOL_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  name: "PassDrive UK",
  description:
    "Premier British driving school delivering manual, automatic, intensive, and Pass Plus tuition with DVSA Approved Driving Instructors.",
  url: "https://www.passdrive-uk.co.uk",
  telephone: "+442079460192",
  email: SITE_INFO.email,
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    streetAddress: "14 St James's Square",
    addressLocality: "London",
    postalCode: "SW1Y 4LB",
    addressCountry: "GB",
  },
  areaServed: ["London", "Surrey", "Kent"],
};

function SectionFallback() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto my-12 h-48 max-w-7xl animate-pulse rounded-2xl bg-racing-green/5 px-4 sm:px-6 lg:px-8"
    />
  );
}

export function Home() {
  return (
    <>
      <SeoHead
        title="PassDrive UK | Premier British Driving School"
        description="Bespoke manual and automatic driving lessons taught by calm DVSA Approved Driving Instructors across London, Surrey, and the Home Counties."
        path="/"
        structuredData={DRIVING_SCHOOL_SCHEMA}
      />
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <Features />
        <Stats />
        <About />
        <Testimonials />
        <FAQ />
        <CTA />
      </Suspense>
    </>
  );
}

export default Home;
