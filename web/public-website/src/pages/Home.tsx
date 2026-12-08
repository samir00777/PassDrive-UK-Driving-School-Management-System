import { lazy, Suspense } from "react";
import { Hero } from "@/components/sections/Hero";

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
const FAQ = lazy(() =>
  import("@/components/sections/FAQ").then((mod) => ({ default: mod.FAQ }))
);
const CTA = lazy(() =>
  import("@/components/sections/CTA").then((mod) => ({ default: mod.CTA }))
);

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
