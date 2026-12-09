import { MapPin } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { PostcodeChecker } from "@/components/shared/PostcodeChecker";
import { SeoHead } from "@/components/shared/SeoHead";
import { COVERAGE_REGIONS } from "@/data/areas";

export function Areas() {
  return (
    <>
      <SeoHead
        title="Areas Covered & Postcode Checker"
        description="Check if PassDrive UK driving instructors cover your UK postcode across London, Surrey, and Kent borders."
        path="/areas"
      />
      <PageBanner
        eyebrow="Coverage Map"
        title="UK Areas & Test Centres Covered"
        description="PassDrive UK instructors operate across London, Surrey, and surrounding commuter corridors with pick-up from home, university, or workplace."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-3 text-center font-heading text-2xl font-semibold text-racing-green-dark">
              Check Your Postcode Coverage
            </h2>
            <PostcodeChecker variant="page" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {COVERAGE_REGIONS.map((item) => (
              <div
                key={item.region}
                className="rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                  <h3 className="font-heading text-2xl font-semibold text-racing-green-dark">
                    {item.region}
                  </h3>
                </div>
                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  Primary DVSA Test Centres: {item.testCentres}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.outwardCodes.map((code) => (
                    <span
                      key={code}
                      className="rounded-full border border-gold/40 bg-cream px-3 py-1 text-xs font-semibold text-racing-green-dark"
                    >
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Areas;
