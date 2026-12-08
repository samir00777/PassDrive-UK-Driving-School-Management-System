import { PageBanner } from "@/components/layout/PageBanner";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";

export function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Heritage"
        title="About PassDrive UK"
        description="Raising the standard of British driver tuition through unhurried mentorship, modern dual-control vehicles, and DVSA-aligned coaching."
      />
      <About />
      <Stats />
    </>
  );
}

export default AboutPage;
