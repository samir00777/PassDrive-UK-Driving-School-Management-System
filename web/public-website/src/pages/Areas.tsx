import { MapPin } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";

const INITIAL_REGIONS = [
  {
    region: "Central & West London",
    postcodes: ["SW1A", "SW1Y", "W1K", "NW1", "W2"],
    centres: "Hendon, Mill Hill, Acton",
  },
  {
    region: "South West London & Surrey",
    postcodes: ["KT1", "KT2", "TW9", "SW15", "SM1"],
    centres: "Tolworth, Isleworth, Morden",
  },
  {
    region: "South East London & Kent Borders",
    postcodes: ["SE10", "SE3", "BR1", "DA1"],
    centres: "Hither Green, Sidcup, Bromley",
  },
  {
    region: "East & North London",
    postcodes: ["E14", "E1", "N1", "EC1"],
    centres: "Goodmayes, Wanstead, Wood Green",
  },
];

export function Areas() {
  return (
    <>
      <PageBanner
        eyebrow="Coverage Map"
        title="UK Areas & Test Centres Covered"
        description="PassDrive UK instructors operate across London, Surrey, and surrounding commuter corridors with pick-up from home, university, or workplace."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {INITIAL_REGIONS.map((item) => (
              <div
                key={item.region}
                className="rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                  <h2 className="font-heading text-2xl font-semibold text-racing-green-dark">
                    {item.region}
                  </h2>
                </div>
                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  Primary DVSA Test Centres: {item.centres}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.postcodes.map((code) => (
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
