import { PageBanner } from "@/components/layout/PageBanner";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { SeoHead } from "@/components/shared/SeoHead";

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About PassDrive UK"
        description="Discover PassDrive UK's British heritage approach to DVSA driving tuition, dual-control fleet standards, and pupil pass rates."
        path="/about"
      />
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
